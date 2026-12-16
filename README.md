# Ôn thi Truyền nhiễm

Web app ôn thi môn Truyền nhiễm: mỗi bài gồm **Bài học** (gộp slide + giáo trình, sơ đồ cơ chế), **80:20**, **Flashcard** và **Trắc nghiệm** vận dụng dạng ca lâm sàng. Không cần cài đặt, không cần thư viện.

## Chạy

- **Trên máy**: mở `index.html` bằng trình duyệt.
- **Trên GitHub Pages**:
  1. Tạo repo mới trên GitHub, tải toàn bộ thư mục này lên (Add file → Upload files).
  2. Settings → Pages → Source: *Deploy from a branch* → Branch `main`, thư mục `/ (root)` → Save.
  3. Sau 1–2 phút, app chạy ở `https://<tên-tài-khoản>.github.io/<tên-repo>/`.

## Cấu trúc

```
index.html          khung trang
assets/style.css    giao diện
assets/app.js       logic (bài học, flashcard, trắc nghiệm, tiến độ)
data/lessons.js     danh sách bài – bài nào có file thì hiện "Đã soạn"
data/bai-12.js      nội dung 1 bài (mỗi bài 1 file, đánh số theo đề cương thi)
tools/check.js      kiểm tra độ dài đáp án trắc nghiệm
```

## Sửa nội dung

Mở `data/bai-XX.js` (sửa ngay trên GitHub bằng nút ✏️). Trong chữ có thể dùng:

| Viết | Hiện thành |
|---|---|
| `**chữ**` | chữ **đậm** |
| `==chữ==` | chữ tô vàng (ý hay thi) |
| `[GT]` | nhãn “GT” – ý bổ sung từ giáo trình |
| `[!]` | nhãn đỏ “!” – slide và giáo trình ghi khác nhau |

Các loại khối trong `phan[].blocks`:

```js
{ t: "list", title: "Tiêu đề", items: ["ý 1", { x: "ý cha", sub: ["ý con"] }] }
{ t: "flow", title: "Cơ chế", steps: [{ h: "Bước 1", d: ["chi tiết"] }, { h: "Bước 2" }], note: "ghi chú" }
{ t: "tree", root: "Gốc", kids: [{ h: "Nhánh", d: ["ý"] }] }
{ t: "table", title: "Bảng", head: ["Cột 1", "Cột 2"], rows: [["a", "b"]] }
{ t: "timeline", items: [{ k: "1883", v: "Koch phân lập VK" }] }
{ t: "note", kind: "key" | "tip" | "warn" | "gt", text: "..." }
```

80:20: `tam2: [{ h: "Tiêu đề", d: ["ý"] }]` · Flashcard: `the: [{ q: "hỏi", a: "đáp" }]`

Trắc nghiệm:

```js
tn: [{
  c: "Ca lâm sàng…",
  q: "Câu hỏi…",
  o: ["đáp án 1", "đáp án 2", "đáp án 3", "đáp án 4"],
  a: 0,              // vị trí đáp án đúng trong o (0–3); app tự trộn khi hiển thị
  g: "Giải thích…"
}]
```

## Thêm bài mới

1. Copy `data/bai-12.js` thành `data/bai-XX.js` (XX = số bài theo đề cương thi), đổi `id`, `so` và nội dung.
2. Trong `data/lessons.js`, thêm `file: "bai-XX.js"` vào dòng của bài đó. Dòng này cũng ghi số câu thi (hieu, vd) theo Test Blue-print.

## Kiểm tra đáp án (cần Node.js)

```
node tools/check.js
```

Báo lỗi nếu 4 đáp án dài lệch nhau quá 20%, hoặc đáp án đúng dài hơn hẳn các đáp án còn lại.

Tiến độ (thẻ đã nhớ, điểm cao nhất) lưu trong trình duyệt của từng máy.
