# public-miniature-eshopping-page

Website bán đồ công nghệ và linh kiện máy tính mẫu (đồ án môn Thiết kế Web). Phần API được giả lập bằng WireMock có lưu trạng thái để test đủ luồng xem sản phẩm, giỏ hàng, đăng nhập và đặt hàng.

## Công nghệ sử dụng

- **@koniwa/core** & **@koniwa/router**: thư viện JSX và router dạng SPA.
- **@watari/core** + **Zod**: gọi API, cache dữ liệu và kiểm tra schema.
- **Vite** + **TypeScript** + **Yarn 4**.
- **WireMock** (`wiremock-state-extension`) chạy qua **Docker**.

## Cách chạy thử

Yêu cầu cài sẵn Node.js (22+), Yarn 4 và Docker Desktop (trên Windows chạy lệnh `mock` bằng Git Bash).

```bash
yarn install
```

Mở 2 terminal:
1. Terminal 1: `yarn mock` — chạy WireMock ở cổng `8080` (lần đầu tự tải jar `wiremock-state-extension`).
2. Terminal 2: `yarn dev` — chạy Vite dev server và proxy `/api` sang `localhost:8080`.

Tài khoản test có sẵn:
- `an@example.vn` / `matkhau123`
- `binh@example.vn` / `123456`

*(Trạng thái tài khoản mới đăng ký, phiên đăng nhập và đơn hàng tồn tại tối đa 24 giờ và sẽ reset khi tắt container Docker.)*

## Các API giả lập chính

| Endpoint | Mô tả |
| --- | --- |
| `GET /api/products?keyword=` | Danh sách sản phẩm, tìm theo tên |
| `GET /api/products/:id` | Chi tiết sản phẩm (`404` nếu không có) |
| `POST /api/auth/register` | Đăng ký (`201`, `409` trùng email, `400` mật khẩu < 6 ký tự) |
| `POST /api/auth/login` | Đăng nhập (`200`, `401` sai thông tin) |
| `POST /api/auth/logout` | Đăng xuất, hủy phiên hiện tại |
| `POST /api/orders` | Tạo đơn hàng mới (`201`, `400` giỏ rỗng, `409` có sản phẩm hết hàng) |
| `GET /api/orders` | Danh sách đơn hàng của tài khoản đang đăng nhập (`401` nếu chưa đăng nhập) |
| `GET /api/orders/:id` | Chi tiết đơn hàng (`404` nếu không tồn tại) |

## Dữ liệu mẫu

Catalog gồm 47 sản phẩm thuộc 23 nhóm linh kiện/thiết bị máy tính, kèm ảnh WebP lưu trong `public/images/`. Tên sản phẩm, thông số và hình ảnh được tham khảo từ trang công khai của MemoryZone chỉ nhằm mục đích học tập, phi thương mại.
