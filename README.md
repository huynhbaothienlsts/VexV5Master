# VEX V5 MASTER – Robotics Engineering Academy

Website học tập tương tác dành cho khóa VEX V5 MASTER gồm 7 buổi. Ứng dụng chạy hoàn toàn trên trình duyệt, không thu thập dữ liệu cá nhân và tương thích GitHub Pages.

## Tính năng

- 7 learning modules theo chu trình Before Class, Live Session và After Class.
- Dashboard, XP, tiến độ và huy hiệu theo từng mission.
- Engineering Lab: Gear Ratio, Decision Matrix, Stability, Robot Path và EDP Explorer.
- Digital Engineering Notebook có tìm kiếm, in/PDF, nhập và xuất JSON.
- Teacher Mode với câu hỏi trình chiếu, gợi ý, timer và kịch bản 90 phút.
- Dark/Light Mode, giảm chuyển động, responsive và điều hướng bàn phím.
- Nội dung mùa giải dẫn tới nguồn chính thức và ghi rõ phiên bản tài liệu.

## Chạy dự án

Yêu cầu Node.js 22 trở lên.

```bash
npm install
npm run dev
```

Kiểm tra bản phát hành:

```bash
npm run test
npm run build
```

## Cập nhật nội dung

- Nội dung 7 module và nguồn chính thức: `src/data/modules.ts`.
- Giao diện và các công cụ học tập: `src/App.tsx`.
- Design system và responsive: `src/styles.css`.
- Đường dẫn GitHub Pages: `vite.config.ts` (đổi `VEX-V5-Master` nếu repository dùng tên khác).

## Dữ liệu và quyền riêng tư

Tiến độ và Notebook lưu cục bộ trong trình duyệt. Người học có thể xuất JSON để sao lưu. Website không có backend, không đồng bộ lớp học và không tạo chứng nhận chính thức.

## Triển khai GitHub Pages

Workflow `.github/workflows/deploy.yml` tự kiểm thử, build và deploy khi đẩy lên nhánh `main`. Trong repository, chọn **Settings → Pages → Source: GitHub Actions**.

## Giới hạn hiện tại

- Mô phỏng cơ khí là mô hình học tập định tính/lý tưởng, không thay thế thử nghiệm vật lý.
- Không có đăng nhập, đồng bộ nhiều thiết bị hoặc thu bài tập tập trung.
- Không nhúng mô hình 3D Hero Bot; website dẫn tới Build Instructions chính thức để tránh trình bày mô hình không chính xác.
- Công cụ Notebook hỗ trợ học tập, không dự đoán kết quả giải thưởng hoặc thay thế quy định nộp bài chính thức.
