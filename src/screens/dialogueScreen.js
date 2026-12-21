/**
 * dialogueScreen.js
 * Màn hình Hội thoại với một NPC. params: { workshopId, uid } (uid khớp src/data/npcs.js).
 * Lời thoại đọc từ src/data/dialog_<workshopId>.js. Enter để sang dòng tiếp theo. Dòng có lựa chọn kèm đáp án đúng
 * được chấm qua systems.submitAnswer (combo, trust, nhật ký lỗi, cảnh báo QC). Hết lượt thoại thì BẬT thử thách
 * mù nghĩa (chế độ "check"); xong thì quay lại xưởng.
 */

import { createBlindChallengePanel } from './blindChallengePanel.js';
import { loadDialogModule, npcDisplayName, resolveDialog, extractVocabulary } from './dialogueData.js';
import { createHud } from './hud.js';
import { clear, createBar, createFocus, createImageSlot, el } from './uiKit.js';

export function createDialogueScreen(ctx) {
  let alive = true;
  let hud = null;
  let state = 'loading';
  let lineIndex = 0;
  let lines = [];
  let vocabulary = [];
  let panel = null;
  let choiceFocus = null;
  let box = null;
  let portrait = null;
  let params = null;
  let npcName = '';
  const unsubscribers = [];
  const outcome = { answered: 0, correct: 0, challenge: null };

  function setState(next) {
    state = next;
    if (box) {
      box.dataset.state = next;
    }
  }

  function destroyChoiceFocus() {
    if (choiceFocus) {
      choiceFocus.destroy();
      choiceFocus = null;
    }
  }

  function leave() {
    if (!ctx.goBack()) {
      ctx.navigate('workshop', { workshopId: params.workshopId });
    }
  }

  function renderTrust() {
    const holder = portrait.querySelector('[data-role="trust"]');
    if (!holder) {
      return;
    }
    const value = ctx.systems.trust.getTrust(params.uid);
    clear(holder);
    holder.dataset.trust = String(value);
    holder.appendChild(el('div', { class: 'leo-muted', text: `Trust ${value}/100` }));
    holder.appendChild(createBar(value));
  }

  function renderLoading() {
    setState('loading');
    clear(box);
    box.appendChild(el('div', { class: 'leo-muted', text: 'Đang tải hội thoại…' }));
  }

  function renderMessage(title, message, buttons) {
    destroyChoiceFocus();
    clear(box);
    box.appendChild(el('div', { class: 'leo-dialogue__speaker', text: title }));
    box.appendChild(el('div', { class: 'leo-dialogue__text', 'data-role': 'text', text: message }));
    const nodes = buttons.map((entry) =>
      el('button', { type: 'button', class: 'leo-btn', tabindex: '-1', 'data-role': entry.role, text: entry.label }),
    );
    box.appendChild(el('div', { class: 'leo-row' }, nodes));
    choiceFocus = createFocus({
      items: nodes,
      columns: nodes.length,
      onActivate: (index) => alive && buttons[index].handler(),
    });
  }

  function renderLine() {
    destroyChoiceFocus();
    const line = lines[lineIndex];
    setState(line.choices.length > 0 ? 'choices' : 'lines');
    clear(box);
    box.appendChild(
      el('div', { class: 'leo-row', style: { justifyContent: 'space-between' } }, [
        el('div', { class: 'leo-dialogue__speaker', 'data-role': 'speaker', text: line.speaker }),
        el('span', { class: 'leo-muted', text: `${lineIndex + 1}/${lines.length}` }),
      ]),
    );
    if (line.text) {
      box.appendChild(el('div', { class: 'leo-dialogue__text', 'data-role': 'text', text: line.text }));
    }
    if (line.choices.length > 0) {
      const buttons = line.choices.map((choice, index) =>
        el('button', { type: 'button', class: 'leo-btn', tabindex: '-1', 'data-role': 'choice', 'data-index': String(index), text: choice.text }),
      );
      box.appendChild(el('div', { class: 'leo-choice-list', role: 'listbox' }, buttons));
      choiceFocus = createFocus({
        items: buttons,
        columns: 1,
        onActivate: (index) => alive && chooseOption(line, index),
      });
    } else {
      box.appendChild(el('div', { class: 'leo-muted', text: 'Enter để tiếp tục' }));
    }
  }

  function chooseOption(line, index) {
    const choice = line.choices[index];
    if (!choice) {
      return;
    }
    if (!line.graded) {
      advance();
      return;
    }
    const correctChoice = line.choices.find((entry) => entry.correct);
    const itemId = choice.itemId || (correctChoice && correctChoice.itemId) || line.itemId || `${params.uid}:${lineIndex}`;
    let result;
    try {
      result = ctx.systems.submitAnswer({
        uid: params.uid,
        itemId,
        correct: choice.correct === true,
        mode: 'check',
        prompt: line.text || null,
        expected: correctChoice ? correctChoice.text : undefined,
        given: choice.text,
        basePoints: ctx.config.CHALLENGE_CONFIG.BASE_POINTS,
      });
    } catch (error) {
      if (error && error.code === 'SHIFT_NOT_RUNNING') {
        ctx.toast('Hãy bắt đầu ca (phím T) rồi trả lời.', { tone: 'warn' });
      } else {
        ctx.toast(`Lỗi chấm đáp án: ${error.message}`, { tone: 'bad', ms: 4200 });
      }
      return;
    }
    outcome.answered += 1;
    if (result.correct) {
      outcome.correct += 1;
    }
    renderFeedback(line, choice, correctChoice, result);
  }

  function renderFeedback(line, choice, correctChoice, result) {
    destroyChoiceFocus();
    setState('feedback');
    clear(box);
    const extras = [`Combo ${result.combo.count} · x${result.combo.multiplier}`, `Trust ${result.trust.before} → ${result.trust.after}`];
    if (result.scoreAwarded > 0) {
      extras.push(`+${result.scoreAwarded} điểm`);
    }
    if (result.mistake.heartsGained > 0) {
      extras.push(`+${result.mistake.heartsGained} tim!`);
    }
    box.appendChild(
      el('div', {
        class: `leo-dialogue__speaker ${result.correct ? 'leo-feedback--ok' : 'leo-feedback--bad'}`,
        'data-role': 'verdict',
        text: result.correct ? 'Chính xác!' : 'Chưa đúng',
      }),
    );
    box.appendChild(el('div', { class: 'leo-dialogue__text', text: `Bạn chọn: ${choice.text}` }));
    if (!result.correct && correctChoice) {
      box.appendChild(el('div', { 'data-role': 'expected', text: `Đáp án đúng: ${correctChoice.text}` }));
    }
    box.appendChild(el('div', { class: 'leo-muted', text: extras.join(' · ') }));
    box.appendChild(el('div', { class: 'leo-muted', text: 'Enter để tiếp tục' }));
  }

  function advance() {
    if (lineIndex < lines.length - 1) {
      lineIndex += 1;
      renderLine();
    } else {
      startFinalChallenge();
    }
  }

  function startFinalChallenge() {
    destroyChoiceFocus();
    if (vocabulary.length === 0) {
      finish('Hết lượt hội thoại. Xưởng này chưa có từ vựng để thử thách mù nghĩa.');
      return;
    }
    setState('challenge');
    clear(box);
    panel = createBlindChallengePanel(ctx, {
      uid: params.uid,
      items: vocabulary,
      mode: 'check',
      rounds: ctx.config.CHALLENGE_CONFIG.DIALOGUE_ROUNDS,
      onClose: (summary) => {
        outcome.challenge = summary;
        const finished = panel;
        panel = null;
        if (finished) {
          finished.destroy();
        }
        if (alive) {
          finish('Hết lượt hội thoại.');
        }
      },
    });
    box.appendChild(panel.element);
  }

  function finish(message) {
    setState('done');
    const detail = [];
    if (outcome.answered > 0) {
      detail.push(`Lựa chọn đúng ${outcome.correct}/${outcome.answered}`);
    }
    if (outcome.challenge) {
      detail.push(`Mù nghĩa đúng ${outcome.challenge.correct}/${outcome.challenge.rounds}`);
    }
    renderMessage(npcName, [message, detail.join(' · ')].filter(Boolean).join('\n'), [
      { role: 'leave', label: 'Quay lại xưởng', handler: leave },
    ]);
  }

  async function mount(container, input = {}) {
    params = { workshopId: input.workshopId, uid: input.uid };
    npcName = npcDisplayName(params.uid);
    hud = createHud(ctx);

    portrait = el('div', { class: 'leo-card leo-dialogue__portrait' }, [
      createImageSlot(ctx.assets.get(ctx.config.SLOT_NAMES.npc(params.uid)), { alt: npcName, className: 'leo-slot--xl' }),
      el('div', { class: 'leo-profile__name', 'data-role': 'npc-name', text: npcName }),
      el('div', { class: 'leo-muted', text: params.uid }),
      el('div', { class: 'leo-col', 'data-role': 'trust', style: { width: '100%', gap: '4px' } }),
    ]);
    box = el('div', { class: 'leo-card leo-dialogue__box', 'data-state': 'loading', 'aria-live': 'polite' });
    container.appendChild(hud.element);
    container.appendChild(el('div', { class: 'leo-dialogue' }, [portrait, box]));
    container.appendChild(el('div', { class: 'leo-row' }, [
      el('button', { type: 'button', class: 'leo-btn', tabindex: '-1', 'data-role': 'back', text: 'Quay lại (Esc)', onClick: () => leave() }),
    ]));
    renderTrust();
    unsubscribers.push(ctx.systems.trust.on('change', (event) => alive && event.uid === params.uid && renderTrust()));
    renderLoading();

    let dialogModule = null;
    try {
      dialogModule = await loadDialogModule(params.workshopId);
    } catch (error) {
      if (!alive) {
        return;
      }
      setState('error');
      renderMessage('Không đọc được hội thoại', error.message, [{ role: 'leave', label: 'Quay lại xưởng', handler: leave }]);
      return;
    }
    if (!alive) {
      return;
    }
    vocabulary = extractVocabulary(dialogModule, params.workshopId);
    const resolved = resolveDialog(dialogModule, params.uid, params.workshopId);
    lines = resolved.lines;
    if (!resolved.found) {
      const buttons = [{ role: 'leave', label: 'Quay lại xưởng', handler: leave }];
      if (vocabulary.length > 0) {
        buttons.unshift({ role: 'challenge', label: 'Thử thách mù nghĩa', handler: startFinalChallenge });
      }
      setState('empty');
      renderMessage(npcName, `Chưa có hội thoại của ${params.uid} trong dialog_${params.workshopId}.js.`, buttons);
      return;
    }
    lineIndex = 0;
    renderLine();
  }

  function onAction(action) {
    if (panel) {
      return panel.onAction(action);
    }
    if (action === 'cancel') {
      leave();
      return true;
    }
    if (state === 'lines' && action === 'confirm') {
      advance();
      return true;
    }
    if (state === 'feedback' && action === 'confirm') {
      advance();
      return true;
    }
    if (choiceFocus) {
      if (['up', 'down', 'left', 'right'].includes(action)) {
        choiceFocus.move(action);
        return true;
      }
      if (action === 'confirm') {
        choiceFocus.activate();
        return true;
      }
    }
    return false;
  }

  function unmount() {
    alive = false;
    for (const unsubscribe of unsubscribers.splice(0)) {
      unsubscribe();
    }
    if (panel) {
      panel.destroy();
      panel = null;
    }
    destroyChoiceFocus();
    if (hud) {
      hud.destroy();
      hud = null;
    }
  }

  return { id: 'dialogue', mount, unmount, onAction };
}
