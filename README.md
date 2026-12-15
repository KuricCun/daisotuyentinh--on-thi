# Đại số tuyến tính (MT1007) — Luyện đề & Ôn thi

Ứng dụng web ôn tập môn **Đại số tuyến tính (MT1007 · ĐH Bách Khoa TP.HCM)** hỗ trợ chế độ **Tiếng Việt**, **Song ngữ (VI + EN)** và **English** với công thức hiển thị qua KaTeX.

Linear Algebra (**MT1007**) exam, theory, and computation practice studio with **Vietnamese**, **Bilingual (VI + EN)**, and **English** modes powered by React, TypeScript, Tailwind CSS, and KaTeX.

## Tính năng chính / Key Features

- **Luyện đề & Thi thử (5 đề gốc · 110 câu hỏi)**:
  - Chế độ **Thi thử 70 phút** áp dụng quy chế chấm điểm MT1007: đúng `+10/22`, sai `−2/22` (trừ 1/5 điểm câu), bỏ trống `0`, sàn `0.00`.
  - Chế độ **Luyện tập** chấm từng câu không giới hạn thời gian kèm lời giải chi tiết.
- **Luyện lại câu sai**: tự động lưu các câu sai và bỏ trống từ bài thi/luyện tập, cho phép làm lại đến khi trả lời đúng để gỡ khỏi hàng đợi.
- **Luyện lý thuyết (6 chương · 90 câu Quiz)**: tổng hợp trọng tâm, công thức cốt lõi, bẫy đề thi và trắc nghiệm lý thuyết lưu tiến độ theo từng chương.
- **Bài tập tính toán (6 chương · 285 bài tập)**: bao phủ Chủ đề 2–10 kèm gợi ý phương pháp, lời giải chi tiết được kiểm chứng bằng SymPy, lọc theo chủ đề con & trạng thái, phân trang, bảng chọn nhanh câu hỏi và sơ đồ mạch điện SVG (Kirchhoff).

## Lệnh phát triển / Scripts

```bash
npm install          # Cài đặt thư viện
npm run dev          # Chạy dev server (Vite)
npx vitest run       # Chạy test & kiểm tra KaTeX VI/EN
npm run build        # Kiểm tra TypeScript & build production
python scripts/verify_exams.py
python scripts/verify_computations.py
```
