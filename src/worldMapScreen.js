/**
 * worldMapScreen.js
 * Màn hình Bản đồ tổng thể: 5 xưởng (ep, son, in, lap, goi) nối theo dây chuyền cùng hai khu Vườn Rau và Căng Tin,
 * di chuyển bằng WASD/phím mũi tên hoặc nút cảm ứng, Enter để vào, E để đổi cấp độ. Mỗi xưởng hiện số NPC, số mục sai
 * chưa khắc phục và cảnh báo QC; Vườn Rau hiện số luống đang trồng/chín; Căng Tin hiện số lượt phục vụ.
 * Danh sách cảnh báo QC đang bật nằm ở bảng bên dưới (bấm × để bỏ qua).
 */

import { createFocus, createImageSlot, el, clear } from './uiKit.js';
import { injectAreaStyles } from './areas/areasStyle.js';
import { createHud } from './hud.js';
import { listWorkshopNpcs } from './dialogueData.js';

export function createWorldMapScreen(ctx) {
  let focus = null;
  let hud = null;
  let alive = true;
  const unsubscribers = [];

  function mount(container) {
    injectAreaStyles();
    const workshops = ctx.config.WORKSHOPS;
    const areas = ctx.config.AREAS || [];
    const entries = [...workshops, ...areas];
    hud = createHud(ctx);

    const route = ctx.config.MAP_CONFIG.ROUTE.filter((id) => workshops.some((workshop) => workshop.id === id));
    const positions = entries.map((entry) => ({ x: entry.map.x, y: entry.map.y }));
    const byId = new Map(workshops.map((workshop, index) => [workshop.id, index]));

    const lines = route.slice(1).map((id, index) => {
      const from = positions[byId.get(route[index])];
      const to = positions[byId.get(id)];
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', String(from.x));
      line.setAttribute('y1', String(from.y));
      line.setAttribute('x2', String(to.x));
      line.setAttribute('y2', String(to.y));
      return line;
    });
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'leo-map__lines');
    svg.setAttribute('viewBox', '0 0 100 100');
    svg.setAttribute('preserveAspectRatio', 'none');
    svg.setAttribute('aria-hidden', 'true');
    lines.forEach((line) => svg.appendChild(line));

    const statsByEntry = new Map();
    const nodes = entries.map((entry, index) => {
      const isArea = index >= workshops.length;
      const stats = el('div', { class: 'leo-node__stats', 'data-role': 'stats' });
      statsByEntry.set(entry.id, stats);
      const slot = isArea ? ctx.config.SLOT_NAMES.area(entry.id) : ctx.config.SLOT_NAMES.workshop(entry.id);
      return el(
        'div',
        {
          class: `leo-card leo-node${isArea ? ' leo-node--area' : ''}`,
          role: 'button',
          tabindex: '-1',
          'data-workshop': isArea ? null : entry.id,
          'data-area': isArea ? entry.id : null,
          style: { left: `${entry.map.x}%`, top: `${entry.map.y}%` },
        },
        [createImageSlot(ctx.assets.get(slot), { alt: entry.name }), el('div', { class: 'leo-node__name', text: entry.name }), stats],
      );
    });

    const map = el('div', { class: 'leo-map', role: 'group', 'aria-label': 'Bản đồ các xưởng' }, [
      createImageSlot(ctx.assets.get(ctx.config.SLOT_NAMES.mapBackground), { alt: 'Nền bản đồ', className: 'leo-map__bg' }),
      svg,
      ...nodes,
    ]);

    const detail = el('div', { class: 'leo-card', 'data-role': 'detail' });
    const alertList = el('div', { class: 'leo-card leo-col', 'data-role': 'alerts' });

    function areaStatsText(areaId) {
      if (areaId === 'garden' && ctx.garden) {
        const stats = ctx.garden.getStats();
        return { text: `${stats.planted}/${stats.beds} luống · ${stats.ripe} chín`, data: { planted: String(stats.planted), ripe: String(stats.ripe) } };
      }
      if (areaId === 'canteen' && ctx.canteen) {
        const totals = ctx.canteen.getTotals();
        return { text: `${ctx.canteen.tables().length} bàn · ${totals.served} lượt phục vụ`, data: { served: String(totals.served) } };
      }
      return { text: '', data: {} };
    }

    function refreshStats() {
      const unresolved = ctx.systems.mistakeLog.getMistakes({ unresolvedOnly: true });
      const alerts = ctx.systems.qcAlert.getActiveAlerts();
      for (const workshop of workshops) {
        const prefix = `${workshop.id}_`;
        const npcCount = listWorkshopNpcs(workshop.id).length;
        const wrongCount = unresolved.filter((entry) => typeof entry.uid === 'string' && entry.uid.startsWith(prefix)).length;
        const alertCount = alerts.filter((alert) => alert.uid.startsWith(prefix)).length;
        const holder = statsByEntry.get(workshop.id);
        holder.textContent = `${npcCount} NPC · ${wrongCount} mục sai${alertCount > 0 ? ` · ⚠ ${alertCount}` : ''}`;
        holder.dataset.npcs = String(npcCount);
        holder.dataset.wrong = String(wrongCount);
        holder.dataset.alerts = String(alertCount);
      }
      for (const area of areas) {
        const holder = statsByEntry.get(area.id);
        const info = areaStatsText(area.id);
        holder.textContent = info.text;
        Object.assign(holder.dataset, info.data);
      }
    }

    function renderAlerts() {
      clear(alertList);
      const alerts = ctx.systems.qcAlert.getActiveAlerts();
      alertList.appendChild(el('div', { class: 'leo-profile__name', text: `Cảnh báo QC (${alerts.length})` }));
      if (alerts.length === 0) {
        alertList.appendChild(el('div', { class: 'leo-muted', text: 'Không có cảnh báo.' }));
        return;
      }
      for (const alert of alerts) {
        const reasons = alert.reasons
          .map((reason) => (reason === 'LOW_TRUST' ? `trust thấp (${alert.trust})` : `sai liên tiếp (${alert.streak})`))
          .join(' + ');
        alertList.appendChild(
          el('div', { class: 'leo-row', 'data-uid': alert.uid, style: { justifyContent: 'space-between' } }, [
            el('span', { class: 'leo-feedback--bad', text: `⚠ ${alert.name || alert.uid} · ${reasons}` }),
            el('button', {
              type: 'button',
              class: 'leo-btn',
              tabindex: '-1',
              'aria-label': `Bỏ qua cảnh báo ${alert.uid}`,
              text: '×',
              onClick: () => ctx.systems.qcAlert.dismiss(alert.uid),
            }),
          ]),
        );
      }
    }

    function renderDetail(index) {
      const entry = entries[index];
      clear(detail);
      detail.dataset.workshop = index < workshops.length ? entry.id : '';
      detail.dataset.area = index >= workshops.length ? entry.id : '';
      detail.appendChild(el('div', { class: 'leo-h2', text: entry.name }));
      detail.appendChild(el('div', { class: 'leo-muted', text: entry.description || '' }));
      detail.appendChild(el('div', { text: 'Enter: vào · E: đổi cấp độ · T: bắt đầu/tạm dừng ca' }));
    }

    container.appendChild(hud.element);
    container.appendChild(map);
    container.appendChild(
      el('div', { class: 'leo-row' }, [
        el('div', { class: 'leo-grow', style: { minWidth: '220px' } }, [detail]),
        el('div', { class: 'leo-grow', style: { minWidth: '220px' } }, [alertList]),
      ]),
    );

    focus = createFocus({
      items: nodes,
      positions,
      initial: Math.max(0, workshops.findIndex((workshop) => workshop.id === ctx.profile.getState().lastWorkshopId)),
      onFocus: renderDetail,
      onActivate: (index) => {
        if (!alive) {
          return;
        }
        if (index < workshops.length) {
          ctx.navigate('workshop', { workshopId: workshops[index].id });
        } else {
          ctx.navigate(entries[index].screen);
        }
      },
    });

    refreshStats();
    renderAlerts();
    for (const name of ['raise', 'update', 'resolve', 'dismiss']) {
      unsubscribers.push(
        ctx.systems.qcAlert.on(name, () => {
          if (alive) {
            refreshStats();
            renderAlerts();
          }
        }),
      );
    }
    unsubscribers.push(ctx.systems.mistakeLog.on('change', () => alive && refreshStats()));
  }

  function onAction(action) {
    if (!focus) {
      return false;
    }
    if (['up', 'down', 'left', 'right'].includes(action)) {
      focus.move(action);
      return true;
    }
    if (action === 'confirm') {
      focus.activate();
      return true;
    }
    if (action === 'interact') {
      ctx.navigate('levelSelect', { returnTo: true });
      return true;
    }
    if (action === 'cancel') {
      ctx.navigate('intro');
      return true;
    }
    return false;
  }

  function unmount() {
    alive = false;
    for (const unsubscribe of unsubscribers.splice(0)) {
      unsubscribe();
    }
    if (hud) {
      hud.destroy();
      hud = null;
    }
    if (focus) {
      focus.destroy();
      focus = null;
    }
  }

  return { id: 'worldMap', mount, unmount, onAction };
}
