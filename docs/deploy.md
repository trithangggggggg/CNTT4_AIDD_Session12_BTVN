# Triển khai Todo v0.2

## Chạy thử với dữ liệu V1

Node.js 22 trở lên. Sao chép dữ liệu V1 trước khi thử thao tác có ghi.

```powershell
npm.cmd test
npm.cmd run check
npm.cmd run build
New-Item -ItemType Directory -Force -Path tmp/release-demo | Out-Null
Copy-Item -LiteralPath data/tasks.json,data/members.json -Destination tmp/release-demo
$env:TODO_DATA_DIR = (Resolve-Path tmp/release-demo).Path
$env:TODO_WEB_DIR = (Resolve-Path dist).Path
npm.cmd start
```

Mở `http://localhost:3000/`. Trên macOS hoặc Linux, dùng cùng lệnh npm và đặt `TODO_DATA_DIR` tới bản sao dữ liệu, `TODO_WEB_DIR` tới `dist`.

## Web Service trên Render

Bản chạy: [Todo v0.2 trên Render](https://cntt2-aidd-session12-btvn.onrender.com/).

1. Chọn Web Service, repo `mtrangcp/CNTT2_AIDD_Session12_BTVN`, nhánh `main`, runtime Node.
2. Đặt `NODE_VERSION=22.18.0`, `TODO_WEB_DIR=dist`, `TODO_DATA_DIR=tmp/render-demo`. Render cấp `PORT` khi chạy. Các biến này không chứa bí mật.
3. Build command là `npm run build && mkdir -p tmp/render-demo && cp data/tasks.json data/members.json tmp/render-demo/`. Start command là `npm start`. Kiểm tra health check tại `/`.
4. Sau deploy, mở trang web và so commit hiện trên dashboard với `git rev-parse v0.2^{commit}`. Dùng một việc mới để thử hủy trên bản mạng.
5. Gói Free chạy bản demo công khai. Dữ liệu mẫu được nạp lại khi triển khai hoặc khởi động lại. Để giữ dữ liệu qua các lần khởi động, dùng vùng lưu trữ lâu dài, trỏ `TODO_DATA_DIR` vào đó, và chỉ sao chép dữ liệu V1 nếu vùng còn trống. [Tài liệu Render về gói Free](https://render.com/docs/free)

## Quay lại V1

Sao lưu cả `tasks.json` và `members.json` trước khi đổi phiên bản. Kiểm tag `V1`, rồi triển khai lại commit đó với bản sao dữ liệu đã lưu trước phát hành. V1 chưa hiểu trạng thái hủy, nên cần giữ bản dữ liệu v0.2 riêng để không mất lịch sử hủy.
