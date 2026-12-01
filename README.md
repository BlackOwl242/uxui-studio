# UX/UI Studio — Product Design & Frontend Engineering Suite (`uxui-studio`)

Hệ thống kỹ năng thiết kế sản phẩm số và kỹ thuật giao diện chuyên sâu dành cho Web, SaaS, iOS và Android, vận hành theo kiến trúc **3-Level Progressive Disclosure**.

## Cài đặt & Phát triển Độc lập

```bash
# Cài đặt trực tiếp vào Antigravity từ GitHub
agy plugin install https://github.com/BlackOwl242/uxui-studio

# Khi phát triển local tại dự án riêng: kiểm tra cấu trúc & đồng bộ sang plugin toàn cục
npm run validate
npm run sync
```

## Lệnh Tổng Duy Nhất: `/uxui`

Bạn **không cần gọi riêng lẻ từng skill con**. Chỉ cần gõ **`/uxui`** ở đầu câu lệnh (hoặc mô tả yêu cầu tự nhiên để Agent tự nhận diện):

- `/uxui <yêu cầu bất kỳ>` — Tự động phân tích bài toán và nạp đồng thời mọi module chuyên môn liên quan (Tâm lý học UX, Lưới & Spacing `8pt`, Typography & Dark Mode, Buttons/Cards, Điều hướng, Forms/States, UX Writing và Cổng QA 6 bước).
- `/uxui audit [file/màn hình]` — Kiểm định toàn diện chất lượng UX/UI & quét mã nguồn giao diện.
- `/uxui redesign [màn hình]` — Nâng cấp giao diện cũ lên chuẩn Senior Product Design (`Before -> After`).
- `/uxui system [dự án]` — Thiết kế hoặc chuẩn hóa kiến trúc Semantic Design Tokens & Component Library.
- `/uxui copy [luồng]` — Chuẩn hóa toàn bộ nhãn nút, thông báo lỗi, hộp thoại và Empty States.

## Danh sách 10 Skills trong Hệ thống

1. **`uxui`** — *Master Command & End-to-End Orchestrator* (`/uxui`): Bộ điều phối trung tâm cho mọi tác vụ thiết kế và lập trình giao diện.
2. **`uxui-laws-and-psychology`** — Tư duy UX vs UI, thiết kế đủ trạng thái thực tế (`Empty / Loading / Error / Success`), 14 Định luật Tâm lý học UX và Từ điển thành phần UI.
3. **`uxui-grid-layout-spacing`** — Hệ thống lưới `4 / 8 / 12` cột, 7 công thức toán học không gian (`R_outer = R_inner + Padding`, nhịp `4pt/8pt`), thông số chuẩn Mobile/iOS `375×812px`, bố cục ảnh và Hero Section.
4. **`uxui-typography-and-color`** — Quy chuẩn căn lề chữ, bộ Google Fonts chuẩn UI, hệ thống 3 sắc độ mực (`Three Inks`), quy tắc `60-30-10` và kiến trúc Dark Mode Elevation (`#121212` → `#383838`).
5. **`uxui-components-buttons-cards`** — Giải phẫu chi tiết Buttons (`S/M/L`, padding `2:1`, 6 trạng thái, phân cấp CTA), vùng chạm `44×44pt`, Segmented Controls, Iconography và Cards.
6. **`uxui-navigation-and-patterns`** — Topbar, Mega Menu, Footer Sitemap, SaaS Sidebar, Mobile Bottom Tab Bar, 6 nguyên tắc Search UX và ma trận chọn UI Patterns.
7. **`uxui-forms-states-uxwriting`** — Biểu mẫu một cột, giải phẫu Input Field (`>=16px`), Profile Settings, Empty States (`Context + Direction + Action`), Loading Skeleton/Optimistic UI và UX Writing (`Bad → Good → Great`).
8. **`uxui-clean-polish-qa`** — Quy tắc Clean & Minimal UI, bộ đối chiếu `Do's & Don'ts`, cổng kiểm định 6 bước trước bàn giao và script quét mã tự động `scripts/audit_ui_tokens.mjs`.
9. **`uxui-redesign-figma-systems`** — Phương pháp Redesign thực chiến (`Before vs After`), xây dựng Design System bằng Semantic Tokens, xu hướng UI 2026 và công thức hiệu ứng Figma nâng cao.
10. **`uxui-portfolio-and-resources`** — Chiến lược Portfolio Senior tập trung vào chỉ số kinh doanh (Outcomes), cấu trúc 6 phần viết UX Case Study, so sánh công cụ Free vs Paid và danh bạ hơn 150 website tài nguyên thiết kế.
