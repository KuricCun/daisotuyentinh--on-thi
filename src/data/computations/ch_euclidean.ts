import type { ComputationExercise } from '../../types/theory';

export const EUCLIDEAN_EXERCISES: ComputationExercise[] = [
  // =========================================================================
  // Core Drills (comp-eu-1..5)
  // =========================================================================
  {
    id: 'comp-eu-1',
    topic: 'euclidean',
    subTopic: 'inner-norm',
    subTopicLabel: 'Tích vô hướng & Độ dài',
    subTopicLabelEn: 'Inner Products & Norms',
    methodTag: 'Độ dài theo tích vô hướng tổng quát',
    methodTagEn: 'Norm in General Inner Product',
    difficulty: 'basic',
    prompt:
      'Trong $\\mathbb{R}^3$ với tích vô hướng $(x, y) = 2x_1 y_1 - x_1 y_2 - x_2 y_1 + 3x_2 y_2 + 4x_3 y_3$, tính độ dài của $u = (2, -1, 1)$.',
    promptEn:
      'In $\\mathbb{R}^3$ with $(x, y) = 2x_1 y_1 - x_1 y_2 - x_2 y_1 + 3x_2 y_2 + 4x_3 y_3$, compute $\\|u\\|$ for $u = (2, -1, 1)$.',
    hint: 'Tính $(u, u)$ rồi lấy căn bậc hai $\\|u\\| = \\sqrt{(u, u)}$.',
    hintEn: 'Compute $(u, u)$ and take $\\|u\\| = \\sqrt{(u, u)}$.',
    choices: [
      { key: 'A', content: '$\\sqrt{15}$.' },
      { key: 'B', content: '$19$.' },
      { key: 'C', content: '$\\sqrt{19}$.' },
      { key: 'D', content: '$\\sqrt{11}$.' },
    ],
    correctKey: 'C',
    solution:
      '$(u, u) = 2(2)^2 - 2(-1) - (-1)(2) + 3(-1)^2 + 4(1)^2 = 8 + 2 + 2 + 3 + 4 = 19$. Vậy $\\|u\\| = \\sqrt{19}$.',
    solutionEn: '$(u, u) = 8 + 2 + 2 + 3 + 4 = 19$, so $\\|u\\| = \\sqrt{19}$.',
  },
  {
    id: 'comp-eu-2',
    topic: 'euclidean',
    subTopic: 'ortho-proj',
    subTopicLabel: 'Trực giao, Bù vuông góc & BPCT',
    subTopicLabelEn: 'Orthogonality, F^⊥ & Least Squares',
    methodTag: 'Điều kiện trực giao u ⊥ v',
    methodTagEn: 'Orthogonality Condition u ⊥ v',
    difficulty: 'basic',
    prompt:
      'Trong $\\mathbb{R}^2$ với tích vô hướng $(x, y) = 3x_1 y_1 + x_1 y_2 + x_2 y_1 + 2x_2 y_2$, tìm $m$ để $u = (2, 1)$ vuông góc với $v = (1, m)$.',
    promptEn:
      'In $\\mathbb{R}^2$ with $(x, y) = 3x_1 y_1 + x_1 y_2 + x_2 y_1 + 2x_2 y_2$, find $m$ so that $u = (2, 1)$ is orthogonal to $v = (1, m)$.',
    hint: 'Giải phương trình $(u, v) = 0$.',
    hintEn: 'Solve $(u, v) = 0$.',
    choices: [
      { key: 'A', content: '$m = \\frac{7}{4}$.' },
      { key: 'B', content: '$m = -\\frac{7}{4}$.' },
      { key: 'C', content: '$m = -\\frac{5}{4}$.' },
      { key: 'D', content: '$m = -2$.' },
    ],
    correctKey: 'B',
    solution:
      '$(u, v) = 3(2)(1) + 2m + 1(1) + 2(1)m = 6 + 2m + 1 + 2m = 7 + 4m = 0 \\iff m = -\\frac{7}{4}$.',
    solutionEn: '$(u, v) = 6 + 2m + 1 + 2m = 7 + 4m = 0 \\iff m = -\\frac{7}{4}$.',
  },
  {
    id: 'comp-eu-3',
    topic: 'euclidean',
    subTopic: 'ortho-proj',
    subTopicLabel: 'Trực giao, Bù vuông góc & BPCT',
    subTopicLabelEn: 'Orthogonality, F^⊥ & Least Squares',
    methodTag: 'Cơ sở bù vuông góc F^⊥',
    methodTagEn: 'Basis for Orthogonal Complement F^⊥',
    difficulty: 'medium',
    prompt:
      'Trong $\\mathbb{R}^3$ với tích vô hướng chính tắc, cho $F = \\langle (1, 2, -1),\\; (2, 1, 1) \\rangle$. Tìm một cơ sở của không gian bù vuông góc $F^\\perp$.',
    promptEn:
      'In $\\mathbb{R}^3$ with the standard dot product, let $F = \\langle (1, 2, -1),\\; (2, 1, 1) \\rangle$. Find a basis for $F^\\perp$.',
    hint: 'Giải hệ thuần nhất $(x, u_1) = 0$ và $(x, u_2) = 0$.',
    hintEn: 'Solve the homogeneous system $(x, u_1) = 0$ and $(x, u_2) = 0$.',
    choices: [
      { key: 'A', content: '$\\{(-1, 1, 1)^T\\}$.' },
      { key: 'B', content: '$\\{(1, 1, 1)^T\\}$.' },
      { key: 'C', content: '$\\{(-1, -1, 1)^T\\}$.' },
      { key: 'D', content: '$\\{(1, 2, -1)^T\\}$.' },
    ],
    correctKey: 'A',
    solution:
      'Giải $\\begin{cases} x_1 + 2x_2 - x_3 = 0 \\\\ 2x_1 + x_2 + x_3 = 0 \\end{cases}$. Cộng hai phương trình: $3x_1 + 3x_2 = 0 \\Rightarrow x_2 = -x_1$, suy ra $x_3 = x_1 + 2(-x_1) = -x_1$. Chọn $x_1 = -1$ cho cơ sở $\\{(-1, 1, 1)^T\\}$.',
    solutionEn:
      'Adding the two dot-product equations gives $3x_1 + 3x_2 = 0 \\Rightarrow x_2 = -x_1$ and $x_3 = -x_1$. Setting $x_1 = -1$ gives $\\{(-1, 1, 1)^T\\}$.',
  },
  {
    id: 'comp-eu-4',
    topic: 'euclidean',
    subTopic: 'ortho-proj',
    subTopicLabel: 'Trực giao, Bù vuông góc & BPCT',
    subTopicLabelEn: 'Orthogonality, F^⊥ & Least Squares',
    methodTag: 'Hình chiếu vuông góc xuống F',
    methodTagEn: 'Orthogonal Projection onto F',
    difficulty: 'advanced',
    prompt:
      'Trong $\\mathbb{R}^3$ với tích vô hướng chính tắc, tìm hình chiếu vuông góc của $z = (0, 5, 1)$ xuống $F = \\langle u_1 = (1, 1, 0),\\; u_2 = (0, 1, 2) \\rangle$.',
    promptEn:
      'In $\\mathbb{R}^3$ with the standard dot product, find the orthogonal projection of $z = (0, 5, 1)$ onto $F = \\langle u_1 = (1, 1, 0),\\; u_2 = (0, 1, 2) \\rangle$.',
    hint: 'Đặt $x = a u_1 + b u_2 \\in F$ và giải $(z - x) \\cdot u_1 = 0,\\; (z - x) \\cdot u_2 = 0$.',
    hintEn: 'Write $x = a u_1 + b u_2$ and solve $(z - x) \\cdot u_1 = 0,\\; (z - x) \\cdot u_2 = 0$.',
    choices: [
      { key: 'A', content: '$(1, 3, 2)$.' },
      { key: 'B', content: '$(2, 4, 2)$.' },
      { key: 'C', content: '$(2, 3, 4)$.' },
      { key: 'D', content: '$(2, 3, 2)$.' },
    ],
    correctKey: 'D',
    solution:
      'Đặt $x = a(1, 1, 0) + b(0, 1, 2) = (a,\\; a + b,\\; 2b)$, khi đó $z - x = (-a,\\; 5 - a - b,\\; 1 - 2b)$.\nGiải $\\begin{cases} -a + (5 - a - b) = 0 \\\\ (5 - a - b) + 2(1 - 2b) = 0 \\end{cases} \\iff \\begin{cases} 2a + b = 5 \\\\ a + 5b = 7 \\end{cases} \\iff a = 2,\\; b = 1$.\nSuy ra $x = 2(1, 1, 0) + 1(0, 1, 2) = (2, 3, 2)$.',
    solutionEn:
      'Setting $x = a(1,1,0) + b(0,1,2)$ and enforcing $z - x \\perp u_1, u_2$ gives $2a + b = 5$ and $a + 5b = 7$, so $a = 2, b = 1$ and $x = (2, 3, 2)$.',
  },
  {
    id: 'comp-eu-5',
    topic: 'euclidean',
    subTopic: 'ortho-proj',
    subTopicLabel: 'Trực giao, Bù vuông góc & BPCT',
    subTopicLabelEn: 'Orthogonality, F^⊥ & Least Squares',
    methodTag: 'Bình phương cực tiểu y = ax + b',
    methodTagEn: 'Least-Squares Line y = ax + b',
    difficulty: 'medium',
    prompt:
      'Sử dụng phương pháp bình phương cực tiểu, tìm đường thẳng $y = ax + b$ khớp tốt nhất với $3$ điểm dữ liệu $(0, 1),\\; (1, 3),\\; (2, 4)$.',
    promptEn:
      'Using least squares, find the best-fitting line $y = ax + b$ for the points $(0, 1),\\; (1, 3),\\; (2, 4)$.',
    hint: 'Lập $A = \\begin{bmatrix} 0 & 1 \\\\ 1 & 1 \\\\ 2 & 1 \\end{bmatrix},\\; B = \\begin{bmatrix} 1 \\\\ 3 \\\\ 4 \\end{bmatrix}$ và giải $(A^T A) X = A^T B$.',
    hintEn:
      'Set up $A = \\begin{bmatrix} 0 & 1 \\\\ 1 & 1 \\\\ 2 & 1 \\end{bmatrix},\\; B = \\begin{bmatrix} 1 \\\\ 3 \\\\ 4 \\end{bmatrix}$ and solve $(A^T A) X = A^T B$.',
    choices: [
      { key: 'A', content: '$y = \\frac{3}{2} x + 1$.' },
      { key: 'B', content: '$y = \\frac{3}{2} x + \\frac{7}{6}$.' },
      { key: 'C', content: '$y = 2x + 1$.' },
      { key: 'D', content: '$y = \\frac{5}{3} x + \\frac{7}{6}$.' },
    ],
    correctKey: 'B',
    solution:
      'Tính $A^T A = \\begin{bmatrix} 5 & 3 \\\\ 3 & 3 \\end{bmatrix}$ và $A^T B = \\begin{bmatrix} 11 \\\\ 8 \\end{bmatrix}$.\nGiải $\\begin{cases} 5a + 3b = 11 \\\\ 3a + 3b = 8 \\end{cases}$: trừ hai phương trình cho $2a = 3 \\Rightarrow a = \\frac{3}{2}$, suy ra $b = \\frac{8 - 4.5}{3} = \\frac{7}{6}$.',
    solutionEn:
      '$A^T A = \\begin{bmatrix} 5 & 3 \\\\ 3 & 3 \\end{bmatrix}$ and $A^T B = \\begin{bmatrix} 11 \\\\ 8 \\end{bmatrix}$. Solving yields $a = \\frac{3}{2},\\; b = \\frac{7}{6}$.',
  },

  // =========================================================================
  // Chủ đề 8: Không gian Euclide (cd8-q01..cd8-q20)
  // =========================================================================
  {
    id: 'cd8-q01',
    topic: 'euclidean',
    subTopic: 'inner-norm',
    subTopicLabel: 'Tích vô hướng & Độ dài',
    subTopicLabelEn: 'Inner Products & Norms',
    methodTag: 'Kiểm tra tiên đề tích vô hướng trong R^2',
    methodTagEn: 'Checking Inner Product Axioms in R^2',
    difficulty: 'basic',
    prompt: 'Hàm nào trong các hàm sau đây là tích vô hướng trong $\\mathbb{R}^2$?',
    promptEn: 'Which of the following is an inner product on $\\mathbb{R}^2$?',
    hint: 'Kiểm tra tính đối xứng ($c_{12} = c_{21}$) và tính xác định dương ($x_1^2, x_2^2$ có hệ số dương, không bị triệt tiêu ở $x \\neq 0$).',
    hintEn: 'Check symmetry ($c_{12} = c_{21}$) and positive-definiteness.',
    choices: [
      { key: 'A', content: '$(x, y) = 2x_1 y_1 - x_1 y_2 + x_2 y_1 + x_2 y_2$.' },
      { key: 'B', content: '$(x, y) = 2x_1 y_1 + x_2 y_2$.' },
      { key: 'C', content: '$(x, y) = x_1 y_2 + 5x_2 y_1 + x_1 y_2 + x_2 y_1$.' },
      { key: 'D', content: '$(x, y) = x_1 y_2 + 5x_2 y_1 - x_1 y_2 - x_2 y_1$.' },
    ],
    correctKey: 'B',
    solution:
      '$(x, y) = 2x_1 y_1 + x_2 y_2$ có ma trận Gram $\\begin{bmatrix} 2 & 0 \\\\ 0 & 1 \\end{bmatrix}$ đối xứng, xác định dương ($\\Delta_1 = 2 > 0,\\; \\Delta_2 = 2 > 0$). Các câu A, C, D không đối xứng.',
    solutionEn:
      '$(x, y) = 2x_1 y_1 + x_2 y_2$ is symmetric and positive definite (A, C, D lack symmetry).',
  },
  {
    id: 'cd8-q02',
    topic: 'euclidean',
    subTopic: 'inner-norm',
    subTopicLabel: 'Tích vô hướng & Độ dài',
    subTopicLabelEn: 'Inner Products & Norms',
    methodTag: 'Kiểm tra tiêu chuẩn Sylvester',
    methodTagEn: 'Sylvester Criterion for Inner Product',
    difficulty: 'basic',
    prompt: 'Hàm nào sau đây là tích vô hướng trong $\\mathbb{R}^2$?',
    promptEn: 'Which of the following defines an inner product on $\\mathbb{R}^2$?',
    hint: 'Viết ma trận $G$ đối xứng rồi kiểm tra $\\Delta_1 > 0,\\; \\det(G) > 0$.',
    hintEn: 'Check symmetry of the Gram matrix $G$ and $\\Delta_1 > 0,\\; \\det(G) > 0$.',
    choices: [
      { key: 'A', content: '$(x, y) = 2x_1 y_1 + x_1 y_2 - x_2 y_1 + 3x_2 y_2$.' },
      { key: 'B', content: '$(x, y) = x_1 y_1 - x_1 y_2 - x_2 y_1 + x_2 y_2$.' },
      { key: 'C', content: '$(x, y) = 3x_1 y_1 + 4x_2 y_2 - x_1 y_2$.' },
      { key: 'D', content: '$(x, y) = x_1 y_1 - 2x_1 y_2 - 2x_2 y_1 + 6x_2 y_2$.' },
    ],
    correctKey: 'D',
    solution:
      'Với D, ma trận đối xứng $G = \\begin{bmatrix} 1 & -2 \\\\ -2 & 6 \\end{bmatrix}$ có $\\Delta_1 = 1 > 0,\\; \\det(G) = 6 - 4 = 2 > 0$. (Câu A, C không đối xứng; câu B cho $(x, x) = (x_1 - x_2)^2 = 0$ tại $(1, 1) \\neq 0$).',
    solutionEn:
      'Choice D has symmetric Gram matrix $\\begin{bmatrix} 1 & -2 \\\\ -2 & 6 \\end{bmatrix}$ with $\\Delta_1 = 1 > 0,\\; \\det = 2 > 0$.',
  },
  {
    id: 'cd8-q03',
    topic: 'euclidean',
    subTopic: 'inner-norm',
    subTopicLabel: 'Tích vô hướng & Độ dài',
    subTopicLabelEn: 'Inner Products & Norms',
    methodTag: 'Phát hiện hàm KHÔNG phải tích vô hướng',
    methodTagEn: 'Identifying Non-Inner-Product',
    difficulty: 'basic',
    prompt: 'Hàm nào sau đây KHÔNG là tích vô hướng trong $\\mathbb{R}^2$?',
    promptEn: 'Which of the following is NOT an inner product on $\\mathbb{R}^2$?',
    hint: 'Kiểm tra tính đối xứng $(x, y) = (y, x)$: hệ số của $x_1 y_2$ phải bằng hệ số của $x_2 y_1$.',
    hintEn: 'Check whether the coefficients of $x_1 y_2$ and $x_2 y_1$ are equal.',
    choices: [
      { key: 'A', content: '$(x, y) = 3x_1 y_1 + 4x_2 y_2$.' },
      { key: 'B', content: '$(x, y) = x_1 y_1 - x_1 y_2 - x_2 y_1 + 5x_2 y_2$.' },
      { key: 'C', content: '$(x, y) = 6x_1 y_1 + 3x_1 y_2 + 3x_2 y_1 + 4x_2 y_2$.' },
      { key: 'D', content: '$(x, y) = 2x_1 y_1 + x_1 y_2 - x_2 y_1 + 3x_2 y_2$.' },
    ],
    correctKey: 'D',
    solution:
      'Ở câu D có $+x_1 y_2 - x_2 y_1$ không đối xứng: $(e_1, e_2) = 1 \\neq -1 = (e_2, e_1)$, nên không phải tích vô hướng.',
    solutionEn: 'Choice D violates symmetry because $(e_1, e_2) = 1 \\neq -1 = (e_2, e_1)$.',
  },
  {
    id: 'cd8-q04',
    topic: 'euclidean',
    subTopic: 'inner-norm',
    subTopicLabel: 'Tích vô hướng & Độ dài',
    subTopicLabelEn: 'Inner Products & Norms',
    methodTag: 'Tìm m để biểu thức là tích vô hướng',
    methodTagEn: 'Sylvester Condition with Parameter m',
    difficulty: 'basic',
    prompt:
      'Trong không gian $\\mathbb{R}^2$, cho $((x_1; x_2), (y_1; y_2)) = x_1 y_1 + x_1 y_2 + x_2 y_1 + m x_2 y_2$. Tìm $m$ để $(x, y)$ là tích vô hướng.',
    promptEn:
      'On $\\mathbb{R}^2$, let $\\langle x, y \\rangle = x_1 y_1 + x_1 y_2 + x_2 y_1 + m x_2 y_2$. Find $m$ so that this defines an inner product.',
    hint: 'Ma trận Gram $G = \\begin{bmatrix} 1 & 1 \\\\ 1 & m \\end{bmatrix}$ phải thỏa $\\Delta_1 > 0,\\; \\det(G) > 0$.',
    hintEn: 'Apply Sylvester criterion to $G = \\begin{bmatrix} 1 & 1 \\\\ 1 & m \\end{bmatrix}$: $\\det(G) > 0$.',
    choices: [
      { key: 'A', content: '$m \\neq 1$.' },
      { key: 'B', content: '$m = 1$.' },
      { key: 'C', content: '$m > 1$.' },
      { key: 'D', content: '$m \\ge 1$.' },
    ],
    correctKey: 'C',
    solution:
      'Ta có $(x, x) = x_1^2 + 2x_1 x_2 + m x_2^2 = (x_1 + x_2)^2 + (m - 1)x_2^2 > 0\\; \\forall x \\neq 0 \\iff m - 1 > 0 \\iff m > 1$.',
    solutionEn: '$\\det(G) = m - 1 > 0 \\iff m > 1$.',
  },
  {
    id: 'cd8-q05',
    topic: 'euclidean',
    subTopic: 'inner-norm',
    subTopicLabel: 'Tích vô hướng & Độ dài',
    subTopicLabelEn: 'Inner Products & Norms',
    methodTag: 'Tích vô hướng trên P_2[x]',
    methodTagEn: 'Inner Products on P_2[x]',
    difficulty: 'basic',
    prompt: 'Hàm nào sau đây KHÔNG là tích vô hướng trong $P_2[x]$?',
    promptEn: 'Which of the following is NOT an inner product on $P_2[x]$?',
    hint: 'Kiểm tra tính song tuyến tính và $(p, p) \\ge 0$. Ở B là TỔNG $p + q$ thay vì TÍCH $p\\cdot q$!',
    hintEn: 'Check bilinearity and positive-definiteness: B sums $p(x) + q(x)$ instead of multiplying!',
    choices: [
      { key: 'A', content: '$(p(x), q(x)) = \\int_0^1 p(x)\\cdot q(x)\\,dx$.' },
      { key: 'B', content: '$(p(x), q(x)) = \\int_0^1 (p(x) + q(x))\\,dx$.' },
      { key: 'C', content: '$(p(x), q(x)) = \\int_{-1}^1 p(x)\\cdot q(x)\\,dx$.' },
      { key: 'D', content: '$(p(x), q(x)) = 2\\int_0^1 p(x)\\cdot q(x)\\,dx$.' },
    ],
    correctKey: 'B',
    solution:
      'Với $\\int_0^1 (p(x) + q(x))\\,dx$: lấy $p = q = -1$ thì $(p, p) = -2 < 0$, và $(0, 1) = 1 \\neq 0$. Vậy B không là tích vô hướng.',
    solutionEn:
      'For choice B, $(0, 1) = 1 \\neq 0$ and $(-1, -1) = -2 < 0$, violating inner product axioms.',
  },
  {
    id: 'cd8-q06',
    topic: 'euclidean',
    subTopic: 'inner-norm',
    subTopicLabel: 'Tích vô hướng & Độ dài',
    subTopicLabelEn: 'Inner Products & Norms',
    methodTag: 'Đẳng thức hình bình hành & Bất đẳng thức tam giác',
    methodTagEn: 'Parallelogram Identity & Triangle Inequality',
    difficulty: 'basic',
    prompt: 'Trong không gian Euclide $V$ cho hai vector $x$ và $y$. Khẳng định nào sau đây SAI?',
    promptEn: 'In a Euclidean space $V$ with vectors $x, y$, which statement is FALSE?',
    hint: 'Nhớ đẳng thức hình bình hành: $\\|x+y\\|^2 + \\|x-y\\|^2 = 2(\\|x\\|^2 + \\|y\\|^2)$ (dấu $=$, không thể $<$!).',
    hintEn: 'Recall the parallelogram identity: $\\|x+y\\|^2 + \\|x-y\\|^2 = 2(\\|x\\|^2 + \\|y\\|^2)$.',
    choices: [
      { key: 'A', content: '$\\|x + y\\|^2 + \\|x - y\\|^2 < 2(\\|x\\|^2 + \\|y\\|^2)$.' },
      { key: 'B', content: '$\\|x + y\\| \\le \\|x\\| + \\|y\\|$.' },
      { key: 'C', content: '$\\|x - y\\| \\ge \\|x\\| - \\|y\\|$.' },
      { key: 'D', content: '$\\|x\\| + \\|y\\| \\le \\|x + y\\| + \\|x - y\\|$.' },
    ],
    correctKey: 'A',
    solution:
      'Theo đẳng thức hình bình hành trong không gian Euclide, luôn có dấu BẰNG: $\\|x + y\\|^2 + \\|x - y\\|^2 = 2(\\|x\\|^2 + \\|y\\|^2)$. Do đó A luôn sai.',
    solutionEn:
      'In every inner product space, $\\|x + y\\|^2 + \\|x - y\\|^2 = 2(\\|x\\|^2 + \\|y\\|^2)$ holds with equality, so strict $<$ in A is always false.',
  },
  {
    id: 'cd8-q07',
    topic: 'euclidean',
    subTopic: 'inner-norm',
    subTopicLabel: 'Tích vô hướng & Độ dài',
    subTopicLabelEn: 'Inner Products & Norms',
    methodTag: 'Khoảng cách d(x, y) theo tích vô hướng tổng quát',
    methodTagEn: 'Euclidean Distance d(x, y)',
    difficulty: 'basic',
    prompt:
      'Trong $\\mathbb{R}^3$ với tích vô hướng $(x, y) = x_1 y_1 + x_2 y_2 + 6x_3 y_3 + 2x_1 y_2 + 2x_2 y_1$, cho $x = (1, 2, 3)$ và $y = (2, -1, 4)$. Tính $d(x, y)$.',
    promptEn:
      'In $\\mathbb{R}^3$ with $(x, y) = x_1 y_1 + x_2 y_2 + 6x_3 y_3 + 2x_1 y_2 + 2x_2 y_1$, compute $d(x, y)$ for $x = (1, 2, 3)$ and $y = (2, -1, 4)$.',
    hint: 'Tính $z = x - y = (-1, 3, -1)$ rồi tính $d(x, y) = \\sqrt{(z, z)}$.',
    hintEn: 'Compute $z = x - y = (-1, 3, -1)$ and evaluate $\\sqrt{(z, z)}$.',
    choices: [
      { key: 'A', content: '$\\sqrt{3}$.' },
      { key: 'B', content: '$\\sqrt{5}$.' },
      { key: 'C', content: '$2$.' },
      { key: 'D', content: '$1$.' },
    ],
    correctKey: 'C',
    solution:
      'Với $z = x - y = (-1, 3, -1)$:\n$(z, z) = (-1)^2 + 3^2 + 6(-1)^2 + 4(-1)(3) = 1 + 9 + 6 - 12 = 4$.\nVậy $d(x, y) = \\sqrt{4} = 2$.',
    solutionEn:
      'For $z = x - y = (-1, 3, -1)$, $(z, z) = 1 + 9 + 6 - 12 = 4$, so $d(x, y) = \\sqrt{4} = 2$.',
  },
  {
    id: 'cd8-q08',
    topic: 'euclidean',
    subTopic: 'inner-norm',
    subTopicLabel: 'Tích vô hướng & Độ dài',
    subTopicLabelEn: 'Inner Products & Norms',
    methodTag: 'Độ dài vector trong R^2',
    methodTagEn: 'Vector Norm in R^2',
    difficulty: 'basic',
    prompt:
      'Trong $\\mathbb{R}^2$ với tích vô hướng $((x_1; x_2), (y_1; y_2)) = x_1 y_1 - x_1 y_2 - x_2 y_1 + 3x_2 y_2$, tính độ dài của $v = (-1; 3)$.',
    promptEn:
      'In $\\mathbb{R}^2$ with $\\langle x, y \\rangle = x_1 y_1 - x_1 y_2 - x_2 y_1 + 3x_2 y_2$, compute $\\|v\\|$ for $v = (-1, 3)$.',
    hint: 'Tính $(v, v)$ rồi khai căn.',
    hintEn: 'Evaluate $\\sqrt{(v, v)}$.',
    choices: [
      { key: 'A', content: '$\\sqrt{10}$.' },
      { key: 'B', content: '$\\sqrt{15}$.' },
      { key: 'C', content: '$3$.' },
      { key: 'D', content: '$\\sqrt{34}$.' },
    ],
    correctKey: 'D',
    solution:
      '$(v, v) = (-1)^2 - 2(-1)(3) + 3(3)^2 = 1 + 6 + 27 = 34$, nên $\\|v\\| = \\sqrt{34}$.',
    solutionEn: '$(v, v) = 1 + 6 + 27 = 34$, so $\\|v\\| = \\sqrt{34}$.',
  },
  {
    id: 'cd8-q09',
    topic: 'euclidean',
    subTopic: 'inner-norm',
    subTopicLabel: 'Tích vô hướng & Độ dài',
    subTopicLabelEn: 'Inner Products & Norms',
    methodTag: 'Khoảng cách trong không gian ma trận M_{2x3}',
    methodTagEn: 'Frobenius Distance Between Matrices',
    difficulty: 'basic',
    prompt:
      'Trong không gian $M_{2\\times 3}(\\mathbb{R})$ với tích vô hướng $(A, B) = \\operatorname{tr}(B^T A)$, tìm khoảng cách giữa $M = \\begin{bmatrix} 1 & 2 & -1 \\\\ 2 & 1 & 0 \\end{bmatrix}$ và $N = \\begin{bmatrix} 2 & 3 & 0 \\\\ 1 & -1 & 1 \\end{bmatrix}$.',
    promptEn:
      'In $M_{2\\times 3}(\\mathbb{R})$ with $(A, B) = \\operatorname{tr}(B^T A)$, find $d(M, N)$ for $M = \\begin{bmatrix} 1 & 2 & -1 \\\\ 2 & 1 & 0 \\end{bmatrix}$ and $N = \\begin{bmatrix} 2 & 3 & 0 \\\\ 1 & -1 & 1 \\end{bmatrix}$.',
    hint: 'Lưu ý $\\operatorname{tr}(C^T C) = \\sum c_{ij}^2$. Tính $M - N$ trước rồi lấy tổng bình phương các phần tử!',
    hintEn: 'Compute $M - N$ and take the square root of the sum of squared entries.',
    choices: [
      { key: 'A', content: '$\\sqrt{3}$.' },
      { key: 'B', content: '$\\sqrt{7}$.' },
      { key: 'C', content: '$3$.' },
      { key: 'D', content: '$\\sqrt{2}$.' },
    ],
    correctKey: 'C',
    solution:
      '$M - N = \\begin{bmatrix} -1 & -1 & -1 \\\\ 1 & 2 & -1 \\end{bmatrix}$, nên $d(M, N) = \\sqrt{(-1)^2 + (-1)^2 + (-1)^2 + 1^2 + 2^2 + (-1)^2} = \\sqrt{9} = 3$.',
    solutionEn:
      '$M - N = \\begin{bmatrix} -1 & -1 & -1 \\\\ 1 & 2 & -1 \\end{bmatrix}$, and the square root of the sum of squares is $\\sqrt{9} = 3$.',
  },
  {
    id: 'cd8-q10',
    topic: 'euclidean',
    subTopic: 'inner-norm',
    subTopicLabel: 'Tích vô hướng & Độ dài',
    subTopicLabelEn: 'Inner Products & Norms',
    methodTag: 'Đẳng thức hình bình hành tính ||u - v||',
    methodTagEn: 'Parallelogram Identity for ||u - v||',
    difficulty: 'basic',
    prompt: 'Trong không gian Euclide $V$ cho hai vector $u, v$ thỏa $\\|u\\| = 6,\\; \\|v\\| = 10,\\; \\|u + v\\| = 16$. Tính $\\|u - v\\|$.',
    promptEn: 'In a Euclidean space $V$, let $\\|u\\| = 6,\\; \\|v\\| = 10,\\; \\|u + v\\| = 16$. Compute $\\|u - v\\|$.',
    hint: 'Dùng $\\|u + v\\|^2 + \\|u - v\\|^2 = 2(\\|u\\|^2 + \\|v\\|^2)$ (hoặc nhận thấy $\\|u + v\\| = \\|u\\| + \\|v\\|$ nên $u, v$ cùng hướng!).',
    hintEn: 'Use $\\|u + v\\|^2 + \\|u - v\\|^2 = 2(\\|u\\|^2 + \\|v\\|^2)$.',
    choices: [
      { key: 'A', content: '$6$.' },
      { key: 'B', content: '$8$.' },
      { key: 'C', content: '$12$.' },
      { key: 'D', content: '$4$.' },
    ],
    correctKey: 'D',
    solution:
      '$\\|u - v\\|^2 = 2(6^2 + 10^2) - 16^2 = 2(136) - 256 = 272 - 256 = 16 \\Rightarrow \\|u - v\\| = 4$.',
    solutionEn: '$\\|u - v\\|^2 = 2(36 + 100) - 256 = 16 \\implies \\|u - v\\| = 4$.',
  },
  {
    id: 'cd8-q11',
    topic: 'euclidean',
    subTopic: 'inner-norm',
    subTopicLabel: 'Tích vô hướng & Độ dài',
    subTopicLabelEn: 'Inner Products & Norms',
    methodTag: 'Tính độ dài ||u|| trong R^2',
    methodTagEn: 'Norm Computation in R^2',
    difficulty: 'basic',
    prompt:
      'Trong $\\mathbb{R}^2$ với tích vô hướng $(x, y) = 4x_1 y_1 - 4x_1 y_2 - 4x_2 y_1 + 5x_2 y_2$, tính độ dài của $u = (2, -1)$.',
    promptEn:
      'In $\\mathbb{R}^2$ with $(x, y) = 4x_1 y_1 - 4x_1 y_2 - 4x_2 y_1 + 5x_2 y_2$, compute $\\|u\\|$ for $u = (2, -1)$.',
    hint: 'Thay $x = y = (2, -1)$ vào biểu thức rồi lấy căn bậc hai.',
    hintEn: 'Compute $\\sqrt{(u, u)}$.',
    choices: [
      { key: 'A', content: '$\\sqrt{37}$.' },
      { key: 'B', content: '$37$.' },
      { key: 'C', content: '$\\sqrt{21}$.' },
      { key: 'D', content: '$21$.' },
    ],
    correctKey: 'A',
    solution:
      '$(u, u) = 4(4) - 8(2)(-1) + 5(-1)^2 = 16 + 16 + 5 = 37$, nên $\\|u\\| = \\sqrt{37}$.',
    solutionEn: '$(u, u) = 16 + 16 + 5 = 37$, so $\\|u\\| = \\sqrt{37}$.',
  },
  {
    id: 'cd8-q12',
    topic: 'euclidean',
    subTopic: 'inner-norm',
    subTopicLabel: 'Tích vô hướng & Độ dài',
    subTopicLabelEn: 'Inner Products & Norms',
    methodTag: 'Độ dài đa thức theo tích phân',
    methodTagEn: 'Polynomial Norm via Integral',
    difficulty: 'basic',
    prompt:
      'Trong không gian $P_2[x]$, cho tích vô hướng $(p(x), q(x)) = \\int_0^1 p(x)\\cdot q(x)\\,dx$ và $p(x) = 3x + 1$. Tính độ dài của $p(x)$.',
    promptEn:
      'In $P_2[x]$ with $(p, q) = \\int_0^1 p(x)q(x)\\,dx$, compute $\\|p\\|$ for $p(x) = 3x + 1$.',
    hint: 'Tính $\\int_0^1 (3x + 1)^2\\,dx$ rồi khai căn.',
    hintEn: 'Evaluate $\\sqrt{\\int_0^1 (3x + 1)^2\\,dx}$.',
    choices: [
      { key: 'A', content: '$\\sqrt{3}$.' },
      { key: 'B', content: '$\\sqrt{5}$.' },
      { key: 'C', content: '$\\sqrt{6}$.' },
      { key: 'D', content: '$\\sqrt{7}$.' },
    ],
    correctKey: 'D',
    solution:
      '$\\|p\\|^2 = \\int_0^1 (9x^2 + 6x + 1)\\,dx = (3x^3 + 3x^2 + x)\\big|_0^1 = 3 + 3 + 1 = 7$. Vậy $\\|p\\| = \\sqrt{7}$.',
    solutionEn: '$\\int_0^1 (9x^2 + 6x + 1)\\,dx = 7$, so $\\|p\\| = \\sqrt{7}$.',
  },
  {
    id: 'cd8-q13',
    topic: 'euclidean',
    subTopic: 'inner-norm',
    subTopicLabel: 'Tích vô hướng & Độ dài',
    subTopicLabelEn: 'Inner Products & Norms',
    methodTag: 'Tích vô hướng điểm mẫu trên P_2[x]',
    methodTagEn: 'Point-Evaluation Inner Product Norm',
    difficulty: 'basic',
    prompt:
      'Trong $P_2[x]$ với tích vô hướng $(p, q) = p(-1)q(-1) + p(0)q(0) + p(1)q(1)$, tính độ dài của $f(x) = x^2 - x + 2$.',
    promptEn:
      'In $P_2[x]$ with $(p, q) = p(-1)q(-1) + p(0)q(0) + p(1)q(1)$, compute $\\|f\\|$ for $f(x) = x^2 - x + 2$.',
    hint: 'Tính $f(-1), f(0), f(1)$ rồi tính $\\sqrt{f(-1)^2 + f(0)^2 + f(1)^2}$.',
    hintEn: 'Compute $\\sqrt{f(-1)^2 + f(0)^2 + f(1)^2}$.',
    choices: [
      { key: 'A', content: '$4$.' },
      { key: 'B', content: '$2\\sqrt{6}$.' },
      { key: 'C', content: '$\\sqrt{6}$.' },
      { key: 'D', content: '$3$.' },
    ],
    correctKey: 'B',
    solution:
      '$f(-1) = 4,\\; f(0) = 2,\\; f(1) = 2 \\Rightarrow \\|f\\|^2 = 16 + 4 + 4 = 24 \\Rightarrow \\|f\\| = 2\\sqrt{6}$.',
    solutionEn: '$f(-1)=4, f(0)=2, f(1)=2 \\implies \\|f\\| = \\sqrt{16+4+4} = 2\\sqrt{6}$.',
  },
  {
    id: 'cd8-q14',
    topic: 'euclidean',
    subTopic: 'ortho-proj',
    subTopicLabel: 'Trực giao, Bù vuông góc & BPCT',
    subTopicLabelEn: 'Orthogonality, F^⊥ & Least Squares',
    methodTag: 'Hai vector trực giao theo tích vô hướng tổng quát',
    methodTagEn: 'Orthogonality Under General Inner Product',
    difficulty: 'basic',
    prompt:
      'Trong $\\mathbb{R}^2$ với tích vô hướng $(x, y) = 3x_1 y_1 + x_1 y_2 + x_2 y_1 + 3x_2 y_2$, tìm $m$ để $u = (1, 3)$ và $v = (3, m)$ vuông góc với nhau.',
    promptEn:
      'In $\\mathbb{R}^2$ with $(x, y) = 3x_1 y_1 + x_1 y_2 + x_2 y_1 + 3x_2 y_2$, find $m$ so that $u = (1, 3) \\perp v = (3, m)$.',
    hint: 'Giải $(u, v) = 0$.',
    hintEn: 'Solve $(u, v) = 0$.',
    choices: [
      { key: 'A', content: '$m = -\\frac{9}{5}$.' },
      { key: 'B', content: '$m = -1$.' },
      { key: 'C', content: '$m = \\frac{9}{5}$.' },
      { key: 'D', content: '$m = 3$.' },
    ],
    correctKey: 'A',
    solution:
      '$(u, v) = 3(1)(3) + 1(m) + 3(3) + 3(3)(m) = 9 + m + 9 + 9m = 18 + 10m = 0 \\iff m = -\\frac{9}{5}$.',
    solutionEn: '$(u, v) = 18 + 10m = 0 \\iff m = -\\frac{9}{5}$.',
  },
  {
    id: 'cd8-q15',
    topic: 'euclidean',
    subTopic: 'ortho-proj',
    subTopicLabel: 'Trực giao, Bù vuông góc & BPCT',
    subTopicLabelEn: 'Orthogonality, F^⊥ & Least Squares',
    methodTag: 'Bù vuông góc trong P_1[x]',
    methodTagEn: 'Orthogonal Complement in P_1[x]',
    difficulty: 'medium',
    prompt:
      'Trong $P_1[x]$ với tích vô hướng $(p, q) = \\int_0^1 p(x)q(x)\\,dx$, cho $F = \\langle x - 1,\\; -2x + 2 \\rangle$. Tìm $m \\in \\mathbb{R}$ để $p(x) = -2x + \\frac{m^2}{3}$ thuộc $F^\\perp$.',
    promptEn:
      'In $P_1[x]$ with $(p, q) = \\int_0^1 p(x)q(x)\\,dx$, let $F = \\langle x - 1,\\; -2x + 2 \\rangle$. Find real $m$ so that $p(x) = -2x + \\frac{m^2}{3} \\in F^\\perp$.',
    hint: 'Vì $-2x + 2 = -2(x - 1)$, chỉ cần giải $\\int_0^1 \\left(-2x + \\frac{m^2}{3}\\right)(x - 1)\\,dx = 0$.',
    hintEn: 'Since $-2x + 2 = -2(x - 1)$, solve $\\int_0^1 p(x)(x - 1)\\,dx = 0$.',
    choices: [
      { key: 'A', content: '$m = \\pm 2$.' },
      { key: 'B', content: '$m = \\pm\\sqrt{2}$.' },
      { key: 'C', content: '$m = \\pm\\sqrt{6}$.' },
      { key: 'D', content: '$m = \\pm 3$.' },
    ],
    correctKey: 'B',
    solution:
      '$\\int_0^1 (-2x + \\frac{m^2}{3})(x - 1)\\,dx = \\int_0^1 (-2x^2 + (2 + \\frac{m^2}{3})x - \\frac{m^2}{3})\\,dx = -\\frac{2}{3} + 1 + \\frac{m^2}{6} - \\frac{m^2}{3} = \\frac{1}{3} - \\frac{m^2}{6} = 0 \\iff m^2 = 2 \\iff m = \\pm\\sqrt{2}$.',
    solutionEn:
      '$\\int_0^1 p(x)(x - 1)\\,dx = \\frac{1}{3} - \\frac{m^2}{6} = 0 \\iff m = \\pm\\sqrt{2}$.',
  },
  {
    id: 'cd8-q16',
    topic: 'euclidean',
    subTopic: 'ortho-proj',
    subTopicLabel: 'Trực giao, Bù vuông góc & BPCT',
    subTopicLabelEn: 'Orthogonality, F^⊥ & Least Squares',
    methodTag: 'Bù vuông góc trong P_1[x]',
    methodTagEn: 'Orthogonal Complement in P_1[x]',
    difficulty: 'basic',
    prompt:
      'Trong $P_1[x]$ với tích vô hướng $(p, q) = \\int_0^1 p(x)q(x)\\,dx$, cho $F = \\langle x + 1,\\; 2x + 2 \\rangle$. Tìm $m \\in \\mathbb{R}$ để $p(x) = -x + m$ thuộc $F^\\perp$.',
    promptEn:
      'In $P_1[x]$ with $(p, q) = \\int_0^1 p(x)q(x)\\,dx$, let $F = \\langle x + 1,\\; 2x + 2 \\rangle$. Find $m$ so that $p(x) = -x + m \\in F^\\perp$.',
    hint: 'Giải $\\int_0^1 (-x + m)(x + 1)\\,dx = 0$.',
    hintEn: 'Solve $\\int_0^1 (-x + m)(x + 1)\\,dx = 0$.',
    choices: [
      { key: 'A', content: '$m = \\frac{5}{9}$.' },
      { key: 'B', content: '$m = \\frac{5}{3}$.' },
      { key: 'C', content: '$m = \\frac{1}{2}$.' },
      { key: 'D', content: '$m = -2$.' },
    ],
    correctKey: 'A',
    solution:
      '$\\int_0^1 (-x^2 + (m - 1)x + m)\\,dx = -\\frac{1}{3} + \\frac{m - 1}{2} + m = \\frac{3m}{2} - \\frac{5}{6} = 0 \\iff m = \\frac{5}{9}$.',
    solutionEn:
      '$\\int_0^1 (-x + m)(x + 1)\\,dx = \\frac{3m}{2} - \\frac{5}{6} = 0 \\iff m = \\frac{5}{9}$.',
  },
  {
    id: 'cd8-q17',
    topic: 'euclidean',
    subTopic: 'ortho-proj',
    subTopicLabel: 'Trực giao, Bù vuông góc & BPCT',
    subTopicLabelEn: 'Orthogonality, F^⊥ & Least Squares',
    methodTag: 'Số chiều không gian bù vuông góc',
    methodTagEn: 'Dimension of Orthogonal Complement',
    difficulty: 'basic',
    prompt:
      'Trong $\\mathbb{R}^3$, cho không gian con $F = \\{(x_1; x_2; x_3) \\mid x_1 + 3x_2 - m x_3 = 0\\}$. Tìm tất cả các giá trị thực của $m$ để $\\dim(F^\\perp) = 2$.',
    promptEn:
      'In $\\mathbb{R}^3$, let $F = \\{(x_1, x_2, x_3) \\mid x_1 + 3x_2 - m x_3 = 0\\}$. Find all $m$ so that $\\dim(F^\\perp) = 2$.',
    hint: 'Phương trình $x_1 + 3x_2 - m x_3 = 0$ có vector hệ số $(1, 3, -m) \\neq (0, 0, 0)$ với mọi $m$, nên $\\dim(F)$ luôn bằng bao nhiêu?',
    hintEn: 'The defining equation always has a nonzero normal vector $(1, 3, -m)$, so what is $\\dim(F)$?',
    choices: [
      { key: 'A', content: '$m = 0$.' },
      { key: 'B', content: '$m \\neq 0$.' },
      { key: 'C', content: '$\\forall m$.' },
      { key: 'D', content: '$\\nexists m$.' },
    ],
    correctKey: 'D',
    solution:
      'Phương trình mặt phẳng qua gốc $x_1 + 3x_2 - mx_3 = 0$ luôn có hạng $1$ (vì hệ số của $x_1$ là $1 \\neq 0$), nên $\\dim(F) = 3 - 1 = 2$ với mọi $m$. Do đó $\\dim(F^\\perp) = 3 - 2 = 1 \\neq 2$ luôn luôn. Vậy $\\nexists m$.',
    solutionEn:
      'Since $x_1 + 3x_2 - m x_3 = 0$ always has rank $1$, $\\dim(F) = 2$ and $\\dim(F^\\perp) = 1$ for all $m$. Hence $\\nexists m$.',
  },
  {
    id: 'cd8-q18',
    topic: 'euclidean',
    subTopic: 'ortho-proj',
    subTopicLabel: 'Trực giao, Bù vuông góc & BPCT',
    subTopicLabelEn: 'Orthogonality, F^⊥ & Least Squares',
    methodTag: 'Kiểm tra x ∈ F^⊥ dưới tích vô hướng có trọng số',
    methodTagEn: 'Orthogonal Complement Under Weighted Inner Product',
    difficulty: 'basic',
    prompt:
      'Trong $\\mathbb{R}^3$ với tích vô hướng $\\langle (x_1, x_2, x_3), (y_1, y_2, y_3) \\rangle = 2x_1 y_1 + x_2 y_2 + 4x_3 y_3$, cho $F = \\{(x_1; x_2; x_3) \\mid x_1 = x_2 = x_3\\}$. Tìm $m$ để $x = (1; -1; m) \\in F^\\perp$.',
    promptEn:
      'In $\\mathbb{R}^3$ with $\\langle x, y \\rangle = 2x_1 y_1 + x_2 y_2 + 4x_3 y_3$, let $F = \\{(x_1, x_2, x_3) \\mid x_1 = x_2 = x_3\\}$. Find $m$ so that $x = (1, -1, m) \\in F^\\perp$.',
    hint: '$F = \\langle (1, 1, 1) \\rangle$, chỉ cần giải $\\langle (1, -1, m), (1, 1, 1) \\rangle = 0$.',
    hintEn: '$F$ is spanned by $(1, 1, 1)$; solve $\\langle (1, -1, m), (1, 1, 1) \\rangle = 0$.',
    choices: [
      { key: 'A', content: '$m = -\\frac{1}{4}$.' },
      { key: 'B', content: '$m = \\frac{1}{2}$.' },
      { key: 'C', content: '$\\forall m$.' },
      { key: 'D', content: '$\\nexists m$.' },
    ],
    correctKey: 'A',
    solution:
      '$\\langle (1, -1, m), (1, 1, 1) \\rangle = 2(1)(1) + 1(-1)(1) + 4(m)(1) = 1 + 4m = 0 \\iff m = -\\frac{1}{4}$.',
    solutionEn: '$2(1) - 1 + 4m = 0 \\iff m = -\\frac{1}{4}$.',
  },
  {
    id: 'cd8-q19',
    topic: 'euclidean',
    subTopic: 'ortho-proj',
    subTopicLabel: 'Trực giao, Bù vuông góc & BPCT',
    subTopicLabelEn: 'Orthogonality, F^⊥ & Least Squares',
    methodTag: 'Tính chất F ∩ F^⊥ = {0}',
    methodTagEn: 'Properties of F and F^⊥',
    difficulty: 'basic',
    prompt: 'Cho $F$ là không gian con của không gian Euclide $V$. Khẳng định nào sau đây SAI?',
    promptEn: 'Let $F$ be a subspace of Euclidean space $V$. Which statement is FALSE?',
    hint: 'Hai không gian con luôn giao nhau ít nhất tại vector $\\vec{0}$, nên giao không thể rỗng ($\\emptyset$)!',
    hintEn: 'Subspaces always contain $\\vec{0}$, so their intersection cannot be empty ($\\emptyset$).',
    choices: [
      { key: 'A', content: '$F \\cap F^\\perp = \\emptyset$.' },
      { key: 'B', content: '$\\dim(F) + \\dim(F^\\perp) = \\dim(V)$.' },
      { key: 'C', content: '$V = F \\oplus F^\\perp$.' },
      { key: 'D', content: '$F \\cap F^\\perp = \\{\\vec{0}\\}$.' },
    ],
    correctKey: 'A',
    solution: 'Mọi không gian con đều chứa $\\vec{0}$, nên $F \\cap F^\\perp = \\{\\vec{0}\\} \\neq \\emptyset$. Vậy A sai.',
    solutionEn: 'Since $\\vec{0}$ lies in both $F$ and $F^\\perp$, $F \\cap F^\\perp = \\{\\vec{0}\\} \\neq \\emptyset$, making A false.',
  },
  {
    id: 'cd8-q20',
    topic: 'euclidean',
    subTopic: 'inner-norm',
    subTopicLabel: 'Tích vô hướng & Độ dài',
    subTopicLabelEn: 'Inner Products & Norms',
    methodTag: 'Góc giữa hai ma trận trong M_2(R)',
    methodTagEn: 'Angle Between Two 2x2 Matrices',
    difficulty: 'basic',
    prompt:
      'Trong không gian $M_2(\\mathbb{R})$ với tích vô hướng $(A, B) = \\operatorname{tr}(B^T A)$, gọi $\\alpha$ là góc giữa $M = \\begin{bmatrix} 1 & 1 \\\\ -1 & 1 \\end{bmatrix}$ và $N = \\begin{bmatrix} 2 & 1 \\\\ 0 & -1 \\end{bmatrix}$. Tính $\\cos\\alpha$.',
    promptEn:
      'In $M_2(\\mathbb{R})$ with $(A, B) = \\operatorname{tr}(B^T A)$, find $\\cos\\alpha$ for the angle $\\alpha$ between $M = \\begin{bmatrix} 1 & 1 \\\\ -1 & 1 \\end{bmatrix}$ and $N = \\begin{bmatrix} 2 & 1 \\\\ 0 & -1 \\end{bmatrix}$.',
    hint: '$\\cos\\alpha = \\frac{(M, N)}{\\|M\\|\\cdot \\|N\\|}$, trong đó $(M, N) = \\sum m_{ij} n_{ij}$.',
    hintEn: 'Use $\\cos\\alpha = \\frac{(M, N)}{\\|M\\| \\|N\\|}$ with $(M, N) = \\sum m_{ij} n_{ij}$.',
    choices: [
      { key: 'A', content: '$\\frac{\\sqrt{3}}{3}$.' },
      { key: 'B', content: '$\\frac{2\\sqrt{3}}{3}$.' },
      { key: 'C', content: '$\\sqrt{3}$.' },
      { key: 'D', content: '$\\frac{\\sqrt{6}}{6}$.' },
    ],
    correctKey: 'D',
    solution:
      '$(M, N) = 1(2) + 1(1) + (-1)(0) + 1(-1) = 2$.\n$\\|M\\| = \\sqrt{1 + 1 + 1 + 1} = 2$, $\\|N\\| = \\sqrt{4 + 1 + 0 + 1} = \\sqrt{6}$.\nVậy $\\cos\\alpha = \\frac{2}{2\\sqrt{6}} = \\frac{\\sqrt{6}}{6}$.',
    solutionEn:
      '$(M, N) = 2$, $\\|M\\| = 2$, $\\|N\\| = \\sqrt{6}$, giving $\\cos\\alpha = \\frac{2}{2\\sqrt{6}} = \\frac{\\sqrt{6}}{6}$.',
  },
];
