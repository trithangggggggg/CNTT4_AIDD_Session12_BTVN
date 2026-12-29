# Todo nhóm · Bản 0.2

**Bản chạy trực tuyến:** [Todo v0.2 trên Render](https://cntt2-aidd-session12-btvn.onrender.com/)

Bản này lấy tag [`V1` của Bài 8](https://github.com/mtrangcp/CNTT2_AIDD_Session12_Ex8/tree/V1) làm nền. Có thể hủy một việc đang mở và tra lại bản ghi đã hủy. Việc đã hoàn thành hoặc đã hủy sẽ bị máy chủ từ chối khi bấm hủy.

## Chạy và kiểm tra

Cần Node.js 22 trở lên. Dự án không dùng gói npm bên ngoài.

```sh
npm test
npm run check
npm run build
```

Để mở giao diện với bản sao dữ liệu, xem [cách chạy thử và triển khai](docs/deploy.md).

- [Tiêu chí nghiệm thu](docs/specs/cancel-task.md) và [plan hai vòng TDD](docs/plans/cancel-task.md)
- [Bảng kiểm và ảnh Chrome](docs/evidence/verification.md)
- [Nhật ký giao việc](docs/delegation-log.md) và [ghi chú phát hành](CHANGELOG.md)
