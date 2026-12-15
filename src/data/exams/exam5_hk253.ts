import type { Exam } from '../../types/exam';

export const EXAM_5_HK253: Exam = {
  id: 'hk253-2086',
  title: 'Đề thi Cuối kỳ — Kỳ 253 (2025)',
  semester: 'Kỳ 253 · 2025',
  examDate: '20/08/2026',
  examCode: '2086',
  source: 'Henly Course',
  durationMinutes: 70,
  totalQuestions: 22,
  choiceCount: 4,
  groups: [
    {
      id: 'hk253-g-21-22',
      label: 'Đề từ Câu 21 đến Câu 22',
      sharedStem:
        'Độ tuổi của một loài động vật được chia làm $3$ lớp: lớp I từ $0$ đến $2$ năm, lớp II từ $2$ đến $4$ năm và lớp III từ $4$ năm trở lên. Biết rằng trung bình sau mỗi $2$ năm, mỗi con lớp I sinh được $0.8$ con; mỗi con lớp II sinh được $5.3$ con; mỗi con lớp III sinh được $2$ con. Tỉ lệ sống sót của lớp I, lớp II và lớp III sau mỗi $2$ năm lần lượt là $70\\%$, $80\\%$ và $30\\%$. Giả sử ban đầu người ta mua mỗi lớp $100$ con về nuôi.',
    },
  ],
  questions: [
    {
      id: 'hk253-2086-q01',
      number: 1,
      topic: 'euclidean',
      prompt: 'Biểu thức nào sau đây là một tích vô hướng?',
      choices: [
        { key: 'A', content: '$(x, y) = x_1 y_1 + x_2 y_2 + x_3 y_3,\\; \\forall x, y \\in \\mathbb{R}^3$.' },
        { key: 'B', content: '$(f, g) = \\int_0^1 [f(x) + 2g(x)]\\,dx,\\; \\forall f, g \\in C[0, 1]$.' },
        { key: 'C', content: '$(x, y) = x_1 y_1 + 3x_1 y_2 + 3x_2 y_1 + 2x_2 y_2,\\; \\forall x, y \\in \\mathbb{R}^2$.' },
        { key: 'D', content: '$(x, y) = 3x_1 y_1 - 2x_2 y_2,\\; \\forall x, y \\in \\mathbb{R}^2$.' },
      ],
      correctKey: 'A',
      explanation:
        'A là tích vô hướng chính tắc trên $\\mathbb{R}^3$.\nB không đối xứng và không tuyến tính; C có $\\Delta_2 = 1\\cdot 2 - 3^2 = -7 < 0$; D có phần tử đường chéo $-2 < 0$.',
    },
    {
      id: 'hk253-2086-q02',
      number: 2,
      topic: 'linear-map',
      prompt:
        'Trong $\\mathbb{R}^2$ với tích vô hướng chính tắc, cho $f$ là phép chiếu vuông góc xuống đường thẳng $\\Delta: 4x_1 + 2x_2 = 0$. Tìm $f(x_1, x_2)$.',
      choices: [
        { key: 'A', content: '$\\left(-\\frac{1}{5}x_1 - \\frac{3x_2}{5},\\; -\\frac{9x_1}{5} + \\frac{3x_2}{5}\\right)$.' },
        { key: 'B', content: '$\\left(\\frac{x_1}{5} + \\frac{2x_2}{5},\\; -\\frac{2x_1}{5} + \\frac{4x_2}{5}\\right)$.' },
        { key: 'C', content: '$\\left(\\frac{6x_1}{5} - \\frac{2x_2}{5},\\; -\\frac{2x_1}{5} + \\frac{4x_2}{5}\\right)$.' },
        { key: 'D', content: '$\\left(\\frac{x_1}{5} - \\frac{2x_2}{5},\\; -\\frac{2x_1}{5} + \\frac{4x_2}{5}\\right)$.' },
      ],
      correctKey: 'D',
      explanation:
        'Chọn $u_1 = (1, -2) \\in \\Delta$ ($f(u_1) = u_1$) và $u_2 = (2, 1) \\perp \\Delta$ ($f(u_2) = (0, 0)$).\nMa trận chính tắc $A = \\begin{bmatrix} 1 & 0 \\\\ -2 & 0 \\end{bmatrix} \\begin{bmatrix} 1 & 2 \\\\ -2 & 1 \\end{bmatrix}^{-1} = \\frac{1}{5}\\begin{bmatrix} 1 & -2 \\\\ -2 & 4 \\end{bmatrix}$.\nDo đó $f(x_1, x_2) = \\left(\\frac{x_1}{5} - \\frac{2x_2}{5},\\; -\\frac{2x_1}{5} + \\frac{4x_2}{5}\\right)$.',
    },
    {
      id: 'hk253-2086-q03',
      number: 3,
      topic: 'euclidean',
      prompt:
        'Trong $\\mathbb{R}^2$ với tích vô hướng $(x, y) = 3x_1 y_1 - 2x_1 y_2 - 2x_2 y_1 + 5x_2 y_2$, tính độ dài của véc tơ $u = (3, -2)$.',
      choices: [
        { key: 'A', content: '$\\sqrt{47}$.' },
        { key: 'B', content: '$\\sqrt{59}$.' },
        { key: 'C', content: '$\\sqrt{71}$.' },
        { key: 'D', content: '$\\sqrt{23}$.' },
      ],
      correctKey: 'C',
      explanation:
        '$\\|u\\| = \\sqrt{3(3)^2 - 2(3)(-2) - 2(-2)(3) + 5(-2)^2} = \\sqrt{27 + 12 + 12 + 20} = \\sqrt{71}$.',
    },
    {
      id: 'hk253-2086-q04',
      number: 4,
      topic: 'eigen-diag',
      prompt: 'Cho ma trận $A = \\begin{bmatrix} 2 & 0 & 0 \\\\ -1 & 1 & 0 \\\\ 2 & 4 & 3 \\end{bmatrix}$. Tập hợp tất cả các trị riêng của $A$ là:',
      choices: [
        { key: 'A', content: '$\\{4, 1, 3\\}$.' },
        { key: 'B', content: '$\\{5, 1, 3\\}$.' },
        { key: 'C', content: '$\\{2, 1, 3\\}$.' },
        { key: 'D', content: '$\\{2, 0, 3\\}$.' },
      ],
      correctKey: 'C',
      explanation:
        '$A$ là ma trận tam giác dưới nên các trị riêng nằm trên đường chéo chính: $\\{2, 1, 3\\}$.',
    },
    {
      id: 'hk253-2086-q05',
      number: 5,
      topic: 'linear-map',
      prompt:
        'Cho ánh xạ tuyến tính $f: \\mathbb{R}^2 \\to \\mathbb{R}^2$ với $f(x_1, x_2) = (3x_1 + 2x_2,\\; 6x_1 + 4x_2)$. Tìm $m$ để $x = (-3, m) \\in \\ker(f)$.',
      choices: [
        { key: 'A', content: '$m = -\\frac{9}{2}$.' },
        { key: 'B', content: '$m = \\frac{7}{2}$.' },
        { key: 'C', content: '$m = \\frac{9}{2}$.' },
        { key: 'D', content: '$m = \\frac{5}{2}$.' },
      ],
      correctKey: 'C',
      explanation:
        '$x \\in \\ker(f) \\iff f(-3, m) = (0, 0) \\iff 3(-3) + 2m = 0 \\iff m = \\frac{9}{2}$.',
    },
    {
      id: 'hk253-2086-q06',
      number: 6,
      topic: 'eigen-diag',
      prompt: 'Cho ma trận $A = \\begin{bmatrix} 3 & -2 \\\\ m & 1 \\end{bmatrix}$. Đa thức đặc trưng $P_A(x)$ của $A$ là:',
      choices: [
        { key: 'A', content: '$x^2 + 5mx + m - 3$.' },
        { key: 'B', content: '$x^2 + (m - 2)x + 2m + 1$.' },
        { key: 'C', content: '$x^2 - 4x + 3 + 2m$.' },
        { key: 'D', content: '$x^2 - (m - 2)x + 5 - 2m$.' },
      ],
      correctKey: 'C',
      explanation:
        '$P_A(x) = \\det(A - xI) = (3 - x)(1 - x) - (-2)m = x^2 - 4x + 3 + 2m$.',
    },
    {
      id: 'hk253-2086-q07',
      number: 7,
      topic: 'eigen-diag',
      prompt:
        'Cho ma trận $A = \\begin{bmatrix} -28 & -42 & -54 \\\\ 48 & 80 & 108 \\\\ -24 & -42 & -58 \\end{bmatrix}$ và véc tơ $x = (m, -2, 3)^T$. Tìm $m$ để $x$ là véc tơ riêng của $A$.',
      choices: [
        { key: 'A', content: '$m = -\\frac{9}{4}$.' },
        { key: 'B', content: '$m = -\\frac{1}{4}$.' },
        { key: 'C', content: '$m = -\\frac{21}{4}$.' },
        { key: 'D', content: '$m = -\\frac{13}{4}$.' },
      ],
      correctKey: 'D',
      explanation:
        'Ta có $Ax = \\begin{bmatrix} -28m - 78 \\\\ 48m + 164 \\\\ -24m - 90 \\end{bmatrix} = \\lambda \\begin{bmatrix} m \\\\ -2 \\\\ 3 \\end{bmatrix}$.\nTừ hàng 2 và 3: $\\frac{48m + 164}{-2} = \\frac{-24m - 90}{3} \\iff -24m - 82 = -8m - 30 \\iff -16m = 52 \\iff m = -\\frac{13}{4}$ (kiểm tra lại cho $\\lambda = -4$ và thành phần 1: $-28(-\\frac{13}{4}) - 78 = 13 = (-4)(-\\frac{13}{4})$, thỏa mãn).',
    },
    {
      id: 'hk253-2086-q08',
      number: 8,
      topic: 'euclidean',
      prompt:
        'Trong $\\mathbb{R}^3$ với tích vô hướng $(x, y) = 3x_1 y_1 + x_2 y_2 - x_2 y_3 - x_3 y_2 + 3x_3 y_3$, cho $u = (-2, 1, 3)$ và $v = (3, -2, m)$. Tìm $m$ để $u \\perp v$.',
      choices: [
        { key: 'A', content: '$m = \\frac{7}{4}$.' },
        { key: 'B', content: '$m = -\\frac{7}{4}$.' },
        { key: 'C', content: '$m = \\frac{11}{4}$.' },
        { key: 'D', content: '$m = \\frac{5}{4}$.' },
      ],
      correctKey: 'A',
      explanation:
        '$(u, v) = 3(-2)(3) + 1(-2) - 1\\cdot m - 3(-2) + 3(3)m = -18 - 2 - m + 6 + 9m = -14 + 8m = 0 \\iff m = \\frac{7}{4}$.',
    },
    {
      id: 'hk253-2086-q09',
      number: 9,
      topic: 'linear-map',
      prompt:
        'Cho $f, g: \\mathbb{R}^3 \\to \\mathbb{R}^3$ với $f(x_1, x_2, x_3) = (2x_1 - 2x_2 - 3x_3,\\; -3x_1 - x_2 - 3x_3,\\; -x_1 + 3x_2 + x_3)$ và $g(x_1, x_2, x_3) = (x_1 - 3x_2 - 3x_3,\\; 3x_1 + x_2 + x_3,\\; -x_1 + 2x_2 + 2x_3)$. Ma trận chính tắc của $f \\circ g$ là:',
      choices: [
        { key: 'A', content: '$\\begin{bmatrix} 3 & -5 & -6 \\\\ 0 & 0 & -2 \\\\ -2 & 5 & 3 \\end{bmatrix}$.' },
        { key: 'B', content: '$\\begin{bmatrix} 14 & -8 & 3 \\\\ 2 & -4 & -11 \\\\ -10 & 6 & -1 \\end{bmatrix}$.' },
        { key: 'C', content: '$\\begin{bmatrix} -1 & -14 & -14 \\\\ -3 & 2 & 2 \\\\ 7 & 8 & 8 \\end{bmatrix}$.' },
        { key: 'D', content: '$\\begin{bmatrix} 4 & -8 & -9 \\\\ 3 & 1 & -1 \\\\ -3 & 7 & 5 \\end{bmatrix}$.' },
      ],
      correctKey: 'C',
      explanation:
        '$A_{f \\circ g} = A_f \\cdot A_g = \\begin{bmatrix} 2 & -2 & -3 \\\\ -3 & -1 & -3 \\\\ -1 & 3 & 1 \\end{bmatrix} \\begin{bmatrix} 1 & -3 & -3 \\\\ 3 & 1 & 1 \\\\ -1 & 2 & 2 \\end{bmatrix} = \\begin{bmatrix} -1 & -14 & -14 \\\\ -3 & 2 & 2 \\\\ 7 & 8 & 8 \\end{bmatrix}$.',
    },
    {
      id: 'hk253-2086-q10',
      number: 10,
      topic: 'eigen-diag',
      prompt:
        'Cho ma trận $A$ cấp $3$ có véc tơ riêng $v = (4, 2, 2)^T$ ứng với trị riêng $\\lambda = -4$. Tính $(A^2 + 3A) \\cdot v$.',
      choices: [
        { key: 'A', content: '$(16, 8, 8)^T$.' },
        { key: 'B', content: '$(12, 9, 4)^T$.' },
        { key: 'C', content: '$(21, 6, 13)^T$.' },
        { key: 'D', content: '$(20, 12, 11)^T$.' },
      ],
      correctKey: 'A',
      explanation:
        'Do $Av = -4v$ nên $(A^2 + 3A)v = ((-4)^2 + 3(-4))v = 4(4, 2, 2)^T = (16, 8, 8)^T$.',
    },
    {
      id: 'hk253-2086-q11',
      number: 11,
      topic: 'matrix-system',
      prompt:
        'Cho ma trận $A = \\begin{bmatrix} 1 & 2 & -1 & 3 \\\\ 2 & 1 & -3 & a \\\\ 3 & -1 & 2 & b \\\\ -1 & 2 & 1 & c \\end{bmatrix}$. Tìm hệ số của $b$ trong khai triển $\\det(A)$.',
      choices: [
        { key: 'A', content: '$4$.' },
        { key: 'B', content: '$-2$.' },
        { key: 'C', content: '$6$.' },
        { key: 'D', content: '$-4$.' },
      ],
      correctKey: 'D',
      explanation:
        'Hệ số của $b = a_{34}$ trong $\\det(A)$ là phần bù đại số $C_{34} = (-1)^{3+4} \\det \\begin{bmatrix} 1 & 2 & -1 \\\\ 2 & 1 & -3 \\\\ -1 & 2 & 1 \\end{bmatrix} = -4$.',
    },
    {
      id: 'hk253-2086-q12',
      number: 12,
      topic: 'linear-map',
      prompt:
        'Cho ánh xạ tuyến tính $f: \\mathbb{R}^2 \\to \\mathbb{R}^2$ với $f(x_1, x_2) = (-x_1 + 2x_2,\\; x_1 - 2x_2)$. Tìm $m$ để $y = (-6, m) \\in \\operatorname{Im}(f)$.',
      choices: [
        { key: 'A', content: '$6$.' },
        { key: 'B', content: '$3$.' },
        { key: 'C', content: '$10$.' },
        { key: 'D', content: '$5$.' },
      ],
      correctKey: 'A',
      explanation:
        'Mọi ảnh $f(x_1, x_2) = (t, -t)$ với $t = -x_1 + 2x_2$, nên hai thành phần luôn đối nhau. Để $y = (-6, m) \\in \\operatorname{Im}(f)$ thì $m = 6$.',
    },
    {
      id: 'hk253-2086-q13',
      number: 13,
      topic: 'matrix-system',
      prompt:
        'Tìm $m$ để ma trận $A = \\begin{bmatrix} 1 & -3 & 1 & -1 & -2 \\\\ 2 & 1 & 2 & 0 & -1 \\\\ -1 & -4 & -1 & m & -1 \\\\ 0 & -7 & 0 & -2 & -3 \\end{bmatrix}$ có hạng bằng $2$.',
      choices: [
        { key: 'A', content: '$m = 1$.' },
        { key: 'B', content: '$m = -1$.' },
        { key: 'C', content: '$m = 2$.' },
        { key: 'D', content: '$m = -2$.' },
      ],
      correctKey: 'B',
      explanation:
        'Biến đổi sơ cấp theo hàng ($h_2 - 2h_1$, $h_3 + h_1$):\n$\\begin{bmatrix} 1 & -3 & 1 & -1 & -2 \\\\ 0 & 7 & 0 & 2 & 3 \\\\ 0 & -7 & 0 & m - 1 & -3 \\\\ 0 & -7 & 0 & -2 & -3 \\end{bmatrix}$.\nDòng 2 và dòng 4 đối nhau; để $\\operatorname{rank}(A) = 2$ thì dòng 3 phải tỉ lệ với dòng 4 (bằng cách triệt tiêu khi cộng với dòng 2), tức $m - 1 = -2 \\iff m = -1$.',
    },
    {
      id: 'hk253-2086-q14',
      number: 14,
      topic: 'vector-subspace',
      prompt:
        'Trong $\\mathbb{R}^3$, cho tập hợp $M = \\{(1, 2, -1),\\; (2, 1, 1),\\; (3, 3, 0)\\}$ và véc tơ $x = (4, 5, m)$. Tìm $m$ để $x$ là một tổ hợp tuyến tính của $M$.',
      choices: [
        { key: 'A', content: '$m \\in \\mathbb{R}$.' },
        { key: 'B', content: '$m = -1$.' },
        { key: 'C', content: 'Không tồn tại $m$.' },
        { key: 'D', content: '$m = 1$.' },
      ],
      correctKey: 'B',
      explanation:
        'Nhận thấy $(3, 3, 0) = (1, 2, -1) + (2, 1, 1)$, nên $\\operatorname{rank}(M) = 2$.\nĐể $x = a(1, 2, -1) + b(2, 1, 1)$ ta giải $\\begin{cases} a + 2b = 4 \\\\ 2a + b = 5 \\end{cases} \\iff a = 2,\\; b = 1$. Khi đó $m = -a + b = -2 + 1 = -1$.',
    },
    {
      id: 'hk253-2086-q15',
      number: 15,
      topic: 'vector-subspace',
      prompt:
        'Trong $\\mathbb{R}^2$, cho $P_{F \\leftarrow E} = \\begin{bmatrix} -1 & 4 \\\\ 0 & -1 \\end{bmatrix}$ là ma trận chuyển cơ sở từ $E$ sang $F$. Biết $[x]_F = (15, -4)^T$, tìm $[x]_E$.',
      choices: [
        { key: 'A', content: '$(11, -6)^T$.' },
        { key: 'B', content: '$(1, 4)^T$.' },
        { key: 'C', content: '$(52, -30)^T$.' },
        { key: 'D', content: '$(-1, -8)^T$.' },
      ],
      correctKey: 'B',
      explanation:
        '$[x]_E = P_{F \\leftarrow E}^{-1} [x]_F = \\begin{bmatrix} -1 & -4 \\\\ 0 & -1 \\end{bmatrix} \\begin{bmatrix} 15 \\\\ -4 \\end{bmatrix} = \\begin{bmatrix} 1 \\\\ 4 \\end{bmatrix}$.',
    },
    {
      id: 'hk253-2086-q16',
      number: 16,
      topic: 'vector-subspace',
      prompt:
        'Cho ma trận $A = \\begin{bmatrix} 3 & 1 & -5 & 5 \\\\ -2 & -2 & 4 & -2 \\\\ 3 & 3 & -6 & 3 \\end{bmatrix}$. Tìm một cơ sở của không gian nghiệm $V = \\{x \\in \\mathbb{R}^4 \\mid Ax = 0\\}$.',
      choices: [
        { key: 'A', content: '$\\left\\{\\left(\\frac{5}{2}, \\frac{1}{2}, 1, 0\\right),\\; (-2, 1, 0, 1)\\right\\}$.' },
        { key: 'B', content: '$\\left\\{\\left(\\frac{3}{2}, \\frac{1}{2}, 1, 0\\right),\\; (-2, 1, 0, 1),\\; \\left(-\\frac{1}{2}, \\frac{3}{2}, 1, 1\\right)\\right\\}$.' },
        { key: 'C', content: '$\\{(3, -2, 3),\\; (1, -2, 3),\\; (-5, 4, -6),\\; (5, -2, 3)\\}$.' },
        { key: 'D', content: '$\\left\\{\\left(\\frac{3}{2}, \\frac{1}{2}, 1, 0\\right),\\; (-2, 1, 0, 1)\\right\\}$.' },
      ],
      correctKey: 'D',
      explanation:
        'Hàng 2 và hàng 3 tỉ lệ, hệ tương đương $\\begin{cases} 3x_1 + x_2 - 5x_3 + 5x_4 = 0 \\\\ x_1 + x_2 - 2x_3 + x_4 = 0 \\end{cases} \\iff \\begin{cases} x_1 = \\frac{3}{2} x_3 - 2x_4 \\\\ x_2 = \\frac{1}{2} x_3 + x_4 \\end{cases}$.\nCho $(x_3, x_4) = (1, 0)$ và $(0, 1)$ thu được $\\left\\{\\left(\\frac{3}{2}, \\frac{1}{2}, 1, 0\\right),\\; (-2, 1, 0, 1)\\right\\}$.',
    },
    {
      id: 'hk253-2086-q17',
      number: 17,
      topic: 'vector-subspace',
      prompt:
        'Trong $\\mathbb{R}^3$, cho tập hợp $M = \\{(1, 3, 2),\\; (2, -1, 3),\\; (4, 1, m)\\}$. Tìm $m$ để $M$ là tập sinh của $\\mathbb{R}^3$.',
      choices: [
        { key: 'A', content: '$m = 0$.' },
        { key: 'B', content: '$m \\neq 0$.' },
        { key: 'C', content: '$m \\neq \\frac{45}{7}$.' },
        { key: 'D', content: '$m = \\frac{45}{7}$.' },
      ],
      correctKey: 'C',
      explanation:
        '$M$ gồm $3$ véc tơ trong $\\mathbb{R}^3$, nên $M$ là tập sinh khi và chỉ khi $\\det \\begin{bmatrix} 1 & 3 & 2 \\\\ 2 & -1 & 3 \\\\ 4 & 1 & m \\end{bmatrix} \\neq 0 \\iff -7m + 45 \\neq 0 \\iff m \\neq \\frac{45}{7}$.',
    },
    {
      id: 'hk253-2086-q18',
      number: 18,
      topic: 'euclidean',
      prompt:
        'Trong $\\mathbb{R}^2$ với tích vô hướng $(x, y) = 5x_1 y_1 - 2x_1 y_2 - 2x_2 y_1 + 2x_2 y_2$, cho $V = \\langle (2, 1) \\rangle$. Tìm $m$ để $u = (-1, m) \\in V^\\perp$.',
      choices: [
        { key: 'A', content: '$m = 4$.' },
        { key: 'B', content: '$m = -2$.' },
        { key: 'C', content: '$m = -4$.' },
        { key: 'D', content: '$m = 2$.' },
      ],
      correctKey: 'C',
      explanation:
        '$u \\in V^\\perp \\iff ((2, 1), (-1, m)) = 0 \\iff 5(2)(-1) - 2(2)m - 2(1)(-1) + 2(1)m = -10 - 4m + 2 + 2m = -8 - 2m = 0 \\iff m = -4$.',
    },
    {
      id: 'hk253-2086-q19',
      number: 19,
      topic: 'linear-map',
      prompt:
        'Cho ánh xạ tuyến tính $f : \\mathbb{R}^3 \\to \\mathbb{R}^3$ có ma trận trong cơ sở $E = \\{(1, 0, 1),\\; (2, 1, 1),\\; (1, 2, 0)\\}$ là $A_E = \\begin{bmatrix} -11 & -9 & 10 \\\\ 11 & 10 & -7 \\\\ -6 & -5 & 4 \\end{bmatrix}$. Tìm $f(2, -3, 4)$.',
      choices: [
        { key: 'A', content: '$(45, -36, 19)$.' },
        { key: 'B', content: '$(19, -6, -4)$.' },
        { key: 'C', content: '$(13, -10, 4)$.' },
        { key: 'D', content: '$(19, 6, -8)$.' },
      ],
      correctKey: 'B',
      explanation:
        'Từ $E = \\begin{bmatrix} 1 & 2 & 1 \\\\ 0 & 1 & 2 \\\\ 1 & 1 & 0 \\end{bmatrix}$, giải $E[x]_E = (2, -3, 4)^T$ được $[x]_E = (5, -1, -1)^T$.\nSuy ra $[f(x)]_E = A_E \\begin{bmatrix} 5 \\\\ -1 \\\\ -1 \\end{bmatrix} = \\begin{bmatrix} -56 \\\\ 52 \\\\ -29 \\end{bmatrix}$.\nChuyển về cơ sở chính tắc: $f(2, -3, 4) = E [f(x)]_E = (19, -6, -4)^T$.',
    },
    {
      id: 'hk253-2086-q20',
      number: 20,
      topic: 'eigen-diag',
      prompt:
        'Cho ma trận $A = \\begin{bmatrix} 5 & 2 & -2 \\\\ 3 & 12 & 3 \\\\ -2 & 0 & 7 \\end{bmatrix}$. Tìm tất cả các véc tơ riêng ứng với trị riêng $\\lambda = 3$.',
      choices: [
        { key: 'A', content: '$(2t, t, t),\\; t \\neq 0$.' },
        { key: 'B', content: '$(-2t, -t, t),\\; t \\neq 0$.' },
        { key: 'C', content: '$(t, -2t, t),\\; t \\neq 0$.' },
        { key: 'D', content: '$(2t, -t, t),\\; t \\neq 0$.' },
      ],
      correctKey: 'D',
      explanation:
        'Giải $(A - 3I)x = 0$, với $A - 3I = \\begin{bmatrix} 2 & 2 & -2 \\\\ 3 & 9 & 3 \\\\ -2 & 0 & 4 \\end{bmatrix}$.\nTừ hàng 3: $-2x_1 + 4x_3 = 0 \\Rightarrow x_1 = 2x_3$. Thay vào hàng 1: $4x_3 + 2x_2 - 2x_3 = 0 \\Rightarrow x_2 = -x_3$. Đặt $x_3 = t \\neq 0$ cho $(2t, -t, t)$.',
    },
    {
      id: 'hk253-2086-q21',
      number: 21,
      groupId: 'hk253-g-21-22',
      topic: 'applications',
      prompt: 'Ma trận Leslie của mô hình là:',
      choices: [
        { key: 'A', content: '$\\begin{bmatrix} 0.8 & 5.3 & 2 \\\\ 0.7 & 0 & 0 \\\\ 0 & 0.8 & 0.3 \\end{bmatrix}$.' },
        { key: 'B', content: '$\\begin{bmatrix} 0.8 & 5.3 & 2 \\\\ 0 & 0.7 & 0 \\\\ 0 & 0 & 0.8 \\end{bmatrix}$.' },
        { key: 'C', content: '$\\begin{bmatrix} 0.8 & 5.3 & 2 \\\\ 0.7 & 0 & 0 \\\\ 0 & 0.8 & 0 \\end{bmatrix}$.' },
        { key: 'D', content: '$\\begin{bmatrix} 0 & 0.8 & 5.3 \\\\ 0.7 & 0 & 0 \\\\ 0 & 0.8 & 0.3 \\end{bmatrix}$.' },
      ],
      correctKey: 'A',
      explanation:
        'Hàng 1 chứa các tỉ lệ sinh $(0.8,\\; 5.3,\\; 2)$. Đường chéo phụ dưới chứa tỉ lệ sống sót chuyển lớp $(0.7,\\; 0.8)$, và lớp III mở ("từ $4$ năm trở lên") có tỉ lệ ở lại $0.3$ ở vị trí $(3, 3)$.',
    },
    {
      id: 'hk253-2086-q22',
      number: 22,
      groupId: 'hk253-g-21-22',
      topic: 'applications',
      prompt: 'Hỏi sau $6$ năm, có bao nhiêu con ở lớp II? (Làm tròn đến số nguyên gần nhất).',
      choices: [
        { key: 'A', content: '$567$.' },
        { key: 'B', content: '$810$.' },
        { key: 'C', content: '$867$.' },
        { key: 'D', content: '$1239$.' },
      ],
      correctKey: 'C',
      explanation:
        'Mỗi chu kỳ là $2$ năm nên sau $6$ năm ứng với $n = 3$ chu kỳ, $X_0 = (100, 100, 100)^T$.\n- $X_1 = L X_0 = (810,\\; 70,\\; 110)^T$.\n- $X_2 = L X_1 = (1239,\\; 567,\\; 89)^T$.\n- Lớp II của $X_3 = L X_2$ bằng $0.7 \\times 1239 = 867.3 \\approx 867$ con.',
    },
  ],
};
