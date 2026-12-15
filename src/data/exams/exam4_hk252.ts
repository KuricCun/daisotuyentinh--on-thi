import type { Exam } from '../../types/exam';

export const EXAM_4_HK252: Exam = {
  id: 'hk252-0007',
  title: 'Đề thi Cuối kỳ — Kỳ 252 (2025)',
  semester: 'Kỳ 252 · 2025',
  examDate: '25/05/2026',
  examCode: '0007',
  source: 'Henly Course',
  durationMinutes: 70,
  totalQuestions: 22,
  choiceCount: 4,
  groups: [
    {
      id: 'hk252-g-21-22',
      label: 'Đề từ Câu 21 đến Câu 22',
      sharedStem:
        'Độ tuổi của một loài động vật được chia làm $3$ lớp: lớp I từ $0$ đến $4$ tháng, lớp II từ $4$ đến $8$ tháng và lớp III từ $8$ tháng trở lên. Biết rằng trung bình sau mỗi $4$ tháng, mỗi con lớp I sinh được $0.6$ con; mỗi con lớp II sinh được $2.3$ con; mỗi con lớp III sinh được $3$ con. Tỉ lệ sống sót của lớp I, lớp II và lớp III sau mỗi $4$ tháng lần lượt là $70\\%$, $80\\%$ và $30\\%$. Giả sử ban đầu người ta mua mỗi lớp $200$ con về nuôi.',
    },
  ],
  questions: [
    {
      id: 'hk252-0007-q01',
      number: 1,
      topic: 'eigen-diag',
      prompt:
        'Cho ma trận $A$ vuông cấp $n \\ge 2$ có đúng $2$ trị riêng phân biệt $\\lambda_1 = 2$ và $\\lambda_2 = -2$. Xét đa thức $f(x) = 4x^2 + 5$. Tập hợp các trị riêng của ma trận $B = f(A)$ là:',
      choices: [
        { key: 'A', content: '$\\{24\\}$.' },
        { key: 'B', content: '$\\{21, 22\\}$.' },
        { key: 'C', content: '$\\{22\\}$.' },
        { key: 'D', content: '$\\{21\\}$.' },
      ],
      correctKey: 'D',
      explanation:
        'Nếu $\\lambda$ là trị riêng của $A$ thì $f(\\lambda)$ là trị riêng của $f(A)$.\nTính $f(2) = 4(2)^2 + 5 = 21$ và $f(-2) = 4(-2)^2 + 5 = 21$. Do đó tập hợp các trị riêng của $B = f(A)$ chỉ gồm phần tử $21$.',
    },
    {
      id: 'hk252-0007-q02',
      number: 2,
      topic: 'linear-map',
      prompt:
        'Cho ánh xạ tuyến tính $f: \\mathbb{R}^2 \\to \\mathbb{R}^2$ xác định bởi $f(x_1, x_2) = (2x_1 + 2x_2,\\; -x_1 - x_2)$. Biết $y = (m, -5) \\in \\operatorname{Im}(f)$. Tìm $m$.',
      choices: [
        { key: 'A', content: '$8$.' },
        { key: 'B', content: '$12$.' },
        { key: 'C', content: '$13$.' },
        { key: 'D', content: '$10$.' },
      ],
      correctKey: 'D',
      explanation:
        'Mọi véc tơ ảnh đều có dạng $(2t, -t)$ với $t = x_1 + x_2$, tức là thành phần thứ nhất gấp $-2$ lần thành phần thứ hai.\nVì $y = (m, -5) \\in \\operatorname{Im}(f)$ nên $m = -2 \\cdot (-5) = 10$.',
    },
    {
      id: 'hk252-0007-q03',
      number: 3,
      topic: 'vector-subspace',
      prompt:
        'Trong $\\mathbb{R}^3$, cho tập hợp $M = \\{(2, 5, 5),\\; (5, 1, 4),\\; (2, -1, m)\\}$. Tìm $m$ để $M$ là tập sinh của $\\mathbb{R}^3$.',
      choices: [
        { key: 'A', content: '$m = 0$.' },
        { key: 'B', content: '$m \\neq \\frac{13}{23}$.' },
        { key: 'C', content: '$m \\neq 0$.' },
        { key: 'D', content: '$m = -1$.' },
      ],
      correctKey: 'B',
      explanation:
        '$M$ có đúng $3$ véc tơ trong $\\mathbb{R}^3$, nên $M$ là tập sinh khi và chỉ khi $\\det \\begin{bmatrix} 2 & 5 & 5 \\\\ 5 & 1 & 4 \\\\ 2 & -1 & m \\end{bmatrix} \\neq 0$.\nTính định thức được $-23m + 13 \\neq 0 \\iff m \\neq \\frac{13}{23}$.',
    },
    {
      id: 'hk252-0007-q04',
      number: 4,
      topic: 'linear-map',
      prompt:
        'Cho ánh xạ tuyến tính $f : \\mathbb{R}^3 \\to \\mathbb{R}^3$ có ma trận trong cơ sở $E = \\{(-1, 2, 1),\\; (-3, 3, 1),\\; (1, -3, -2)\\}$ là $A_E = \\begin{bmatrix} 22 & 31 & -41 \\\\ -2 & -6 & 3 \\\\ 13 & 14 & -25 \\end{bmatrix}$. Tìm $f(5, -2, -2)$.',
      choices: [
        { key: 'A', content: '$(-7, -13, -3)$.' },
        { key: 'B', content: '$(88, 139, -161)$.' },
        { key: 'C', content: '$(130, -4, 87)$.' },
        { key: 'D', content: '$(81, 126, -164)$.' },
      ],
      correctKey: 'A',
      explanation:
        'Ta có $[f(x)]_E = A_E [x]_E$. Với $E = \\begin{bmatrix} -1 & -3 & 1 \\\\ 2 & 3 & -3 \\\\ 1 & 1 & -2 \\end{bmatrix}$ và $x = (5, -2, -2)^T$, giải $E[x]_E = x$ được $[x]_E = (2, -2, 1)^T$.\nSuy ra $[f(x)]_E = A_E \\begin{bmatrix} 2 \\\\ -2 \\\\ 1 \\end{bmatrix} = \\begin{bmatrix} -59 \\\\ 11 \\\\ -27 \\end{bmatrix}$.\nChuyển về tọa độ chính tắc: $f(x) = E \\cdot [f(x)]_E = (-7, -13, -3)^T$.',
    },
    {
      id: 'hk252-0007-q05',
      number: 5,
      topic: 'vector-subspace',
      prompt:
        'Trong $\\mathbb{R}^3$, cho tập hợp $M = \\{(3, 2, 1),\\; (2, 1, -1),\\; (1, 1, 1)\\}$ và $x = (1, 1, m)$. Tìm $m$ để $x$ là một tổ hợp tuyến tính của $M$.',
      choices: [
        { key: 'A', content: '$m = 1$.' },
        { key: 'B', content: '$m = 0$.' },
        { key: 'C', content: '$m \\in \\mathbb{R}$.' },
        { key: 'D', content: 'Không tồn tại $m$.' },
      ],
      correctKey: 'C',
      explanation:
        'Xét định thức của ma trận tạo bởi $3$ véc tơ trong $M$: $\\det \\begin{bmatrix} 3 & 2 & 1 \\\\ 2 & 1 & 1 \\\\ 1 & -1 & 1 \\end{bmatrix} = -3 \\neq 0$.\nDo $M$ độc lập tuyến tính gồm $3$ véc tơ nên $M$ là một cơ sở (tập sinh) của toàn bộ $\\mathbb{R}^3$. Vậy mọi véc tơ $x \\in \\mathbb{R}^3$ đều là tổ hợp tuyến tính của $M$, suy ra $m \\in \\mathbb{R}$.',
    },
    {
      id: 'hk252-0007-q06',
      number: 6,
      topic: 'eigen-diag',
      prompt:
        'Trong các điều kiện sau, có bao nhiêu điều kiện đủ để ma trận vuông $A$ chéo hóa được?\n(1) Mọi trị riêng của $A$ đều có véc tơ riêng tương ứng.\n(2) $\\det(A) \\neq 0$ hoặc $\\det(A) = 0$.\n(3) $A$ khả nghịch.\n(4) $A = P \\cdot D \\cdot P^{-1}$, với $P$ là ma trận khả nghịch và $D$ là ma trận đường chéo.',
      choices: [
        { key: 'A', content: '$2$.' },
        { key: 'B', content: '$1$.' },
        { key: 'C', content: '$3$.' },
        { key: 'D', content: '$0$.' },
      ],
      correctKey: 'B',
      explanation:
        '(1) Đúng với mọi ma trận vuông (kể cả không chéo hóa được như $\\begin{bmatrix} 1 & 1 \\\\ 0 & 1 \\end{bmatrix}$).\n(2) Hiển nhiên đúng với mọi ma trận vuông.\n(3) Khả nghịch chỉ đảm bảo $\\lambda = 0$ không phải trị riêng, không suy ra chéo hóa được.\n(4) Chính là định nghĩa của ma trận chéo hóa được. Vậy chỉ có $1$ điều kiện đủ.',
    },
    {
      id: 'hk252-0007-q07',
      number: 7,
      topic: 'linear-map',
      prompt:
        'Cho ánh xạ tuyến tính $f: \\mathbb{R}^2 \\to \\mathbb{R}^2$ với $f(x_1, x_2) = (x_1 + 2x_2,\\; x_1 + 2x_2)$. Tìm $m$ để $x = (-5, m) \\in \\ker(f)$.',
      choices: [
        { key: 'A', content: '$\\frac{7}{2}$.' },
        { key: 'B', content: '$\\frac{3}{2}$.' },
        { key: 'C', content: '$-\\frac{1}{2}$.' },
        { key: 'D', content: '$\\frac{5}{2}$.' },
      ],
      correctKey: 'D',
      explanation:
        '$x \\in \\ker(f) \\iff f(-5, m) = (0, 0) \\iff -5 + 2m = 0 \\iff m = \\frac{5}{2}$.',
    },
    {
      id: 'hk252-0007-q08',
      number: 8,
      topic: 'vector-subspace',
      prompt:
        'Cho ma trận $A = \\begin{bmatrix} 5 & 1 & -2 & -1 \\\\ -3 & -3 & 3 & 3 \\\\ -4 & -4 & 4 & 4 \\end{bmatrix}$. Tìm một cơ sở của không gian nghiệm $V = \\{x \\in \\mathbb{R}^4 \\mid Ax = 0\\}$.',
      choices: [
        { key: 'A', content: '$\\left\\{\\left(\\frac{5}{4}, \\frac{3}{4}, 1, 0\\right),\\; (0, 1, 0, 1)\\right\\}$.' },
        { key: 'B', content: '$\\left\\{\\left(\\frac{1}{4}, \\frac{3}{4}, 1, 0\\right),\\; (0, 1, 0, 1)\\right\\}$.' },
        { key: 'C', content: '$\\{(5, -3, -4),\\; (1, -3, -4),\\; (-2, 3, 4),\\; (-1, 3, 4)\\}$.' },
        { key: 'D', content: '$\\left\\{\\left(\\frac{1}{4}, \\frac{3}{4}, 1, 0\\right),\\; (0, 1, 0, 1),\\; \\left(\\frac{1}{2}, \\frac{5}{2}, 2, 1\\right)\\right\\}$.' },
      ],
      correctKey: 'B',
      explanation:
        'Rút gọn $A$ về dạng bậc thang: hai hàng cuối tỉ lệ nên hệ $Ax = 0$ tương đương $\\begin{cases} 5x_1 + x_2 - 2x_3 - x_4 = 0 \\\\ x_1 + x_2 - x_3 - x_4 = 0 \\end{cases} \\iff \\begin{cases} x_1 = \\frac{1}{4} x_3 \\\\ x_2 = \\frac{3}{4} x_3 + x_4 \\end{cases}$.\nCho $(x_3, x_4) = (1, 0)$ và $(0, 1)$ thu được cơ sở $\\left\\{\\left(\\frac{1}{4}, \\frac{3}{4}, 1, 0\\right),\\; (0, 1, 0, 1)\\right\\}$.',
    },
    {
      id: 'hk252-0007-q09',
      number: 9,
      topic: 'linear-map',
      prompt:
        'Cho ánh xạ tuyến tính $f: \\mathbb{R}^3 \\to \\mathbb{R}^3$ thỏa $f(2, 1, 3) = (15, 5, -2)$, $f(-3, 3, -2) = (-4, -1, 1)$ và $f(2, -1, -3) = (-3, 7, -6)$. Tìm biểu thức giải tích của $f(x_1, x_2, x_3)$.',
      choices: [
        { key: 'A', content: '$(3x_1 - 3x_2 + 2x_3,\\; 5x_1 + 2x_2 + x_3,\\; -2x_1 + x_2 + x_3)$.' },
        { key: 'B', content: '$(2x_1 + 3x_2 + 3x_3,\\; -x_1 + 2x_2 + 5x_3,\\; x_1 - x_2 - 2x_3)$.' },
        { key: 'C', content: '$(3x_1 + 3x_2 + 2x_3,\\; 3x_1 + 2x_2 - x_3,\\; -2x_1 - x_2 + x_3)$.' },
        { key: 'D', content: '$(3x_1 + 2x_2 + 3x_3,\\; 5x_1 - 2x_2 - x_3,\\; 2x_1 - x_2 - x_3)$.' },
      ],
      correctKey: 'C',
      explanation:
        'Ma trận chính tắc $A = f(E) E^{-1} = \\begin{bmatrix} 15 & -4 & -3 \\\\ 5 & -1 & 7 \\\\ -2 & 1 & -6 \\end{bmatrix} \\begin{bmatrix} 2 & -3 & 2 \\\\ 1 & 3 & -1 \\\\ 3 & -2 & -3 \\end{bmatrix}^{-1} = \\begin{bmatrix} 3 & 3 & 2 \\\\ 3 & 2 & -1 \\\\ -2 & -1 & 1 \\end{bmatrix}$.\nVậy $f(x_1, x_2, x_3) = (3x_1 + 3x_2 + 2x_3,\\; 3x_1 + 2x_2 - x_3,\\; -2x_1 - x_2 + x_3)$.',
    },
    {
      id: 'hk252-0007-q10',
      number: 10,
      topic: 'matrix-system',
      prompt:
        'Cho ma trận $A = \\begin{bmatrix} 2 & -3 & 2 & 2 \\\\ 1 & -2 & 1 & a \\\\ 2 & 1 & -2 & b \\\\ 1 & 3 & -2 & c \\end{bmatrix}$. Tìm hệ số của $b$ trong khai triển $\\det(A)$.',
      choices: [
        { key: 'A', content: '$-5$.' },
        { key: 'B', content: '$3$.' },
        { key: 'C', content: '$-3$.' },
        { key: 'D', content: '$5$.' },
      ],
      correctKey: 'C',
      explanation:
        'Theo công thức khai triển định thức theo cột 4, hệ số của $b = a_{34}$ là phần bù đại số $C_{34} = (-1)^{3+4} M_{34} = -\\begin{vmatrix} 2 & -3 & 2 \\\\ 1 & -2 & 1 \\\\ 1 & 3 & -2 \\end{vmatrix}$.\nTính $\\det \\begin{bmatrix} 2 & -3 & 2 \\\\ 1 & -2 & 1 \\\\ 1 & 3 & -2 \\end{bmatrix} = 3$, suy ra hệ số của $b$ là $-3$.',
    },
    {
      id: 'hk252-0007-q11',
      number: 11,
      topic: 'eigen-diag',
      prompt:
        'Cho ma trận $A = \\begin{bmatrix} 2 & -16 \\\\ 0 & -2 \\end{bmatrix}$. Trong các véc tơ $v_1 = (-1, -4)$, $v_2 = (-1, 5)$, $v_3 = (-2, 0)$, $v_4 = (4, 1)$, có bao nhiêu véc tơ là véc tơ riêng của $A$?',
      choices: [
        { key: 'A', content: '$1$.' },
        { key: 'B', content: '$2$.' },
        { key: 'C', content: '$3$.' },
        { key: 'D', content: '$0$.' },
      ],
      correctKey: 'B',
      explanation:
        'Kiểm tra từng véc tơ:\n- $Av_1 = (62, 8)^T \\not\\parallel (-1, -4)^T$.\n- $Av_2 = (-82, -10)^T \\not\\parallel (-1, 5)^T$.\n- $Av_3 = (-4, 0)^T = 2v_3$ (là VTR ứng với $\\lambda = 2$).\n- $Av_4 = (-8, -2)^T = -2v_4$ (là VTR ứng với $\\lambda = -2$).\nVậy có $2$ véc tơ riêng.',
    },
    {
      id: 'hk252-0007-q12',
      number: 12,
      topic: 'euclidean',
      prompt:
        'Trong $\\mathbb{R}^2$ với tích vô hướng $(x, y) = 4x_1 y_1 - 4x_1 y_2 - 4x_2 y_1 + 5x_2 y_2$, tính độ dài của véc tơ $u = (2, -1)$.',
      choices: [
        { key: 'A', content: '$\\sqrt{37}$.' },
        { key: 'B', content: '$37$.' },
        { key: 'C', content: '$\\sqrt{21}$.' },
        { key: 'D', content: '$21$.' },
      ],
      correctKey: 'A',
      explanation:
        '$\\|u\\| = \\sqrt{(u, u)} = \\sqrt{4(2)^2 - 4(2)(-1) - 4(-1)(2) + 5(-1)^2} = \\sqrt{16 + 8 + 8 + 5} = \\sqrt{37}$.',
    },
    {
      id: 'hk252-0007-q13',
      number: 13,
      topic: 'vector-subspace',
      prompt:
        'Trong $\\mathbb{R}^2$, cho $P = \\begin{bmatrix} 2 & -1 \\\\ 1 & -1 \\end{bmatrix}$ là ma trận chuyển cơ sở từ cơ sở $E$ sang cơ sở $F$. Biết tọa độ $[x]_E = \\begin{bmatrix} 1 \\\\ 5 \\end{bmatrix}$, tìm $[x]_F$.',
      choices: [
        { key: 'A', content: '$\\begin{bmatrix} 3 \\\\ 4 \\end{bmatrix}$.' },
        { key: 'B', content: '$\\begin{bmatrix} -1 \\\\ 4 \\end{bmatrix}$.' },
        { key: 'C', content: '$\\begin{bmatrix} -4 \\\\ -3 \\end{bmatrix}$.' },
        { key: 'D', content: '$\\begin{bmatrix} -3 \\\\ -4 \\end{bmatrix}$.' },
      ],
      correctKey: 'D',
      explanation:
        'Vì $P = P_{F \\leftarrow E}$ là ma trận chuyển từ $E$ sang $F$ nên theo công thức tọa độ:\n$[x]_F = P [x]_E = \\begin{bmatrix} 2 & -1 \\\\ 1 & -1 \\end{bmatrix} \\begin{bmatrix} 1 \\\\ 5 \\end{bmatrix} = \\begin{bmatrix} -3 \\\\ -4 \\end{bmatrix}$.',
    },
    {
      id: 'hk252-0007-q14',
      number: 14,
      topic: 'eigen-diag',
      prompt: 'Cho ma trận $A = \\begin{bmatrix} -3 & -1 \\\\ 0 & -4 \\end{bmatrix}$. Tất cả các trị riêng của $A$ là:',
      choices: [
        { key: 'A', content: '$-3, 4$.' },
        { key: 'B', content: '$-3, -4$.' },
        { key: 'C', content: '$3, 4$.' },
        { key: 'D', content: '$3, -4$.' },
      ],
      correctKey: 'B',
      explanation:
        '$A$ là ma trận tam giác trên nên các trị riêng chính là các phần tử trên đường chéo chính: $\\lambda_1 = -3$ và $\\lambda_2 = -4$.',
    },
    {
      id: 'hk252-0007-q15',
      number: 15,
      topic: 'linear-map',
      prompt: 'Ánh xạ nào sau đây từ $\\mathbb{R}^2 \\to \\mathbb{R}^2$ KHÔNG phải là ánh xạ tuyến tính?',
      choices: [
        { key: 'A', content: '$f(x_1, x_2) = (3x_1 + x_2,\\; -x_1)$.' },
        { key: 'B', content: '$f(x_1, x_2) = (2x_1,\\; 5x_2)$.' },
        { key: 'C', content: '$f(x_1, x_2) = \\left(4x_1 - \\frac{2}{x_2},\\; 2x_1\\right)$.' },
        { key: 'D', content: '$f(x_1, x_2) = (x_1 - x_2,\\; 0)$.' },
      ],
      correctKey: 'C',
      explanation:
        'Ánh xạ ở đáp án C có thành phần $\\frac{2}{x_2}$ (không xác định tại $x_2 = 0$ và không bậc nhất theo $x_2$) nên không phải ánh xạ tuyến tính.',
    },
    {
      id: 'hk252-0007-q16',
      number: 16,
      topic: 'euclidean',
      prompt:
        'Trong $\\mathbb{R}^2$ với tích vô hướng $(x, y) = 3x_1 y_1 + x_1 y_2 + x_2 y_1 + 3x_2 y_2$, cho $u = (1, 3)$ và $v = (3, m)$. Tìm $m$ để $u \\perp v$.',
      choices: [
        { key: 'A', content: '$m = -\\frac{9}{5}$.' },
        { key: 'B', content: '$m = -1$.' },
        { key: 'C', content: '$m = \\frac{9}{5}$.' },
        { key: 'D', content: '$m = 3$.' },
      ],
      correctKey: 'A',
      explanation:
        '$u \\perp v \\iff (u, v) = 0 \\iff 3(1)(3) + 1\\cdot m + 3(3) + 3(3)m = 18 + 10m = 0 \\iff m = -\\frac{9}{5}$.',
    },
    {
      id: 'hk252-0007-q17',
      number: 17,
      topic: 'euclidean',
      prompt:
        'Trong $\\mathbb{R}^2$ với tích vô hướng $(x, y) = 2x_1 y_1 + 2x_1 y_2 + 2x_2 y_1 + 3x_2 y_2$, cho $V = \\langle (-2, 2) \\rangle$. Tìm $m$ để $u = (-1, m) \\in V^\\perp$.',
      choices: [
        { key: 'A', content: '$m = 1$.' },
        { key: 'B', content: '$m = -2$.' },
        { key: 'C', content: '$m = 2$.' },
        { key: 'D', content: '$m = 0$.' },
      ],
      correctKey: 'D',
      explanation:
        '$u \\in V^\\perp \\iff ((-2, 2), (-1, m)) = 0$:\n$2(-2)(-1) + 2(-2)m + 2(2)(-1) + 3(2)m = 4 - 4m - 4 + 6m = 2m = 0 \\iff m = 0$.',
    },
    {
      id: 'hk252-0007-q18',
      number: 18,
      topic: 'eigen-diag',
      prompt:
        'Cho ma trận $A = \\begin{bmatrix} -30 & 24 & -16 \\\\ -56 & 46 & -32 \\\\ -28 & 24 & -18 \\end{bmatrix}$. Tìm tất cả các véc tơ riêng ứng với trị riêng $\\lambda = 2$.',
      choices: [
        { key: 'A', content: '$(t, -2t, t),\\; t \\neq 0$.' },
        { key: 'B', content: '$(2t, t, t),\\; t \\neq 0$.' },
        { key: 'C', content: '$(-t, t, 2t),\\; t \\neq 0$.' },
        { key: 'D', content: '$(t, 2t, t),\\; t \\neq 0$.' },
      ],
      correctKey: 'D',
      explanation:
        'Giải $(A - 2I)x = 0$, với $A - 2I = \\begin{bmatrix} -32 & 24 & -16 \\\\ -56 & 44 & -32 \\\\ -28 & 24 & -20 \\end{bmatrix}$.\nRút gọn thu được $x_1 = x_3$ và $x_2 = 2x_3$. Đặt $x_3 = t \\neq 0$ cho $(t, 2t, t)$.',
    },
    {
      id: 'hk252-0007-q19',
      number: 19,
      topic: 'vector-subspace',
      prompt:
        'Trong $\\mathbb{R}^2$, cho cơ sở $E = \\{(-1, 0),\\; (4, 1)\\}$ và $x = (-2, -4)$. Tìm tọa độ $[x]_E$.',
      choices: [
        { key: 'A', content: '$\\begin{bmatrix} 14 \\\\ -4 \\end{bmatrix}$.' },
        { key: 'B', content: '$\\begin{bmatrix} -14 \\\\ 4 \\end{bmatrix}$.' },
        { key: 'C', content: '$\\begin{bmatrix} -4 \\\\ -14 \\end{bmatrix}$.' },
        { key: 'D', content: '$\\begin{bmatrix} -14 \\\\ -4 \\end{bmatrix}$.' },
      ],
      correctKey: 'D',
      explanation:
        'Giải hệ $a(-1, 0) + b(4, 1) = (-2, -4) \\iff \\begin{cases} -a + 4b = -2 \\\\ b = -4 \\end{cases} \\iff b = -4,\\; a = -14$.\nVậy $[x]_E = \\begin{bmatrix} -14 \\\\ -4 \\end{bmatrix}$.',
    },
    {
      id: 'hk252-0007-q20',
      number: 20,
      topic: 'euclidean',
      prompt: 'Biểu thức nào sau đây là một tích vô hướng trên $\\mathbb{R}^3$?',
      choices: [
        { key: 'A', content: '$\\langle x, y \\rangle = x_1 y_1 + x_2 y_2 - x_3 y_3$.' },
        { key: 'B', content: '$\\langle x, y \\rangle = x_1 y_1 + x_1 y_2 + x_2 y_2 + x_3 y_3$.' },
        { key: 'C', content: '$\\langle x, y \\rangle = x_1 y_1 + x_2 y_2 + x_3 y_3$.' },
        { key: 'D', content: '$\\langle x, y \\rangle = x_1 y_1 + 2x_2 y_2$.' },
      ],
      correctKey: 'C',
      explanation:
        'C là tích vô hướng chính tắc trên $\\mathbb{R}^3$.\nA có hệ số của $x_3 y_3$ là $-1 < 0$; B không đối xứng (thiếu $x_2 y_1$); D khuyết $x_3 y_3$ nên $(e_3, e_3) = 0$ dù $e_3 \\neq 0$.',
    },
    {
      id: 'hk252-0007-q21',
      number: 21,
      groupId: 'hk252-g-21-22',
      topic: 'applications',
      prompt: 'Ma trận Leslie của mô hình là:',
      choices: [
        { key: 'A', content: '$\\begin{bmatrix} 0.6 & 2.3 & 3 \\\\ 0.7 & 0 & 0 \\\\ 0 & 0.8 & 0.3 \\end{bmatrix}$.' },
        { key: 'B', content: '$\\begin{bmatrix} 0.6 & 2.3 & 3 \\\\ 0 & 0.7 & 0 \\\\ 0 & 0 & 0.8 \\end{bmatrix}$.' },
        { key: 'C', content: '$\\begin{bmatrix} 0.6 & 2.3 & 3 \\\\ 0.7 & 0 & 0 \\\\ 0 & 0.8 & 0 \\end{bmatrix}$.' },
        { key: 'D', content: '$\\begin{bmatrix} 0 & 0.6 & 2.3 \\\\ 0.7 & 0 & 0 \\\\ 0 & 0.8 & 0.3 \\end{bmatrix}$.' },
      ],
      correctKey: 'A',
      explanation:
        'Hàng 1 là các tỉ lệ sinh $(0.6,\\; 2.3,\\; 3)$. Đường chéo phụ dưới là tỉ lệ sống sót chuyển lớp $(0.7,\\; 0.8)$. Vì lớp III ("từ $8$ tháng trở lên") là lớp mở có tỉ lệ sống sót $30\\%$ nên phần tử $(3, 3) = 0.3$.',
    },
    {
      id: 'hk252-0007-q22',
      number: 22,
      groupId: 'hk252-g-21-22',
      topic: 'applications',
      prompt: 'Hỏi sau $12$ tháng, có bao nhiêu con ở lớp II? (Làm tròn đến số nguyên gần nhất).',
      choices: [
        { key: 'A', content: '$1180$.' },
        { key: 'B', content: '$1690$.' },
        { key: 'C', content: '$1183$.' },
        { key: 'D', content: '$1200$.' },
      ],
      correctKey: 'C',
      explanation:
        'Mỗi chu kỳ là $4$ tháng nên sau $12$ tháng ứng với $n = 3$ chu kỳ, $X_0 = (200, 200, 200)^T$.\n- $X_1 = L X_0 = (1180,\\; 140,\\; 220)^T$.\n- $X_2 = L X_1 = (1690,\\; 826,\\; 178)^T$.\n- Lớp II của $X_3 = L X_2$ bằng $0.7 \\times 1690 = 1183$ con.',
    },
  ],
};
