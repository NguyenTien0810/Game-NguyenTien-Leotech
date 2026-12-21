/**
 * hud.js
 * Thanh trạng thái trên cùng của các màn hình trong game: hồ sơ (avatar/huy hiệu/tên), đồng hồ ca (480s),
 * tim, combo, số cảnh báo QC và nút bắt đầu / tạm dừng / tiếp tục ca. Tự cập nhật theo sự kiện của
 * createGameSystems (shiftClock, combo, mistakeLog, qcAlert) và tự gỡ đăng ký khi destroy().
 */

import { SHIFT_STATUS } from '../systems/index.js';
import { clear, createProfileHeader, el } from './uiKit.js';

function shiftButtonLabel(status) {
  if (status === SHIFT_STATUS.RUNNING) {
    return 'Tạm dừng ca';
  }
  if (status === SHIFT_STATUS.PAUSED) {
    return 'Tiếp tục ca';
  }
  return 'Bắt đầu ca';
}

/**
 * @param {object} ctx ngữ cảnh màn hình (systems, profile, assets, toggleShift, navigate, toast)
 * @param {{showProfile?: boolean, profileClickable?: boolean}} [options]
 */
export function createHud(ctx, { showProfile = true, profileClickable = true } = {}) {
  const { systems } = ctx;
  const unsubscribers = [];

  const profileHeader = showProfile
    ? createProfileHeader(ctx, profileClickable ? { onClick: () => ctx.navigate('levelSelect', { returnTo: true }) } : {})
    : null;

  const clockChip = el('span', { class: 'leo-chip', 'data-role': 'clock' });
  const shiftButton = el('button', { type: 'button', class: 'leo-btn', tabindex: '-1', 'data-role': 'shift', onClick: () => ctx.toggleShift() });
  const heartsChip = el('span', { class: 'leo-chip', 'data-role': 'hearts' });
  const comboChip = el('span', { class: 'leo-chip', 'data-role': 'combo' });
  const qcChip = el('span', { class: 'leo-chip', 'data-role': 'qc' });

  const root = el('div', { class: 'leo-hud', role: 'region', 'aria-label': 'Trạng thái' }, [
    el('div', { class: 'leo-hud__group' }, [profileHeader ? profileHeader.element : null]),
    el('div', { class: 'leo-hud__group' }, [clockChip, shiftButton, heartsChip, comboChip, qcChip]),
  ]);

  function renderClock() {
    const snapshot = systems.shiftClock.getState();
    clear(clockChip);
    clockChip.appendChild(document.createTextNode(`⏱ ${snapshot.display}`));
    clockChip.dataset.status = snapshot.status;
    clockChip.classList.toggle('leo-chip--danger', snapshot.status === SHIFT_STATUS.RUNNING && snapshot.remainingSec <= 30);
    clockChip.classList.toggle(
      'leo-chip--warn',
      snapshot.status === SHIFT_STATUS.RUNNING && snapshot.remainingSec > 30 && snapshot.remainingSec <= 120,
    );
    shiftButton.textContent = shiftButtonLabel(snapshot.status);
  }

  function renderHearts() {
    const state = systems.mistakeLog.getState();
    heartsChip.textContent = `♥ ${state.hearts} · mục mới ${state.progress.towardNextHeart}/${state.progress.perHeart}`;
  }

  function renderCombo() {
    const combo = systems.combo.getState();
    comboChip.textContent = `Combo ${combo.count} · x${combo.multiplier}`;
  }

  function renderQc() {
    const alerts = systems.qcAlert.getActiveAlerts();
    qcChip.textContent = alerts.length > 0 ? `QC ⚠ ${alerts.length}` : 'QC ✓';
    qcChip.classList.toggle('leo-chip--alert', alerts.length > 0);
    qcChip.dataset.count = String(alerts.length);
  }

  function renderAll() {
    renderClock();
    renderHearts();
    renderCombo();
    renderQc();
  }

  for (const eventName of ['start', 'tick', 'pause', 'resume', 'end', 'reset']) {
    unsubscribers.push(systems.shiftClock.on(eventName, renderClock));
  }
  unsubscribers.push(
    systems.shiftClock.on('warning', (event) => ctx.toast(`Còn ${event.thresholdSec} giây trong ca!`, { tone: 'warn' })),
  );
  unsubscribers.push(systems.shiftClock.on('end', () => ctx.toast('Hết ca làm việc!', { tone: 'bad' })));
  unsubscribers.push(systems.combo.on('change', renderCombo));
  unsubscribers.push(systems.mistakeLog.on('change', renderHearts));
  unsubscribers.push(systems.mistakeLog.on('heart', (event) => ctx.toast(`+${event.gained} tim!`, { tone: 'ok' })));
  for (const eventName of ['raise', 'update', 'resolve', 'dismiss']) {
    unsubscribers.push(systems.qcAlert.on(eventName, renderQc));
  }
  unsubscribers.push(
    systems.qcAlert.on('raise', (alert) => ctx.toast(`Cảnh báo QC: ${alert.name || alert.uid}`, { tone: 'bad' })),
  );

  renderAll();

  return {
    element: root,
    refresh: renderAll,
    destroy() {
      for (const unsubscribe of unsubscribers.splice(0)) {
        unsubscribe();
      }
      if (profileHeader) {
        profileHeader.destroy();
      }
      root.remove();
    },
  };
}
