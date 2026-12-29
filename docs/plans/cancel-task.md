# Plan TDD: hủy việc Todo

Bản nền là tag `V1` tại commit `e750b0d`. Dự án có 28 test xanh trước khi thay đổi. Dùng `test/helpers.js` để tạo thư mục dữ liệu tạm; tệp theo dõi trong `data/` chỉ đọc. Chốt tiêu chí trong [đặc tả](../specs/cancel-task.md) trước khi viết test.

| Task | Test cần viết | Cách kiểm và điểm dừng |
|---|---|---|
| 1. Thêm thao tác hủy và các đường từ chối | `test/cancel-task.test.js` gọi API cho C1–C4 và kiểm việc đã hủy không thể hoàn thành ở C6. Đọc lại tệp JSON qua helper sau yêu cầu để kiểm giữ lịch sử và ghi đúng một lần. | Đỏ khi API chưa có route hoặc chưa chặn trạng thái. Lưu `docs/evidence/red-1.txt` rồi commit test. Sau sửa, chạy toàn bộ test và so diff `test/` với commit đỏ. |
| 2. Giữ báo cáo nhất quán và đưa thao tác lên web | `test/cancelled-task-views.test.js` kiểm C5–C6 với việc từ V1 và việc có `cancelled: true`. Kiểm HTTP cho trang chủ và tài nguyên cần để chạy trình duyệt. | Lưu `red-2.txt`, commit test, nối dữ liệu và web, chạy lại lưu `green-2.txt`. Bấm C1–C6 trên UI với dữ liệu tạm và điền bảng nghiệm thu. |

Mỗi vòng xanh chỉ sửa code và tài liệu liên quan. Kiểm `git diff -- test/` rỗng trước commit `feat:`. Sau hai vòng, tạm bỏ điều kiện từ chối hủy việc hoàn thành, lưu kết quả mutation và hoàn tác đúng tệp bằng `git restore`.

## Phát hành

- Chạy `npm test`, `npm run check` và `npm run build`. V1 là Node.js thuần và chưa có script build. Bản mới thêm script kiểm cú pháp và đóng gói web tĩnh; không thêm gói npm.
- Điền `CHANGELOG.md`, `docs/deploy.md`, `docs/delegation-log.md` và bảng `docs/evidence/verification.md`. Khi chạy thử hoặc triển khai, ghi vào bản sao dữ liệu đang có.
- Sau khi xác định repo nộp và nơi triển khai, kiểm tra HTTPS và đặt tag `v0.2` trên commit phát hành. Nếu không có dịch vụ chạy Node.js, quay luồng thực tế từ `npm start` với dữ liệu mẫu và ghi rõ lý do trong README.
