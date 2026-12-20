/**
 * areasStyle.js
 * Style bổ sung cho Vườn Rau, Căng Tin và hai điểm khu vực trên bản đồ. Dùng lại các biến viền sáng trắng
 * (--leo-line, --leo-glow...) của uiKit.js; chèn một lần duy nhất, không sửa uiKit.js.
 */

export const AREAS_STYLE_ID = 'leo-areas-style';

export const AREAS_STYLE_TEXT = `
.leo-node--area{width:min(140px,28vw);padding:8px}
.leo-node--area .leo-slot{width:36px;height:36px}
.leo-garden-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.leo-bed{display:flex;flex-direction:column;gap:6px;align-items:center;text-align:center;min-height:190px;cursor:pointer}
.leo-bed__label{font-weight:700;letter-spacing:.06em}
.leo-bed__glyph{font-size:46px;line-height:1.1;filter:drop-shadow(0 0 6px rgba(255,255,255,.55))}
.leo-bed[data-stage="4"]{border-color:var(--leo-ok)}
.leo-bed .leo-bar{width:80%}
.leo-seed-list{display:flex;flex-direction:column;gap:8px}
.leo-seed{justify-content:space-between;width:100%;text-align:left}
.leo-table-card[data-empty="true"]{border-style:dashed}
`;

export function injectAreaStyles() {
  const doc = globalThis.document;
  if (!doc || doc.getElementById(AREAS_STYLE_ID)) {
    return;
  }
  const style = doc.createElement('style');
  style.id = AREAS_STYLE_ID;
  style.textContent = AREAS_STYLE_TEXT;
  (doc.head || doc.documentElement).appendChild(style);
}
