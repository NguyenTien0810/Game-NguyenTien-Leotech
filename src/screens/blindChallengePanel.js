/**
 * blindChallengePanel.js
 * Bảng "thử thách mù nghĩa": hiện từ/cụm cần đoán, ẩn nghĩa tiếng Việt ("???"), người chơi gõ nghĩa,
 * chấm đúng/sai qua systems.answerBlindChallenge (trust sai -8, combo, +1 tim/15 mục mới, cảnh báo QC).
 * Dùng ở cuối lượt hội thoại (mode "check") và ở chế độ kiểm tra / ôn tập của màn hình xưởng.
 */

import { createSystemError } from '../systems/util.js';
import { clear, el } from './uiKit.js';

const SCOPE = 'blindChallengePanel';

function randomOf(list) {
  return list[Math.floor(Math.random() * list.length)];
}

/**
 * Chọn mục cho câu tiếp theo.
 *  - review: ưu tiên mục đang sai chưa khắc phục, rồi mục đã học; check: ưu tiên mục chưa gặp.
 */
export function pickChallengeItem({ items, mode, systems, exclude }) {
  if (!Array.isArray(items) || items.length === 0) {
    return null;
  }
  const fresh = items.filter((item) => !exclude.has(String(item.id)));
  const pool = fresh.length > 0 ? fresh : items;
  if (mode === 'review') {
    const unresolved = new Set(systems.mistakeLog.getMistakes({ unresolvedOnly: true }).map((entry) => entry.itemId));
    const wrong = pool.filter((item) => unresolved.has(String(item.id)));
    if (wrong.length > 0) {
      return randomOf(wrong);
    }
    const seen = pool.filter((item) => systems.mistakeLog.isItemSeen(item.id));
    if (seen.length > 0) {
      return randomOf(seen);
    }
  } else {
    const unseen = pool.filter((item) => !systems.mistakeLog.isItemSeen(item.id));
    if (unseen.length > 0) {
      return randomOf(unseen);
    }
  }
  return randomOf(pool);
}

/**
 * @param {object} ctx ngữ cảnh màn hình
 * @param {object} options
 * @param {string} options.uid uid NPC chịu ảnh hưởng trust
 * @param {object[]} options.items danh sách mục {id, term, meaning...}
 * @param {'check'|'review'} options.mode
 * @param {number} options.rounds số câu
 * @param {(summary:object)=>void} options.onClose gọi khi đóng bảng (kèm tổng kết)
 * @param {(result:object)=>void} [options.onAnswer] gọi NGAY sau khi một câu được chấm (kết quả của answerBlindChallenge)
 */
export function createBlindChallengePanel(ctx, { uid, items, mode, rounds, onClose, onAnswer }) {
  if (!Array.isArray(items) || items.length === 0) {
    throw createSystemError(SCOPE, 'NO_ITEMS', 'Không có từ vựng để tạo thử thách mù nghĩa.');
  }
  const totalRounds = Math.max(1, Number.isInteger(rounds) ? rounds : 1);
  const modeLabel = mode === 'review' ? 'Ôn tập' : 'Kiểm tra';
  const recent = new Set();
  const recentOrder = [];
  const summary = { mode, uid, rounds: 0, correct: 0, wrong: 0, skipped: 0, score: 0, results: [] };

  const root = el('div', { class: 'leo-challenge', 'data-stage': 'question' });
  let stage = 'question';
  let round = 0;
  let challenge = null;
  let input = null;
  let closed = false;

  function remember(itemId) {
    recent.add(itemId);
    recentOrder.push(itemId);
    while (recentOrder.length > ctx.config.CHALLENGE_CONFIG.RECENT_EXCLUDE) {
      recent.delete(recentOrder.shift());
    }
  }

  function close() {
    if (closed) {
      return;
    }
    closed = true;
    if (challenge) {
      try {
        ctx.systems.mistakeLog.cancelBlindChallenge(challenge.challengeId);
      } catch (error) {
        /* thử thách đã đóng */
      }
    }
    if (typeof onClose === 'function') {
      onClose({ ...summary, results: [...summary.results] });
    }
  }

  function header() {
    return el('div', { class: 'leo-row', style: { justifyContent: 'space-between' } }, [
      el('span', { class: 'leo-tag', text: `${modeLabel} · mù nghĩa` }),
      el('span', { class: 'leo-muted', text: `Câu ${Math.min(round, totalRounds)}/${totalRounds}` }),
    ]);
  }

  function renderSummary() {
    stage = 'summary';
    root.dataset.stage = stage;
    clear(root);
    root.appendChild(
      el('div', { class: 'leo-col' }, [
        el('span', { class: 'leo-tag', text: `${modeLabel} · kết quả` }),
        el('h2', { class: 'leo-h2', text: `Đúng ${summary.correct}/${summary.rounds}` }),
        el('div', { class: 'leo-muted', text: `Sai ${summary.wrong} · Bỏ qua ${summary.skipped} · Điểm ${summary.score}` }),
        el('button', { type: 'button', class: 'leo-btn is-focused', tabindex: '-1', text: 'Đóng (Enter)', onClick: close }),
      ]),
    );
  }

  function nextQuestion() {
    if (round >= totalRounds) {
      renderSummary();
      return;
    }
    const item = pickChallengeItem({ items, mode, systems: ctx.systems, exclude: recent });
    try {
      challenge = ctx.startBlindChallenge({ item, uid, mode });
    } catch (error) {
      ctx.toast(`Không tạo được thử thách: ${error.message}`, { tone: 'bad', ms: 4200 });
      renderSummary();
      return;
    }
    round += 1;
    remember(String(item.id));
    renderQuestion();
  }

  function submit() {
    if (stage !== 'question' || !challenge) {
      return;
    }
    const answer = input ? input.value : '';
    let result;
    try {
      result = ctx.systems.answerBlindChallenge({
        challengeId: challenge.challengeId,
        answer,
        basePoints: ctx.config.CHALLENGE_CONFIG.BASE_POINTS,
      });
    } catch (error) {
      if (error && error.code === 'SHIFT_NOT_RUNNING') {
        ctx.toast('Hãy bắt đầu ca (phím T) rồi trả lời.', { tone: 'warn' });
        return;
      }
      ctx.toast(`Lỗi chấm đáp án: ${error.message}`, { tone: 'bad', ms: 4200 });
      return;
    }
    challenge = null;
    summary.rounds += 1;
    if (result.correct) {
      summary.correct += 1;
    } else {
      summary.wrong += 1;
    }
    summary.score += result.scoreAwarded;
    summary.results.push({ itemId: result.itemId, term: result.term, correct: result.correct, expected: result.expected, given: result.given });
    if (typeof onAnswer === 'function') {
      try {
        onAnswer(result);
      } catch (error) {
        console.error(`[${SCOPE}] Lỗi trong onAnswer:`, error);
      }
    }
    renderResult(result);
  }

  function skip() {
    if (stage !== 'question' || !challenge) {
      return;
    }
    ctx.systems.mistakeLog.cancelBlindChallenge(challenge.challengeId);
    challenge = null;
    summary.skipped += 1;
    nextQuestion();
  }

  function renderQuestion() {
    stage = 'question';
    root.dataset.stage = stage;
    clear(root);
    input = el('input', {
      type: 'text',
      class: 'leo-input',
      autocomplete: 'off',
      autocapitalize: 'off',
      spellcheck: 'false',
      placeholder: 'Gõ nghĩa tiếng Việt (đúng dấu)',
      'aria-label': 'Nghĩa tiếng Việt',
    });
    input.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        submit();
      } else if (event.key === 'Escape') {
        event.preventDefault();
        close();
      }
    });
    root.appendChild(header());
    root.appendChild(el('div', { class: 'leo-challenge__term', 'data-role': 'term', text: challenge.term }));
    root.appendChild(el('div', { class: 'leo-challenge__meaning', 'data-role': 'meaning', text: challenge.display.meaning }));
    root.appendChild(el('div', { class: 'leo-muted', text: 'Nghĩa tiếng Việt đang bị ẩn. Hãy gõ nghĩa của từ trên.' }));
    root.appendChild(input);
    root.appendChild(
      el('div', { class: 'leo-row' }, [
        el('button', { type: 'button', class: 'leo-btn', tabindex: '-1', 'data-role': 'submit', text: 'Gửi (Enter)', onClick: submit }),
        el('button', { type: 'button', class: 'leo-btn', tabindex: '-1', 'data-role': 'skip', text: 'Bỏ qua', onClick: skip }),
        el('button', { type: 'button', class: 'leo-btn', tabindex: '-1', 'data-role': 'exit', text: 'Thoát (Esc)', onClick: close }),
      ]),
    );
    if (typeof input.focus === 'function') {
      input.focus();
    }
  }

  function renderResult(result) {
    stage = 'result';
    root.dataset.stage = stage;
    root.dataset.correct = String(result.correct);
    clear(root);
    const lines = [
      `Combo ${result.combo.count} · x${result.combo.multiplier}`,
      `Trust ${result.trust.before} → ${result.trust.after} (${result.trust.delta >= 0 ? '+' : ''}${result.trust.delta})`,
    ];
    if (result.scoreAwarded > 0) {
      lines.push(`+${result.scoreAwarded} điểm`);
    }
    if (result.mistake.isNewItem) {
      lines.push(`Mục mới ${result.mistake.progress.towardNextHeart}/${result.mistake.progress.perHeart}`);
    }
    if (result.mistake.heartsGained > 0) {
      lines.push(`+${result.mistake.heartsGained} tim!`);
    }
    const alerts = [...result.qc.raised];
    root.appendChild(header());
    root.appendChild(
      el('h2', {
        class: `leo-h2 ${result.correct ? 'leo-feedback--ok' : 'leo-feedback--bad'}`,
        'data-role': 'verdict',
        text: result.correct ? 'Chính xác!' : 'Chưa đúng',
      }),
    );
    root.appendChild(el('div', { class: 'leo-challenge__term', text: result.term }));
    root.appendChild(el('div', { 'data-role': 'expected', text: `Nghĩa đúng: ${result.expected}` }));
    root.appendChild(el('div', { class: 'leo-muted', text: `Bạn đã gõ: ${result.given === '' ? '(trống)' : result.given}` }));
    root.appendChild(el('div', { class: 'leo-muted', text: lines.join(' · ') }));
    for (const alert of alerts) {
      root.appendChild(el('div', { class: 'leo-feedback--bad', text: `⚠ Cảnh báo QC: ${alert.name || alert.uid}` }));
    }
    root.appendChild(
      el('button', {
        type: 'button',
        class: 'leo-btn is-focused',
        tabindex: '-1',
        'data-role': 'next',
        text: round >= totalRounds ? 'Xem kết quả (Enter)' : 'Câu tiếp theo (Enter)',
        onClick: nextQuestion,
      }),
    );
  }

  /** Xử lý hành động phím/cảm ứng (chỉ gọi khi focus không nằm trong ô nhập). Trả true nếu đã xử lý. */
  function onAction(action) {
    if (stage === 'question') {
      if (action === 'confirm') {
        submit();
        return true;
      }
      if (action === 'cancel') {
        close();
        return true;
      }
      return false;
    }
    if (stage === 'result') {
      if (action === 'confirm') {
        nextQuestion();
        return true;
      }
      if (action === 'cancel') {
        renderSummary();
        return true;
      }
      return false;
    }
    if (stage === 'summary' && (action === 'confirm' || action === 'cancel')) {
      close();
      return true;
    }
    return false;
  }

  nextQuestion();

  return {
    element: root,
    onAction,
    getStage: () => stage,
    destroy() {
      closed = true;
      if (challenge) {
        try {
          ctx.systems.mistakeLog.cancelBlindChallenge(challenge.challengeId);
        } catch (error) {
          /* đã đóng */
        }
        challenge = null;
      }
      root.remove();
    },
  };
}
