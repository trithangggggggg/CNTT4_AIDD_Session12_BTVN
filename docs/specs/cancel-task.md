# Hủy việc đã tạo

## Bối cảnh

Bản nền `V1` của todo-api có tạo việc và đánh dấu hoàn thành. Khi đổi ý, người dùng cần hủy một việc đang mở và vẫn tra lại được dữ liệu cũ. Phạm vi là hủy việc Todo từ bản Bài 8, theo bản nền đã được chọn cho bài phát hành.

## Tiêu chí nghiệm thu

| Mã | Ví dụ thao tác | Kết quả |
|---|---|---|
| C1 | Mở việc #2 đang mở, bấm **Hủy việc** rồi xác nhận. Tải lại trang. | API `POST /tasks/2/cancel` trả `200`. Thẻ vẫn có tiêu đề, hạn và người phụ trách cũ, mang nhãn **Đã hủy**. `GET /tasks/2` trả dòng cũ với `cancelled: true`. |
| C2 | Bấm **Hủy việc** trên việc #1 đã hoàn thành. | API trả `409 TASK_STATE_CONFLICT`. Trang báo việc đã hoàn thành, dữ liệu và nhãn **Đã hoàn thành** giữ nguyên. |
| C3 | Bấm **Hủy việc** lần hai ở việc #2 vừa hủy. | API trả `409 TASK_STATE_CONFLICT`. Trang báo việc đã được hủy. Vẫn chỉ có một dòng việc #2. |
| C4 | Hủy việc #999 không có trong danh sách qua trường **Số việc**. | API trả `404 TASK_NOT_FOUND`, trang hiển thị lỗi và không đổi danh sách. Số sai dạng trả `400 INVALID_ID`. |
| C5 | Sau khi hủy, chọn bộ lọc **Đang mở**, rồi trở về **Tất cả**. | Việc đã hủy nằm trong **Tất cả** và có thể tìm theo tiêu đề. Bộ lọc `done=false`, số việc mở theo thành viên và báo cáo tuần bỏ qua việc đã hủy. |
| C6 | Đọc lại dữ liệu có trước khi phát hành, tạo thêm một việc và hoàn thành việc mới. | Việc V1 không có trường `cancelled` vẫn đọc, lọc và sử dụng như trước. API hoàn thành việc đã hủy trả `409 TASK_STATE_CONFLICT`. |

## Giữ dữ liệu

- Dùng trường tùy chọn `cancelled: true` chỉ cho việc đã hủy. Bản ghi V1 không có trường này vẫn mang trạng thái suy ra từ `done`. Việc hủy giữ nguyên ID và mọi trường cũ.
- Danh sách mặc định giữ lịch sử theo thứ tự cũ. `done=false` chỉ lấy việc còn mở. Giữ dạng mảng và định dạng lỗi của V1.
- Giao diện web nhỏ tại `/` dùng cùng API để nghiệm thu; bảng công cụ cũ trong `tools/task-board/` giữ nguyên.

## Ngoài phạm vi

Khôi phục việc đã hủy, xóa vĩnh viễn, phân quyền hoặc di chuyển kho JSON sang hệ quản trị khác.
