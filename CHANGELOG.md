# Changelog

## v0.2 · Hủy việc Todo

- Thêm thao tác hủy việc đang mở và giữ bản ghi trong danh sách. API trả `409 TASK_STATE_CONFLICT` khi hủy việc đã hoàn thành hoặc đã hủy.
- Lọc việc đang mở, báo cáo tuần và số việc của thành viên bỏ qua việc đã hủy.
- Thêm giao diện để xem, tìm, lọc, tạo, hoàn thành hoặc hủy việc.
- Giữ tương thích với dữ liệu JSON từ tag `V1`. Dữ liệu cũ không cần bổ sung trường mới. Chỉ bản ghi được hủy có `cancelled: true`.

Kiểm thử bản phát hành gồm 37 test và hai vòng TDD. Xem [bảng kiểm](docs/evidence/verification.md) để đối chiếu kết quả và thao tác Chrome.
