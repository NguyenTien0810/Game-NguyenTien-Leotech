# Game-NguyenTien-Leotech

Web game nhập vai học tiếng Trung giao tiếp trong xưởng đồ chơi Transformers – **Nguyễn Tiến · Cty Leotech**.
Chạy được trên PC và điện thoại (iPhone/Android, nằm ngang). Không cần build, chỉ là HTML + ES modules.

## Chạy thử

Phải mở bằng máy chủ web (không mở trực tiếp file `index.html`):

```bash
python3 -m http.server 8080
# mở http://localhost:8080
```

Có thể đưa lên GitHub Pages / Netlify / Cloudflare Pages. `404.html` đã xử lý cả dạng `user.github.io/repo/`.
Kiểm tra SHA-256 ảnh gốc cần `https` hoặc `localhost`.

## Cấu trúc

```
index.html                 khung game (màn mở đầu, chọn mức độ, bản đồ tạm) + openDialogueWithNpc
404.html                   trang không tìm thấy, tự quay về sảnh
assets/
  manifest.json            nguồn sự thật: 21 slot ảnh gốc, xưởng, NPC, luật tim, âm thanh
  original/                ẢNH GỐC – khóa cứng, chỉ đọc
  extra/
    sprites/<xưởng>/       sprite NPC tách riêng  <npcId>.png
    qc-cards/<xưởng>/      thẻ QC                 <npcId>.png
  data/<xưởng>.json        từ vựng / mẫu câu / hội thoại của xưởng (tuỳ chọn, nạp lazy)
src/core/
  storage.js               localStorage an toàn: tên, mức độ, tiến độ, tim
  assetLoader.js           manifest, khóa ảnh gốc, lazy-load theo xưởng
  audio.js                 phát âm zh-CN: thường 1.0x và ốc sên 0.65x
```

## Khóa cứng 21 ảnh gốc

- `manifest.json` bắt buộc đúng **21** slot trong `originals`; thiếu/thừa → game không khởi động.
- Mỗi ảnh đã gán có `sha256`. `assetLoader` kiểm hash **trước khi hiển thị**; lệch hash → `OriginalTamperedError`, ảnh không được dùng.
- Ảnh gốc chỉ lấy qua `loadOriginal(id)`. Không có hàm ghi/ghi đè, và `loadExtraImage()` từ chối mọi đường dẫn trong `assets/original/` (ảnh gốc không bao giờ bị dùng làm sprite).
- Thư mục `assets/extra/` tách riêng; ảnh bổ sung chỉ được nạp từ đây.
- `verifyOriginals()` chạy lúc rảnh và báo ảnh nào `ok / pending / missing / tampered`.

Trạng thái hiện tại:

| Slot | Ảnh | Trạng thái |
|---|---|---|
| 01-mo-dau | Màn hình mở đầu | locked |
| 02-chon-muc-do | Chọn mức độ chơi | locked |
| 03-ban-do | Bản đồ công ty | **pending** – chờ file |
| 04-roster-ep-nhua | Cán bộ xưởng Ép Nhựa | locked |
| 05-roster-phun-son-in | Cán bộ xưởng Phun Sơn – In | locked |
| 06-roster-lap-rap-dong-goi | Cán bộ xưởng Lắp Ráp – Đóng Gói | locked |
| 07…21-chua-gan | Dự trữ | **pending** – 15 slot chờ gán |

**Thêm một ảnh gốc mới:** chép file vào `assets/original/`, tính hash
(`sha256sum assets/original/<file>.png`), rồi sửa đúng slot trong `manifest.json`:
đổi `id`/`role`/`note`, điền `file` + `sha256`, đặt `status` là `"locked"`. Không đổi số lượng slot (luôn 21).
Sau khi khóa, **không sửa/đè file** – muốn thay ảnh phải đổi cả hash có chủ đích.

Lưu ý: khóa trong trình duyệt chỉ chặn nhầm lẫn và phát hiện file bị đổi, không chống được người tự sửa mã nguồn.
Muốn chặt hơn, bật bảo vệ nhánh / CODEOWNERS cho `assets/original/` và `assets/manifest.json` trên GitHub.

## Lazy-load theo xưởng

- Lúc khởi động chỉ nạp nhóm `core`: mở đầu, chọn mức độ, bản đồ.
- Vào xưởng mới nạp gói của xưởng: ảnh roster gốc + sprite NPC + thẻ QC + `assets/data/<xưởng>.json`.
- Tối đa `lazy.maxResidentWorkshops` (mặc định 2) xưởng nằm trong bộ nhớ; xưởng dùng lâu nhất sẽ được giải phóng (quan trọng với iPhone).
- Gọi `loadWorkshop(id)` nhiều lần dùng chung một lần nạp; có `onProgress` để vẽ thanh tiến độ.
- `prefetchWorkshop(id)` nạp trước lúc rảnh (tự bỏ qua khi bật tiết kiệm dữ liệu).
- Sprite/thẻ QC chưa có file → `null`, game vẽ placeholder (không lỗi).
- Phun Sơn và In dùng chung roster `05`, Lắp Ráp và Đóng Gói dùng chung roster `06`: ảnh chỉ bị giải phóng khi không xưởng nào đang cần.

## NPC

Mỗi xưởng có danh sách NPC riêng trong `manifest.json` (49 NPC, đọc từ 3 ảnh roster).
`npcId` chỉ duy nhất **trong một xưởng** – ví dụ `a-thai` có ở Ép Nhựa và Phun Sơn, `c-trang` có ở Lắp Ráp và Đóng Gói – nên luôn đi kèm `workshopId`.

Đường dẫn quy ước:
`assets/extra/sprites/<workshopId>/<npcId>.png` và `assets/extra/qc-cards/<workshopId>/<npcId>.png`.

## Hội thoại

```js
await openDialogueWithNpc('ep-nhua', 'a-beo');   // → true / false
```

Kiểm tra id theo manifest, tự lazy-load xưởng, rồi phát sự kiện:

```js
document.addEventListener('leotech:dialogue-open', (e) => {
  const { workshop, npc, bundle, sprite, qcCard, player } = e.detail;
  // vẽ hội thoại: Hán tự + Pinyin + nghĩa Việt, dùng player.name
});
```

Workshop id: `ep-nhua`, `phun-son`, `in`, `lap-rap`, `dong-goi`.

## Âm thanh (zh-CN)

```js
import { speakNormal, speakSlow, toggleMuted } from './src/core/audio.js';
speakNormal('你好');   // 1.0x
speakSlow('你好');     // 0.65x
```

Dùng giọng có sẵn của máy (Web Speech API). Trên iPhone cần có giọng tiếng Trung:
Cài đặt › Trợ năng › Nội dung được đọc › Giọng nói › Tiếng Trung. iOS chỉ đọc sau khi người chơi chạm màn hình
(nút OK ở màn mở đầu đã gọi `audio.unlock()`).

## Tiến độ và tim

`storage.js` lưu vào `localStorage` (khóa `leotech-nguyentien:v1`); nếu bị chặn thì giữ trong bộ nhớ tạm.
Mỗi 15 từ vựng hoặc 15 mẫu câu của một xưởng = +1 tim; tim cộng dồn mọi xưởng.
`markLearned(workshopId, 'vocab' | 'phrases', itemId)` trả về `{ added, heartsGained, hearts }`.

## Việc tiếp theo

1. Gửi ảnh bản đồ (và các ảnh gốc còn lại) để gán vào slot và khóa hash.
2. Tách sprite NPC từ 3 ảnh roster vào `assets/extra/sprites/<xưởng>/`.
3. Soạn `assets/data/<xưởng>.json` (25–30 từ vựng + 15–20 mẫu câu mỗi xưởng).
4. Thay khung bản đồ tạm bằng màn bản đồ thật, nối nút ↑↓←→ và nút tròn vào xưởng.
