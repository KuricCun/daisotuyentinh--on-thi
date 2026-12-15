import type { Exam } from '../../types/exam';

export const EXAM_2_HK242: Exam = {
  id: 'hk242-1111',
  title: 'Đề thi Cuối kỳ — HK II (2024–2025)',
  semester: 'HK II · 2024–2025',
  examDate: '09/06/2025',
  examCode: '1111',
  source: 'ĐH Bách Khoa — ĐHQG TP.HCM',
  durationMinutes: 70,
  totalQuestions: 22,
  choiceCount: 5,
  groups: [
    {
      id: 'hk242-g-3-6',
      label: 'Đề từ Câu 3 đến Câu 6',
      sharedStem:
        'Trong không gian véc tơ $\\mathbb{R}_3$, với tích vô hướng\n$$\\langle (x_1, x_2, x_3), (y_1, y_2, y_3) \\rangle = 2x_1 y_1 - x_1 y_2 - x_2 y_1 + 2x_2 y_2 + x_3 y_3,$$\ncho không gian con $F = \\langle u = (1, 2, -2),\\; v = (-1, 0, 1) \\rangle$ và hai véc tơ $z = (-8, -2, -17)$ và $x = (2, m, n)$, $m, n \\in \\mathbb{R}$.',
    },
    {
      id: 'hk242-g-8-11',
      label: 'Đề từ Câu 8 đến Câu 11',
      sharedStem:
        'Cho ánh xạ tuyến tính $f : \\mathbb{R}_3 \\to \\mathbb{R}_3$, $f(x_1, x_2, x_3) = (x_1 - 2x_2 - 3x_3,\\; -x_1 - x_2 - x_3,\\; 3x_1 - x_3)$.',
    },
    {
      id: 'hk242-g-12-14',
      label: 'Đề từ Câu 12 đến Câu 14',
      sharedStem:
        'Trong không gian véc tơ $\\mathbb{R}_2$ với tích vô hướng chính tắc, cho ánh xạ tuyến tính $f : \\mathbb{R}_2 \\to \\mathbb{R}_2$ thỏa mãn $f(3, 2) = (1, 1)$ và $f(2, 1) = (2, 1)$.\n$g : \\mathbb{R}_2 \\to \\mathbb{R}_2$ là phép đối xứng qua đường thẳng $\\Delta : 3x + 2y = 0$.',
    },
    {
      id: 'hk242-g-15-17',
      label: 'Đề từ Câu 15 đến Câu 17',
      sharedStem: 'Cho ma trận $A = \\begin{bmatrix} 4 & 0 \\\\ -1 & 3 \\end{bmatrix}$.',
    },
    {
      id: 'hk242-g-18-20',
      label: 'Đề từ Câu 18 đến Câu 20',
      sharedStem: 'Cho ma trận $A = \\begin{bmatrix} 1 & 1 & 3 \\\\ 1 & 1 & m \\\\ -2 & 2 & 6 \\end{bmatrix}$.',
    },
    {
      id: 'hk242-g-21-22',
      label: 'Đề từ Câu 21 đến Câu 22',
      sharedStem:
        'Giả sử ban đầu tất cả các sinh viên của trường Đại học Bách khoa - Đại học Quốc gia TP.HCM chỉ mua thức ăn ở một căn tin $A$. Sau đó, Trường mở thêm căn tin $B$. Nghiên cứu cho thấy sau mỗi quý ($3$ tháng), có $30\\%$ chuyển từ $A$ sang $B$ và $15\\%$ chuyển theo hướng ngược lại.',
    },
  ],
  questions: [
    {
      id: 'hk242-1111-q01',
      number: 1,
      topic: 'euclidean',
      prompt:
        'Có bao nhiêu tích vô hướng trong các phép toán sau đây:\n1. $\\langle x, y \\rangle = x_1 y_1 + 3x_2 y_2 + 4x_3 y_3,\\; \\forall x = (x_1, x_2, x_3), y = (y_1, y_2, y_3) \\in \\mathbb{R}_3$.\n2. $\\langle x, y \\rangle = 2x_1 y_2 + 3x_2 y_1,\\; \\forall x = (x_1, x_2), y = (y_1, y_2) \\in \\mathbb{R}_2$.\n3. $\\langle x, y \\rangle = x_1 y_1 - x_1 y_2 - x_2 y_1 + 6x_2 y_2 + 3x_3 y_3,\\; \\forall x = (x_1, x_2, x_3), y = (y_1, y_2, y_3) \\in \\mathbb{R}_3$.\n4. $\\langle x, y \\rangle = 3x_1 x_2 + y_1 y_2,\\; \\forall x = (x_1, x_2), y = (y_1, y_2) \\in \\mathbb{R}_2$.\n5. $\\langle f, g \\rangle = \\int_0^1 f(x)g(x)\\,dx,\\; \\forall f, g \\in P_2[x]$.',
      choices: [
        { key: 'A', content: '$3$.' },
        { key: 'B', content: '$1$.' },
        { key: 'C', content: 'Các câu khác sai.' },
        { key: 'D', content: '$2$.' },
        { key: 'E', content: '$4$.' },
      ],
      correctKey: 'A',
      explanation:
        'Kiểm tra từng biểu thức:\n- (1) Ma trận $M = \\operatorname{diag}(1, 3, 4)$ đối xứng, xác định dương $\\Rightarrow$ ĐÚNG.\n- (2) Không đối xứng ($2 \\neq 3$) $\\Rightarrow$ SAI.\n- (3) Ma trận $M = \\begin{bmatrix} 1 & -1 & 0 \\\\ -1 & 6 & 0 \\\\ 0 & 0 & 3 \\end{bmatrix}$ đối xứng, các định thức con chính $\\Delta_1 = 1 > 0$, $\\Delta_2 = 5 > 0$, $\\Delta_3 = 15 > 0$ $\\Rightarrow$ ĐÚNG.\n- (4) Không song tuyến tính (chứa $x_1 x_2$, $y_1 y_2$) $\\Rightarrow$ SAI.\n- (5) Tích phân trên $P_2[x]$ thỏa cả $4$ tiên đề $\\Rightarrow$ ĐÚNG.\nVậy có $3$ tích vô hướng.',
    },
    {
      id: 'hk242-1111-q02',
      number: 2,
      topic: 'euclidean',
      prompt:
        'Trong không gian $P_2[x]$ cho tích vô hướng $\\langle f, g \\rangle = \\int_0^1 f(x)g(x)\\,dx,\\; \\forall f, g \\in P_2[x]$. Tính tích vô hướng giữa hai véc tơ $f(x) = x^2 + 3$ và $g(x) = 3x + 2$.',
      choices: [
        { key: 'A', content: '$\\frac{143}{12}$.' },
        { key: 'B', content: '$\\frac{7}{2}$.' },
        { key: 'C', content: 'Các câu khác sai.' },
        { key: 'D', content: '$\\frac{10}{3}$.' },
        { key: 'E', content: '$\\frac{143}{4}$.' },
      ],
      correctKey: 'A',
      explanation:
        '$\\langle f, g \\rangle = \\int_0^1 (x^2 + 3)(3x + 2)\\,dx = \\int_0^1 (3x^3 + 2x^2 + 9x + 6)\\,dx = \\frac{3}{4} + \\frac{2}{3} + \\frac{9}{2} + 6 = \\frac{9 + 8 + 54 + 72}{12} = \\frac{143}{12}$.',
    },
    {
      id: 'hk242-1111-q03',
      number: 3,
      groupId: 'hk242-g-3-6',
      topic: 'euclidean',
      prompt: 'Tính độ dài véc tơ $u$.',
      choices: [
        { key: 'A', content: '$10$.' },
        { key: 'B', content: '$\\sqrt{10}$.' },
        { key: 'C', content: '$9$.' },
        { key: 'D', content: 'Các câu khác sai.' },
        { key: 'E', content: '$3$.' },
      ],
      correctKey: 'B',
      explanation:
        '$\\langle u, u \\rangle = 2(1)^2 - 1\\cdot 2 - 2\\cdot 1 + 2(2)^2 + (-2)^2 = 2 - 2 - 2 + 8 + 4 = 10$. Vậy $\\|u\\| = \\sqrt{10}$.',
    },
    {
      id: 'hk242-1111-q04',
      number: 4,
      groupId: 'hk242-g-3-6',
      topic: 'vector-subspace',
      prompt: 'Tìm điều kiện cần và đủ của $m, n$ sao cho $x \\in F$.',
      choices: [
        { key: 'A', content: '$2m + n - 3 = 0$.' },
        { key: 'B', content: '$m - 2n = 0$.' },
        { key: 'C', content: 'Các câu khác sai.' },
        { key: 'D', content: '$-2m + n - 2 = 0$.' },
        { key: 'E', content: '$m + 2n + 4 = 0$.' },
      ],
      correctKey: 'E',
      explanation:
        '$x = (2, m, n) \\in \\langle (1, 2, -2), (-1, 0, 1) \\rangle \\iff \\det\\begin{bmatrix} 1 & -1 & 2 \\\\ 2 & 0 & m \\\\ -2 & 1 & n \\end{bmatrix} = 0 \\iff m + 2n + 4 = 0$.',
    },
    {
      id: 'hk242-1111-q05',
      number: 5,
      groupId: 'hk242-g-3-6',
      topic: 'euclidean',
      prompt: 'Tìm điều kiện cần và đủ của $m, n$ sao cho $(z - x) \\in F^\\perp$.',
      choices: [
        { key: 'A', content: '$m = 8, n = -3$.' },
        { key: 'B', content: '$m = 7, n = -3$.' },
        { key: 'C', content: '$m = 6, n = -5$.' },
        { key: 'D', content: 'Các câu khác sai.' },
        { key: 'E', content: '$m = 5, n = -6$.' },
      ],
      correctKey: 'C',
      explanation:
        'Ta có $z - x = (-10, -2 - m, -17 - n)$ và ma trận tích vô hướng $M = \\begin{bmatrix} 2 & -1 & 0 \\\\ -1 & 2 & 0 \\\\ 0 & 0 & 1 \\end{bmatrix}$.\nTính $u^T M = (0, 3, -2)$ và $v^T M = (-2, 1, 1)$. Giải hệ $\\begin{cases} 3(-2 - m) - 2(-17 - n) = 0 \\\\ 20 + (-2 - m) + (-17 - n) = 0 \\end{cases} \\iff \\begin{cases} -3m + 2n = -28 \\\\ m + n = 1 \\end{cases} \\Rightarrow m = 6, n = -5$.',
    },
    {
      id: 'hk242-1111-q06',
      number: 6,
      groupId: 'hk242-g-3-6',
      topic: 'euclidean',
      prompt: 'Tìm hình chiếu vuông góc của $z$ xuống không gian con $F$.',
      choices: [
        { key: 'A', content: '$(2, 6, -5)$.' },
        { key: 'B', content: 'Các câu khác sai.' },
        { key: 'C', content: '$(2, 9, -8)$.' },
        { key: 'D', content: '$(3, 8, -7)$.' },
        { key: 'E', content: '$(3, 6, -6)$.' },
      ],
      correctKey: 'A',
      explanation:
        'Từ Câu 4 và Câu 5: với $m = 6, n = -5$ thì $m + 2n + 4 = 6 - 10 + 4 = 0 \\Rightarrow x = (2, 6, -5) \\in F$ và đồng thời $z - x \\in F^\\perp$. Vậy hình chiếu vuông góc của $z$ xuống $F$ chính là $(2, 6, -5)$.',
    },
    {
      id: 'hk242-1111-q07',
      number: 7,
      topic: 'linear-map',
      prompt:
        'Có bao nhiêu ánh xạ tuyến tính trong các ánh xạ sau đây?\n- $f : \\mathbb{R}_2 \\to \\mathbb{R}_2,\\; f(x_1, x_2) = (3x_1^2, 3x_1 - 2x_2)$\n- $f : \\mathbb{R}_2 \\to \\mathbb{R}_3,\\; f(x_1, x_2) = (x_1 + 3x_2, 3x_1 + 3x_2, -2x_1 + x_2)$\n- $f : \\mathbb{R}_2 \\to \\mathbb{R}_2,\\; f(x_1, x_2) = (x_1, 3x_1 x_2, 2x_1 + 1)$\n- $f : P_2[x] \\to P_2[x],\\; f(p)(x) = 2p(x) - 3p\'(x)$\n- $f : M_2 \\to M_2,\\; f(X) = AX$, với $A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$',
      choices: [
        { key: 'A', content: '$2$.' },
        { key: 'B', content: 'Các câu khác sai.' },
        { key: 'C', content: '$3$.' },
        { key: 'D', content: '$4$.' },
        { key: 'E', content: '$1$.' },
      ],
      correctKey: 'C',
      explanation:
        '- Ánh xạ 1 có $x_1^2$ (bậc $2$) $\\Rightarrow$ không tuyến tính.\n- Ánh xạ 2 chỉ gồm tổ hợp bậc $1$ thuần nhất $\\Rightarrow$ tuyến tính.\n- Ánh xạ 3 có tích $x_1 x_2$ và $+1$ (chưa kể viết vào $\\mathbb{R}_2$ nhưng có $3$ thành phần) $\\Rightarrow$ không tuyến tính.\n- Ánh xạ 4: $2(\\alpha p + \\beta q) - 3(\\alpha p + \\beta q)\' = \\alpha f(p) + \\beta f(q)$ $\\Rightarrow$ tuyến tính.\n- Ánh xạ 5: $A(\\alpha X + \\beta Y) = \\alpha AX + \\beta AY$ $\\Rightarrow$ tuyến tính.\nVậy có $3$ ánh xạ tuyến tính.',
    },
    {
      id: 'hk242-1111-q08',
      number: 8,
      groupId: 'hk242-g-8-11',
      topic: 'linear-map',
      prompt: 'Tìm tất cả các giá trị của $m$ sao cho véc tơ $x = (1, -4, m) \\in \\ker(f)$.',
      choices: [
        { key: 'A', content: '$m = 1$.' },
        { key: 'B', content: 'Các câu khác sai.' },
        { key: 'C', content: '$m = 3$.' },
        { key: 'D', content: '$m = 4$.' },
        { key: 'E', content: '$m = 6$.' },
      ],
      correctKey: 'C',
      explanation:
        '$f(1, -4, m) = (0, 0, 0) \\iff \\begin{cases} 1 + 8 - 3m = 0 \\\\ -1 + 4 - m = 0 \\\\ 3 - m = 0 \\end{cases} \\iff m = 3$.',
    },
    {
      id: 'hk242-1111-q09',
      number: 9,
      groupId: 'hk242-g-8-11',
      topic: 'linear-map',
      prompt: 'Tìm tất cả các giá trị của $m$ để véc tơ $y = (2, 3, m) \\in \\operatorname{Im}(f)$.',
      choices: [
        { key: 'A', content: '$m = -3$.' },
        { key: 'B', content: 'Các câu khác sai.' },
        { key: 'C', content: '$m = -4$.' },
        { key: 'D', content: '$m = -6$.' },
        { key: 'E', content: '$m = -1$.' },
      ],
      correctKey: 'C',
      explanation:
        'Ma trận chính tắc của $f$ là $A = \\begin{bmatrix} 1 & -2 & -3 \\\\ -1 & -1 & -1 \\\\ 3 & 0 & -1 \\end{bmatrix}$. Nhận thấy $h_3 = h_1 - 2h_2 \\Rightarrow y = (y_1, y_2, y_3) \\in \\operatorname{Im}(f) \\iff y_3 = y_1 - 2y_2$. Thay $(2, 3, m)$ vào: $m = 2 - 2\\cdot 3 = -4$.',
    },
    {
      id: 'hk242-1111-q10',
      number: 10,
      groupId: 'hk242-g-8-11',
      topic: 'linear-map',
      prompt: 'Ma trận của $f$ trong cơ sở $E = \\{(1, 1, 1), (0, 1, 1), (0, 0, 1)\\}$ là',
      choices: [
        { key: 'A', content: '$\\begin{bmatrix} -4 & -5 & -3 \\\\ 1 & 3 & 2 \\\\ 5 & 1 & 0 \\end{bmatrix}$.' },
        { key: 'B', content: '$\\begin{bmatrix} 3 & 1 & -3 \\\\ 3 & 1 & -4 \\\\ 6 & 2 & -5 \\end{bmatrix}$.' },
        { key: 'C', content: '$\\begin{bmatrix} 2 & 1 & -1 \\\\ -4 & -5 & -5 \\\\ 3 & 3 & 2 \\end{bmatrix}$.' },
        { key: 'D', content: 'Các câu khác sai.' },
        { key: 'E', content: '$\\begin{bmatrix} 3 & -6 & -2 \\\\ 2 & -3 & -1 \\\\ 3 & -3 & -1 \\end{bmatrix}$.' },
      ],
      correctKey: 'A',
      explanation:
        'Áp dụng $A_E = E^{-1} A E$ với $E = \\begin{bmatrix} 1 & 0 & 0 \\\\ 1 & 1 & 0 \\\\ 1 & 1 & 1 \\end{bmatrix}$, suy ra $E^{-1} = \\begin{bmatrix} 1 & 0 & 0 \\\\ -1 & 1 & 0 \\\\ 0 & -1 & 1 \\end{bmatrix}$.\nTính $f(e_1) = (-4, -3, 2)^T$, $f(e_2) = (-5, -2, -1)^T$, $f(e_3) = (-3, -1, -1)^T$, rồi nhân trái với $E^{-1}$ được $A_E = \\begin{bmatrix} -4 & -5 & -3 \\\\ 1 & 3 & 2 \\\\ 5 & 1 & 0 \\end{bmatrix}$.',
    },
    {
      id: 'hk242-1111-q11',
      number: 11,
      groupId: 'hk242-g-8-11',
      topic: 'linear-map',
      prompt: 'Tìm tất cả các véc tơ $x \\in \\mathbb{R}_3$ thoả mãn $f(x) = (2, 3, -4)$.',
      choices: [
        { key: 'A', content: '$\\left(t + \\frac{2}{3},\\; -4t - \\frac{23}{3},\\; 3t\\right),\\; t \\in \\mathbb{R}$.' },
        { key: 'B', content: 'Các câu khác sai.' },
        { key: 'C', content: '$(t - 4,\\; -4t - 5,\\; 3t),\\; t \\in \\mathbb{R}$.' },
        { key: 'D', content: '$(-t - 4,\\; -t - 5,\\; -t),\\; t \\in \\mathbb{R}$.' },
        { key: 'E', content: '$x \\in \\emptyset$.' },
      ],
      correctKey: 'B',
      explanation:
        'Vì $-4 = 2 - 2\\cdot 3$ nên hệ $Ax = (2, 3, -4)^T$ có nghiệm (loại E). Giải hệ $\\begin{cases} x_1 - 2x_2 - 3x_3 = 2 \\\\ -x_1 - x_2 - x_3 = 3 \\end{cases}$ đặt $x_3 = 3t$ thu được $(x_1, x_2, x_3) = \\left(t - \\frac{4}{3},\\; -4t - \\frac{5}{3},\\; 3t\\right)$ ($t \\in \\mathbb{R}$). Các phương án A, C, D đều không thỏa phương trình, nên chọn **Các câu khác sai**.',
    },
    {
      id: 'hk242-1111-q12',
      number: 12,
      groupId: 'hk242-g-12-14',
      topic: 'linear-map',
      prompt: 'Tìm $f(4, 2)$.',
      choices: [
        { key: 'A', content: '$(4, 2)$.' },
        { key: 'B', content: '$(1, 0)$.' },
        { key: 'C', content: '$\\left(-\\frac{44}{13}, -\\frac{38}{13}\\right)$.' },
        { key: 'D', content: '$\\left(-\\frac{18}{13}, -\\frac{25}{13}\\right)$.' },
        { key: 'E', content: 'Các câu khác sai.' },
      ],
      correctKey: 'A',
      explanation:
        'Ta có $(4, 2) = 2(2, 1) \\Rightarrow f(4, 2) = 2f(2, 1) = 2(2, 1) = (4, 2)$.',
    },
    {
      id: 'hk242-1111-q13',
      number: 13,
      groupId: 'hk242-g-12-14',
      topic: 'linear-map',
      prompt: 'Tìm ma trận của $g$ trong cơ sở chính tắc.',
      choices: [
        { key: 'A', content: '$\\begin{bmatrix} -\\frac{27}{13} & \\frac{32}{13} \\\\ -\\frac{31}{13} & \\frac{43}{13} \\end{bmatrix}$.' },
        { key: 'B', content: '$\\begin{bmatrix} \\frac{33}{13} & -\\frac{56}{13} \\\\ \\frac{7}{13} & -\\frac{17}{13} \\end{bmatrix}$.' },
        { key: 'C', content: '$\\begin{bmatrix} \\frac{34}{13} & -\\frac{64}{13} \\\\ \\frac{1}{13} & -\\frac{8}{13} \\end{bmatrix}$.' },
        { key: 'D', content: '$\\begin{bmatrix} -\\frac{5}{13} & -\\frac{12}{13} \\\\ -\\frac{12}{13} & \\frac{5}{13} \\end{bmatrix}$.' },
        { key: 'E', content: 'Các câu khác sai.' },
      ],
      correctKey: 'D',
      explanation:
        'Đường thẳng $\\Delta : 3x + 2y = 0$ có véc tơ pháp tuyến $n = (3, 2)^T$ ($g(n) = -n$) và véc tơ chỉ phương $u = (-2, 3)^T$ ($g(u) = u$).\nDo đó $A_g = \\begin{bmatrix} -3 & -2 \\\\ -2 & 3 \\end{bmatrix} \\begin{bmatrix} 3 & -2 \\\\ 2 & 3 \\end{bmatrix}^{-1} = \\frac{1}{13}\\begin{bmatrix} -5 & -12 \\\\ -12 & 5 \\end{bmatrix}$.',
    },
    {
      id: 'hk242-1111-q14',
      number: 14,
      groupId: 'hk242-g-12-14',
      topic: 'linear-map',
      prompt: 'Tìm $f(g(2, 4))$.',
      choices: [
        { key: 'A', content: 'Các câu khác sai.' },
        { key: 'B', content: '$(-12, -6)$.' },
        { key: 'C', content: '$\\left(\\frac{100}{13}, \\frac{162}{13}\\right)$.' },
        { key: 'D', content: '$\\left(-\\frac{158}{13}, -\\frac{54}{13}\\right)$.' },
        { key: 'E', content: '$\\left(-\\frac{58}{13}, -\\frac{4}{13}\\right)$.' },
      ],
      correctKey: 'D',
      explanation:
        'Trước hết $g(2, 4) = \\frac{1}{13}\\begin{bmatrix} -5 & -12 \\\\ -12 & 5 \\end{bmatrix}\\begin{bmatrix} 2 \\\\ 4 \\end{bmatrix} = \\left(-\\frac{58}{13}, -\\frac{4}{13}\\right)$.\nTìm ma trận $A_f = \\begin{bmatrix} 1 & 2 \\\\ 1 & 1 \\end{bmatrix}\\begin{bmatrix} 3 & 2 \\\\ 2 & 1 \\end{bmatrix}^{-1} = \\begin{bmatrix} 3 & -4 \\\\ 1 & -1 \\end{bmatrix}$.\nVậy $f(g(2, 4)) = \\begin{bmatrix} 3 & -4 \\\\ 1 & -1 \\end{bmatrix}\\begin{bmatrix} -58/13 \\\\ -4/13 \\end{bmatrix} = \\left(-\\frac{158}{13}, -\\frac{54}{13}\\right)$.',
    },
    {
      id: 'hk242-1111-q15',
      number: 15,
      groupId: 'hk242-g-15-17',
      topic: 'eigen-diag',
      prompt: 'Trị riêng nhỏ $\\lambda_1$ của ma trận $A$ là',
      choices: [
        { key: 'A', content: '$2$.' },
        { key: 'B', content: '$3$.' },
        { key: 'C', content: '$5$.' },
        { key: 'D', content: '$4$.' },
        { key: 'E', content: 'Các câu khác sai.' },
      ],
      correctKey: 'B',
      explanation:
        '$A$ là ma trận tam giác dưới nên các trị riêng nằm trên đường chéo chính là $4$ và $3$. Vậy trị riêng nhỏ là $\\lambda_1 = 3$.',
    },
    {
      id: 'hk242-1111-q16',
      number: 16,
      groupId: 'hk242-g-15-17',
      topic: 'eigen-diag',
      prompt: 'Một véc tơ riêng ứng với trị riêng $\\lambda = 4$ là',
      choices: [
        { key: 'A', content: '$(0, 1)^T$.' },
        { key: 'B', content: 'Các câu khác sai.' },
        { key: 'C', content: '$(1, 0)^T$.' },
        { key: 'D', content: '$(0, 0)^T$.' },
        { key: 'E', content: '$(1, -1)^T$.' },
      ],
      correctKey: 'E',
      explanation:
        'Giải $(A - 4I)x = 0 \\iff \\begin{bmatrix} 0 & 0 \\\\ -1 & -1 \\end{bmatrix}\\begin{bmatrix} x_1 \\\\ x_2 \\end{bmatrix} = \\begin{bmatrix} 0 \\\\ 0 \\end{bmatrix} \\iff x_1 + x_2 = 0$. Chọn $x_1 = 1 \\Rightarrow x = (1, -1)^T$. (Chú ý bẫy $(0, 0)^T$ không bao giờ là véc tơ riêng!).',
    },
    {
      id: 'hk242-1111-q17',
      number: 17,
      groupId: 'hk242-g-15-17',
      topic: 'eigen-diag',
      prompt: 'Cho đa thức $f(x) = x^2 - 7x + 2$. Tìm tất cả các trị riêng của ma trận $B = f(A)$.',
      choices: [
        { key: 'A', content: '$\\{-2, 5\\}$.' },
        { key: 'B', content: '$\\{-10\\}$.' },
        { key: 'C', content: 'Các câu khác sai.' },
        { key: 'D', content: '$\\{-13\\}$.' },
        { key: 'E', content: '$\\emptyset$.' },
      ],
      correctKey: 'B',
      explanation:
        'Trị riêng của $B = f(A)$ là $f(3) = 9 - 21 + 2 = -10$ và $f(4) = 16 - 28 + 2 = -10$. Tập hợp tất cả các trị riêng là $\\{-10\\}$.',
    },
    {
      id: 'hk242-1111-q18',
      number: 18,
      groupId: 'hk242-g-18-20',
      topic: 'eigen-diag',
      prompt: 'Tìm tất cả các giá trị của $m$ để $\\lambda = 3$ là một trị riêng của $A$.',
      choices: [
        { key: 'A', content: '$\\forall m \\in \\mathbb{R}$.' },
        { key: 'B', content: '$m = -\\frac{3}{2}$.' },
        { key: 'C', content: '$m = 0$.' },
        { key: 'D', content: 'Không tồn tại $m$.' },
        { key: 'E', content: 'Các câu khác sai.' },
      ],
      correctKey: 'B',
      explanation:
        '$\\det(A - 3I) = \\det\\begin{bmatrix} -2 & 1 & 3 \\\\ 1 & -2 & m \\\\ -2 & 2 & 3 \\end{bmatrix}$. Cộng hàng $1$ vào hàng $3$ (hoặc lấy $h_3 - h_1$) được $\\det\\begin{bmatrix} -2 & 1 & 3 \\\\ 1 & -2 & m \\\\ 0 & 1 & 0 \\end{bmatrix} = -( -2m - 3 ) = 2m + 3 = 0 \\iff m = -\\frac{3}{2}$.',
    },
    {
      id: 'hk242-1111-q19',
      number: 19,
      groupId: 'hk242-g-18-20',
      topic: 'eigen-diag',
      prompt: 'Với $m = -1$, hãy tìm tập tất cả các trị riêng của $A$.',
      choices: [
        { key: 'A', content: '$\\{2, 4\\}$.' },
        { key: 'B', content: '$\\{4\\}$.' },
        { key: 'C', content: '$\\{2, 4, 5\\}$.' },
        { key: 'D', content: '$\\{2\\}$.' },
        { key: 'E', content: 'Các câu khác sai.' },
      ],
      correctKey: 'A',
      explanation:
        'Với $m = -1$: $\\operatorname{tr}(A) = 8$, $A_{11}+A_{22}+A_{33} = (6+2) + (6+6) + (1-1) = 20$, $\\det(A) = 16$. Phương trình đặc trưng: $-\\lambda^3 + 8\\lambda^2 - 20\\lambda + 16 = 0 \\iff -(\\lambda - 4)(\\lambda - 2)^2 = 0$. Tập trị riêng là $\\{2, 4\\}$.',
    },
    {
      id: 'hk242-1111-q20',
      number: 20,
      groupId: 'hk242-g-18-20',
      topic: 'eigen-diag',
      prompt: 'Với $m = -1$, khẳng định nào sau đây đúng về ma trận $A$?',
      choices: [
        { key: 'A', content: 'Các câu khác sai.' },
        { key: 'B', content: '$A$ có trị riêng kép và chéo hoá được.' },
        { key: 'C', content: '$\\operatorname{Alg}(\\lambda) = \\operatorname{Geo}(\\lambda)$, với $\\lambda$ là trị riêng tuỳ ý của $A$.' },
        { key: 'D', content: '$A$ không chéo hoá được.' },
        { key: 'E', content: '$A$ có $3$ trị riêng phân biệt.' },
      ],
      correctKey: 'D',
      explanation:
        'Với $m = -1$, trị riêng kép $\\lambda = 2$ có $\\text{BĐS} = 2$. Xét $A - 2I = \\begin{bmatrix} -1 & 1 & 3 \\\\ 1 & -1 & -1 \\\\ -2 & 2 & 4 \\end{bmatrix}$ có hạng bằng $2$ (hai cột $1, 2$ tỉ lệ nhưng cột $3$ độc lập với cột $1$), nên $\\text{BHH} = 3 - 2 = 1 < 2$. Do đó $A$ không chéo hoá được.',
    },
    {
      id: 'hk242-1111-q21',
      number: 21,
      groupId: 'hk242-g-21-22',
      topic: 'applications',
      prompt: 'Hỏi sau $9$ tháng kể từ khi căn tin $B$ hoạt động, tỉ lệ sinh viên mua thức ăn ở căn tin $A$ là bao nhiêu $\\%$? (Kết quả làm tròn đến hàng phần chục).',
      choices: [
        { key: 'A', content: '$61.7\\%$.' },
        { key: 'B', content: '$55.6\\%$.' },
        { key: 'C', content: 'Các câu khác sai.' },
        { key: 'D', content: '$36.4\\%$.' },
        { key: 'E', content: '$44.4\\%$.' },
      ],
      correctKey: 'E',
      explanation:
        'Ma trận Markov theo chu kỳ $1$ quý ($3$ tháng) là $M = \\begin{bmatrix} 0.70 & 0.15 \\\\ 0.30 & 0.85 \\end{bmatrix}$, $X_0 = \\begin{bmatrix} 1 \\\\ 0 \\end{bmatrix}$. Sau $9$ tháng ($3$ quý):\n- $X_1 = (0.70,\\; 0.30)^T$\n- $X_2 = (0.535,\\; 0.465)^T$\n- $X_3 = (0.44425,\\; 0.55575)^T \\approx 44.4\\%$.',
    },
    {
      id: 'hk242-1111-q22',
      number: 22,
      groupId: 'hk242-g-21-22',
      topic: 'applications',
      prompt: 'Căn tin $A$ sẽ ngưng hoạt động nếu tỉ lệ sinh viên mua thức ăn ở căn tin $A$ ít hơn $50\\%$. Hỏi sau mấy quý kể từ khi căn tin $B$ hoạt động thì căn tin $A$ ngưng hoạt động?',
      choices: [
        { key: 'A', content: 'Các câu khác sai.' },
        { key: 'B', content: '$3$.' },
        { key: 'C', content: '$1$.' },
        { key: 'D', content: 'Căn tin $A$ không ngưng hoạt động.' },
        { key: 'E', content: '$5$.' },
      ],
      correctKey: 'B',
      explanation:
        'Từ kết quả tính ở Câu 21: sau quý $1$ là $70\\%$, sau quý $2$ là $53.5\\% > 50\\%$, sang quý $3$ giảm xuống $44.425\\% < 50\\%$. Vậy sau $3$ quý thì căn tin $A$ ngưng hoạt động.',
    },
  ],
};
