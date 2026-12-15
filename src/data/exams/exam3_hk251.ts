import type { Exam } from '../../types/exam';

export const EXAM_3_HK251: Exam = {
  id: 'hk251-2512',
  title: 'Đề thi Cuối kỳ — Kỳ 251 (2025)',
  semester: 'Kỳ 251 · 2025',
  examDate: '23/12/2025',
  examCode: '2512',
  source: 'Henly Course',
  durationMinutes: 70,
  totalQuestions: 22,
  choiceCount: 4,
  groups: [
    {
      id: 'hk251-g-21-22',
      label: 'Đề từ Câu 21 đến Câu 22',
      sharedStem:
        'Một thành phố được chia làm hai vùng: vùng ven (I) và vùng trung tâm (II). Xác suất người dân chuyển từ vùng ven sang trung tâm sau mỗi năm là $0.04$, và từ trung tâm sang vùng ven là $0.04$. Biết dân số toàn thành phố không đổi theo thời gian.',
    },
  ],
  questions: [
    {
      id: 'hk251-2512-q01',
      number: 1,
      topic: 'matrix-system',
      prompt:
        'Cho ma trận $A = \\begin{bmatrix} -2 & 3 & 3 & -1 \\\\ -3 & -1 & -2 & a \\\\ 3 & -2 & -1 & b \\\\ -1 & 3 & 3 & -2 \\end{bmatrix}$, với $a, b \\in \\mathbb{R}$. Tìm điều kiện cần và đủ để $A$ khả nghịch.',
      choices: [
        { key: 'A', content: '$3a + b - 9 = 0$.' },
        { key: 'B', content: '$3a + 3b - 9 \\neq 0$.' },
        { key: 'C', content: '$3a + 3b - 9 = 0$.' },
        { key: 'D', content: '$-9 \\neq 0$.' },
      ],
      correctKey: 'B',
      explanation:
        'Ma trận $A$ khả nghịch khi và chỉ khi $\\det(A) \\neq 0$. Khai triển định thức theo cột 4 (hoặc biến đổi sơ cấp theo hàng $h_1 - h_4$, $h_2 + h_3$) ta thu được $\\det(A) = 3a + 3b - 9$. Vậy $A$ khả nghịch $\\iff 3a + 3b - 9 \\neq 0$.',
    },
    {
      id: 'hk251-2512-q02',
      number: 2,
      topic: 'vector-subspace',
      prompt:
        'Trong $\\mathbb{R}^4$, cho tập hợp $M = \\{(3, -2, 5, -3),\\; (-1, -2, 1, -1),\\; (-2, -3, 3, m)\\}$ và véc tơ $x = (-4, 1, -2, 4)$. Tìm $m$ để $x$ là một tổ hợp tuyến tính của $M$.',
      choices: [
        { key: 'A', content: '$m \\neq 0$.' },
        { key: 'B', content: '$m = 0$.' },
        { key: 'C', content: '$m = -\\frac{5}{12}$.' },
        { key: 'D', content: '$m = 1$.' },
      ],
      correctKey: 'C',
      explanation:
        'Xếp các véc tơ của $M$ và $x$ thành các cột của ma trận mở rộng $(M \\mid x)$:\n$\\det(M \\mid x) = \\begin{vmatrix} 3 & -1 & -2 & -4 \\\\ -2 & -2 & -3 & 1 \\\\ 5 & 1 & 3 & -2 \\\\ -3 & -1 & m & 4 \\end{vmatrix} = 2(12m + 5)$.\nĐể $x$ là tổ hợp tuyến tính của $M$ cần $\\operatorname{rank}(M) = \\operatorname{rank}(M \\mid x)$, nên $\\det(M \\mid x) = 0 \\Rightarrow m = -\\frac{5}{12}$. Kiểm tra lại với $m = -\\frac{5}{12}$ ta có $\\operatorname{rank}(M) = \\operatorname{rank}(M \\mid x) = 3$, hệ có nghiệm duy nhất.',
    },
    {
      id: 'hk251-2512-q03',
      number: 3,
      topic: 'vector-subspace',
      prompt:
        'Trong $\\mathbb{R}^3$, cho tập hợp $M = \\{(-4, 4, 2),\\; (-5, -4, -2),\\; (-2, 3, m)\\}$. Tìm $m$ để $M$ là tập sinh của $\\mathbb{R}^3$.',
      choices: [
        { key: 'A', content: '$m = 0$.' },
        { key: 'B', content: '$m = -1$.' },
        { key: 'C', content: '$m \\neq \\frac{3}{2}$.' },
        { key: 'D', content: '$m \\in \\mathbb{R}$.' },
      ],
      correctKey: 'C',
      explanation:
        'Vì $M$ có đúng $3$ véc tơ trong $\\mathbb{R}^3$ ($\\dim \\mathbb{R}^3 = 3$), nên $M$ là tập sinh của $\\mathbb{R}^3$ khi và chỉ khi $\\det \\begin{bmatrix} -4 & 4 & 2 \\\\ -5 & -4 & -2 \\\\ -2 & 3 & m \\end{bmatrix} \\neq 0$.\nTính được $\\det = 36m - 54 \\neq 0 \\iff m \\neq \\frac{3}{2}$.',
    },
    {
      id: 'hk251-2512-q04',
      number: 4,
      topic: 'vector-subspace',
      prompt:
        'Trong $\\mathbb{R}^2$, cho ma trận chuyển cơ sở từ cơ sở $E$ sang cơ sở $F$ là $P_{F \\leftarrow E} = \\begin{bmatrix} -2 & -1 \\\\ -1 & -1 \\end{bmatrix}$. Biết tọa độ của véc tơ $x$ trong cơ sở $F$ là $[x]_F = (-5, -4)^T$, tìm $[x]_E$.',
      choices: [
        { key: 'A', content: '$[x]_E = (2, -5)^T$.' },
        { key: 'B', content: '$[x]_E = (1, 3)^T$.' },
        { key: 'C', content: '$[x]_E = (14, 9)^T$.' },
        { key: 'D', content: '$[x]_E = (-10, -8)^T$.' },
      ],
      correctKey: 'B',
      explanation:
        'Theo công thức chuyển cơ sở: $[x]_F = P_{F \\leftarrow E} [x]_E \\Rightarrow [x]_E = P_{F \\leftarrow E}^{-1} [x]_F$.\nTa có $P_{F \\leftarrow E}^{-1} = \\frac{1}{(-2)(-1) - (-1)(-1)} \\begin{bmatrix} -1 & 1 \\\\ 1 & -2 \\end{bmatrix} = \\begin{bmatrix} -1 & 1 \\\\ 1 & -2 \\end{bmatrix}$.\nSuy ra $[x]_E = \\begin{bmatrix} -1 & 1 \\\\ 1 & -2 \\end{bmatrix} \\begin{bmatrix} -5 \\\\ -4 \\end{bmatrix} = \\begin{bmatrix} 1 \\\\ 3 \\end{bmatrix}$.',
    },
    {
      id: 'hk251-2512-q05',
      number: 5,
      topic: 'vector-subspace',
      prompt:
        'Trong $\\mathbb{R}^3$, cho cơ sở $E = \\{(2, 2, 1),\\; (3, 3, 1),\\; (3, 2, 4)\\}$ và $[x]_E = (2, 3, 5)^T$. Tìm véc tơ $x$.',
      choices: [
        { key: 'A', content: '$x = (28, 23, 25)^T$.' },
        { key: 'B', content: '$x = (28, 22, 25)^T$.' },
        { key: 'C', content: '$x = (24, 13, -1)^T$.' },
        { key: 'D', content: '$x = (22, -13, -1)^T$.' },
      ],
      correctKey: 'A',
      explanation:
        'Ta có $x = 2(2, 2, 1) + 3(3, 3, 1) + 5(3, 2, 4) = (4 + 9 + 15,\\; 4 + 9 + 10,\\; 2 + 3 + 20) = (28, 23, 25)^T$.',
    },
    {
      id: 'hk251-2512-q06',
      number: 6,
      topic: 'vector-subspace',
      prompt:
        'Cho ma trận $A = \\begin{bmatrix} 1 & 3 & 1 & 1 \\\\ -1 & -3 & -1 & -1 \\\\ 6 & 18 & 6 & 6 \\end{bmatrix}$. Tìm một cơ sở của không gian nghiệm $V = \\{x \\in \\mathbb{R}^4 \\mid Ax = 0\\}$.',
      choices: [
        { key: 'A', content: '$\\{(1, -1, 6)^T,\\; (3, -3, 18)^T,\\; (1, -1, 6)^T,\\; (1, -1, 6)^T\\}$.' },
        { key: 'B', content: '$\\{(-3, 1, 0, 0)^T,\\; (-1, 0, 1, 0)^T\\}$.' },
        { key: 'C', content: '$\\{(-1, 0, 1, 0)^T,\\; (-1, 0, 0, 1)^T\\}$.' },
        { key: 'D', content: '$\\{(-3, 1, 0, 0)^T,\\; (-1, 0, 1, 0)^T,\\; (-1, 0, 0, 1)^T\\}$.' },
      ],
      correctKey: 'D',
      explanation:
        'Ba hàng của $A$ tỉ lệ với nhau nên $\\operatorname{rank}(A) = 1$, hệ $Ax = 0$ tương đương với phương trình $x_1 + 3x_2 + x_3 + x_4 = 0 \\Rightarrow x_1 = -3x_2 - x_3 - x_4$.\nĐặt ba ẩn tự do $(x_2, x_3, x_4)$ lần lượt bằng $(1,0,0), (0,1,0), (0,0,1)$ thu được cơ sở gồm $3$ véc tơ: $\\{(-3, 1, 0, 0)^T,\\; (-1, 0, 1, 0)^T,\\; (-1, 0, 0, 1)^T\\}$.',
    },
    {
      id: 'hk251-2512-q07',
      number: 7,
      topic: 'euclidean',
      prompt: 'Biểu thức nào sau đây là một tích vô hướng?',
      choices: [
        { key: 'A', content: '$\\langle x, y \\rangle = 2x_1 y_1 + 4x_2 y_2,\\; \\forall x, y \\in \\mathbb{R}^2$.' },
        { key: 'B', content: '$\\langle x, y \\rangle = x_1 y_2 + 2x_2 y_1,\\; \\forall x, y \\in \\mathbb{R}^2$.' },
        { key: 'C', content: '$\\langle f, g \\rangle = \\int_{-1}^1 [f(x) + 2g(x)]\\,dx,\\; \\forall f, g \\in C[-1, 1]$.' },
        { key: 'D', content: '$\\langle x, y \\rangle = x_1 y_1 + 3x_1 y_2 + 3x_2 y_1 + 2x_2 y_2,\\; \\forall x, y \\in \\mathbb{R}^2$.' },
      ],
      correctKey: 'A',
      explanation:
        'Đáp án A có ma trận $M = \\begin{bmatrix} 2 & 0 \\\\ 0 & 4 \\end{bmatrix}$ đối xứng và $\\Delta_1 = 2 > 0, \\Delta_2 = 8 > 0$ nên xác định dương.\nĐáp án B không đối xứng; đáp án C không có tính tuyến tính (và $\\langle 0, 0\\rangle = 0$ nhưng $\\langle f, f\\rangle$ có thể âm); đáp án D có $\\Delta_2 = 1\\cdot 2 - 3^2 = -7 < 0$ nên vi phạm tính xác định dương.',
    },
    {
      id: 'hk251-2512-q08',
      number: 8,
      topic: 'euclidean',
      prompt:
        'Trong $\\mathbb{R}^3$ với tích vô hướng $\\langle x, y \\rangle = 4x_1 y_1 + 2x_2 y_2 + 5x_3 y_3$, cho $u = (2, 3, 3)$. Tính độ dài $\\|u\\|$.',
      choices: [
        { key: 'A', content: '$4\\sqrt{6}$.' },
        { key: 'B', content: '$\\sqrt{79}$.' },
        { key: 'C', content: '$3\\sqrt{10}$.' },
        { key: 'D', content: '$5\\sqrt{3}$.' },
      ],
      correctKey: 'B',
      explanation:
        '$\\|u\\| = \\sqrt{\\langle u, u \\rangle} = \\sqrt{4 \\cdot 2^2 + 2 \\cdot 3^2 + 5 \\cdot 3^2} = \\sqrt{16 + 18 + 45} = \\sqrt{79}$.',
    },
    {
      id: 'hk251-2512-q09',
      number: 9,
      topic: 'euclidean',
      prompt:
        'Trong $\\mathbb{R}^3$ với tích vô hướng $\\langle x, y \\rangle = 2x_1 y_1 + 2x_2 y_2 - x_1 y_3 - x_3 y_1 + x_3 y_3$, cho $u = (3, -1, 1)$ và $v = (-1, 1, m)$. Tìm $m$ để $u \\perp v$.',
      choices: [
        { key: 'A', content: '$m = \\frac{11}{2}$.' },
        { key: 'B', content: '$m = \\frac{8}{5}$.' },
        { key: 'C', content: '$m = -\\frac{7}{2}$.' },
        { key: 'D', content: '$m = -\\frac{11}{2}$.' },
      ],
      correctKey: 'C',
      explanation:
        '$u \\perp v \\iff \\langle u, v \\rangle = 0$:\n$2(3)(-1) + 2(-1)(1) - 3m - 1(-1) + 1\\cdot m = -6 - 2 - 3m + 1 + m = -7 - 2m = 0 \\iff m = -\\frac{7}{2}$.',
    },
    {
      id: 'hk251-2512-q10',
      number: 10,
      topic: 'euclidean',
      prompt:
        'Trong $\\mathbb{R}^2$ với tích vô hướng $\\langle x, y \\rangle = 3x_1 y_1 - x_1 y_2 - x_2 y_1 + x_2 y_2$, cho không gian con $V = \\langle u = (3, -3) \\rangle$. Tìm $m$ để $v = (-2, m) \\in V^\\perp$.',
      choices: [
        { key: 'A', content: '$m = -6$.' },
        { key: 'B', content: '$m = -4$.' },
        { key: 'C', content: '$m = 0$.' },
        { key: 'D', content: '$m = 1$.' },
      ],
      correctKey: 'B',
      explanation:
        '$v \\in V^\\perp \\iff \\langle u, v \\rangle = 0$:\n$3(3)(-2) - 3m - (-3)(-2) + (-3)m = -18 - 3m - 6 - 3m = -24 - 6m = 0 \\iff m = -4$.',
    },
    {
      id: 'hk251-2512-q11',
      number: 11,
      topic: 'linear-map',
      prompt:
        'Trong các ánh xạ sau, có bao nhiêu ánh xạ là ánh xạ tuyến tính?\n(1) $f: \\mathbb{R}^3 \\to \\mathbb{R}^3,\\; f(x_1, x_2, x_3) = (4x_1 - 4x_2,\\; 2x_2 + x_3,\\; 4x_2 - 4x_3)$.\n(2) $f: \\mathbb{R}^2 \\to \\mathbb{R}^4,\\; f(x_1, x_2) = (-5x_1 + 3x_2,\\; 0,\\; -2x_1,\\; -4x_2)$.\n(3) $f: \\mathbb{R}^2 \\to \\mathbb{R}^3,\\; f(x_1, x_2) = (5x_2 - x_2,\\; -x_1 - 2x_2,\\; -5x_1 - 3x_2)$.\n(4) $f: \\mathbb{R}^2 \\to \\mathbb{R}^2,\\; f(x_1, x_2) = (-12x_1 x_2,\\; x_1 - 2)$.',
      choices: [
        { key: 'A', content: '$4$.' },
        { key: 'B', content: '$2$.' },
        { key: 'C', content: '$1$.' },
        { key: 'D', content: '$3$.' },
      ],
      correctKey: 'D',
      explanation:
        'Các ánh xạ (1), (2), (3) đều có các thành phần là tổ hợp tuyến tính thuần nhất bậc $1$ của các biến $x_i$ nên là ánh xạ tuyến tính.\nÁnh xạ (4) chứa tích $x_1 x_2$ và hằng số tự do $-2$ (làm $f(0,0) = (0, -2) \\neq (0, 0)$) nên không tuyến tính. Vậy có $3$ ánh xạ tuyến tính.',
    },
    {
      id: 'hk251-2512-q12',
      number: 12,
      topic: 'linear-map',
      prompt:
        'Cho ánh xạ tuyến tính $f: \\mathbb{R}^3 \\to \\mathbb{R}^3$ xác định bởi $f(x_1, x_2, x_3) = (-2x_1 - 5x_2 + 2x_3,\\; 4x_1 + 4x_2 + 2x_3,\\; 2x_1 - x_2 + 4x_3)$. Tìm $m$ để $u = (-5, 2, m) \\in \\ker(f)$.',
      choices: [
        { key: 'A', content: 'Không tồn tại $m$.' },
        { key: 'B', content: '$m = -5$.' },
        { key: 'C', content: '$m = 0$.' },
        { key: 'D', content: '$m = 1$.' },
      ],
      correctKey: 'A',
      explanation:
        '$u \\in \\ker(f) \\iff f(-5, 2, m) = (0, 0, 0)$:\n$\\begin{cases} 10 - 10 + 2m = 0 \\\\ -20 + 8 + 2m = 0 \\\\ -10 - 2 + 4m = 0 \\end{cases} \\iff \\begin{cases} m = 0 \\\\ m = 6 \\\\ m = 3 \\end{cases}$ (vô nghiệm). Vậy không tồn tại $m$.',
    },
    {
      id: 'hk251-2512-q13',
      number: 13,
      topic: 'linear-map',
      prompt:
        'Cho ánh xạ tuyến tính $f: \\mathbb{R}^3 \\to \\mathbb{R}^3$ với $f(x_1, x_2, x_3) = (2x_1 + 2x_2 - 2x_3,\\; 3x_1 - 5x_2 - 3x_3,\\; -2x_1 + 2x_2 + 2x_3)$. Tìm $m$ để $v = (-2, -1, m) \\in \\operatorname{Im}(f)$.',
      choices: [
        { key: 'A', content: '$m = 4$.' },
        { key: 'B', content: '$m = 1$.' },
        { key: 'C', content: '$m = 3$.' },
        { key: 'D', content: '$m = 5$.' },
      ],
      correctKey: 'B',
      explanation:
        'Ma trận chính tắc của $f$ là $A = \\begin{bmatrix} 2 & 2 & -2 \\\\ 3 & -5 & -3 \\\\ -2 & 2 & 2 \\end{bmatrix}$. Có cột 1 và cột 3 đối nhau, cột 1 và cột 2 độc lập tuyến tính nên $\\operatorname{Im}(f) = \\langle (2, 3, -2)^T,\\; (2, -5, 2)^T \\rangle$.\nĐể $v \\in \\operatorname{Im}(f)$ thì hệ $\\begin{cases} 2a + 2b = -2 \\\\ 3a - 5b = -1 \\\\ -2a + 2b = m \\end{cases}$ phải có nghiệm. Giải hai phương trình đầu được $a = -\\frac{3}{4},\\; b = -\\frac{1}{4}$, thay vào phương trình 3 cho $m = -2\\left(-\\frac{3}{4}\\right) + 2\\left(-\\frac{1}{4}\\right) = 1$.',
    },
    {
      id: 'hk251-2512-q14',
      number: 14,
      topic: 'linear-map',
      prompt:
        'Cho $f, g : \\mathbb{R}^3 \\to \\mathbb{R}^3$ với $f(x_1, x_2, x_3) = (x_1 - x_2 - 2x_3,\\; -x_1 - x_2 + 2x_3,\\; -x_1 - x_2 + 2x_3)$ và $g(x_1, x_2, x_3) = (-3x_1 + 2x_2 + 3x_3,\\; 4x_1 - 2x_2 - x_3,\\; -2x_1 + 2x_2 + 5x_3)$. Ma trận chính tắc của $f \\circ g$ là:',
      choices: [
        { key: 'A', content: '$\\begin{bmatrix} -2 & 1 & 1 \\\\ 3 & -3 & 1 \\\\ -3 & 1 & 7 \\end{bmatrix}$.' },
        { key: 'B', content: '$\\begin{bmatrix} -3 & 0 & -6 \\\\ -5 & 4 & 8 \\\\ -5 & 4 & 8 \\end{bmatrix}$.' },
        { key: 'C', content: '$\\begin{bmatrix} -2 & 1 & 1 \\\\ 3 & -3 & 5 \\\\ -3 & 1 & 7 \\end{bmatrix}$.' },
        { key: 'D', content: '$\\begin{bmatrix} 7 & 1 & -7 \\\\ 1 & -1 & -1 \\\\ 2 & 3 & -1 \\end{bmatrix}$.' },
      ],
      correctKey: 'B',
      explanation:
        '$A_{f \\circ g} = A_f \\cdot A_g = \\begin{bmatrix} 1 & -1 & -2 \\\\ -1 & -1 & 2 \\\\ -1 & -1 & 2 \\end{bmatrix} \\begin{bmatrix} -3 & 2 & 3 \\\\ 4 & -2 & -1 \\\\ -2 & 2 & 5 \\end{bmatrix} = \\begin{bmatrix} -3 & 0 & -6 \\\\ -5 & 4 & 8 \\\\ -5 & 4 & 8 \\end{bmatrix}$.',
    },
    {
      id: 'hk251-2512-q15',
      number: 15,
      topic: 'linear-map',
      prompt:
        'Trong $\\mathbb{R}^2$ với tích vô hướng chính tắc, cho $f: \\mathbb{R}^2 \\to \\mathbb{R}^2$ là phép chiếu vuông góc xuống đường thẳng $\\Delta: -2x_1 - x_2 = 0$. Tìm biểu thức của $f(x_1, x_2)$.',
      choices: [
        { key: 'A', content: '$\\left(\\frac{2x_1 - x_2}{5},\\; \\frac{-2x_1 - 4x_2}{5}\\right)$.' },
        { key: 'B', content: '$\\left(\\frac{-2x_2 + x_1}{5},\\; \\frac{-2x_1 + 4x_2}{5}\\right)$.' },
        { key: 'C', content: '$(0, 0)$.' },
        { key: 'D', content: '$\\left(\\frac{12x_1 - 5x_2}{13},\\; \\frac{-5x_1 + 12x_2}{13}\\right)$.' },
      ],
      correctKey: 'B',
      explanation:
        'Chọn cơ sở $E = \\{(1, -2),\\; (2, 1)\\}$ với $u_1 = (1, -2) \\in \\Delta$ (nên $f(u_1) = u_1$) và $u_2 = (2, 1) \\perp \\Delta$ (nên $f(u_2) = (0, 0)$).\nMa trận của $f$ trong cơ sở chính tắc là $A = \\begin{bmatrix} 1 & 0 \\\\ -2 & 0 \\end{bmatrix} \\begin{bmatrix} 1 & 2 \\\\ -2 & 1 \\end{bmatrix}^{-1} = \\frac{1}{5}\\begin{bmatrix} 1 & -2 \\\\ -2 & 4 \\end{bmatrix}$.\nVậy $f(x_1, x_2) = \\left(\\frac{x_1 - 2x_2}{5},\\; \\frac{-2x_1 + 4x_2}{5}\\right)$.',
    },
    {
      id: 'hk251-2512-q16',
      number: 16,
      topic: 'eigen-diag',
      prompt:
        'Cho ma trận $A = \\begin{bmatrix} 11 & -21 & 48 \\\\ 30 & -58 & 132 \\\\ 10 & -19 & 43 \\end{bmatrix}$. Tập hợp tất cả các trị riêng của $A$ là:',
      choices: [
        { key: 'A', content: '$\\{-1, -4, 1\\}$.' },
        { key: 'B', content: '$\\{-2, -2, 1\\}$.' },
        { key: 'C', content: '$\\{-3, -3, 1\\}$.' },
        { key: 'D', content: '$\\{-2, -4, 1\\}$.' },
      ],
      correctKey: 'A',
      explanation:
        'Ta có $\\operatorname{tr}(A) = 11 - 58 + 43 = -4$. Kiểm tra nhanh tổng các trị riêng: đáp án A cho $-1 - 4 + 1 = -4$ (khớp $\\operatorname{tr}(A)$); trong khi B là $-3$, C là $-5$, D là $-5$.\nKiểm tra tích $\\det(A) = 4 = (-1)(-4)(1)$ và thử $\\det(A - I) = 0, \\det(A + I) = 0, \\det(A + 4I) = 0$, đều thỏa mãn.',
    },
    {
      id: 'hk251-2512-q17',
      number: 17,
      topic: 'eigen-diag',
      prompt:
        'Cho ma trận $A = \\begin{bmatrix} -27 & 66 & 42 \\\\ -30 & 69 & 42 \\\\ 30 & -66 & -39 \\end{bmatrix}$ và véc tơ $x = (m, -1, 1)^T$. Tìm tất cả giá trị của $m$ để $x$ là véc tơ riêng của $A$.',
      choices: [
        { key: 'A', content: '$m = -\\frac{11}{5}$.' },
        { key: 'B', content: '$m = -\\frac{2}{3}$.' },
        { key: 'C', content: '$m = \\frac{11}{5}$.' },
        { key: 'D', content: '$m = -1,\\; m = -\\frac{4}{5}$.' },
      ],
      correctKey: 'D',
      explanation:
        'Ta có $Ax = \\begin{bmatrix} -27m - 24 \\\\ -30m - 27 \\\\ 30m + 27 \\end{bmatrix}$. Để $Ax = \\lambda x = \\begin{bmatrix} \\lambda m \\\\ -\\lambda \\\\ \\lambda \\end{bmatrix}$ thì từ thành phần 2 và 3: $\\lambda = 30m + 27$.\nThay vào thành phần 1: $-27m - 24 = (30m + 27)m \\iff 30m^2 + 54m + 24 = 0 \\iff 5m^2 + 9m + 4 = 0 \\iff (m + 1)(5m + 4) = 0 \\iff m = -1$ hoặc $m = -\\frac{4}{5}$.',
    },
    {
      id: 'hk251-2512-q18',
      number: 18,
      topic: 'eigen-diag',
      prompt:
        'Cho ma trận $A \\in M_3(\\mathbb{R})$ có véc tơ riêng $v = (3, -1, 2)^T$ ứng với trị riêng $\\lambda = 4$. Tính $(A^2 - A)v$.',
      choices: [
        { key: 'A', content: '$(36, -12, 24)^T$.' },
        { key: 'B', content: '$(63, -58, 20)^T$.' },
        { key: 'C', content: '$(60, -60, 24)^T$.' },
        { key: 'D', content: '$(64, -59, 26)^T$.' },
      ],
      correctKey: 'A',
      explanation:
        'Vì $Av = \\lambda v = 4v$ nên $A^2 v = \\lambda^2 v = 16v$.\nDo đó $(A^2 - A)v = (4^2 - 4)v = 12(3, -1, 2)^T = (36, -12, 24)^T$.',
    },
    {
      id: 'hk251-2512-q19',
      number: 19,
      topic: 'eigen-diag',
      prompt:
        'Cho ma trận $A = \\begin{bmatrix} -7 & -2 & 4 \\\\ 15 & 4 & -12 \\\\ 0 & 0 & -2 \\end{bmatrix}$. Tìm tất cả các véc tơ riêng ứng với trị riêng $\\lambda = -1$.',
      choices: [
        { key: 'A', content: '$(-t, 3t, 0),\\; t \\in \\mathbb{R}$.' },
        { key: 'B', content: '$(0, 2t, t),\\; t \\in \\mathbb{R}$.' },
        { key: 'C', content: '$(2t, t, 3t),\\; t \\in \\mathbb{R}$.' },
        { key: 'D', content: '$(-t, 5t, t),\\; t \\in \\mathbb{R}$.' },
      ],
      correctKey: 'A',
      explanation:
        'Giải hệ $(A - (-1)I)x = 0$, với $A + I = \\begin{bmatrix} -6 & -2 & 4 \\\\ 15 & 5 & -12 \\\\ 0 & 0 & -1 \\end{bmatrix}$.\nTừ hàng 3 có $x_3 = 0$; thay vào hàng 1 cho $-6x_1 - 2x_2 = 0 \\Rightarrow x_2 = -3x_1$. Chọn $x_1 = -t$ thu được véc tơ riêng dạng $(-t, 3t, 0)$ (theo đúng chuẩn chặt chẽ $t \\neq 0$; đề gốc ghi $t \\in \\mathbb{R}$).',
    },
    {
      id: 'hk251-2512-q20',
      number: 20,
      topic: 'eigen-diag',
      prompt: 'Cho ma trận $A = \\begin{bmatrix} 3 & 4 \\\\ -9 & -9 \\end{bmatrix}$. Khẳng định nào sau đây đúng?',
      choices: [
        { key: 'A', content: 'Ma trận $A$ có 2 trị riêng phức, không chéo hóa được.' },
        { key: 'B', content: 'Ma trận $A$ có 2 trị riêng thực phân biệt, chéo hóa được.' },
        { key: 'C', content: 'Ma trận $A$ có 1 trị riêng kép, chéo hóa được.' },
        { key: 'D', content: 'Ma trận $A$ có 1 trị riêng kép, không chéo hóa được.' },
      ],
      correctKey: 'D',
      explanation:
        'Đa thức đặc trưng: $\\lambda^2 - \\operatorname{tr}(A)\\lambda + \\det(A) = \\lambda^2 + 6\\lambda + 9 = (\\lambda + 3)^2 = 0$.\nVậy $A$ có 1 trị riêng kép $\\lambda = -3$ (bội đại số $= 2$). Tuy nhiên $A + 3I = \\begin{bmatrix} 6 & 4 \\\\ -9 & -6 \\end{bmatrix}$ có hạng $1 \\neq 0$, nên bội hình học $= 2 - 1 = 1 < 2$. Do đó $A$ không chéo hóa được.',
    },
    {
      id: 'hk251-2512-q21',
      number: 21,
      groupId: 'hk251-g-21-22',
      topic: 'applications',
      prompt:
        'Giả sử ban đầu dân số ở vùng ven là $6000$ người, ở vùng trung tâm là $7997$ người. Hỏi sau $5$ năm dân số ở vùng ven là bao nhiêu người? (Kết quả làm tròn đến hàng đơn vị).',
      choices: [
        { key: 'A', content: '$6340$.' },
        { key: 'B', content: '$7120$.' },
        { key: 'C', content: '$5609$.' },
        { key: 'D', content: '$5689$.' },
      ],
      correctKey: 'A',
      explanation:
        'Ma trận chuyển trạng thái Markov là $M = \\begin{bmatrix} 0.96 & 0.04 \\\\ 0.04 & 0.96 \\end{bmatrix}$ và $X_0 = \\begin{bmatrix} 6000 \\\\ 7997 \\end{bmatrix}$.\nVì $M$ đối xứng hai hàng tỉ lệ chuyển bằng nhau ($p = 0.04$), mỗi năm chênh lệch dân số giảm đi hệ số $(1 - 2\\cdot 0.04) = 0.92$, tổng dân số $S = 13997$ không đổi.\nSau $5$ năm: $X_5 = M^5 X_0 = \\begin{bmatrix} \\frac{13997}{2} + \\frac{6000 - 7997}{2} (0.92)^5 \\\\ \\dots \\end{bmatrix} \\approx \\begin{bmatrix} 6339.67 \\\\ 7657.33 \\end{bmatrix}$. Làm tròn hàng đơn vị được $6340$.',
    },
    {
      id: 'hk251-2512-q22',
      number: 22,
      groupId: 'hk251-g-21-22',
      topic: 'applications',
      prompt:
        'Khi đạt trạng thái cân bằng, dân số ở vùng ven chiếm bao nhiêu phần trăm dân số toàn thành phố?',
      choices: [
        { key: 'A', content: '$62.0\\%$.' },
        { key: 'B', content: '$50.0\\%$.' },
        { key: 'C', content: '$45.0\\%$.' },
        { key: 'D', content: '$40.0\\%$.' },
      ],
      correctKey: 'B',
      explanation:
        'Ở trạng thái cân bằng $MX = X \\iff \\begin{bmatrix} -0.04 & 0.04 \\\\ 0.04 & -0.04 \\end{bmatrix} \\begin{bmatrix} x_1 \\\\ x_2 \\end{bmatrix} = 0 \\iff x_1 = x_2$.\nKết hợp $x_1 + x_2 = 100\\%$ suy ra dân số vùng ven chiếm $50.0\\%$.',
    },
  ],
};
