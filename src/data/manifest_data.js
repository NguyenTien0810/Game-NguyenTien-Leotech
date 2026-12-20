// src/data/manifest_data.js
// Khai báo dữ liệu 5 xưởng. Đường dẫn tính từ gốc web (./src/data/...).
// Thêm gói mới: đưa file vào vocabPacks / dialogPacks (file thiếu sẽ tự bỏ qua).

export const DATA_VERSION = '1'; // tăng số này để iPhone/Safari tải lại file dữ liệu mới

const D = './src/data/';

const ws = (id, manifestId, name) => ({
  id,                                   // ep | son | in | lap | goi
  manifestId,                           // id tương ứng trong assets/manifest.json
  name,
  vocab: `${D}vocab_${id}.js`,
  dialog: `${D}dialog_${id}.js`,
  vocabPacks: [`${D}vocab_${id}_v2.js`],
  dialogPacks: [`${D}dialog_${id}_v2.js`],
});

export const WORKSHOPS = Object.freeze([
  ws('ep',  'ep-nhua',  'Xưởng Ép Nhựa'),
  ws('son', 'phun-son', 'Xưởng Phun Sơn'),
  ws('in',  'in',       'Xưởng In'),
  ws('lap', 'lap-rap',  'Xưởng Lắp Ráp'),
  ws('goi', 'dong-goi', 'Xưởng Đóng Gói'),
]);

const byId = new Map();
WORKSHOPS.forEach((w) => { byId.set(w.id, w); byId.set(w.manifestId, w); });

/** Nhận cả id ngắn ('ep') lẫn id manifest ('ep-nhua'). Trả về cấu hình xưởng hoặc null. */
export const getWorkshopConfig = (id) => byId.get(id) ?? null;
