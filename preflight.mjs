#!/usr/bin/env node
/**
 * tools/preflight.mjs
 * Kiểm tra trước khi đẩy GitHub Pages cho Game-NguyenTien-Leotech. Chạy ở thư mục gốc repo:
 *
 *   node tools/preflight.mjs                      # kiểm tra mặc định
 *   node tools/preflight.mjs --slots 21 --expect-hearts 3 --strict-warnings
 *
 * Tùy chọn:
 *   --root <dir>          thư mục gốc repo (mặc định: thư mục hiện tại)
 *   --manifest <path>     đường dẫn manifest.json (mặc định ./manifest.json)
 *   --slots <n>           số slot kỳ vọng trong manifest (mặc định 21)
 *   --expect-hearts <n>   số tim ban đầu kỳ vọng so với luật mặc định của systems (mặc định: không kiểm tra)
 *   --strict-warnings     coi cảnh báo như lỗi (thoát mã 1)
 *
 * Chỉ ĐỌC repo, không sửa file nào. Thoát mã 0 nếu không có lỗi, mã 1 nếu có lỗi.
 */

import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const args = process.argv.slice(2);
function option(name, fallback) {
  const index = args.indexOf(`--${name}`);
  return index !== -1 && index + 1 < args.length ? args[index + 1] : fallback;
}
const root = path.resolve(option('root', process.cwd()));
const manifestRel = option('manifest', './manifest.json');
const expectedSlots = Number.parseInt(option('slots', '21'), 10);
const expectHearts = option('expect-hearts', null);
const strictWarnings = args.includes('--strict-warnings');

const issues = [];
function add(level, code, message) {
  issues.push({ level, code, message });
}

const SKIP_DIRS = new Set(['node_modules', '.git']);
const SCANNED_EXTENSIONS = new Set(['.js', '.mjs', '.html', '.css', '.json']);
const MAX_FILE_BYTES = 50 * 1024 * 1024;

function toPosix(file) {
  return file.split(path.sep).join('/');
}

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(entry.name)) {
      continue;
    }
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full, out);
    } else {
      out.push(full);
    }
  }
  return out;
}

/** Tồn tại với đúng chữ hoa/thường (GitHub Pages phân biệt hoa thường, Windows/macOS thì không). */
function existsExactCase(absolute) {
  const relative = path.relative(root, absolute);
  if (relative.startsWith('..')) {
    return fs.existsSync(absolute);
  }
  let current = root;
  for (const part of relative.split(path.sep)) {
    if (!fs.existsSync(current) || !fs.readdirSync(current).includes(part)) {
      return false;
    }
    current = path.join(current, part);
  }
  return true;
}

const files = walk(root);
const rel = (file) => toPosix(path.relative(root, file));

/* ---------------------------- 1. tên file / GitHub Pages ---------------------------- */

const lowerSeen = new Map();
for (const file of files) {
  const key = rel(file).toLowerCase();
  lowerSeen.set(key, [...(lowerSeen.get(key) || []), rel(file)]);
  if (rel(file).toLowerCase().endsWith('.txt')) {
    add('error', 'TXT_FILE', `File .txt trong repo: ${rel(file)} (file tải về bị thêm đuôi .txt không chạy được; đổi tên đúng đuôi .js/.json).`);
  }
  if (fs.statSync(file).size > MAX_FILE_BYTES) {
    add('warn', 'BIG_FILE', `${rel(file)} lớn hơn 50 MB (GitHub giới hạn 100 MB mỗi file).`);
  }
}
for (const [, group] of lowerSeen) {
  if (group.length > 1) {
    add('error', 'CASE_COLLISION', `Hai file chỉ khác hoa/thường: ${group.join(' | ')}.`);
  }
}
if (!fs.existsSync(path.join(root, 'index.html'))) {
  add('warn', 'NO_INDEX_HTML', 'Không có index.html ở thư mục gốc (GitHub Pages cần trang khởi đầu).');
}
if (!fs.existsSync(path.join(root, '.nojekyll'))) {
  add('warn', 'NO_NOJEKYLL', 'Thiếu file .nojekyll: Jekyll của GitHub Pages có thể bỏ qua file/thư mục bắt đầu bằng "_".');
}
for (const entry of fs.readdirSync(root)) {
  if (entry.startsWith('_')) {
    add('warn', 'UNDERSCORE_PATH', `"${entry}" bắt đầu bằng "_" ở gốc repo: bị Jekyll bỏ qua nếu thiếu .nojekyll.`);
  }
}

/* ---------------------------- 2. quét nội dung mã nguồn ---------------------------- */

const importPattern = /(?:^|\n)[ \t]*(?:import|export)\s+(?:[^'"`;]*?\s+from\s+)?(['"])([^'"\n]+)\1/g;
const dynamicLiteralPattern = /\bimport\(\s*(['"])([^'"\n]+)\1\s*\)/g;
const dynamicTemplatePattern = /\bimport\(\s*`([^`\n]+)`\s*\)/g;
const absoluteStringPattern = /(['"`])\/(?:assets|src|data|manifest\.json)[^'"`\n]*\1/g;
const todoPattern = new RegExp(`\\b(${['TO', 'DO'].join('')}|${['FIX', 'ME'].join('')})\\b`);
const txtReferencePattern = /\.txt(?=['"`\s)\]}>,;]|$)/;

const graph = new Map();
const sourceFiles = files.filter((file) => {
  const relative = rel(file);
  return SCANNED_EXTENSIONS.has(path.extname(file)) && !relative.startsWith('tools/') && !relative.startsWith('.github/');
});

function checkSpecifier(file, specifier, kind) {
  const relative = rel(file);
  if (specifier.includes('\\')) {
    add('error', 'BACKSLASH_PATH', `${relative}: đường dẫn có dấu "\\" (${specifier}).`);
    return null;
  }
  if (/^https?:/i.test(specifier)) {
    add('warn', 'REMOTE_IMPORT', `${relative}: ${kind} từ URL ngoài (${specifier}).`);
    return null;
  }
  if (specifier.startsWith('/')) {
    add('error', 'ABSOLUTE_IMPORT', `${relative}: ${kind} dùng đường dẫn tuyệt đối "${specifier}" (hỏng khi trang nằm ở /<tên-repo>/). Dùng ./ hoặc ../`);
    return null;
  }
  if (!specifier.startsWith('.')) {
    add('error', 'BARE_SPECIFIER', `${relative}: ${kind} "${specifier}" không phải đường dẫn tương đối; trình duyệt không giải được.`);
    return null;
  }
  const target = path.resolve(path.dirname(file), specifier);
  if (!/\.(m?js|json)$/.test(target)) {
    add('error', 'NO_EXTENSION', `${relative}: ${kind} "${specifier}" thiếu đuôi .js/.json.`);
    return null;
  }
  if (!fs.existsSync(target)) {
    add('error', 'IMPORT_NOT_FOUND', `${relative}: ${kind} "${specifier}" không trỏ tới file nào.`);
    return null;
  }
  if (!existsExactCase(target)) {
    add('error', 'IMPORT_CASE', `${relative}: ${kind} "${specifier}" sai hoa/thường so với tên file thật (chạy được trên Windows nhưng hỏng trên GitHub Pages).`);
    return null;
  }
  return target;
}

for (const file of sourceFiles) {
  const text = fs.readFileSync(file, 'utf8');
  const relative = rel(file);
  const extension = path.extname(file);

  if (todoPattern.test(text)) {
    const level = /\bTODO\b/.test(text) ? 'error' : 'warn';
    add(level, 'TODO_MARK', `${relative}: còn dấu việc-chưa-làm (TODO/FIXME).`);
  }
  if (txtReferencePattern.test(text)) {
    add('error', 'TXT_REFERENCE', `${relative}: có tham chiếu tới đuôi .txt.`);
  }
  if (text.charCodeAt(0) === 0xfeff) {
    add('warn', 'BOM', `${relative}: có BOM đầu file (nên lưu UTF-8 không BOM).`);
  }

  if (extension === '.js' || extension === '.mjs') {
    const deps = [];
    for (const match of text.matchAll(importPattern)) {
      const target = checkSpecifier(file, match[2], 'import/export');
      if (target) {
        deps.push(target);
      }
    }
    for (const match of text.matchAll(dynamicLiteralPattern)) {
      const target = checkSpecifier(file, match[2], 'import()');
      if (target) {
        deps.push(target);
      }
    }
    for (const match of text.matchAll(dynamicTemplatePattern)) {
      const template = match[1];
      if (!template.includes('${')) {
        checkSpecifier(file, template, 'import()');
      } else if (!template.startsWith('.')) {
        add('error', 'DYNAMIC_IMPORT_PATH', `${relative}: import() động "${template}" phải bắt đầu bằng ./ hoặc ../`);
      }
    }
    for (const match of text.matchAll(absoluteStringPattern)) {
      add('warn', 'ABSOLUTE_PATH_STRING', `${relative}: chuỗi đường dẫn tuyệt đối ${match[0]} (hỏng trên trang dự án GitHub Pages; dùng ./...).`);
    }
    graph.set(path.normalize(file), deps.map((dep) => path.normalize(dep)));
  }

  if (extension === '.html') {
    for (const match of text.matchAll(/\b(?:src|href)\s*=\s*(['"])([^'"#?]+)[^'"]*\1/g)) {
      const value = match[2];
      if (/^(https?:|data:|mailto:|tel:|javascript:)/i.test(value)) {
        continue;
      }
      if (value.startsWith('/')) {
        add('error', 'HTML_ABSOLUTE_URL', `${relative}: "${value}" bắt đầu bằng "/" (hỏng trên trang dự án GitHub Pages). Dùng ./...`);
        continue;
      }
      const target = path.resolve(path.dirname(file), value);
      if (!fs.existsSync(target)) {
        add('error', 'HTML_LINK_NOT_FOUND', `${relative}: "${value}" không trỏ tới file nào.`);
      } else if (!existsExactCase(target)) {
        add('error', 'HTML_LINK_CASE', `${relative}: "${value}" sai hoa/thường.`);
      }
    }
  }
}

/* ---------------------------- 3. vòng phụ thuộc import ---------------------------- */

const cycles = new Set();
const color = new Map();
function dfs(node, stack) {
  color.set(node, 1);
  stack.push(node);
  for (const dep of graph.get(node) || []) {
    if (!graph.has(dep)) {
      continue;
    }
    if (color.get(dep) === 1) {
      cycles.add([...stack.slice(stack.indexOf(dep)), dep].map((entry) => toPosix(path.relative(root, entry))).join(' -> '));
    } else if (!color.get(dep)) {
      dfs(dep, stack);
    }
  }
  stack.pop();
  color.set(node, 2);
}
for (const node of graph.keys()) {
  if (!color.get(node)) {
    dfs(node, []);
  }
}
for (const cycle of cycles) {
  add('warn', 'IMPORT_CYCLE', `Vòng phụ thuộc import: ${cycle}`);
}

/* ---------------------------- 4. manifest.json (SHA-256) ---------------------------- */

let manifestSlots = [];
const manifestPath = path.resolve(root, manifestRel);
let assetLoader = null;
try {
  assetLoader = await import(pathToFileURL(path.join(root, 'src/screens/assetLoader.js')).href);
} catch (error) {
  add('error', 'LINK_ERROR', `Không nạp được src/screens/assetLoader.js: ${error.message}`);
}
if (!fs.existsSync(manifestPath)) {
  add('error', 'MANIFEST_MISSING', `Không thấy ${manifestRel} (mọi ảnh sẽ báo MISSING ASSET).`);
} else if (assetLoader) {
  let entries = [];
  try {
    entries = assetLoader.parseManifest(JSON.parse(fs.readFileSync(manifestPath, 'utf8')));
  } catch (error) {
    add('error', 'MANIFEST_JSON', `${manifestRel} không phải JSON hợp lệ: ${error.message}`);
  }
  manifestSlots = entries.map((entry) => entry.slot);
  if (Number.isInteger(expectedSlots) && entries.length !== expectedSlots) {
    add('error', 'MANIFEST_SLOT_COUNT', `Manifest có ${entries.length} slot, kỳ vọng ${expectedSlots}.`);
  }
  const slotCounts = new Map();
  for (const entry of entries) {
    slotCounts.set(entry.slot, (slotCounts.get(entry.slot) || 0) + 1);
    const absolute = path.resolve(path.dirname(manifestPath), entry.path);
    const label = `slot "${entry.slot}" (${entry.path})`;
    if (entry.path.startsWith('/') || /^https?:/i.test(entry.path)) {
      add('error', 'MANIFEST_ABSOLUTE_PATH', `Manifest ${label}: đường dẫn phải bắt đầu bằng ./ (đang là tuyệt đối/URL).`);
      continue;
    }
    if (!entry.path.startsWith('./')) {
      add('warn', 'MANIFEST_PATH_STYLE', `Manifest ${label}: nên bắt đầu bằng ./`);
    }
    if (!fs.existsSync(absolute)) {
      add('error', 'MISSING_ASSET', `MISSING ASSET: ${label} không có file trên đĩa.`);
      continue;
    }
    if (!existsExactCase(absolute)) {
      add('error', 'ASSET_CASE', `Manifest ${label}: sai hoa/thường so với tên file thật.`);
      continue;
    }
    if (!entry.sha256) {
      add('warn', 'MANIFEST_NO_HASH', `Manifest ${label}: thiếu SHA-256 hợp lệ (64 ký tự hex) nên không kiểm tra được.`);
      continue;
    }
    const actual = crypto.createHash('sha256').update(fs.readFileSync(absolute)).digest('hex');
    if (actual !== entry.sha256) {
      add('error', 'HASH_MISMATCH', `Manifest ${label}: SHA-256 không khớp (file ${actual.slice(0, 12)}… ≠ manifest ${entry.sha256.slice(0, 12)}…).`);
    }
  }
  for (const [slot, count] of slotCounts) {
    if (count > 1) {
      add('error', 'MANIFEST_DUPLICATE_SLOT', `Slot "${slot}" xuất hiện ${count} lần trong manifest.`);
    }
  }
}

/* ---------------------------- 5. liên kết module + dữ liệu ---------------------------- */

try {
  await import(pathToFileURL(path.join(root, 'src/screens/index.js')).href);
  await import(pathToFileURL(path.join(root, 'src/systems/index.js')).href);
} catch (error) {
  add('error', 'LINK_ERROR', `Liên kết module hỏng (thiếu export / lỗi cú pháp / sai đường dẫn): ${error.message}`);
}

let dataModules = null;
try {
  dataModules = {
    config: (await import(pathToFileURL(path.join(root, 'src/screens/screensConfig.js')).href)).resolveScreensConfig(),
    diagnostics: await import(pathToFileURL(path.join(root, 'src/screens/diagnostics.js')).href),
    systems: await import(pathToFileURL(path.join(root, 'src/systems/index.js')).href),
  };
} catch (error) {
  add('error', 'AUDIT_SKIPPED', `Không chạy được kiểm tra slot/hội thoại/tim vì không nạp được module: ${error.message}`);
}

if (dataModules) {
  const { config, diagnostics, systems } = dataModules;
  const npcUids = systems.hasNpcDirectory() ? systems.listNpcUids() : [];
  if (!systems.hasNpcDirectory()) {
    add('error', 'NPC_DIRECTORY_EMPTY', 'Không đọc được NPC nào từ src/data/npcs.js (kiểm tra cấu trúc export; có thể cần setNpcSource).');
  }
  const required = diagnostics.listRequiredSlots(config, npcUids);
  const slotAudit = diagnostics.auditSlots(required, manifestSlots);
  const dialogAudit = await diagnostics.auditDialogs(config);
  for (const issue of diagnostics.issuesFromAudits({ config, slotAudit, dialogAudit, expectedSlots: null })) {
    add(issue.level, issue.code, issue.message);
  }
  if (expectHearts !== null) {
    const initial = systems.MISTAKE_CONFIG.INITIAL_HEARTS;
    if (String(initial) !== String(expectHearts)) {
      add(
        'warn',
        'HEARTS_DEFAULT',
        `Luật mặc định của systems cho ${initial} tim ban đầu, bạn kỳ vọng ${expectHearts}. Dùng startGame({ initialHearts: ${expectHearts} }) (không sửa src/systems/).`,
      );
    }
  }
  console.log(`Slot mã cần: ${required.length} (${required.length - npcUids.length} cố định + ${npcUids.length} chân dung NPC) | manifest: ${manifestSlots.length} | khớp: ${slotAudit.matched}`);
}

/* ---------------------------- báo cáo ---------------------------- */

const order = { error: 0, warn: 1, info: 2 };
issues.sort((a, b) => order[a.level] - order[b.level]);
for (const issue of issues) {
  console.log(`[${issue.level.toUpperCase()}] ${issue.code}: ${issue.message}`);
}
const errors = issues.filter((issue) => issue.level === 'error').length;
const warnings = issues.filter((issue) => issue.level === 'warn').length;
console.log(`\nPreflight: ${errors} lỗi, ${warnings} cảnh báo, ${files.length} file đã quét.`);
process.exit(errors > 0 || (strictWarnings && warnings > 0) ? 1 : 0);
