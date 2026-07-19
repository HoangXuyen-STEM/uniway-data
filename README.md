# uniway-data

Nguồn sự thật duy nhất về ID ngành (`major_catalog.json`) dùng chung giữa
`uniway-nghe` và `uniway-truong`. Theo `UNIWAY_SHARED_DATA_CONTRACT_V1.md` mục 1.

## Nội dung

- `major_catalog.json` — danh mục 31 record (30 ngành + `nganh-khac`), schema mục 1.2.
- `scripts/gen-ids.mjs` — sinh `major_ids.md` từ `major_catalog.json`.
- `major_ids.md` — **sinh tự động**, không sửa tay.

## Quy trình thêm/sửa ngành

1. Mở pull request sửa `major_catalog.json` (không sửa `major_ids.md` trực tiếp).
2. PO duyệt merge.
3. Chạy `node scripts/gen-ids.mjs` để cập nhật `major_ids.md`.
4. Hai site (`uniway-nghe`, `uniway-truong`) copy `major_catalog.json` mới vào `src/data/`.
5. Chạy `npm run check-catalog` ở cả hai site — phải PASS trước khi deploy.
6. Chỉ sau khi check-catalog PASS mới được nhập dữ liệu tham chiếu ID mới đó.

## Quy tắc `id`

- Khớp regex `^[a-z0-9]+(-[a-z0-9]+)*$`.
- Không bao giờ xoá/đổi ID đã cấp — ngừng dùng thì đặt `trang_thai: "retired"`.
