# public-miniature-eshopping-page

## Mô tả dự án

Dự án mẫu cho trang bán hàng điện tử và linh kiện máy tính. WireMock cung cấp
dữ liệu sản phẩm giả lập để phục vụ việc phát triển và thử nghiệm giao diện.
Danh mục hiện có 47 sản phẩm thuộc 23 nhóm: linh kiện (SSD, RAM, CPU, VGA,
mainboard, nguồn, case, tản nhiệt), lưu trữ (USB, ổ cứng di động, thẻ nhớ),
laptop, PC/mini PC, màn hình, gaming gear (chuột, bàn phím, tai nghe, loa, lót
chuột), webcam, ghế, thiết bị mạng và phụ kiện; ảnh sản phẩm lấy từ trang
MemoryZone tương ứng và lưu trong `public/images/`.

## Công nghệ sử dụng

- **JSX Lite Renderer**: thư viện kết xuất giao diện JSX.
- **Yarn 4.18**: quản lý gói và phụ thuộc.
- **WireMock**: giả lập API sản phẩm.
- **JSON**: định nghĩa mapping và dữ liệu phản hồi của WireMock.
- **Docker**: môi trường chạy WireMock.
- **Shell**: ngôn ngữ của script trong thư mục `scripts`.

## Dữ liệu mẫu

Catalog được trả về tại `GET http://localhost:8080/api/products`.

## Chạy thử

Mở hai terminal: `yarn mock` chạy WireMock ở cổng 8080 (lần đầu tự tải jar extension),
`yarn dev` chạy Vite và proxy `/api` sang WireMock.

WireMock dùng [wiremock-state-extension](https://github.com/wiremock/wiremock-state-extension)
để giữ dữ liệu giữa các request: tài khoản đăng ký, phiên đăng nhập và đơn hàng tồn tại
cho tới khi tắt container (tối đa 24 giờ).

Tài khoản có sẵn: `an@example.vn` / `matkhau123`, `binh@example.vn` / `123456`.

| Endpoint | Mô tả |
|---|---|
| `GET /api/products?keyword=` | Danh sách, tìm theo tên |
| `GET /api/products/:id` | Chi tiết, `404` nếu không có |
| `POST /api/auth/check` | `{ exists }` theo email |
| `POST /api/auth/register` | `201 { user, token }`; `409` email trùng; `400` mật khẩu dưới 6 ký tự |
| `POST /api/auth/login` | `200 { user, token }`; `401` sai email hoặc mật khẩu |
| `GET /api/auth/me` | User theo `Authorization: Bearer <token>`; `401` nếu phiên không hợp lệ |
| `POST /api/auth/logout` | Huỷ phiên hiện tại |
| `POST /api/orders` | `201` đơn mới (khách hoặc đã đăng nhập); `409` hết hàng; `422` sản phẩm không tồn tại |
| `GET /api/orders` | Đơn của tài khoản đang đăng nhập, mới nhất trước; `401` nếu chưa đăng nhập |
| `GET /api/orders/:id` | Chi tiết đơn, `404` nếu không có |

Tên sản phẩm, SKU, thông số và tình trạng được tham khảo từ các trang
MemoryZone công khai vào ngày 21/11/2026. Giá được làm tròn lên bậc 10.000đ.
Đây là dữ liệu minh họa, không phải catalog hoặc báo giá hiện hành; giá và
tình trạng sản phẩm có thể thay đổi. CPU và VGA được nguồn ghi còn hàng nhưng
chỉ bán kèm PC lắp ráp tối thiểu 7 linh kiện; các record vẫn là linh kiện riêng,
không có PC build sẵn. Các sản phẩm còn lại trong snapshot được nguồn đánh dấu
hết hàng. Mỗi record lưu `sourceUrl` và `priceCheckedAt`; `priceVnd` là giá
được làm tròn lên từ giá tại trang nguồn, còn `originalPriceVnd` là giá tham
chiếu hiển thị tại nguồn.

- [SSD Western Digital Green 240GB](https://memoryzone.com.vn/ssd-western-digital-green-sata-iii-240gb)
- [RAM Crucial DDR4 8GB](https://memoryzone.com.vn/ram-laptop-crucial-ddr4-8gb-bus-2400-skylake-kabylake)
- [USB Kingston DataTraveler 100 G3 32GB](https://memoryzone.com.vn/usb-3-0-kingston-datatraverler-100-g3-32gb-100mb-s)
- [USB SanDisk Ultra Flair CZ73 128GB](https://memoryzone.com.vn/usb-3-0-sandisk-ultra-flair-cz73-128gb)
- [SSD ADATA XPG Gammix S50 2TB](https://memoryzone.com.vn/ssd-adata-xpg-gammix-s50-m-2-pcie-gen4-x4-nvme-2tb-agammixs50-2tt-c)
- [RAM Corsair Vengeance LPX 8GB](https://memoryzone.com.vn/ram-pc-corsair-vengeance-lpx-8gb-bus-2400-ddr4-c14-cmk8gx4m1a2400c14)
- [USB Samsung BAR-FIT 32GB](https://memoryzone.com.vn/usb-3-0-samsung-bar-fit-32gb)
- [USB Samsung BAR-FIT 64GB](https://memoryzone.com.vn/usb-3-0-samsung-bar-fit-64gb)
- [Ổ cứng di động Transcend StoreJet 25M3 1TB](https://memoryzone.com.vn/o-cung-di-dong-transcend-storejet-25m3-2-5-1tb)
- [CPU Intel Core i5-14400 Tray](https://memoryzone.com.vn/cpu-intel-core-i5-14400-up-to-4-7ghz-10-cores-16-threads-20mb-tray-new)
- [VGA MSI GeForce RTX 5060 VENTUS 2X OC V1](https://memoryzone.com.vn/vga-msi-geforce-rtx-5060-ventus-2x-oc-v1-8gb-gddr7)
- [Nguồn Corsair CV650](https://memoryzone.com.vn/nguon-may-tinh-corsair-cv650-650w-80-plus-bronze-cp-9020236-na)
- [Case Deepcool MATREXX 40 3FS](https://memoryzone.com.vn/case-may-tinh-deepcool-matrexx-40-3fs-dp-matx-matrexx40-3fs)

34 sản phẩm bổ sung ngày 29/11/2026, mỗi nhóm hàng chính trên menu MemoryZone
lấy 1–3 sản phẩm còn hàng (nhóm Tay cầm và Router đang trống trên nguồn nên
không có). Giá, tình trạng, SKU, ảnh, thông số (bảng thông số của trang) và mô
tả (chỉ lấy chữ, tối đa 3 đoạn, trường `description`) lấy từ JSON công khai
`<link sản phẩm>.json`; giá làm tròn lên bậc 10.000đ như trên.

- [Laptop Lenovo V14 G5 IRL 83HD0062VA (i5-13420H, Intel Graphics, RAM 16GB DDR5, SSD 512GB, 14 Inch IPS FHD 60Hz, NoOS)](https://memoryzone.com.vn/laptop-lenovo-v14-g5-83hd0062va)
- [Laptop ASUS ExpertBook P1 P1403CVA-C5H16-63WS (Core 5 210H, Intel Graphics, RAM 16GB DDR5, SSD 512GB, 14 Inch IPS FHD 60Hz, Win 11 Home)](https://memoryzone.com.vn/laptop-asus-expertbook-p1-p1403cva-c5h16-63ws)
- [Laptop Lenovo ThinkBook 16 G8 IRL 21SH0097VN (Core 5 210H, Intel Graphics, RAM 16GB DDR5, SDD 512GB, 16 Inch IPS WUXGA 60Hz, Window 11 Home)](https://memoryzone.com.vn/laptop-lenovo-thinkbook-16-g8-irl-21sh0097vn)
- [Mini PC ASRock DeskMini X300 - X300/2.5G/B/BB/BOX/ASIA](https://memoryzone.com.vn/mini-pc-asrock-deskmini-x300-x300-2-5g-b-bb-box-asia)
- [Mini PC ASRock DeskMini X600/USB4 - DESKMINI-X600/USB4/B/BB/BOX/ASIA](https://memoryzone.com.vn/mini-pc-asrock-deskmini-x600-usb4-deskmini-x600-usb4-b-bb-box-asia)
- [Màn hình MSI PRO MP225 E12VL VA 21.45 inch FHD 120Hz](https://memoryzone.com.vn/man-hinh-msi-pro-mp225-e12vl-va-21-45-inch-fhd-120hz)
- [Màn hình MSI PRO MP243L E14 IPS 24 inch FHD 144Hz HDR](https://memoryzone.com.vn/man-hinh-msi-pro-mp243l-e14-ips-24-inch-fhd-144hz-hdr)
- [Màn hình MSI PRO MP273L E14 IPS 27 inch FHD 144Hz HDR](https://memoryzone.com.vn/man-hinh-msi-pro-mp273l-e14-ips-27-inch-fhd-144hz-hdr)
- [Mainboard ASRock A520M/ac WIFI DDR4](https://memoryzone.com.vn/mainboard-pc-asrock-a520m-ac)
- [Mainboard MSI PRO H610M-E DDR4](https://memoryzone.com.vn/mainboard-pc-msi-pro-h610m-e-ddr4)
- [Quạt tản nhiệt JONSBO ZB-120W ARGB PWM White 120mm (Fan Xuôi)](https://memoryzone.com.vn/quat-tan-nhiet-jonsbo-zb-120w-argb-pwm-white-120mm)
- [Fan Case Montech RX 120 PWM 120mm Black CFRX120PWMBLMT (Fan ngược)](https://memoryzone.com.vn/fan-case-montech-rx-120-pwm-120mm-black-cfrx120pwmblmt-fan-nguoc)
- [Chuột có dây Rapoo N100](https://memoryzone.com.vn/chuot-co-day-rapoo-n100)
- [Chuột không dây Rapoo M1 Wireless](https://memoryzone.com.vn/chuot-khong-day-rapoo-m1-wireless)
- [Bàn phím cơ không dây Dareu FLEX 75 RGB Hotswap (Dareu SW)](https://memoryzone.com.vn/ban-phim-co-khong-day-dareu-flex-75-rgb-hotswap-dareu-sw)
- [Bàn phím cơ AULA F75 Rainbow Led Hotswap (Leobog Sw)](https://memoryzone.com.vn/ban-phim-co-aula-f75-rainbow-led-hotswap-leobog-sw)
- [Tai Nghe Gaming Corsair HS35 V2 Multiplatform](https://memoryzone.com.vn/tai-nghe-gaming-corsair-hs35-v2-multiplatform)
- [Tai nghe không dây ATK Neptune N9 Pro](https://memoryzone.com.vn/tai-nghe-khong-day-atk-neptune-n9-pro)
- [Loa vi tính Creative Sound Blaster GS3 RGB White Bluetooth SuperWide 24W (RMS)](https://memoryzone.com.vn/loa-vi-tinh-creative-sound-blaster-gs3-rgb-white-bluetooth-superwide-24w-rms)
- [Lót chuột Hyperwork x MemoryZone Core Pad 800x300x40mm HPW.GMP.MMZ.8030](https://memoryzone.com.vn/lot-chuot-hyperwork-x-memoryzone-core-pad)
- [Thẻ Nhớ MicroSDXC SanDisk Extreme Pro V30 A2 64GB 200MB/s SDSQXCU-064G-GN6MA](https://memoryzone.com.vn/the-nho-microsdxc-sandisk-extreme-pro-v30-a2-64gb-200mb-s-sdsqxcu-064g-gn6ma)
- [Thẻ nhớ SDXC SanDisk Extreme Pro U3 V30 64GB 200MB/s SDSDXXU-064G-GN4IN](https://memoryzone.com.vn/the-nho-sdxc-sandisk-extreme-pro-u3-v30-64gb-200mb-s-sdsdxxu-064g-gn4in)
- [Webcam máy tính Razer Kiyo V2 X 2K Black RZ19-05380100-R3M1](https://memoryzone.com.vn/webcam-may-tinh-razer-kiyo-v2-x-2k-rz19-05380100-r3m1)
- [Ghế công thái học HyperWork Airy](https://memoryzone.com.vn/ghe-cong-thai-hoc-hyperwork-airy)
- [Cáp SATA III 6GB/s Gigabyte/Asus](https://memoryzone.com.vn/2-x-gigabyte-blue-sata-3-6gbs-cable-46cm)
- [SSD Lexar NS100 256GB 2.5-Inch SATA III LNS100-256RB](https://memoryzone.com.vn/ssd-lexar-ns100-256gb-2-5-inch-sata-iii-lns100-256rb)
- [RAM PC AIRUNNER MEMRUNNER 8GB 3200MHz DDR4 (1x8GB) RN43208G5U4B18](https://memoryzone.com.vn/ram-pc-airunner-memrunner-8gb-3200mhz-ddr4-1x8gb-rn43208g5u4b180)
- [VGA ARKTEK GTX 1660 Super 6GB GDDR6](https://memoryzone.com.vn/vga-arktek-gtx-1660-super-6gb-gddr6)
- [CPU Intel Core i5-12400F Up to 4.4GHz 6 cores 12 threads 18MB (Tray New)](https://memoryzone.com.vn/cpu-intel-core-i5-12400f-up-to-4-4ghz-6-cores-12-threads-18mb-tray-new)
- [USB 3.2 Gen 1 Kingston DataTraveler Exodia S 64GB DTXS/64GB](https://memoryzone.com.vn/usb-3-2-gen-1-kingston-datatraveler-exodia-s-64gb-dtxs-64gb)
- [Ổ cứng di động SSD 256GB Transcend ESD310 1050MB/s TS256GESD310C](https://memoryzone.com.vn/o-cung-ssd-di-dong-256gb-transcend-esd310-1050mb-s-ts256gesd310c)
- [Nguồn máy tính Gamdias AURA GP550 550W PSAURAGP550GA](https://memoryzone.com.vn/nguon-may-tinh-gamdias-aura-gp550-550w-psauragp550ga)
- [Card mạng Intel WiFi 6E AX210 NGW](https://memoryzone.com.vn/card-mang-intel-wifi-6e-ax210-ngw)
- [Card mạng Synology E10G22-T1-Mini Single Port 10 Gigabit Base-T](https://memoryzone.com.vn/card-mang-synology-e10g22-t1-mini-single-port-10-gigabit-base-t)

### Nguồn ảnh sản phẩm

Ảnh trong `public/images/<id>/<n>.webp` là toàn bộ gallery của trang sản phẩm
MemoryZone liệt kê ở trên (lấy từ `<link sản phẩm>.json`, trường `images`), tải
ngày 24/11/2026 (13 sản phẩm đầu) và 29/11/2026 (tối đa 6 ảnh mỗi sản phẩm bổ
sung), chuyển sang WebP rộng tối đa 600px. Mỗi sản phẩm có trường
`images` (ảnh đầu tiên là ảnh chính). Bản quyền ảnh
thuộc MemoryZone hoặc nhà sản xuất; dự án chỉ dùng cho mục đích học tập, phi
thương mại. Trang chi tiết sản phẩm có link về trang gốc.
