# Bảng kiểm bản 0.2

- Link chạy: [Todo v0.2 trên Render](https://cntt2-aidd-session12-btvn.onrender.com/).
- Commit phát hành: đối chiếu bằng tag [`v0.2`](https://github.com/mtrangcp/CNTT2_AIDD_Session12_BTVN/releases/tag/v0.2).
- Bản nền: tag `V1`, commit `e750b0d`, 28/28 test.

## Đỏ rồi xanh

| Task | Test trượt lúc đỏ (tên, lý do) | Kết quả lúc xanh | `git diff` tệp test trống? |
|---|---|---|---|
| 1 | C1–C4 chưa có route hủy, C6 còn hoàn thành được việc đã hủy. 5 lỗi, 28 đạt. `0841173` · [red-1.txt](red-1.txt) | 33/33 · `9d54f1e` · [green-1.txt](green-1.txt) | Có, đối chiếu với `0841173`. |
| 2 | C5 bộ lọc và báo cáo còn tính việc đã hủy. Trang web C1–C6 trả 404. 4 lỗi, 33 đạt. `6a78ab6` · [red-2.txt](red-2.txt) | 37/37 · `8eb7abc` · [green-2.txt](green-2.txt) | Có, đối chiếu với `6a78ab6`. |

## Thử bỏ quy tắc

| Quy tắc tạm bỏ | Test nào trượt | Đã khôi phục? |
|---|---|---|
| Từ chối hủy việc đã hoàn thành. Tạm thay điều kiện `if (task.done)` bằng `if (false)`. | C2. Trả `200` thay vì `409`. [mutation.txt](mutation.txt) | Có, `git restore -- src/routes/tasks.js`. Sau đó [37/37 test](final-tests.txt) và [build](build.txt) đều qua. |

## Thử trên trình duyệt

| Tiêu chí | Ở máy (Chrome, agent thao tác) | Trên mạng |
|---|---|---|
| C1 | Hủy #2 và tải lại trang. Cùng ID, tên, hạn và người phụ trách, nhãn **Đã hủy**. [Ảnh](web-cancelled.jpg) | API: tạo và hủy việc mẫu #7, đọc lại đúng một dòng. |
| C2 | Hủy #1 đã hoàn thành. Báo “Việc đã hoàn thành nên không thể hủy.” [Ảnh](web-completed-refused.jpg) | Chrome hiện lỗi từ chối. [Ảnh trên Render](web-render-refused.jpg) |
| C3 | Hủy #2 lần hai. Báo “Việc đã được hủy.” Chỉ còn một dòng #2. [Ảnh](web-duplicate-refused.jpg) | API: hủy #7 lần hai trả 409. |
| C4 | Thử số 999 và 0. Web báo không có việc hoặc yêu cầu số nguyên dương. [Ảnh 404](web-missing-refused.jpg) | API: số 999 trả 404, số 0 trả 400. |
| C5 | Bộ lọc **Đang mở** hiện #3–#6. **Tất cả** vẫn có #2. Tổng việc mở giảm từ 5 xuống 4. Báo cáo tuần và đếm theo thành viên qua test. [Ảnh bộ lọc](web-open-filter.jpg) | API: việc đã hủy rời bộ lọc mở và số việc mở giảm 1. |
| C6 | Mở sáu dòng V1, thêm và hoàn thành #7. Kiểm đường hoàn thành việc đã hủy qua test API. [Ảnh đầu](web-before.jpg) · [Ảnh sau](web-legacy-and-new.jpg) | API: sáu dòng V1 giữ nguyên và vẫn tạo, hoàn thành được việc mới. |

[Log smoke test HTTPS](render-smoke.txt) chạy trên cùng mã ứng dụng của bản phát hành.

## Dữ liệu từ bản nền

Dữ liệu trình duyệt là bản sao của `data/` tại tag `V1`. Trước khi hủy có sáu dòng gốc. Sau thử có đủ sáu dòng gốc, một việc mới đã hoàn thành và chỉ #2 thêm `cancelled: true`. `git diff V1 -- data` rỗng.

## Cách quay lại bản nền

Sao lưu dữ liệu v0.2, chuyển triển khai về tag `V1` với bản sao dữ liệu trước phát hành. Xem [hướng dẫn triển khai](../deploy.md).
