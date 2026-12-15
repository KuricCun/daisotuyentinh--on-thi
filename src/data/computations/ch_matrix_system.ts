import type { ComputationExercise } from '../../types/theory';

export const MATRIX_SYSTEM_EXERCISES: ComputationExercise[] = [
  // =========================================================================
  // Core Drills (comp-ms-1..5)
  // =========================================================================
  {
    id: 'comp-ms-1',
    topic: 'matrix-system',
    subTopic: 'core',
    subTopicLabel: 'Tổng hợp',
    subTopicLabelEn: 'Core Drills',
    methodTag: 'Định thức & Điều kiện khả nghịch',
    methodTagEn: 'Determinant & Invertibility',
    difficulty: 'medium',
    prompt:
      'Cho ma trận $A = \\begin{bmatrix} 1 & 2 & -1 & 2 \\\\ 2 & 3 & 1 & a \\\\ -1 & 1 & 2 & b \\\\ 1 & 2 & 0 & 1 \\end{bmatrix}$. Tìm điều kiện của $a, b \\in \\mathbb{R}$ để $A$ khả nghịch.',
    promptEn:
      'Consider $A = \\begin{bmatrix} 1 & 2 & -1 & 2 \\\\ 2 & 3 & 1 & a \\\\ -1 & 1 & 2 & b \\\\ 1 & 2 & 0 & 1 \\end{bmatrix}$. Find the condition on $a, b \\in \\mathbb{R}$ for $A$ to be invertible.',
    hint: 'Đưa cột/hàng về nhiều số $0$ bằng biến đổi sơ cấp $h_4 - h_1 \\to h_4$ rồi khai triển định thức. $A$ khả nghịch $\\iff \\det(A) \\neq 0$.',
    hintEn:
      'Use elementary row reduction such as $h_4 - h_1 \\to h_4$ to create zeros, then expand $\\det(A)$. $A$ is invertible $\\iff \\det(A) \\neq 0$.',
    choices: [
      { key: 'A', content: '$3a + b = 0$.' },
      { key: 'B', content: '$3a + b \\neq 0$.' },
      { key: 'C', content: '$a + 3b \\neq 0$.' },
      { key: 'D', content: '$3a - b \\neq 0$.' },
    ],
    correctKey: 'B',
    solution:
      'Thực hiện $h_2 - 2h_1 \\to h_2,\\; h_3 + h_1 \\to h_3,\\; h_4 - h_1 \\to h_4$:\n$\\det(A) = \\begin{vmatrix} 1 & 2 & -1 & 2 \\\\ 0 & -1 & 3 & a - 4 \\\\ 0 & 3 & 1 & b + 2 \\\\ 0 & 0 & 1 & -1 \\end{vmatrix} = \\begin{vmatrix} -1 & 3 & a - 4 \\\\ 3 & 1 & b + 2 \\\\ 0 & 1 & -1 \\end{vmatrix}$.\nKhai triển tiếp cho $\\det(A) = 3a + b$. Vậy $A$ khả nghịch $\\iff 3a + b \\neq 0$.',
    solutionEn:
      'Subtracting multiples of row 1 from rows 2–4 reduces $\\det(A)$ to a $3 \\times 3$ determinant expanding to $3a + b$. Hence $A$ is invertible $\\iff 3a + b \\neq 0$.',
  },
  {
    id: 'comp-ms-2',
    topic: 'matrix-system',
    subTopic: 'core',
    subTopicLabel: 'Tổng hợp',
    subTopicLabelEn: 'Core Drills',
    methodTag: 'Phương trình ma trận AX = B',
    methodTagEn: 'Matrix Equation AX = B',
    difficulty: 'basic',
    prompt:
      'Giải phương trình ma trận $AX = B$, biết $A = \\begin{bmatrix} 2 & 1 \\\\ 5 & 3 \\end{bmatrix}$ và $B = \\begin{bmatrix} 4 & -1 \\\\ 2 & 7 \\end{bmatrix}$.',
    promptEn:
      'Solve $AX = B$, given $A = \\begin{bmatrix} 2 & 1 \\\\ 5 & 3 \\end{bmatrix}$ and $B = \\begin{bmatrix} 4 & -1 \\\\ 2 & 7 \\end{bmatrix}$.',
    hint: 'Tính $A^{-1} = \\frac{1}{ad - bc}\\begin{bmatrix} d & -b \\\\ -c & a \\end{bmatrix}$ rồi nhân BÊN TRÁI: $X = A^{-1} B$.',
    hintEn:
      'Compute $A^{-1} = \\frac{1}{ad - bc}\\begin{bmatrix} d & -b \\\\ -c & a \\end{bmatrix}$, then multiply on the LEFT: $X = A^{-1} B$.',
    choices: [
      { key: 'A', content: '$\\begin{bmatrix} 10 & -10 \\\\ -16 & 19 \\end{bmatrix}$.' },
      { key: 'B', content: '$\\begin{bmatrix} 10 & 10 \\\\ -16 & 19 \\end{bmatrix}$.' },
      { key: 'C', content: '$\\begin{bmatrix} 13 & 1 \\\\ -29 & 19 \\end{bmatrix}$.' },
      { key: 'D', content: '$\\begin{bmatrix} 10 & -10 \\\\ 16 & 19 \\end{bmatrix}$.' },
    ],
    correctKey: 'A',
    solution:
      'Ta có $\\det(A) = 2\\cdot 3 - 1\\cdot 5 = 1$, nên $A^{-1} = \\begin{bmatrix} 3 & -1 \\\\ -5 & 2 \\end{bmatrix}$.\nNhân trái: $X = A^{-1}B = \\begin{bmatrix} 3 & -1 \\\\ -5 & 2 \\end{bmatrix} \\begin{bmatrix} 4 & -1 \\\\ 2 & 7 \\end{bmatrix} = \\begin{bmatrix} 10 & -10 \\\\ -16 & 19 \\end{bmatrix}$.',
    solutionEn:
      'Since $\\det(A) = 1$, $A^{-1} = \\begin{bmatrix} 3 & -1 \\\\ -5 & 2 \\end{bmatrix}$, and $X = A^{-1} B = \\begin{bmatrix} 10 & -10 \\\\ -16 & 19 \\end{bmatrix}$.',
  },
  {
    id: 'comp-ms-3',
    topic: 'matrix-system',
    subTopic: 'core',
    subTopicLabel: 'Tổng hợp',
    subTopicLabelEn: 'Core Drills',
    methodTag: 'Tìm tham số theo hạng ma trận',
    methodTagEn: 'Parametric Matrix Rank',
    difficulty: 'medium',
    prompt:
      'Tìm $m$ để ma trận $A = \\begin{bmatrix} 1 & 2 & -1 & 3 \\\\ 2 & 5 & 1 & 7 \\\\ 3 & 7 & 0 & m \\\\ 1 & 3 & 2 & 4 \\end{bmatrix}$ có hạng bằng $2$.',
    promptEn:
      'Find $m$ so that $A = \\begin{bmatrix} 1 & 2 & -1 & 3 \\\\ 2 & 5 & 1 & 7 \\\\ 3 & 7 & 0 & m \\\\ 1 & 3 & 2 & 4 \\end{bmatrix}$ has rank $2$.',
    hint: 'Thực hiện biến đổi sơ cấp theo hàng để đưa về dạng bậc thang, rồi cho hàng chứa $m$ triệt tiêu đồng thời với các hàng tỉ lệ.',
    hintEn:
      'Row-reduce $A$ to echelon form, then set the entry containing $m$ so that only $2$ nonzero rows remain.',
    choices: [
      { key: 'A', content: '$m = 8$.' },
      { key: 'B', content: '$m = 9$.' },
      { key: 'C', content: '$m = 10$.' },
      { key: 'D', content: '$m = 11$.' },
    ],
    correctKey: 'C',
    solution:
      'Biến đổi $h_2 - 2h_1 \\to h_2$, $h_3 - 3h_1 \\to h_3$, $h_4 - h_1 \\to h_4$:\n$\\begin{bmatrix} 1 & 2 & -1 & 3 \\\\ 0 & 1 & 3 & 1 \\\\ 0 & 1 & 3 & m - 9 \\\\ 0 & 1 & 3 & 1 \\end{bmatrix}$.\nDòng $2$ và dòng $4$ trùng nhau; để $\\operatorname{rank}(A) = 2$ thì dòng $3$ phải trùng dòng $2$, tức $m - 9 = 1 \\iff m = 10$.',
    solutionEn:
      'Row operations give rows 2 and 4 equal to $(0, 1, 3, 1)$ and row 3 equal to $(0, 1, 3, m - 9)$. Thus $\\operatorname{rank}(A) = 2 \\iff m - 9 = 1 \\iff m = 10$.',
  },
  {
    id: 'comp-ms-4',
    topic: 'matrix-system',
    subTopic: 'core',
    subTopicLabel: 'Tổng hợp',
    subTopicLabelEn: 'Core Drills',
    methodTag: 'Ma trận phụ hợp $P_A$',
    methodTagEn: 'Adjugate Matrix $P_A$',
    difficulty: 'medium',
    prompt:
      'Cho ma trận $A = \\begin{bmatrix} 1 & -2 & 3 \\\\ 2 & 0 & -1 \\\\ 1 & 4 & 2 \\end{bmatrix}$. Tìm phần tử nằm ở hàng $2$, cột $1$ của ma trận phụ hợp $P_A$.',
    promptEn:
      'Consider $A = \\begin{bmatrix} 1 & -2 & 3 \\\\ 2 & 0 & -1 \\\\ 1 & 4 & 2 \\end{bmatrix}$. Find the entry in row $2$, column $1$ of the adjugate matrix $P_A$.',
    hint: 'Đừng quên $P_A = C^T$ (phải chuyển vị), nên phần tử $(2, 1)$ của $P_A$ chính là phần bù đại số $C_{12} = (-1)^{1+2} M_{12}$.',
    hintEn:
      'Remember $P_A = C^T$, so the $(2, 1)$ entry of $P_A$ equals the cofactor $C_{12} = (-1)^{1+2} M_{12}$.',
    choices: [
      { key: 'A', content: '$5$.' },
      { key: 'B', content: '$16$.' },
      { key: 'C', content: '$-16$.' },
      { key: 'D', content: '$-5$.' },
    ],
    correctKey: 'D',
    solution:
      'Vì $P_A = C^T$ nên $(P_A)_{21} = C_{12} = (-1)^{1+2} M_{12} = -\\begin{vmatrix} 2 & -1 \\\\ 1 & 2 \\end{vmatrix} = -(4 - (-1)) = -5$.',
    solutionEn:
      'Since $P_A = C^T$, $(P_A)_{21} = C_{12} = -\\det\\begin{bmatrix} 2 & -1 \\\\ 1 & 2 \\end{bmatrix} = -(4 + 1) = -5$.',
  },
  {
    id: 'comp-ms-5',
    topic: 'matrix-system',
    subTopic: 'core',
    subTopicLabel: 'Tổng hợp',
    subTopicLabelEn: 'Core Drills',
    methodTag: 'Phương trình ma trận AXB = C',
    methodTagEn: 'Matrix Equation AXB = C',
    difficulty: 'advanced',
    prompt:
      'Tìm ma trận $X$ thỏa $A X B = C$, với $A = \\begin{bmatrix} 1 & 2 \\\\ 1 & 3 \\end{bmatrix}$, $B = \\begin{bmatrix} 2 & 1 \\\\ 3 & 2 \\end{bmatrix}$ và $C = \\begin{bmatrix} 5 & 4 \\\\ 7 & 6 \\end{bmatrix}$.',
    promptEn:
      'Find $X$ satisfying $A X B = C$, given $A = \\begin{bmatrix} 1 & 2 \\\\ 1 & 3 \\end{bmatrix}$, $B = \\begin{bmatrix} 2 & 1 \\\\ 3 & 2 \\end{bmatrix}$, and $C = \\begin{bmatrix} 5 & 4 \\\\ 7 & 6 \\end{bmatrix}$.',
    hint: 'Tính $X = A^{-1} C B^{-1}$, chú ý giữ nguyên bên trái ($A^{-1}$) và bên phải ($B^{-1}$).',
    hintEn:
      'Compute $X = A^{-1} C B^{-1}$, keeping $A^{-1}$ on the left and $B^{-1}$ on the right.',
    choices: [
      { key: 'A', content: '$\\begin{bmatrix} 2 & 1 \\\\ -2 & 2 \\end{bmatrix}$.' },
      { key: 'B', content: '$\\begin{bmatrix} 2 & -1 \\\\ -2 & 2 \\end{bmatrix}$.' },
      { key: 'C', content: '$\\begin{bmatrix} 1 & -1 \\\\ -2 & 2 \\end{bmatrix}$.' },
      { key: 'D', content: '$\\begin{bmatrix} -2 & -1 \\\\ 2 & 2 \\end{bmatrix}$.' },
    ],
    correctKey: 'B',
    solution:
      'Ta có $\\det(A) = 1 \\Rightarrow A^{-1} = \\begin{bmatrix} 3 & -2 \\\\ -1 & 1 \\end{bmatrix}$ và $\\det(B) = 1 \\Rightarrow B^{-1} = \\begin{bmatrix} 2 & -1 \\\\ -3 & 2 \\end{bmatrix}$.\nTính $A^{-1} C = \\begin{bmatrix} 1 & 0 \\\\ 2 & 2 \\end{bmatrix}$, rồi nhân tiếp với $B^{-1}$:\n$X = \\begin{bmatrix} 1 & 0 \\\\ 2 & 2 \\end{bmatrix} \\begin{bmatrix} 2 & -1 \\\\ -3 & 2 \\end{bmatrix} = \\begin{bmatrix} 2 & -1 \\\\ -2 & 2 \\end{bmatrix}$.',
    solutionEn:
      '$A^{-1} = \\begin{bmatrix} 3 & -2 \\\\ -1 & 1 \\end{bmatrix}$, $B^{-1} = \\begin{bmatrix} 2 & -1 \\\\ -3 & 2 \\end{bmatrix}$, and $X = A^{-1} C B^{-1} = \\begin{bmatrix} 2 & -1 \\\\ -2 & 2 \\end{bmatrix}$.',
  },

  // =========================================================================
  // Chủ đề 2: Ma trận (cd2-q01..cd2-q30)
  // =========================================================================
  {
    id: 'cd2-q01',
    topic: 'matrix-system',
    subTopic: 'cd2',
    subTopicLabel: 'CĐ 2: Ma trận',
    subTopicLabelEn: 'Topic 2: Matrices',
    methodTag: 'Biến đổi bậc thang',
    methodTagEn: 'Row Echelon Form',
    difficulty: 'basic',
    prompt:
      'Cho ma trận $A = \\begin{bmatrix} 1 & 2 & 1 \\\\ 3 & 1 & 0 \\\\ 2 & 1 & 2 \\end{bmatrix}$. Sau khi biến đổi bậc thang thì ma trận trở thành:',
    promptEn:
      'Given $A = \\begin{bmatrix} 1 & 2 & 1 \\\\ 3 & 1 & 0 \\\\ 2 & 1 & 2 \\end{bmatrix}$, after row-echelon reduction it becomes:',
    hint: 'Thực hiện $h_2 - 3h_1 \\to h_2$, $h_3 - 2h_1 \\to h_3$, sau đó khử tiếp cột $2$ ở dòng $3$ bằng $h_3 - \\frac{3}{5}h_2 \\to h_3$.',
    hintEn: 'Apply $h_2 - 3h_1 \\to h_2$, $h_3 - 2h_1 \\to h_3$, then eliminate entry $(3,2)$ via $h_3 - \\frac{3}{5}h_2 \\to h_3$.',
    choices: [
      { key: 'A', content: '$A = \\begin{bmatrix} 1 & 2 & 1 \\\\ 3 & -5 & 0 \\\\ 0 & 0 & 2 \\end{bmatrix}$.' },
      { key: 'B', content: '$A = \\begin{bmatrix} 1 & 2 & 1 \\\\ 0 & -5 & -3 \\\\ 0 & 0 & 1.8 \\end{bmatrix}$.' },
      { key: 'C', content: '$A = \\begin{bmatrix} 1 & 2 & 1 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 5 \\end{bmatrix}$.' },
      { key: 'D', content: '$A = \\begin{bmatrix} 1 & 2 & 1 \\\\ 0 & -3 & 0 \\\\ 0 & 0 & 2 \\end{bmatrix}$.' },
    ],
    correctKey: 'B',
    solution:
      '$\\begin{bmatrix} 1 & 2 & 1 \\\\ 3 & 1 & 0 \\\\ 2 & 1 & 2 \\end{bmatrix} \\xrightarrow{\\substack{h_2-3h_1 \\\\ h_3-2h_1}} \\begin{bmatrix} 1 & 2 & 1 \\\\ 0 & -5 & -3 \\\\ 0 & -3 & 0 \\end{bmatrix} \\xrightarrow{h_3 - \\frac{3}{5}h_2} \\begin{bmatrix} 1 & 2 & 1 \\\\ 0 & -5 & -3 \\\\ 0 & 0 & 1.8 \\end{bmatrix}$.',
    solutionEn:
      'Row reductions yield row 2 $= (0, -5, -3)$ and row 3 $= (0, 0, 9/5) = (0, 0, 1.8)$.',
  },
  {
    id: 'cd2-q02',
    topic: 'matrix-system',
    subTopic: 'cd2',
    subTopicLabel: 'CĐ 2: Ma trận',
    subTopicLabelEn: 'Topic 2: Matrices',
    methodTag: 'Phép nhân hai ma trận',
    methodTagEn: 'Matrix Multiplication',
    difficulty: 'basic',
    prompt:
      'Cho hai ma trận $A = \\begin{bmatrix} 2 & 3 \\\\ 0 & 3 \\end{bmatrix}$ và $B = \\begin{bmatrix} 1 & 1 \\\\ 5 & 2 \\end{bmatrix}$. Tính $AB$.',
    promptEn:
      'Given $A = \\begin{bmatrix} 2 & 3 \\\\ 0 & 3 \\end{bmatrix}$ and $B = \\begin{bmatrix} 1 & 1 \\\\ 5 & 2 \\end{bmatrix}$, compute $AB$.',
    hint: 'Nhân từng hàng của $A$ với từng cột của $B$.',
    hintEn: 'Multiply each row of $A$ by each column of $B$.',
    choices: [
      { key: 'A', content: '$\\begin{bmatrix} 17 & 8 \\\\ 15 & 6 \\end{bmatrix}$.' },
      { key: 'B', content: '$\\begin{bmatrix} 15 & 8 \\\\ 17 & 6 \\end{bmatrix}$.' },
      { key: 'C', content: '$\\begin{bmatrix} 6 & 8 \\\\ 15 & 17 \\end{bmatrix}$.' },
      { key: 'D', content: '$\\begin{bmatrix} 17 & 2 \\\\ 5 & 6 \\end{bmatrix}$.' },
    ],
    correctKey: 'A',
    solution:
      '$AB = \\begin{bmatrix} 2\\cdot 1 + 3\\cdot 5 & 2\\cdot 1 + 3\\cdot 2 \\\\ 0\\cdot 1 + 3\\cdot 5 & 0\\cdot 1 + 3\\cdot 2 \\end{bmatrix} = \\begin{bmatrix} 17 & 8 \\\\ 15 & 6 \\end{bmatrix}$.',
    solutionEn:
      '$AB = \\begin{bmatrix} 2(1)+3(5) & 2(1)+3(2) \\\\ 0(1)+3(5) & 0(1)+3(2) \\end{bmatrix} = \\begin{bmatrix} 17 & 8 \\\\ 15 & 6 \\end{bmatrix}$.',
  },
  {
    id: 'cd2-q03',
    topic: 'matrix-system',
    subTopic: 'cd2',
    subTopicLabel: 'CĐ 2: Ma trận',
    subTopicLabelEn: 'Topic 2: Matrices',
    methodTag: 'Tổ hợp tuyến tính ma trận',
    methodTagEn: 'Matrix Linear Combination',
    difficulty: 'basic',
    prompt:
      'Cho hai ma trận $A = \\begin{bmatrix} 2 & 3 \\\\ 0 & 3 \\end{bmatrix}$ và $B = \\begin{bmatrix} 1 & 1 \\\\ 5 & 2 \\end{bmatrix}$. Tính $2A + 3B$.',
    promptEn:
      'Given $A = \\begin{bmatrix} 2 & 3 \\\\ 0 & 3 \\end{bmatrix}$ and $B = \\begin{bmatrix} 1 & 1 \\\\ 5 & 2 \\end{bmatrix}$, compute $2A + 3B$.',
    hint: 'Nhân từng phần tử với vô hướng tương ứng rồi cộng theo từng vị trí.',
    hintEn: 'Scale each matrix entrywise and add corresponding entries.',
    choices: [
      { key: 'A', content: '$\\begin{bmatrix} 7 & 9 \\\\ 15 & 2 \\end{bmatrix}$.' },
      { key: 'B', content: '$\\begin{bmatrix} 7 & 0 \\\\ 1 & 6 \\end{bmatrix}$.' },
      { key: 'C', content: '$\\begin{bmatrix} 6 & 9 \\\\ 15 & 3 \\end{bmatrix}$.' },
      { key: 'D', content: '$\\begin{bmatrix} 7 & 9 \\\\ 15 & 12 \\end{bmatrix}$.' },
    ],
    correctKey: 'D',
    solution:
      '$2A + 3B = \\begin{bmatrix} 4 & 6 \\\\ 0 & 6 \\end{bmatrix} + \\begin{bmatrix} 3 & 3 \\\\ 15 & 6 \\end{bmatrix} = \\begin{bmatrix} 7 & 9 \\\\ 15 & 12 \\end{bmatrix}$.',
    solutionEn:
      '$2A + 3B = \\begin{bmatrix} 4+3 & 6+3 \\\\ 0+15 & 6+6 \\end{bmatrix} = \\begin{bmatrix} 7 & 9 \\\\ 15 & 12 \\end{bmatrix}$.',
  },
  {
    id: 'cd2-q04',
    topic: 'matrix-system',
    subTopic: 'cd2',
    subTopicLabel: 'CĐ 2: Ma trận',
    subTopicLabelEn: 'Topic 2: Matrices',
    methodTag: 'Vết của đa thức ma trận',
    methodTagEn: 'Trace of Matrix Polynomial',
    difficulty: 'medium',
    prompt:
      'Cho $A = \\begin{bmatrix} 2 & 3 \\\\ 0 & 3 \\end{bmatrix}$ và $B = \\begin{bmatrix} 1 & 1 \\\\ 5 & 2 \\end{bmatrix}$. Vết của ma trận $A^3 - 5AB + I_2$ (trong tài liệu gốc viết tắt $+1$) bằng:',
    promptEn:
      'Given $A = \\begin{bmatrix} 2 & 3 \\\\ 0 & 3 \\end{bmatrix}$ and $B = \\begin{bmatrix} 1 & 1 \\\\ 5 & 2 \\end{bmatrix}$, find the trace of $A^3 - 5AB + I_2$ (written $+1$ in the source sheet).',
    hint: 'Tính chất tuyến tính của vết: $\\operatorname{tr}(A^3 - 5AB + I_2) = \\operatorname{tr}(A^3) - 5\\operatorname{tr}(AB) + \\operatorname{tr}(I_2)$. Vì $A$ tam giác trên nên đường chéo của $A^3$ là $2^3$ và $3^3$.',
    hintEn: 'Use linearity of trace: $\\operatorname{tr}(A^3) - 5\\operatorname{tr}(AB) + \\operatorname{tr}(I_2)$. Since $A$ is upper triangular, diagonal entries of $A^3$ are $2^3$ and $3^3$.',
    choices: [
      { key: 'A', content: '$78$.' },
      { key: 'B', content: '$-78$.' },
      { key: 'C', content: '$-69$.' },
      { key: 'D', content: '$69$.' },
    ],
    correctKey: 'B',
    solution:
      '$\\operatorname{tr}(A^3) = 2^3 + 3^3 = 8 + 27 = 35$. Từ Câu 2, $AB = \\begin{bmatrix} 17 & 8 \\\\ 15 & 6 \\end{bmatrix}$ nên $\\operatorname{tr}(AB) = 17 + 6 = 23$.\nSuy ra $\\operatorname{tr}(A^3 - 5AB + I_2) = 35 - 5(23) + 2 = 35 - 115 + 2 = -78$.',
    solutionEn:
      '$\\operatorname{tr}(A^3) = 8 + 27 = 35$, $\\operatorname{tr}(AB) = 17 + 6 = 23$, and $\\operatorname{tr}(I_2) = 2$. Thus $35 - 5(23) + 2 = -78$.',
  },
  {
    id: 'cd2-q05',
    topic: 'matrix-system',
    subTopic: 'cd2',
    subTopicLabel: 'CĐ 2: Ma trận',
    subTopicLabelEn: 'Topic 2: Matrices',
    methodTag: 'Vết của tích AB chứa tham số',
    methodTagEn: 'Parametric Trace of AB',
    difficulty: 'basic',
    prompt:
      'Cho $A = \\begin{bmatrix} 2 & 1 \\\\ 3 & m \\end{bmatrix}$ và $B = \\begin{bmatrix} 1 & 2 \\\\ 2 & -1 \\end{bmatrix}$. Tính tổng các phần tử trên đường chéo của $AB$.',
    promptEn:
      'Let $A = \\begin{bmatrix} 2 & 1 \\\\ 3 & m \\end{bmatrix}$ and $B = \\begin{bmatrix} 1 & 2 \\\\ 2 & -1 \\end{bmatrix}$. Find the sum of diagonal entries (trace) of $AB$.',
    hint: 'Chỉ cần tính $(AB)_{11} = h_1(A)\\cdot c_1(B)$ và $(AB)_{22} = h_2(A)\\cdot c_2(B)$ rồi cộng lại.',
    hintEn: 'Only compute $(AB)_{11}$ and $(AB)_{22}$ and sum them.',
    choices: [
      { key: 'A', content: '$10 - m$.' },
      { key: 'B', content: '$3 + m$.' },
      { key: 'C', content: '$2m + 1$.' },
      { key: 'D', content: '$6m + 2$.' },
    ],
    correctKey: 'A',
    solution:
      '$(AB)_{11} = 2\\cdot 1 + 1\\cdot 2 = 4$, $(AB)_{22} = 3\\cdot 2 + m(-1) = 6 - m$.\nTổng đường chéo là $4 + (6 - m) = 10 - m$.',
    solutionEn: '$(AB)_{11} = 4$ and $(AB)_{22} = 6 - m$, so $\\operatorname{tr}(AB) = 10 - m$.',
  },
  {
    id: 'cd2-q06',
    topic: 'matrix-system',
    subTopic: 'cd2',
    subTopicLabel: 'CĐ 2: Ma trận',
    subTopicLabelEn: 'Topic 2: Matrices',
    methodTag: 'Điều kiện kích cỡ & phép nhân AB',
    methodTagEn: 'Matrix Product Dimensions',
    difficulty: 'basic',
    prompt:
      'Cho hai ma trận $A = \\begin{bmatrix} 1 & 2 & 3 \\\\ 2 & 0 & 4 \\end{bmatrix}$ và $B = \\begin{bmatrix} 1 & 1 & 0 \\\\ 2 & 0 & 0 \\\\ 3 & 4 & 0 \\end{bmatrix}$. Khẳng định nào sau đây đúng?',
    promptEn:
      'Given $A = \\begin{bmatrix} 1 & 2 & 3 \\\\ 2 & 0 & 4 \\end{bmatrix}$ and $B = \\begin{bmatrix} 1 & 1 & 0 \\\\ 2 & 0 & 0 \\\\ 3 & 4 & 0 \\end{bmatrix}$, which statement is true?',
    hint: '$A \\in M_{2\\times 3},\\; B \\in M_{3\\times 3}$ nên $AB \\in M_{2\\times 3}$ xác định còn $BA$ không xác định.',
    hintEn: 'Since $A$ is $2\\times 3$ and $B$ is $3\\times 3$, $AB$ is defined ($2\\times 3$) while $BA$ is not.',
    choices: [
      { key: 'A', content: '$AB = \\begin{bmatrix} 14 & 13 \\\\ 14 & 18 \\end{bmatrix}$.' },
      { key: 'B', content: '$AB = \\begin{bmatrix} 14 & 13 & 0 \\\\ 14 & 18 & 1 \\end{bmatrix}$.' },
      { key: 'C', content: '$BA$ xác định nhưng $AB$ không xác định.', contentEn: '$BA$ is defined but $AB$ is not.' },
      { key: 'D', content: '$AB = \\begin{bmatrix} 14 & 13 & 0 \\\\ 14 & 18 & 0 \\end{bmatrix}$.' },
    ],
    correctKey: 'D',
    solution:
      'Cột 3 của $B$ toàn $0$ nên cột 3 của $AB$ toàn $0$, và kích cỡ $AB$ là $2\\times 3$: $AB = \\begin{bmatrix} 14 & 13 & 0 \\\\ 14 & 18 & 0 \\end{bmatrix}$.',
    solutionEn:
      '$AB$ has size $2 \\times 3$, and because column 3 of $B$ is zero, $AB = \\begin{bmatrix} 14 & 13 & 0 \\\\ 14 & 18 & 0 \\end{bmatrix}$.',
  },
  {
    id: 'cd2-q07',
    topic: 'matrix-system',
    subTopic: 'cd2',
    subTopicLabel: 'CĐ 2: Ma trận',
    subTopicLabelEn: 'Topic 2: Matrices',
    methodTag: 'Chuẩn Frobenius',
    methodTagEn: 'Frobenius Norm',
    difficulty: 'basic',
    prompt:
      'Tổng tất cả các phần tử trên đường chéo chính gọi là vết của ma trận. Căn bậc hai của vết của ma trận $A^T A$ là chuẩn Frobenius của ma trận $A$. Tìm chuẩn Frobenius của ma trận $A = \\begin{bmatrix} 1 & 2 & -1 \\\\ 2 & 3 & 5 \\\\ 4 & 1 & 6 \\end{bmatrix}$.',
    promptEn:
      'The Frobenius norm of $A$ is $\\sqrt{\\operatorname{tr}(A^T A)}$. Find the Frobenius norm of $A = \\begin{bmatrix} 1 & 2 & -1 \\\\ 2 & 3 & 5 \\\\ 4 & 1 & 6 \\end{bmatrix}$.',
    hint: '$\\operatorname{tr}(A^T A) = \\sum_{i,j} a_{ij}^2$ (tổng bình phương mọi phần tử của $A$).',
    hintEn: '$\\operatorname{tr}(A^T A)$ equals the sum of squares of all entries of $A$.',
    choices: [
      { key: 'A', content: '$\\sqrt{15}$.' },
      { key: 'B', content: '$\\sqrt{27}$.' },
      { key: 'C', content: '$\\sqrt{35}$.' },
      { key: 'D', content: '$\\sqrt{97}$.' },
    ],
    correctKey: 'D',
    solution:
      '$\\|A\\|_F = \\sqrt{1^2 + 2^2 + (-1)^2 + 2^2 + 3^2 + 5^2 + 4^2 + 1^2 + 6^2} = \\sqrt{1 + 4 + 1 + 4 + 9 + 25 + 16 + 1 + 36} = \\sqrt{97}$.',
    solutionEn: 'Sum of squared entries is $1+4+1+4+9+25+16+1+36 = 97$, so $\\|A\\|_F = \\sqrt{97}$.',
  },
  {
    id: 'cd2-q08',
    topic: 'matrix-system',
    subTopic: 'cd2',
    subTopicLabel: 'CĐ 2: Ma trận',
    subTopicLabelEn: 'Topic 2: Matrices',
    methodTag: 'Tính vết ma trận AB',
    methodTagEn: 'Trace of Matrix Product AB',
    difficulty: 'basic',
    prompt:
      'Cho ma trận $A = \\begin{bmatrix} 1 & 3 & 2 \\\\ 4 & 2 & 4 \\\\ 3 & 2 & 2 \\end{bmatrix}$ và $B = \\begin{bmatrix} 5 & -2 & 4 \\\\ 1 & 3 & 7 \\\\ 6 & 4 & 5 \\end{bmatrix}$. Tìm vết của ma trận $AB$.',
    promptEn:
      'Given $A = \\begin{bmatrix} 1 & 3 & 2 \\\\ 4 & 2 & 4 \\\\ 3 & 2 & 2 \\end{bmatrix}$ and $B = \\begin{bmatrix} 5 & -2 & 4 \\\\ 1 & 3 & 7 \\\\ 6 & 4 & 5 \\end{bmatrix}$, find $\\operatorname{tr}(AB)$.',
    hint: 'Tính nhanh $\\operatorname{tr}(AB) = (AB)_{11} + (AB)_{22} + (AB)_{33}$.',
    hintEn: 'Compute only the three diagonal entries $(AB)_{11} + (AB)_{22} + (AB)_{33}$.',
    choices: [
      { key: 'A', content: '$62$.' },
      { key: 'B', content: '$70$.' },
      { key: 'C', content: '$46$.' },
      { key: 'D', content: '$65$.' },
    ],
    correctKey: 'B',
    solution:
      '$(AB)_{11} = 1(5) + 3(1) + 2(6) = 20$.\n$(AB)_{22} = 4(-2) + 2(3) + 4(4) = 14$.\n$(AB)_{33} = 3(4) + 2(7) + 2(5) = 36$.\nVậy $\\operatorname{tr}(AB) = 20 + 14 + 36 = 70$.',
    solutionEn:
      '$(AB)_{11} = 20$, $(AB)_{22} = 14$, $(AB)_{33} = 36$, so $\\operatorname{tr}(AB) = 70$.',
  },
  {
    id: 'cd2-q09',
    topic: 'matrix-system',
    subTopic: 'cd2',
    subTopicLabel: 'CĐ 2: Ma trận',
    subTopicLabelEn: 'Topic 2: Matrices',
    methodTag: 'Đồng nhất hai ma trận bằng nhau',
    methodTagEn: 'Matrix Equality',
    difficulty: 'basic',
    prompt:
      'Tính tất cả các giá trị thực của $x$ và $y$ thỏa $5\\begin{bmatrix} x & 3 \\\\ 2 & y \\end{bmatrix} = \\begin{bmatrix} 8 & 10 \\\\ 1 & x + y \\end{bmatrix} + \\begin{bmatrix} x & 5 \\\\ 9 & x \\end{bmatrix}$.',
    promptEn:
      'Find all real values of $x$ and $y$ satisfying $5\\begin{bmatrix} x & 3 \\\\ 2 & y \\end{bmatrix} = \\begin{bmatrix} 8 & 10 \\\\ 1 & x + y \\end{bmatrix} + \\begin{bmatrix} x & 5 \\\\ 9 & x \\end{bmatrix}$.',
    hint: 'Cho phần tử $(1,1)$ và $(2,2)$ hai vế bằng nhau.',
    hintEn: 'Equate the $(1,1)$ and $(2,2)$ entries on both sides.',
    choices: [
      { key: 'A', content: '$x = -1,\\; y = -2$.' },
      { key: 'B', content: '$x = 2,\\; y = 1$.' },
      { key: 'C', content: '$x = -2,\\; y = 1$.' },
      { key: 'D', content: '$x = 1,\\; y = 2$.' },
    ],
    correctKey: 'B',
    solution:
      'Từ vị trí $(1,1)$: $5x = 8 + x \\iff 4x = 8 \\iff x = 2$.\nTừ vị trí $(2,2)$: $5y = (x + y) + x \\iff 4y = 2x = 4 \\iff y = 1$.',
    solutionEn: 'Entry $(1,1)$ gives $5x = 8 + x \\implies x = 2$; entry $(2,2)$ gives $4y = 2x = 4 \\implies y = 1$.',
  },
  {
    id: 'cd2-q10',
    topic: 'matrix-system',
    subTopic: 'cd2',
    subTopicLabel: 'CĐ 2: Ma trận',
    subTopicLabelEn: 'Topic 2: Matrices',
    methodTag: 'Đa thức ma trận f(A)',
    methodTagEn: 'Matrix Polynomial f(A)',
    difficulty: 'basic',
    prompt:
      'Cho $f(x) = 3x^2 - 2x$ và $A = \\begin{bmatrix} 1 & 2 \\\\ 3 & -1 \\end{bmatrix}$. Tính $f(A)$.',
    promptEn:
      'Given $f(x) = 3x^2 - 2x$ and $A = \\begin{bmatrix} 1 & 2 \\\\ 3 & -1 \\end{bmatrix}$, compute $f(A)$.',
    hint: 'Tính $A^2$, sau đó lấy $3A^2 - 2A$.',
    hintEn: 'Compute $A^2$, then evaluate $3A^2 - 2A$.',
    choices: [
      { key: 'A', content: '$\\begin{bmatrix} 19 & 5 \\\\ -6 & 13 \\end{bmatrix}$.' },
      { key: 'B', content: '$\\begin{bmatrix} 19 & -4 \\\\ 8 & 21 \\end{bmatrix}$.' },
      { key: 'C', content: '$\\begin{bmatrix} 19 & -4 \\\\ -6 & 23 \\end{bmatrix}$.' },
      { key: 'D', content: '$\\begin{bmatrix} -19 & -4 \\\\ -6 & 15 \\end{bmatrix}$.' },
    ],
    correctKey: 'C',
    solution:
      '$A^2 = \\begin{bmatrix} 7 & 0 \\\\ 0 & 7 \\end{bmatrix} = 7I_2$. Suy ra $f(A) = 21I_2 - 2A = \\begin{bmatrix} 21-2 & -4 \\\\ -6 & 21+2 \\end{bmatrix} = \\begin{bmatrix} 19 & -4 \\\\ -6 & 23 \\end{bmatrix}$.',
    solutionEn: '$A^2 = 7I_2$, so $f(A) = 21I_2 - 2A = \\begin{bmatrix} 19 & -4 \\\\ -6 & 23 \\end{bmatrix}$.',
  },
  {
    id: 'cd2-q11',
    topic: 'matrix-system',
    subTopic: 'cd2',
    subTopicLabel: 'CĐ 2: Ma trận',
    subTopicLabelEn: 'Topic 2: Matrices',
    methodTag: 'Tìm m theo hạng ma trận',
    methodTagEn: 'Parametric Matrix Rank',
    difficulty: 'medium',
    prompt:
      'Tìm $m$ để $r(A) = 2$, với $A = \\begin{bmatrix} 1 & 2 & -1 \\\\ 2 & 5 & -3 \\\\ 3 & 7 & m \\end{bmatrix}$.',
    promptEn:
      'Find $m$ so that $r(A) = 2$, where $A = \\begin{bmatrix} 1 & 2 & -1 \\\\ 2 & 5 & -3 \\\\ 3 & 7 & m \\end{bmatrix}$.',
    hint: 'Khử cột $1$ và $2$ ở dòng $3$ (chú ý $h_1 + h_2$ cho hai phần tử đầu là $(3, 7)$) hoặc giải $\\det(A) = 0$.',
    hintEn: 'Notice row $1$ + row $2$ starts with $(3, 7)$, or solve $\\det(A) = 0$.',
    choices: [
      { key: 'A', content: '$m = -4$.' },
      { key: 'B', content: '$m = 0$.' },
      { key: 'C', content: '$m = 1$.' },
      { key: 'D', content: '$m = 3$.' },
    ],
    correctKey: 'A',
    solution:
      'Vì $(3, 7) = (1, 2) + (2, 5)$ nên để $r(A) = 2$ (hàng 3 là tổng hàng 1 và 2) ta cần $m = -1 + (-3) = -4$. Kiểm tra thấy $\\begin{vmatrix} 1 & 2 \\\\ 2 & 5 \\end{vmatrix} = 1 \\neq 0$ nên $r(A) = 2$.',
    solutionEn:
      'Row 1 plus row 2 begins $(3, 7, -4)$, so $r(A) = 2 \\iff m = -4$.',
  },
  {
    id: 'cd2-q12',
    topic: 'matrix-system',
    subTopic: 'cd2',
    subTopicLabel: 'CĐ 2: Ma trận',
    subTopicLabelEn: 'Topic 2: Matrices',
    methodTag: 'Điều kiện hạng bằng 1',
    methodTagEn: 'Rank-1 Condition',
    difficulty: 'basic',
    prompt:
      'Tìm $m$ để ma trận $A = \\begin{bmatrix} 1 & 2 & 1 \\\\ 3 & 1 & 3 \\\\ 2 & 3 & m \\end{bmatrix}$ có hạng bằng $1$.',
    promptEn:
      'Find $m$ so that $A = \\begin{bmatrix} 1 & 2 & 1 \\\\ 3 & 1 & 3 \\\\ 2 & 3 & m \\end{bmatrix}$ has rank $1$.',
    hint: 'Kiểm tra định thức con cấp $2$ không chứa $m$ ở góc trên trái.',
    hintEn: 'Check the $2\\times 2$ minor in the upper-left corner without $m$.',
    choices: [
      { key: 'A', content: '$m = 1$.' },
      { key: 'B', content: '$m = 2$.' },
      { key: 'C', content: '$m \\neq 2$.' },
      { key: 'D', content: '$\\nexists m$.' },
    ],
    correctKey: 'D',
    solution:
      'Định thức con cấp $2$ là $\\begin{vmatrix} 1 & 2 \\\\ 3 & 1 \\end{vmatrix} = -5 \\neq 0$, suy ra $r(A) \\ge 2$ với mọi $m$. Do đó $\\nexists m$ để $r(A) = 1$.',
    solutionEn: 'The upper-left $2\\times 2$ minor is $-5 \\neq 0$, so $r(A) \\ge 2$ for all $m$. Hence $\\nexists m$.',
  },
  {
    id: 'cd2-q13',
    topic: 'matrix-system',
    subTopic: 'cd2',
    subTopicLabel: 'CĐ 2: Ma trận',
    subTopicLabelEn: 'Topic 2: Matrices',
    methodTag: 'Tìm tất cả m để r(A) = 2',
    methodTagEn: 'All m for Rank 2',
    difficulty: 'medium',
    prompt:
      'Cho $A = \\begin{bmatrix} 1 & 1 & -1 \\\\ 2 & 1 & m \\\\ m + 4 & 2 & 0 \\end{bmatrix}$. Tìm tất cả giá trị của $m$ để $r(A) = 2$.',
    promptEn:
      'Let $A = \\begin{bmatrix} 1 & 1 & -1 \\\\ 2 & 1 & m \\\\ m + 4 & 2 & 0 \\end{bmatrix}$. Find all $m$ such that $r(A) = 2$.',
    hint: 'Xét góc $2\\times 2$ không chứa $m$ là $\\begin{vmatrix} 1 & 1 \\\\ 2 & 1 \\end{vmatrix} = -1 \\neq 0$, nên $r(A) = 2 \\iff \\det(A) = 0$.',
    hintEn: 'Since the $2\\times 2$ minor $\\det\\begin{bmatrix} 1 & 1 \\\\ 2 & 1 \\end{bmatrix} = -1 \\neq 0$, $r(A) = 2 \\iff \\det(A) = 0$.',
    choices: [
      { key: 'A', content: '$m = 0$ hoặc $m = -3$.', contentEn: '$m = 0$ or $m = -3$.' },
      { key: 'B', content: '$m = -3$.' },
      { key: 'C', content: '$m = 0$.' },
      { key: 'D', content: '$m \\neq 0$.' },
    ],
    correctKey: 'A',
    solution:
      'Vì luôn có định thức con cấp $2$ bằng $-1 \\neq 0$, $r(A) \\ge 2$. Ta có $\\det(A) = m(m + 3) = 0 \\iff m = 0$ hoặc $m = -3$.',
    solutionEn:
      'Because there is always a nonzero $2\\times 2$ minor, $r(A) = 2 \\iff \\det(A) = m(m + 3) = 0 \\iff m = 0$ or $m = -3$.',
  },
  {
    id: 'cd2-q14',
    topic: 'matrix-system',
    subTopic: 'cd2',
    subTopicLabel: 'CĐ 2: Ma trận',
    subTopicLabelEn: 'Topic 2: Matrices',
    methodTag: 'Hạng ma trận chữ nhật 3x4',
    methodTagEn: 'Rank of Rectangular Matrix',
    difficulty: 'medium',
    prompt:
      'Cho $A = \\begin{bmatrix} 1 & 2 & k & 1 \\\\ 2 & 3 & 1 & k \\\\ 3 & 5 & 2k & k \\end{bmatrix}$. Tìm $k$ để hạng của ma trận $A$ bằng $3$.',
    promptEn:
      'Let $A = \\begin{bmatrix} 1 & 2 & k & 1 \\\\ 2 & 3 & 1 & k \\\\ 3 & 5 & 2k & k \\end{bmatrix}$. Find $k$ so that $\\operatorname{rank}(A) = 3$.',
    hint: 'Thực hiện $h_3 - h_1 - h_2 \\to h_3$, hoặc tính định thức con bỏ cột $3$ gồm các cột $1, 2, 4$.',
    hintEn: 'Compute $h_3 - h_1 - h_2 \\to h_3$ or check the $3\\times 3$ minor using columns $1, 2, 4$.',
    choices: [
      { key: 'A', content: '$k = 1$.' },
      { key: 'B', content: '$k \\neq 1$.' },
      { key: 'C', content: '$\\forall k$.' },
      { key: 'D', content: '$\\nexists k$.' },
    ],
    correctKey: 'C',
    solution:
      'Thực hiện $h_3 - h_1 - h_2 \\to h_3$ được hàng $3$ là $(0,\\; 0,\\; k - 1,\\; -1)$. Phần tử $-1 \\neq 0$ ở cột $4$ không phụ thuộc vào $k$ (và cột $1, 2$ luôn có minor $-1 \\neq 0$), nên ma trận luôn có $3$ trụ với mọi $k \\in \\mathbb{R}$.',
    solutionEn:
      'After $h_3 - h_1 - h_2 \\to h_3$, row 3 becomes $(0, 0, k - 1, -1)$. The minor formed by columns $1, 2, 4$ equals $1 \\neq 0$ for all $k$. Thus $r(A) = 3\\; \\forall k$.',
  },
  {
    id: 'cd2-q15',
    topic: 'matrix-system',
    subTopic: 'cd2',
    subTopicLabel: 'CĐ 2: Ma trận',
    subTopicLabelEn: 'Topic 2: Matrices',
    methodTag: 'Hạng đầy đủ ma trận cấp 4',
    methodTagEn: 'Full Rank of 4x4 Matrix',
    difficulty: 'medium',
    prompt:
      'Cho ma trận $A = \\begin{bmatrix} 2 & 1 & 3 & -1 \\\\ 3 & 2 & 0 & 1 \\\\ 1 & 3 & -1 & 2 \\\\ 4 & 6 & 3 & m \\end{bmatrix}$. Tìm $m$ để $r(A) = 4$.',
    promptEn:
      'Consider $A = \\begin{bmatrix} 2 & 1 & 3 & -1 \\\\ 3 & 2 & 0 & 1 \\\\ 1 & 3 & -1 & 2 \\\\ 4 & 6 & 3 & m \\end{bmatrix}$. Find $m$ so that $r(A) = 4$.',
    hint: '$A$ vuông cấp $4$ có $r(A) = 4 \\iff \\det(A) \\neq 0$.',
    hintEn: 'Since $A$ is $4\\times 4$, $r(A) = 4 \\iff \\det(A) \\neq 0$.',
    choices: [
      { key: 'A', content: '$m \\neq \\frac{3}{2}$.' },
      { key: 'B', content: '$m \\neq 1$.' },
      { key: 'C', content: '$m \\neq -2$.' },
      { key: 'D', content: '$m \\neq 2$.' },
    ],
    correctKey: 'A',
    solution:
      'Biến đổi bậc thang (hoặc tính trực tiếp $\\det(A)$): $\\det(A) = -24m + 36$. Do đó $r(A) = 4 \\iff \\det(A) \\neq 0 \\iff m \\neq \\frac{36}{24} = \\frac{3}{2}$.',
    solutionEn:
      '$\\det(A) = -24m + 36 \\neq 0 \\iff m \\neq \\frac{3}{2}$.',
  },
  {
    id: 'cd2-q16',
    topic: 'matrix-system',
    subTopic: 'cd2',
    subTopicLabel: 'CĐ 2: Ma trận',
    subTopicLabelEn: 'Topic 2: Matrices',
    methodTag: 'Điều kiện hạng khác 3',
    methodTagEn: 'Rank Less Than 3',
    difficulty: 'basic',
    prompt:
      'Cho ma trận $A = \\begin{bmatrix} 1 & 1 & -1 \\\\ 1 & m & 2 \\\\ 1 & 0 & 0 \\end{bmatrix}$. Tìm $m$ để hạng ma trận $A$ khác $3$.',
    promptEn:
      'Given $A = \\begin{bmatrix} 1 & 1 & -1 \\\\ 1 & m & 2 \\\\ 1 & 0 & 0 \\end{bmatrix}$, find $m$ so that $\\operatorname{rank}(A) \\neq 3$.',
    hint: 'Khai triển $\\det(A)$ theo hàng $3$, rồi giải $\\det(A) = 0$.',
    hintEn: 'Expand $\\det(A)$ along row 3 and solve $\\det(A) = 0$.',
    choices: [
      { key: 'A', content: '$m = 1$.' },
      { key: 'B', content: '$m \\neq -2$.' },
      { key: 'C', content: '$m = -2$.' },
      { key: 'D', content: '$m \\neq 1$.' },
    ],
    correctKey: 'C',
    solution:
      '$r(A) \\neq 3 \\iff \\det(A) = 1\\cdot \\begin{vmatrix} 1 & -1 \\\\ m & 2 \\end{vmatrix} = 2 + m = 0 \\iff m = -2$.',
    solutionEn:
      'Expanding along row 3 gives $\\det(A) = 2 + m = 0 \\iff m = -2$.',
  },
  {
    id: 'cd2-q17',
    topic: 'matrix-system',
    subTopic: 'cd2',
    subTopicLabel: 'CĐ 2: Ma trận',
    subTopicLabelEn: 'Topic 2: Matrices',
    methodTag: 'Hạng lớn nhất của ma trận',
    methodTagEn: 'Maximum Rank Condition',
    difficulty: 'medium',
    prompt:
      'Tìm $m$ để hạng của $A = \\begin{bmatrix} 1 & 4 & -1 & m \\\\ 0 & 2 & 1 & 1 \\\\ 0 & 0 & 1 & 1 \\\\ m & 2 & 2 & 2 \\end{bmatrix}$ lớn nhất.',
    promptEn:
      'Find $m$ so that the rank of $A = \\begin{bmatrix} 1 & 4 & -1 & m \\\\ 0 & 2 & 1 & 1 \\\\ 0 & 0 & 1 & 1 \\\\ m & 2 & 2 & 2 \\end{bmatrix}$ is maximal.',
    hint: 'Hạng lớn nhất là $4 \\iff \\det(A) \\neq 0$. Dùng $h_4 - m h_1 \\to h_4$ để khử.',
    hintEn: 'Maximal rank is $4 \\iff \\det(A) \\neq 0$. Start with $h_4 - m h_1 \\to h_4$.',
    choices: [
      { key: 'A', content: '$m = 1$.' },
      { key: 'B', content: '$m = 0$.' },
      { key: 'C', content: '$m \\neq 0$ và $m \\neq -1$.', contentEn: '$m \\neq 0$ and $m \\neq -1$.' },
      { key: 'D', content: '$m = 1$ hoặc $m = 0$.', contentEn: '$m = 1$ or $m = 0$.' },
    ],
    correctKey: 'C',
    solution:
      'Tính định thức thu được $\\det(A) = -2m(m + 1)$. Hạng lớn nhất bằng $4 \\iff \\det(A) \\neq 0 \\iff m \\neq 0$ và $m \\neq -1$.',
    solutionEn:
      '$\\det(A) = -2m(m + 1) \\neq 0 \\iff m \\neq 0$ and $m \\neq -1$.',
  },
  {
    id: 'cd2-q18',
    topic: 'matrix-system',
    subTopic: 'cd2',
    subTopicLabel: 'CĐ 2: Ma trận',
    subTopicLabelEn: 'Topic 2: Matrices',
    methodTag: 'Tính hạng ma trận 4x4',
    methodTagEn: 'Computing 4x4 Matrix Rank',
    difficulty: 'medium',
    prompt:
      'Tính hạng của ma trận $A = \\begin{bmatrix} 1 & 1 & 2 & -1 \\\\ 2 & 3 & 5 & 3 \\\\ 4 & 7 & 2 & 6 \\\\ 10 & 17 & 9 & 15 \\end{bmatrix}$.',
    promptEn:
      'Find the rank of $A = \\begin{bmatrix} 1 & 1 & 2 & -1 \\\\ 2 & 3 & 5 & 3 \\\\ 4 & 7 & 2 & 6 \\\\ 10 & 17 & 9 & 15 \\end{bmatrix}$.',
    hint: 'Đưa $A$ về bậc thang, kiểm tra xem hàng $4$ có là tổ hợp tuyến tính của ba hàng đầu hay không.',
    hintEn: 'Row-reduce $A$ to echelon form and check whether row 4 is dependent on the first three rows.',
    choices: [
      { key: 'A', content: '$r(A) = 1$.' },
      { key: 'B', content: '$r(A) = 3$.' },
      { key: 'C', content: '$r(A) = 4$.' },
      { key: 'D', content: '$r(A) = 2$.' },
    ],
    correctKey: 'B',
    solution:
      'Biến đổi bậc thang cho $A \\sim \\begin{bmatrix} 1 & 1 & 2 & -1 \\\\ 0 & 1 & 1 & 5 \\\\ 0 & 0 & -9 & -5 \\\\ 0 & 0 & 0 & 0 \\end{bmatrix}$ (chú ý $h_4 = h_3 + 2h_2 + 2h_1$? Kiểm tra: $4+4+2=10,\\; 7+6+2?\\; 4+14+2=20$; chính xác sau $h_4 - 10h_1$ ta có $h_4\' = 7h_2\' + h_3\'$ nên $h_4$ triệt tiêu hoàn toàn). Vậy $r(A) = 3$.',
    solutionEn:
      'Echelon reduction yields $3$ nonzero pivot rows and the fourth row reduces to zeros. Hence $r(A) = 3$.',
  },
  {
    id: 'cd2-q19',
    topic: 'matrix-system',
    subTopic: 'cd2',
    subTopicLabel: 'CĐ 2: Ma trận',
    subTopicLabelEn: 'Topic 2: Matrices',
    methodTag: 'Phương trình ma trận XA = B',
    methodTagEn: 'Matrix Equation XA = B',
    difficulty: 'medium',
    prompt:
      'Tìm ma trận $X$ thỏa mãn $X\\begin{bmatrix} 2 & 5 \\\\ 1 & 3 \\end{bmatrix} = \\begin{bmatrix} 4 & 2 \\\\ 5 & 6 \\\\ -1 & 7 \\end{bmatrix}$.',
    promptEn:
      'Find $X$ satisfying $X\\begin{bmatrix} 2 & 5 \\\\ 1 & 3 \\end{bmatrix} = \\begin{bmatrix} 4 & 2 \\\\ 5 & 6 \\\\ -1 & 7 \\end{bmatrix}$.',
    hint: 'Đặt $XA = B \\Rightarrow X = B A^{-1}$ (nhân nghịch đảo ở BÊN PHẢI).',
    hintEn: 'From $XA = B$, multiply on the RIGHT: $X = B A^{-1}$.',
    choices: [
      { key: 'A', content: '$\\begin{bmatrix} 9 & 15 \\\\ 7 & 12 \\\\ -1 & -16 \\end{bmatrix}$.' },
      { key: 'B', content: '$\\begin{bmatrix} 10 & -16 \\\\ 9 & -13 \\\\ -10 & 19 \\end{bmatrix}$.' },
      { key: 'C', content: '$\\begin{bmatrix} -10 & 16 \\\\ 9 & -12 \\\\ -10 & 19 \\end{bmatrix}$.' },
      { key: 'D', content: '$\\begin{bmatrix} 10 & 7 \\\\ -8 & -16 \\\\ 0 & 12 \\end{bmatrix}$.' },
    ],
    correctKey: 'B',
    solution:
      '$A = \\begin{bmatrix} 2 & 5 \\\\ 1 & 3 \\end{bmatrix}$ có $\\det(A) = 1 \\Rightarrow A^{-1} = \\begin{bmatrix} 3 & -5 \\\\ -1 & 2 \\end{bmatrix}$.\nNhân phải: $X = B A^{-1} = \\begin{bmatrix} 4 & 2 \\\\ 5 & 6 \\\\ -1 & 7 \\end{bmatrix}\\begin{bmatrix} 3 & -5 \\\\ -1 & 2 \\end{bmatrix} = \\begin{bmatrix} 10 & -16 \\\\ 9 & -13 \\\\ -10 & 19 \\end{bmatrix}$.',
    solutionEn:
      '$A^{-1} = \\begin{bmatrix} 3 & -5 \\\\ -1 & 2 \\end{bmatrix}$, hence $X = B A^{-1} = \\begin{bmatrix} 10 & -16 \\\\ 9 & -13 \\\\ -10 & 19 \\end{bmatrix}$.',
  },
  {
    id: 'cd2-q20',
    topic: 'matrix-system',
    subTopic: 'cd2',
    subTopicLabel: 'CĐ 2: Ma trận',
    subTopicLabelEn: 'Topic 2: Matrices',
    methodTag: 'Hai ma trận giao hoán AB = BA',
    methodTagEn: 'Commuting Matrices AB = BA',
    difficulty: 'medium',
    prompt:
      'Cho $A = \\begin{bmatrix} x & 2 \\\\ 3 & y \\end{bmatrix}$ và $B = \\begin{bmatrix} -1 & 2 \\\\ 3 & 2 \\end{bmatrix}$. Tìm $x$ và $y$ sao cho $AB = BA$.',
    promptEn:
      'Let $A = \\begin{bmatrix} x & 2 \\\\ 3 & y \\end{bmatrix}$ and $B = \\begin{bmatrix} -1 & 2 \\\\ 3 & 2 \\end{bmatrix}$. Find $x, y$ such that $AB = BA$.',
    hint: 'Tính cả $AB$ và $BA$ rồi đồng nhất các phần tử.',
    hintEn: 'Compute both $AB$ and $BA$ and equate entries.',
    choices: [
      { key: 'A', content: '$(x, y)$ là tọa độ các điểm nằm trên đường thẳng $x - y = 3$.', contentEn: '$(x, y)$ lies on the line $x - y = 3$.' },
      { key: 'B', content: '$(x, y)$ là tọa độ các điểm nằm trên đường thẳng $x - y = -3$.', contentEn: '$(x, y)$ lies on the line $x - y = -3$.' },
      { key: 'C', content: '$(x, y)$ là tọa độ các điểm nằm trên đường thẳng $x + y = 1$.', contentEn: '$(x, y)$ lies on the line $x + y = 1$.' },
      { key: 'D', content: '$(x, y)$ là tọa độ các điểm nằm trên đường thẳng $2x + y = 5$.', contentEn: '$(x, y)$ lies on the line $2x + y = 5$.' },
    ],
    correctKey: 'B',
    solution:
      '$AB = \\begin{bmatrix} -x + 6 & 2x + 4 \\\\ -3 + 3y & 6 + 2y \\end{bmatrix}$ và $BA = \\begin{bmatrix} -x + 6 & -2 + 2y \\\\ 3x + 6 & 6 + 2y \\end{bmatrix}$.\nCho phần tử $(1,2)$ và $(2,1)$ bằng nhau: $2x + 4 = 2y - 2 \\iff x - y = -3$.',
    solutionEn: 'Equating $(1,2)$ entries gives $2x + 4 = 2y - 2 \\iff x - y = -3$.',
  },
  {
    id: 'cd2-q21',
    topic: 'matrix-system',
    subTopic: 'cd2',
    subTopicLabel: 'CĐ 2: Ma trận',
    subTopicLabelEn: 'Topic 2: Matrices',
    methodTag: 'Hai ma trận giao hoán AB = BA',
    methodTagEn: 'Commuting Matrices AB = BA',
    difficulty: 'basic',
    prompt:
      'Cho $A = \\begin{bmatrix} 1 & y \\\\ x & 4 \\end{bmatrix}$ và $B = \\begin{bmatrix} -1 & 2 \\\\ 3 & 2 \\end{bmatrix}$. Tìm $x$ và $y$ sao cho $AB = BA$.',
    promptEn:
      'Let $A = \\begin{bmatrix} 1 & y \\\\ x & 4 \\end{bmatrix}$ and $B = \\begin{bmatrix} -1 & 2 \\\\ 3 & 2 \\end{bmatrix}$. Find $x, y$ so that $AB = BA$.',
    hint: 'So sánh phần tử $(1,1)$ và $(1,2)$ của $AB$ và $BA$.',
    hintEn: 'Equate the $(1,1)$ and $(1,2)$ entries of $AB$ and $BA$.',
    choices: [
      { key: 'A', content: '$x = -1,\\; y = 2$.' },
      { key: 'B', content: '$x = 3,\\; y = 1$.' },
      { key: 'C', content: '$x = 3,\\; y = 2$.' },
      { key: 'D', content: '$x = -3,\\; y = 2$.' },
    ],
    correctKey: 'C',
    solution:
      '$(AB)_{11} = -1 + 3y$ và $(BA)_{11} = -1 + 2x \\Rightarrow 3y = 2x$.\n$(AB)_{12} = 2 + 2y$ và $(BA)_{12} = -y + 8 \\Rightarrow 3y = 6 \\Rightarrow y = 2,\\; x = 3$.',
    solutionEn:
      'Equating $(1,1)$ entries gives $3y = 2x$; $(1,2)$ entries give $2 + 2y = -y + 8 \\implies y = 2, x = 3$.',
  },
  {
    id: 'cd2-q22',
    topic: 'matrix-system',
    subTopic: 'cd2',
    subTopicLabel: 'CĐ 2: Ma trận',
    subTopicLabelEn: 'Topic 2: Matrices',
    methodTag: 'Đa thức triệt tiêu f(A) = 0',
    methodTagEn: 'Matrix Equation f(A) = 0',
    difficulty: 'basic',
    prompt:
      'Cho $A = \\begin{bmatrix} 1 & 0 \\\\ 2 & 5 \\end{bmatrix}$ và $f(x) = x^2 - 6x + a$, với $a \\in \\mathbb{R}$. Tìm $a$ sao cho $f(A) = 0$.',
    promptEn:
      'Given $A = \\begin{bmatrix} 1 & 0 \\\\ 2 & 5 \\end{bmatrix}$ and $f(x) = x^2 - 6x + a$ ($a \\in \\mathbb{R}$), find $a$ so that $f(A) = 0$.',
    hint: 'Theo định lý Cayley–Hamilton, đa thức đặc trưng là $x^2 - \\operatorname{tr}(A)x + \\det(A)$, hoặc tính trực tiếp $A^2 - 6A + aI = 0$.',
    hintEn: 'Compute $A^2 - 6A + aI = 0$ directly or use Cayley–Hamilton ($a = \\det A$).',
    choices: [
      { key: 'A', content: '$-3$.' },
      { key: 'B', content: '$2$.' },
      { key: 'C', content: '$5$.' },
      { key: 'D', content: '$6$.' },
    ],
    correctKey: 'C',
    solution:
      '$A^2 = \\begin{bmatrix} 1 & 0 \\\\ 12 & 25 \\end{bmatrix}$, $6A = \\begin{bmatrix} 6 & 0 \\\\ 12 & 30 \\end{bmatrix}$, nên $A^2 - 6A = \\begin{bmatrix} -5 & 0 \\\\ 0 & -5 \\end{bmatrix} = -5I_2$. Vậy $a = 5$.',
    solutionEn: '$A^2 - 6A = -5I_2$, so $A^2 - 6A + aI_2 = 0 \\iff a = 5$.',
  },
  {
    id: 'cd2-q23',
    topic: 'matrix-system',
    subTopic: 'cd2',
    subTopicLabel: 'CĐ 2: Ma trận',
    subTopicLabelEn: 'Topic 2: Matrices',
    methodTag: 'Hạng của tích AB',
    methodTagEn: 'Rank of Product AB',
    difficulty: 'medium',
    prompt:
      'Cho $A = \\begin{bmatrix} m^2 & 0 & 1 \\\\ -1 & 0 & 2 \\\\ 1 & 2 & -3 \\end{bmatrix}$ ($m \\in \\mathbb{R}$) và $B = \\begin{bmatrix} 1 & -2 \\\\ 3 & 4 \\\\ 5 & 6 \\end{bmatrix}$. Tìm $r(AB)$.',
    promptEn:
      'Given $A = \\begin{bmatrix} m^2 & 0 & 1 \\\\ -1 & 0 & 2 \\\\ 1 & 2 & -3 \\end{bmatrix}$ ($m \\in \\mathbb{R}$) and $B = \\begin{bmatrix} 1 & -2 \\\\ 3 & 4 \\\\ 5 & 6 \\end{bmatrix}$, find $r(AB)$.',
    hint: 'Tính $\\det(A)$ xem $A$ có khả nghịch với mọi $m$ không. Nếu $A$ khả nghịch thì $r(AB) = r(B)$.',
    hintEn: 'Check $\\det(A)$: if $A$ is invertible for all $m$, then $r(AB) = r(B)$.',
    choices: [
      { key: 'A', content: '$r(AB) = 0$.' },
      { key: 'B', content: '$r(AB) = 1$.' },
      { key: 'C', content: '$r(AB) = 2$.' },
      { key: 'D', content: '$r(AB) = 3$.' },
    ],
    correctKey: 'C',
    solution:
      'Khai triển $\\det(A)$ theo cột $2$: $\\det(A) = -2(2m^2 + 1) < 0$ với mọi $m \\in \\mathbb{R}$, nên $A$ khả nghịch $\\forall m$. Hơn nữa $B$ có hai cột không tỉ lệ nên $r(B) = 2$. Vậy $r(AB) = r(B) = 2$.',
    solutionEn:
      '$\\det(A) = -2(2m^2 + 1) \\neq 0$ for all $m$, so $A$ is invertible and $r(AB) = r(B) = 2$.',
  },
  {
    id: 'cd2-q24',
    topic: 'matrix-system',
    subTopic: 'cd2',
    subTopicLabel: 'CĐ 2: Ma trận',
    subTopicLabelEn: 'Topic 2: Matrices',
    methodTag: 'Phương trình ma trận XA - B = 3X + 2I',
    methodTagEn: 'Matrix Equation XA - B = 3X + 2I',
    difficulty: 'medium',
    prompt:
      'Tìm ma trận $X$ thỏa $XA - B = 3X + 2I$, với $A = \\begin{bmatrix} 1 & -1 \\\\ 3 & 4 \\end{bmatrix}$ và $B = \\begin{bmatrix} 2 & 1 \\\\ 6 & -1 \\end{bmatrix}$.',
    promptEn:
      'Find $X$ satisfying $XA - B = 3X + 2I$, where $A = \\begin{bmatrix} 1 & -1 \\\\ 3 & 4 \\end{bmatrix}$ and $B = \\begin{bmatrix} 2 & 1 \\\\ 6 & -1 \\end{bmatrix}$.',
    hint: 'Chuyển vế và đặt nhân tử chung bên phải: $X(A - 3I) = B + 2I \\Rightarrow X = (B + 2I)(A - 3I)^{-1}$.',
    hintEn: 'Rearrange to $X(A - 3I) = B + 2I$, so $X = (B + 2I)(A - 3I)^{-1}$.',
    choices: [
      { key: 'A', content: '$\\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$.' },
      { key: 'B', content: '$\\begin{bmatrix} 1 & 2 \\\\ 4 & 3 \\end{bmatrix}$.' },
      { key: 'C', content: '$\\begin{bmatrix} 1 & 4 \\\\ 3 & 2 \\end{bmatrix}$.' },
      { key: 'D', content: '$\\begin{bmatrix} -1 & 4 \\\\ 2 & 3 \\end{bmatrix}$.' },
    ],
    correctKey: 'A',
    solution:
      '$A - 3I = \\begin{bmatrix} -2 & -1 \\\\ 3 & 1 \\end{bmatrix}$ có $\\det = 1$, nên $(A - 3I)^{-1} = \\begin{bmatrix} 1 & 1 \\\\ -3 & -2 \\end{bmatrix}$.\nVới $B + 2I = \\begin{bmatrix} 4 & 1 \\\\ 6 & 1 \\end{bmatrix}$, tính $X = \\begin{bmatrix} 4 & 1 \\\\ 6 & 1 \\end{bmatrix}\\begin{bmatrix} 1 & 1 \\\\ -3 & -2 \\end{bmatrix} = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$.',
    solutionEn:
      '$(A - 3I)^{-1} = \\begin{bmatrix} 1 & 1 \\\\ -3 & -2 \\end{bmatrix}$ and $B + 2I = \\begin{bmatrix} 4 & 1 \\\\ 6 & 1 \\end{bmatrix}$, giving $X = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$.',
  },
  {
    id: 'cd2-q25',
    topic: 'matrix-system',
    subTopic: 'cd2',
    subTopicLabel: 'CĐ 2: Ma trận',
    subTopicLabelEn: 'Topic 2: Matrices',
    methodTag: 'Phần tử của $B = A^T A$',
    methodTagEn: 'Entry of Gram Matrix $A^T A$',
    difficulty: 'basic',
    prompt:
      'Cho $A = \\begin{bmatrix} 1 & 2 \\\\ 1 & -1 \\\\ 3 & -2 \\\\ 4 & 5 \\\\ -1 & 0 \\end{bmatrix}$ và $B = A^T A$. Tìm phần tử hàng $2$, cột $1$ của $B$.',
    promptEn:
      'Let $A = \\begin{bmatrix} 1 & 2 \\\\ 1 & -1 \\\\ 3 & -2 \\\\ 4 & 5 \\\\ -1 & 0 \\end{bmatrix}$ and $B = A^T A$. Find entry $(2, 1)$ of $B$.',
    hint: 'Phần tử $(2, 1)$ của $A^T A$ bằng tích vô hướng của cột $2$ của $A$ với cột $1$ của $A$.',
    hintEn: 'Entry $(2, 1)$ of $A^T A$ is the dot product of column 2 and column 1 of $A$.',
    choices: [
      { key: 'A', content: '$40$.' },
      { key: 'B', content: '$34$.' },
      { key: 'C', content: '$15$.' },
      { key: 'D', content: '$28$.' },
    ],
    correctKey: 'C',
    solution:
      '$B_{21} = 2(1) + (-1)(1) + (-2)(3) + 5(4) + 0(-1) = 2 - 1 - 6 + 20 + 0 = 15$.',
    solutionEn: '$B_{21} = 2(1) + (-1)(1) + (-2)(3) + 5(4) + 0(-1) = 15$.',
  },
  {
    id: 'cd2-q26',
    topic: 'matrix-system',
    subTopic: 'cd2',
    subTopicLabel: 'CĐ 2: Ma trận',
    subTopicLabelEn: 'Topic 2: Matrices',
    methodTag: 'Kích cỡ ma trận trong X = AYB',
    methodTagEn: 'Matrix Dimension Compatibility',
    difficulty: 'basic',
    prompt: 'Cho $A \\in M_{2\\times 3},\\; B \\in M_{5\\times 4},\\; X = AYB$. Tìm kích cỡ của ma trận $Y$.',
    promptEn: 'Given $A \\in M_{2\\times 3},\\; B \\in M_{5\\times 4},\\; X = AYB$, find the size of matrix $Y$.',
    hint: 'Số hàng của $Y$ phải bằng số cột của $A$, số cột của $Y$ phải bằng số hàng của $B$.',
    hintEn: 'Rows of $Y$ must match columns of $A$; columns of $Y$ must match rows of $B$.',
    choices: [
      { key: 'A', content: '$Y \\in M_{3\\times 2}$.' },
      { key: 'B', content: '$Y \\in M_{3\\times 5}$.' },
      { key: 'C', content: '$Y \\in M_{2\\times 4}$.' },
      { key: 'D', content: '$Y \\in M_{5\\times 4}$.' },
    ],
    correctKey: 'B',
    solution: 'Để $AYB$ xác định với $A_{2\\times 3}$ và $B_{5\\times 4}$ thì $Y$ phải có kích cỡ $3 \\times 5$.',
    solutionEn: 'For $A_{2\\times 3} Y B_{5\\times 4}$ to be defined, $Y$ must belong to $M_{3\\times 5}$.',
  },
  {
    id: 'cd2-q27',
    topic: 'matrix-system',
    subTopic: 'cd2',
    subTopicLabel: 'CĐ 2: Ma trận',
    subTopicLabelEn: 'Topic 2: Matrices',
    methodTag: 'Kích cỡ ma trận tích X = AYB',
    methodTagEn: 'Resulting Product Dimension',
    difficulty: 'basic',
    prompt: 'Cho $A \\in M_{2\\times 3},\\; B \\in M_{5\\times 4},\\; X = AYB$. Tìm kích cỡ của ma trận $X$.',
    promptEn: 'Given $A \\in M_{2\\times 3},\\; B \\in M_{5\\times 4},\\; X = AYB$, find the size of matrix $X$.',
    hint: 'Số hàng của $X$ bằng số hàng của $A$ ($2$), số cột của $X$ bằng số cột của $B$ ($4$).',
    hintEn: 'The outer dimensions of $A_{2\\times 3} Y_{3\\times 5} B_{5\\times 4}$ determine the size of $X$.',
    choices: [
      { key: 'A', content: '$X \\in M_{3\\times 2}$.' },
      { key: 'B', content: '$X \\in M_{3\\times 5}$.' },
      { key: 'C', content: '$X \\in M_{2\\times 4}$.' },
      { key: 'D', content: '$X \\in M_{2\\times 2}$.' },
    ],
    correctKey: 'C',
    solution: '$A_{2\\times 3} Y_{3\\times 5} B_{5\\times 4}$ cho ma trận kết quả $X \\in M_{2\\times 4}$.',
    solutionEn: 'Multiplying $2\\times 3$, $3\\times 5$, and $5\\times 4$ matrices produces $X \\in M_{2\\times 4}$.',
  },
  {
    id: 'cd2-q28',
    topic: 'matrix-system',
    subTopic: 'cd2',
    subTopicLabel: 'CĐ 2: Ma trận',
    subTopicLabelEn: 'Topic 2: Matrices',
    methodTag: 'Điều kiện phép toán ma trận',
    methodTagEn: 'Valid Matrix Operations',
    difficulty: 'basic',
    prompt: 'Cho $A \\in M_{3\\times 5}$ và $B \\in M_{5\\times 3}$. Phép toán nào sau đây KHÔNG thực hiện được?',
    promptEn: 'Let $A \\in M_{3\\times 5}$ and $B \\in M_{5\\times 3}$. Which operation CANNOT be performed?',
    hint: 'Lũy thừa $A^2 = A\\cdot A$ chỉ thực hiện được khi $A$ là ma trận vuông.',
    hintEn: '$A^2 = A\\cdot A$ requires $A$ to be square.',
    choices: [
      { key: 'A', content: '$A^2 + 3B^T$.' },
      { key: 'B', content: '$AB$.' },
      { key: 'C', content: '$BA$.' },
      { key: 'D', content: '$(A + 2B^T)\\cdot (A^T - B)$.' },
    ],
    correctKey: 'A',
    solution: '$A$ cỡ $3 \\times 5$ không vuông nên $A^2 = A\\cdot A$ không xác định. Các phép $AB \\in M_{3\\times 3}$, $BA \\in M_{5\\times 5}$, và $(A+2B^T)_{3\\times 5}(A^T-B)_{5\\times 3}$ đều thực hiện được.',
    solutionEn: '$A$ is $3 \\times 5$ (non-square), so $A^2$ is undefined.',
  },
  {
    id: 'cd2-q29',
    topic: 'matrix-system',
    subTopic: 'cd2',
    subTopicLabel: 'CĐ 2: Ma trận',
    subTopicLabelEn: 'Topic 2: Matrices',
    methodTag: 'Tìm m để hạng bé nhất',
    methodTagEn: 'Minimal Matrix Rank',
    difficulty: 'medium',
    prompt:
      'Với giá trị nào của $m$ để hạng ma trận $A = \\begin{bmatrix} 1 & 1 & 2 & 1 \\\\ 2 & -1 & 1 & 2 \\\\ 1 & 4 & 5 & m \\end{bmatrix}$ bé nhất?',
    promptEn:
      'For which value of $m$ is the rank of $A = \\begin{bmatrix} 1 & 1 & 2 & 1 \\\\ 2 & -1 & 1 & 2 \\\\ 1 & 4 & 5 & m \\end{bmatrix}$ minimal?',
    hint: 'Thực hiện $h_2 - 2h_1 \\to h_2$, $h_3 - h_1 \\to h_3$ và xét sao cho hàng $3$ tỉ lệ với hàng $2$.',
    hintEn: 'Apply $h_2 - 2h_1 \\to h_2$, $h_3 - h_1 \\to h_3$ and make row 3 proportional to row 2.',
    choices: [
      { key: 'A', content: '$m = 0$.' },
      { key: 'B', content: '$m = 1$.' },
      { key: 'C', content: '$m \\neq 1$.' },
      { key: 'D', content: '$m \\neq 0$.' },
    ],
    correctKey: 'B',
    solution:
      '$h_2 - 2h_1 = (0,\\; -3,\\; -3,\\; 0)$ và $h_3 - h_1 = (0,\\; 3,\\; 3,\\; m - 1)$.\nĐể hạng bé nhất (bằng $2$) thì hàng $3$ mới phải triệt tiêu khi cộng với hàng $2$ mới, tức $m - 1 = 0 \\iff m = 1$.',
    solutionEn: 'Row reduction gives $(0,-3,-3,0)$ and $(0,3,3,m-1)$, so minimal rank $2$ occurs iff $m = 1$.',
  },
  {
    id: 'cd2-q30',
    topic: 'matrix-system',
    subTopic: 'cd2',
    subTopicLabel: 'CĐ 2: Ma trận',
    subTopicLabelEn: 'Topic 2: Matrices',
    methodTag: 'Tích khả nghịch của ma trận chữ nhật',
    methodTagEn: 'Invertibility of Matrix Product',
    difficulty: 'medium',
    prompt:
      'Cho hai ma trận $A = \\begin{bmatrix} 1 & 0 & 2 \\\\ 2 & 1 & 0 \\end{bmatrix}$ và $B = \\begin{bmatrix} 0 & -1 \\\\ 1 & 2 \\\\ 2 & 0 \\end{bmatrix}$. Phép toán nào sau đây thực hiện được?',
    promptEn:
      'Given $A = \\begin{bmatrix} 1 & 0 & 2 \\\\ 2 & 1 & 0 \\end{bmatrix}$ and $B = \\begin{bmatrix} 0 & -1 \\\\ 1 & 2 \\\\ 2 & 0 \\end{bmatrix}$, which operation is valid?',
    hint: 'Kiểm tra kích cỡ: $A \\in M_{2\\times 3},\\; B \\in M_{3\\times 2}$, suy ra $AB \\in M_2$. Tính $\\det(AB)$ để kiểm tra tồn tại $(AB)^{-1}$.',
    hintEn: 'Notice $AB$ is $2\\times 2$. Compute $\\det(AB)$ and verify matrix multiplication compatibility.',
    choices: [
      { key: 'A', content: '$B(AB)^{-1}$.' },
      { key: 'B', content: '$A + 2B$.' },
      { key: 'C', content: '$AB^T$.' },
      { key: 'D', content: '$A P B$.' },
    ],
    correctKey: 'A',
    solution:
      '$AB = \\begin{bmatrix} 4 & -1 \\\\ 1 & 0 \\end{bmatrix} \\in M_2(\\mathbb{R})$ có $\\det(AB) = 1 \\neq 0$ nên $(AB)^{-1} \\in M_{2\\times 2}$ tồn tại. Khi đó $B_{3\\times 2}(AB)^{-1}_{2\\times 2}$ thực hiện được.',
    solutionEn: '$AB = \\begin{bmatrix} 4 & -1 \\\\ 1 & 0 \\end{bmatrix}$ has $\\det(AB) = 1 \\neq 0$, so $B(AB)^{-1}$ is defined.',
  },

  // =========================================================================
  // Chủ đề 3: Định thức & Ma trận khả nghịch (cd3-q01..cd3-q35)
  // =========================================================================
  {
    id: 'cd3-q01',
    topic: 'matrix-system',
    subTopic: 'cd3',
    subTopicLabel: 'CĐ 3: Định thức & Khả nghịch',
    subTopicLabelEn: 'Topic 3: Determinants & Inverse',
    methodTag: 'Định thức cấp 3 chứa tham số',
    methodTagEn: '3x3 Parametric Determinant',
    difficulty: 'basic',
    prompt:
      'Cho $m \\in \\mathbb{R}$, tính định thức của ma trận $A = \\begin{bmatrix} 1 & 2 & 3 \\\\ 2 & 3 & 7 \\\\ 3 & 5 & m \\end{bmatrix}$.',
    promptEn:
      'For $m \\in \\mathbb{R}$, compute the determinant of $A = \\begin{bmatrix} 1 & 2 & 3 \\\\ 2 & 3 & 7 \\\\ 3 & 5 & m \\end{bmatrix}$.',
    hint: 'Để ý $h_1 + h_2 = (3, 5, 10)$, dùng $h_3 - h_1 - h_2 \\to h_3$.',
    hintEn: 'Note $h_1 + h_2 = (3, 5, 10)$, so use $h_3 - h_1 - h_2 \\to h_3$.',
    choices: [
      { key: 'A', content: '$\\det(A) = 10 - m$.' },
      { key: 'B', content: '$\\det(A) = m - 10$.' },
      { key: 'C', content: '$\\det(A) = 10 + m$.' },
      { key: 'D', content: '$\\det(A) = 10 + 2m$.' },
    ],
    correctKey: 'A',
    solution:
      'Thực hiện $h_3 - h_1 - h_2 \\to h_3$ thu được hàng $3$ là $(0, 0, m - 10)$.\nKhai triển theo hàng $3$: $\\det(A) = (m - 10)\\begin{vmatrix} 1 & 2 \\\\ 2 & 3 \\end{vmatrix} = (m - 10)(-1) = 10 - m$.',
    solutionEn:
      '$h_3 - h_1 - h_2 \\to h_3$ gives $(0, 0, m - 10)$, so $\\det(A) = (m - 10)(3 - 4) = 10 - m$.',
  },
  {
    id: 'cd3-q02',
    topic: 'matrix-system',
    subTopic: 'cd3',
    subTopicLabel: 'CĐ 3: Định thức & Khả nghịch',
    subTopicLabelEn: 'Topic 3: Determinants & Inverse',
    methodTag: 'Định thức cấp 3 (Sarrus)',
    methodTagEn: '3x3 Determinant (Sarrus)',
    difficulty: 'basic',
    prompt:
      'Tính định thức của ma trận $\\begin{bmatrix} 1 & 2 & 3 \\\\ 2 & m & 7 \\\\ 5 & -1 & 1 \\end{bmatrix}$.',
    promptEn:
      'Compute the determinant of $\\begin{bmatrix} 1 & 2 & 3 \\\\ 2 & m & 7 \\\\ 5 & -1 & 1 \\end{bmatrix}$.',
    hint: 'Áp dụng quy tắc Sarrus hoặc khai triển theo hàng $1$.',
    hintEn: 'Use Sarrus rule or cofactor expansion along row 1.',
    choices: [
      { key: 'A', content: '$67 - 14m$.' },
      { key: 'B', content: '$67 + 14m$.' },
      { key: 'C', content: '$64 - 17m$.' },
      { key: 'D', content: '$64 + 17m$.' },
    ],
    correctKey: 'A',
    solution:
      'Khai triển theo hàng $1$: $1(m + 7) - 2(2 - 35) + 3(-2 - 5m) = m + 7 + 66 - 6 - 15m = 67 - 14m$.',
    solutionEn:
      'Expanding along row 1 gives $(m + 7) - 2(2 - 35) + 3(-2 - 5m) = 67 - 14m$.',
  },
  {
    id: 'cd3-q03',
    topic: 'matrix-system',
    subTopic: 'cd3',
    subTopicLabel: 'CĐ 3: Định thức & Khả nghịch',
    subTopicLabelEn: 'Topic 3: Determinants & Inverse',
    methodTag: 'Tính chất cộng hàng/cột định thức',
    methodTagEn: 'Determinant Row/Column Linearity',
    difficulty: 'basic',
    prompt:
      'Tính định thức của ma trận $A = \\begin{bmatrix} 1 & 1 & 1 \\\\ a & b & c \\\\ b + c & c + a & a + b \\end{bmatrix}$.',
    promptEn:
      'Compute the determinant of $A = \\begin{bmatrix} 1 & 1 & 1 \\\\ a & b & c \\\\ b + c & c + a & a + b \\end{bmatrix}$.',
    hint: 'Thực hiện $h_3 + h_2 \\to h_3$ để thấy hàng $3$ tỉ lệ với hàng $1$.',
    hintEn: 'Apply $h_3 + h_2 \\to h_3$ and compare row 3 with row 1.',
    choices: [
      { key: 'A', content: '$abc$.' },
      { key: 'B', content: '$0$.' },
      { key: 'C', content: '$1 + a + b + c$.' },
      { key: 'D', content: '$(a + b + c)\\cdot abc$.' },
    ],
    correctKey: 'B',
    solution:
      'Thực hiện $h_3 + h_2 \\to h_3$, hàng $3$ trở thành $(a + b + c,\\; a + b + c,\\; a + b + c) = (a + b + c) h_1$. Hai hàng tỉ lệ nên $\\det(A) = 0$.',
    solutionEn:
      'Adding row 2 to row 3 makes row 3 equal $(a + b + c)(1, 1, 1)$, proportional to row 1, so $\\det(A) = 0$.',
  },
  {
    id: 'cd3-q04',
    topic: 'matrix-system',
    subTopic: 'cd3',
    subTopicLabel: 'CĐ 3: Định thức & Khả nghịch',
    subTopicLabelEn: 'Topic 3: Determinants & Inverse',
    methodTag: 'Định thức cấp 4 chứa tham số',
    methodTagEn: '4x4 Parametric Determinant',
    difficulty: 'medium',
    prompt:
      'Tìm $m$ để $\\det(A) = -7$, với $A = \\begin{bmatrix} 1 & 1 & 1 & -1 \\\\ 2 & 3 & 1 & 0 \\\\ 4 & 3 & -2 & 1 \\\\ 5 & 5 & 4 & m \\end{bmatrix}$.',
    promptEn:
      'Find $m$ so that $\\det(A) = -7$, where $A = \\begin{bmatrix} 1 & 1 & 1 & -1 \\\\ 2 & 3 & 1 & 0 \\\\ 4 & 3 & -2 & 1 \\\\ 5 & 5 & 4 & m \\end{bmatrix}$.',
    hint: 'Biến đổi khử cột $1$ (hoặc cột $4$ vì có số $0, 1, -1$) rồi giải phương trình $\\det(A) = -7$.',
    hintEn: 'Eliminate column 1 (or column 4) via row operations and solve $\\det(A) = -7$.',
    choices: [
      { key: 'A', content: '$m = -5$.' },
      { key: 'B', content: '$m = 4$.' },
      { key: 'C', content: '$m = -3$.' },
      { key: 'D', content: '$m = 3$.' },
    ],
    correctKey: 'C',
    solution:
      'Thực hiện $h_2 - 2h_1$, $h_3 - 4h_1$, $h_4 - 5h_1$:\n$\\det(A) = \\begin{vmatrix} 1 & 1 & 1 & -1 \\\\ 0 & 1 & -1 & 2 \\\\ 0 & -1 & -6 & 5 \\\\ 0 & 0 & -1 & m + 5 \\end{vmatrix} = \\begin{vmatrix} 1 & -1 & 2 \\\\ -1 & -6 & 5 \\\\ 0 & -1 & m + 5 \\end{vmatrix} = -7m - 28$.\nCho $-7m - 28 = -7 \\iff -7m = 21 \\iff m = -3$.',
    solutionEn:
      'Eliminating column 1 gives $\\det(A) = -7m - 28$. Setting $-7m - 28 = -7$ yields $m = -3$.',
  },
  {
    id: 'cd3-q05',
    topic: 'matrix-system',
    subTopic: 'cd3',
    subTopicLabel: 'CĐ 3: Định thức & Khả nghịch',
    subTopicLabelEn: 'Topic 3: Determinants & Inverse',
    methodTag: 'Phát hiện hàng tỉ lệ trong định thức',
    methodTagEn: 'Proportional Rows in Determinant',
    difficulty: 'basic',
    prompt:
      'Tìm $m$ để $\\det(A) = 5$, biết $A = \\begin{bmatrix} 1 & 2 & -1 & 1 \\\\ 2 & -3 & -1 & 3 \\\\ -2 & -4 & 2 & -2 \\\\ 2 & 1 & m & 4 \\end{bmatrix}$.',
    promptEn:
      'Find $m$ so that $\\det(A) = 5$, where $A = \\begin{bmatrix} 1 & 2 & -1 & 1 \\\\ 2 & -3 & -1 & 3 \\\\ -2 & -4 & 2 & -2 \\\\ 2 & 1 & m & 4 \\end{bmatrix}$.',
    hint: 'So sánh hàng $1$ và hàng $3$ của ma trận $A$!',
    hintEn: 'Compare row 1 and row 3 of $A$!',
    choices: [
      { key: 'A', content: '$m = 4$.' },
      { key: 'B', content: '$m \\in \\mathbb{R}$.' },
      { key: 'C', content: '$\\forall m$.' },
      { key: 'D', content: '$\\nexists m$.' },
    ],
    correctKey: 'D',
    solution:
      'Nhận xét $h_3 = (-2, -4, 2, -2) = -2(1, 2, -1, 1) = -2h_1$, nên $\\det(A) = 0$ với mọi $m$. Vậy $\\nexists m$ để $\\det(A) = 5$.',
    solutionEn: 'Since row 3 equals $-2$ times row 1, $\\det(A) = 0$ identically, so no $m$ yields $5$.',
  },
  {
    id: 'cd3-q06',
    topic: 'matrix-system',
    subTopic: 'cd3',
    subTopicLabel: 'CĐ 3: Định thức & Khả nghịch',
    subTopicLabelEn: 'Topic 3: Determinants & Inverse',
    methodTag: 'Giải phương trình định thức',
    methodTagEn: 'Determinant Equation',
    difficulty: 'basic',
    prompt:
      'Giải phương trình $\\begin{vmatrix} 1 & 0 & 2 \\\\ 2 & 3 & x \\\\ 3 & 4 & 2 \\end{vmatrix} = 0$.',
    promptEn:
      'Solve $\\begin{vmatrix} 1 & 0 & 2 \\\\ 2 & 3 & x \\\\ 3 & 4 & 2 \\end{vmatrix} = 0$.',
    hint: 'Khai triển định thức theo hàng $1$ (có số $0$) rồi giải phương trình bậc nhất theo $x$.',
    hintEn: 'Expand along row 1 and solve the linear equation in $x$.',
    choices: [
      { key: 'A', content: '$x = 1$.' },
      { key: 'B', content: '$x = 2$.' },
      { key: 'C', content: '$x = 3$.' },
      { key: 'D', content: '$x = -1$.' },
    ],
    correctKey: 'A',
    solution:
      '$1(6 - 4x) + 2(8 - 9) = 6 - 4x - 2 = 4 - 4x = 0 \\iff x = 1$.',
    solutionEn: '$(6 - 4x) + 2(8 - 9) = 4 - 4x = 0 \\iff x = 1$.',
  },
  {
    id: 'cd3-q07',
    topic: 'matrix-system',
    subTopic: 'cd3',
    subTopicLabel: 'CĐ 3: Định thức & Khả nghịch',
    subTopicLabelEn: 'Topic 3: Determinants & Inverse',
    methodTag: 'Giải phương trình định thức',
    methodTagEn: 'Determinant Equation',
    difficulty: 'basic',
    prompt:
      'Giải phương trình $\\begin{vmatrix} 1 & 2 & 1 \\\\ 0 & 2 & -1 \\\\ 0 & 2 & x \\end{vmatrix} = 0$.',
    promptEn:
      'Solve $\\begin{vmatrix} 1 & 2 & 1 \\\\ 0 & 2 & -1 \\\\ 0 & 2 & x \\end{vmatrix} = 0$.',
    hint: 'Khai triển theo cột $1$ (hoặc quan sát hàng $2$ và $3$ tỉ lệ khi $x = -1$).',
    hintEn: 'Expand along column 1 or note rows 2 and 3 match at $x = -1$.',
    choices: [
      { key: 'A', content: '$x = -2$.' },
      { key: 'B', content: '$x = -1$.' },
      { key: 'C', content: '$x = 2$.' },
      { key: 'D', content: '$x = 3$.' },
    ],
    correctKey: 'B',
    solution:
      '$\\det = 1\\cdot (2x - (-2)) = 2x + 2 = 0 \\iff x = -1$.',
    solutionEn: 'Expanding along column 1 gives $2x + 2 = 0 \\iff x = -1$.',
  },
  {
    id: 'cd3-q08',
    topic: 'matrix-system',
    subTopic: 'cd3',
    subTopicLabel: 'CĐ 3: Định thức & Khả nghịch',
    subTopicLabelEn: 'Topic 3: Determinants & Inverse',
    methodTag: 'Số nghiệm phân biệt của định thức',
    methodTagEn: 'Distinct Real Roots of Determinant',
    difficulty: 'basic',
    prompt:
      'Tìm số nghiệm thực phân biệt của phương trình $\\begin{vmatrix} x & -1 & x^2 \\\\ x & 1 & 0 \\\\ 2 & 0 & -1 \\end{vmatrix} = 0$.',
    promptEn:
      'Find the number of distinct real roots of $\\begin{vmatrix} x & -1 & x^2 \\\\ x & 1 & 0 \\\\ 2 & 0 & -1 \\end{vmatrix} = 0$.',
    hint: 'Khai triển định thức ra đa thức bậc $2$ theo $x$ rồi đếm số nghiệm.',
    hintEn: 'Expand the determinant into a quadratic polynomial in $x$ and count distinct roots.',
    choices: [
      { key: 'A', content: '$1$.' },
      { key: 'B', content: '$2$.' },
      { key: 'C', content: '$0$.' },
      { key: 'D', content: '$3$.' },
    ],
    correctKey: 'B',
    solution:
      '$x(-1) - (-1)(-x) + x^2(-2) = -x - x - 2x^2 = -2x(x + 1) = 0 \\iff x = 0$ hoặc $x = -1$. Có $2$ nghiệm phân biệt.',
    solutionEn:
      'Expanding gives $-2x^2 - 2x = 0$, which has $2$ distinct real roots: $0$ and $-1$.',
  },
  {
    id: 'cd3-q09',
    topic: 'matrix-system',
    subTopic: 'cd3',
    subTopicLabel: 'CĐ 3: Định thức & Khả nghịch',
    subTopicLabelEn: 'Topic 3: Determinants & Inverse',
    methodTag: 'Định thức ma trận tam giác & $kX^3$',
    methodTagEn: 'Triangular Determinant & $\\det(kX^3)$',
    difficulty: 'medium',
    prompt:
      'Cho ma trận $X = \\begin{bmatrix} -2 & 10 & -6 & 4 & 1 & 1 \\\\ 10 & 3 & -10 & 1 & 1 & 0 \\\\ 5 & 9 & 7 & 1 & 0 & 0 \\\\ 2 & 1 & -1 & 0 & 0 & 0 \\\\ -7 & 1 & 0 & 0 & 0 & 0 \\\\ 1 & 0 & 0 & 0 & 0 & 0 \\end{bmatrix}$. Tính định thức của ma trận $A = 2X^3$.',
    promptEn:
      'Let $X = \\begin{bmatrix} -2 & 10 & -6 & 4 & 1 & 1 \\\\ 10 & 3 & -10 & 1 & 1 & 0 \\\\ 5 & 9 & 7 & 1 & 0 & 0 \\\\ 2 & 1 & -1 & 0 & 0 & 0 \\\\ -7 & 1 & 0 & 0 & 0 & 0 \\\\ 1 & 0 & 0 & 0 & 0 & 0 \\end{bmatrix}$. Compute $\\det(2X^3)$.',
    hint: '$X$ có toàn bộ các phần tử dưới đường chéo phụ bằng $0$! Với ma trận tam giác đối xứng qua đường chéo phụ cấp $n=6$, số lần hoán vị hàng để về tam giác trên là $\\frac{n(n-1)}{2}$ (hoặc khai triển từ hàng $6$ lên). Sau đó dùng $\\det(2X^3) = 2^6 (\\det X)^3$.',
    hintEn: 'Expand successively along row 6, 5, 4, 3, 2, 1 (or use $(-1)^{6\\cdot 5/2} = -1$ times anti-diagonal product), then $\\det(2X^3) = 2^6 (\\det X)^3$.',
    choices: [
      { key: 'A', content: '$64$.' },
      { key: 'B', content: '$-64$.' },
      { key: 'C', content: '$2$.' },
      { key: 'D', content: '$-2$.' },
    ],
    correctKey: 'A',
    solution:
      'Số lần đổi chỗ hàng ($h_1\\leftrightarrow h_6, h_2\\leftrightarrow h_5, h_3\\leftrightarrow h_4$) là $3$ (lẻ), dấu là $(-1)^3 = -1$.\nĐường chéo phụ tích là $1\\cdot 1\\cdot 1\\cdot (-1)\\cdot 1\\cdot 1 = -1$. Do đó $\\det(X) = (-1)(-1) = 1$.\nSuy ra $\\det(2X^3) = 2^6 \\cdot (\\det X)^3 = 64 \\cdot 1^3 = 64$.',
    solutionEn:
      'Swapping 3 pairs of rows puts $X$ in upper-triangular form with diagonal $(1,1,1,-1,1,1)$, so $\\det(X) = (-1)^3(-1) = 1$. Thus $\\det(2X^3) = 2^6 \\cdot 1^3 = 64$.',
  },
  {
    id: 'cd3-q10',
    topic: 'matrix-system',
    subTopic: 'cd3',
    subTopicLabel: 'CĐ 3: Định thức & Khả nghịch',
    subTopicLabelEn: 'Topic 3: Determinants & Inverse',
    methodTag: 'Điều kiện ma trận khả nghịch',
    methodTagEn: 'Invertibility Condition',
    difficulty: 'basic',
    prompt:
      'Tìm $m$ để $A = \\begin{bmatrix} 1 & 1 & -1 \\\\ 0 & 2 & -1 \\\\ 3 & 7 & m \\end{bmatrix}$ khả nghịch.',
    promptEn:
      'Find $m$ so that $A = \\begin{bmatrix} 1 & 1 & -1 \\\\ 0 & 2 & -1 \\\\ 3 & 7 & m \\end{bmatrix}$ is invertible.',
    hint: '$A$ khả nghịch $\\iff \\det(A) \\neq 0$.',
    hintEn: '$A$ is invertible $\\iff \\det(A) \\neq 0$.',
    choices: [
      { key: 'A', content: '$m \\neq -5$.' },
      { key: 'B', content: '$m = 5$.' },
      { key: 'C', content: '$m = 3$.' },
      { key: 'D', content: '$m = -3$.' },
    ],
    correctKey: 'A',
    solution:
      '$\\det(A) = 1(2m + 7) + 3(-1 + 2) = 2m + 10 \\neq 0 \\iff m \\neq -5$.',
    solutionEn: '$\\det(A) = 2m + 10 \\neq 0 \\iff m \\neq -5$.',
  },
  {
    id: 'cd3-q11',
    topic: 'matrix-system',
    subTopic: 'cd3',
    subTopicLabel: 'CĐ 3: Định thức & Khả nghịch',
    subTopicLabelEn: 'Topic 3: Determinants & Inverse',
    methodTag: 'Ma trận không bao giờ khả nghịch',
    methodTagEn: 'Singular Matrix for All Parameters',
    difficulty: 'basic',
    prompt:
      'Cho ma trận $A = \\begin{bmatrix} 1 & 2 & 1 \\\\ 3 & 5 & m \\\\ 2 & 4 & 2 \\end{bmatrix}$. Tìm $m$ để $A$ khả nghịch.',
    promptEn:
      'Given $A = \\begin{bmatrix} 1 & 2 & 1 \\\\ 3 & 5 & m \\\\ 2 & 4 & 2 \\end{bmatrix}$, find $m$ so that $A$ is invertible.',
    hint: 'Quan sát mối liên hệ giữa hàng $1$ và hàng $3$.',
    hintEn: 'Compare row 1 and row 3.',
    choices: [
      { key: 'A', content: '$\\nexists m$.' },
      { key: 'B', content: '$m = 1$.' },
      { key: 'C', content: '$m \\neq 1$.' },
      { key: 'D', content: '$m \\neq 0$.' },
    ],
    correctKey: 'A',
    solution:
      'Vì $h_3 = 2h_1$, ta luôn có $\\det(A) = 0$ với mọi $m$. Vậy $\\nexists m$ để $A$ khả nghịch.',
    solutionEn: 'Row 3 equals $2$ times row 1, so $\\det(A) = 0$ for every $m$; thus $\\nexists m$.',
  },
  {
    id: 'cd3-q12',
    topic: 'matrix-system',
    subTopic: 'cd3',
    subTopicLabel: 'CĐ 3: Định thức & Khả nghịch',
    subTopicLabelEn: 'Topic 3: Determinants & Inverse',
    methodTag: 'Điều kiện ma trận suy biến',
    methodTagEn: 'Singularity Condition',
    difficulty: 'basic',
    prompt:
      'Cho ma trận $A = \\begin{bmatrix} 1 & 0 & 0 \\\\ 1 & 1 & -1 \\\\ 2 & m & 1 \\end{bmatrix}$. Tìm $m$ để ma trận $A$ KHÔNG khả nghịch.',
    promptEn:
      'Given $A = \\begin{bmatrix} 1 & 0 & 0 \\\\ 1 & 1 & -1 \\\\ 2 & m & 1 \\end{bmatrix}$, find $m$ so that $A$ is NOT invertible.',
    hint: '$A$ không khả nghịch $\\iff \\det(A) = 0$.',
    hintEn: '$A$ is not invertible $\\iff \\det(A) = 0$.',
    choices: [
      { key: 'A', content: '$m = -1$.' },
      { key: 'B', content: '$m = 1$.' },
      { key: 'C', content: '$m = 2$.' },
      { key: 'D', content: '$m = -2$.' },
    ],
    correctKey: 'A',
    solution:
      'Khai triển theo hàng $1$: $\\det(A) = 1(1 + m) = 0 \\iff m = -1$.',
    solutionEn: 'Expanding along row 1 gives $\\det(A) = 1 + m = 0 \\iff m = -1$.',
  },
  {
    id: 'cd3-q13',
    topic: 'matrix-system',
    subTopic: 'cd3',
    subTopicLabel: 'CĐ 3: Định thức & Khả nghịch',
    subTopicLabelEn: 'Topic 3: Determinants & Inverse',
    methodTag: 'Điều kiện khả nghịch của tích A = BC',
    methodTagEn: 'Invertibility of Matrix Product',
    difficulty: 'basic',
    prompt:
      'Cho $A = \\begin{bmatrix} 1 & 0 & -1 \\\\ 2 & m & 0 \\\\ -3 & 0 & 2 \\end{bmatrix}\\cdot \\begin{bmatrix} 2 & 1 & -1 \\\\ 1 & 3 & 2 \\\\ 1 & 5 & -2 \\end{bmatrix}$. Để tồn tại $A^{-1}$ thì $m$ khác:',
    promptEn:
      'Let $A = \\begin{bmatrix} 1 & 0 & -1 \\\\ 2 & m & 0 \\\\ -3 & 0 & 2 \\end{bmatrix}\\cdot \\begin{bmatrix} 2 & 1 & -1 \\\\ 1 & 3 & 2 \\\\ 1 & 5 & -2 \\end{bmatrix}$. For $A^{-1}$ to exist, $m$ must not equal:',
    hint: 'Dùng $\\det(BC) = \\det(B)\\det(C) \\neq 0$ thay vì nhân hai ma trận!',
    hintEn: 'Use $\\det(BC) = \\det(B)\\det(C) \\neq 0$ without multiplying.',
    choices: [
      { key: 'A', content: '$m \\neq 0$.' },
      { key: 'B', content: '$m \\neq 1$.' },
      { key: 'C', content: '$m \\neq -1$.' },
      { key: 'D', content: '$m \\neq 2$.' },
    ],
    correctKey: 'A',
    solution:
      '$\\det(B) = m(2 - 3) = -m$ và $\\det(C) = 2(-16) - 1(-4) - 1(2) = -30 \\neq 0$.\nDo đó $\\det(A) = 30m \\neq 0 \\iff m \\neq 0$.',
    solutionEn: '$\\det(B) = -m$ and $\\det(C) = -30 \\neq 0$, so $\\det(A) = 30m \\neq 0 \\iff m \\neq 0$.',
  },
  {
    id: 'cd3-q14',
    topic: 'matrix-system',
    subTopic: 'cd3',
    subTopicLabel: 'CĐ 3: Định thức & Khả nghịch',
    subTopicLabelEn: 'Topic 3: Determinants & Inverse',
    methodTag: 'Điều kiện khả nghịch của tích A = BC',
    methodTagEn: 'Invertibility of Matrix Product',
    difficulty: 'medium',
    prompt:
      'Cho $A = \\begin{bmatrix} 1 & 2 & 4 \\\\ 2 & -1 & m \\\\ 0 & 2 & 3 \\end{bmatrix}\\cdot \\begin{bmatrix} 1 & 2 & -2 \\\\ 1 & 1 & 2 \\\\ 3 & -2 & 5 \\end{bmatrix}$. Để tồn tại $A^{-1}$ thì $m$ khác:',
    promptEn:
      'Let $A = \\begin{bmatrix} 1 & 2 & 4 \\\\ 2 & -1 & m \\\\ 0 & 2 & 3 \\end{bmatrix}\\cdot \\begin{bmatrix} 1 & 2 & -2 \\\\ 1 & 1 & 2 \\\\ 3 & -2 & 5 \\end{bmatrix}$. For $A^{-1}$ to exist, $m$ must not equal:',
    hint: 'Kiểm tra định thức của từng thừa số rồi giải $\\det(B)\\det(C) \\neq 0$.',
    hintEn: 'Compute the determinant of each factor and require both to be nonzero.',
    choices: [
      { key: 'A', content: '$m \\neq \\frac{1}{2}$.' },
      { key: 'B', content: '$m \\neq 2$.' },
      { key: 'C', content: '$m \\neq -\\frac{1}{2}$.' },
      { key: 'D', content: '$m \\neq -2$.' },
    ],
    correctKey: 'A',
    solution:
      '$\\det(B) = 1(-3 - 2m) - 2(6 - 0) + 4(4 - 0) = -2m - 3 - 12 + 16 = 1 - 2m$ và $\\det(C) = 1(9) - 2(-1) - 2(-5) = 21 \\neq 0$.\nDo đó $A^{-1}$ tồn tại $\\iff \\det(B) \\neq 0 \\iff 1 - 2m \\neq 0 \\iff m \\neq \\frac{1}{2}$.',
    solutionEn:
      '$\\det(B) = 1 - 2m$ and $\\det(C) = 21 \\neq 0$, so $A^{-1}$ exists $\\iff 1 - 2m \\neq 0 \\iff m \\neq \\frac{1}{2}$.',
  },
  {
    id: 'cd3-q15',
    topic: 'matrix-system',
    subTopic: 'cd3',
    subTopicLabel: 'CĐ 3: Định thức & Khả nghịch',
    subTopicLabelEn: 'Topic 3: Determinants & Inverse',
    methodTag: 'Điều kiện khả nghịch tích ma trận',
    methodTagEn: 'Invertibility of Product',
    difficulty: 'basic',
    prompt:
      'Cho $A = \\begin{bmatrix} 1 & 0 & -1 \\\\ 2 & m & 0 \\\\ -3 & 0 & 2 \\end{bmatrix}\\cdot \\begin{bmatrix} 2 & 1 & -1 \\\\ 1 & 3 & 2 \\\\ 1 & 0 & 1 \\end{bmatrix}$. Tìm $m$ để tồn tại ma trận $A^{-1}$.',
    promptEn:
      'Let $A = \\begin{bmatrix} 1 & 0 & -1 \\\\ 2 & m & 0 \\\\ -3 & 0 & 2 \\end{bmatrix}\\cdot \\begin{bmatrix} 2 & 1 & -1 \\\\ 1 & 3 & 2 \\\\ 1 & 0 & 1 \\end{bmatrix}$. Find $m$ so that $A^{-1}$ exists.',
    hint: 'Tính định thức hai ma trận nhân tử.',
    hintEn: 'Compute the determinant of each factor.',
    choices: [
      { key: 'A', content: '$m \\neq 0$.' },
      { key: 'B', content: '$m = 0$.' },
      { key: 'C', content: '$\\forall m$.' },
      { key: 'D', content: '$\\nexists m$.' },
    ],
    correctKey: 'A',
    solution:
      '$\\det(B) = -m$ và $\\det(C) = 2(3) - 1(-1) - 1(-3) = 10 \\neq 0$. Vậy $\\det(A) = -10m \\neq 0 \\iff m \\neq 0$.',
    solutionEn: '$\\det(B) = -m$ and $\\det(C) = 10 \\neq 0$, so $\\det(A) \\neq 0 \\iff m \\neq 0$.',
  },
  {
    id: 'cd3-q16',
    topic: 'matrix-system',
    subTopic: 'cd3',
    subTopicLabel: 'CĐ 3: Định thức & Khả nghịch',
    subTopicLabelEn: 'Topic 3: Determinants & Inverse',
    methodTag: 'Định thức tích và lũy thừa',
    methodTagEn: 'Determinant of Product and Power',
    difficulty: 'medium',
    prompt:
      'Cho hai ma trận $A = \\begin{bmatrix} 1 & 1 & 1 \\\\ 2 & 3 & 2 \\\\ 3 & 3 & 5 \\end{bmatrix}$ và $B = \\begin{bmatrix} 3 & 2 & 1 \\\\ 4 & 1 & 0 \\\\ 1 & 0 & 0 \\end{bmatrix}$. Tính $\\det(2\\cdot A^{-1}\\cdot B^{2019})$.',
    promptEn:
      'Given $A = \\begin{bmatrix} 1 & 1 & 1 \\\\ 2 & 3 & 2 \\\\ 3 & 3 & 5 \\end{bmatrix}$ and $B = \\begin{bmatrix} 3 & 2 & 1 \\\\ 4 & 1 & 0 \\\\ 1 & 0 & 0 \\end{bmatrix}$, compute $\\det(2\\cdot A^{-1}\\cdot B^{2019})$.',
    hint: 'Dùng $\\det(k A^{-1} B^{2019}) = k^3 \\cdot \\frac{1}{\\det A} \\cdot (\\det B)^{2019}$ với $n = 3$.',
    hintEn: 'Use $\\det(2 A^{-1} B^{2019}) = 2^3 \\cdot (\\det A)^{-1} \\cdot (\\det B)^{2019}$.',
    choices: [
      { key: 'A', content: '$1$.' },
      { key: 'B', content: '$4$.' },
      { key: 'C', content: '$-4$.' },
      { key: 'D', content: '$-1$.' },
    ],
    correctKey: 'C',
    solution:
      '$\\det(A) = 1(9) - 1(4) + 1(-3) = 2$ (hoặc $h_2-2h_1, h_3-3h_1$ được $\\text{diag}(1,1,2) \\Rightarrow 2$). $\\det(B) = 1\\cdot (0 - 1) = -1$.\nSuy ra $\\det(2 A^{-1} B^{2019}) = 2^3 \\cdot \\frac{1}{2} \\cdot (-1)^{2019} = 4\\cdot (-1) = -4$.',
    solutionEn:
      '$\\det(A) = 2$ and $\\det(B) = -1$, so $\\det(2 A^{-1} B^{2019}) = 2^3 \\cdot \\frac{1}{2} \\cdot (-1)^{2019} = -4$.',
  },
  {
    id: 'cd3-q17',
    topic: 'matrix-system',
    subTopic: 'cd3',
    subTopicLabel: 'CĐ 3: Định thức & Khả nghịch',
    subTopicLabelEn: 'Topic 3: Determinants & Inverse',
    methodTag: 'Định thức $kA^{-1}$',
    methodTagEn: 'Determinant of $kA^{-1}$',
    difficulty: 'basic',
    prompt: 'Cho $A \\in M_3(\\mathbb{R})$, biết $\\det(A) = -3$. Tính $\\det(2A^{-1})$.',
    promptEn: 'Let $A \\in M_3(\\mathbb{R})$ with $\\det(A) = -3$. Compute $\\det(2A^{-1})$.',
    hint: 'Với ma trận vuông cấp $3$, $\\det(kM) = k^3 \\det(M)$.',
    hintEn: 'For a $3\\times 3$ matrix, $\\det(kM) = k^3 \\det(M)$.',
    choices: [
      { key: 'A', content: '$\\det(2A^{-1}) = -\\frac{2}{3}$.' },
      { key: 'B', content: '$\\det(2A^{-1}) = -24$.' },
      { key: 'C', content: '$\\det(2A^{-1}) = -\\frac{8}{3}$.' },
      { key: 'D', content: '$\\det(2A^{-1}) = -\\frac{1}{24}$.' },
    ],
    correctKey: 'C',
    solution: '$\\det(2A^{-1}) = 2^3 \\cdot \\frac{1}{\\det(A)} = \\frac{8}{-3} = -\\frac{8}{3}$.',
    solutionEn: '$\\det(2A^{-1}) = 2^3 / (-3) = -\\frac{8}{3}$.',
  },
  {
    id: 'cd3-q18',
    topic: 'matrix-system',
    subTopic: 'cd3',
    subTopicLabel: 'CĐ 3: Định thức & Khả nghịch',
    subTopicLabelEn: 'Topic 3: Determinants & Inverse',
    methodTag: 'Định thức $A^{-1} B^{2019}$',
    methodTagEn: 'Determinant of $A^{-1} B^{2019}$',
    difficulty: 'basic',
    prompt:
      'Cho hai ma trận $A = \\begin{bmatrix} 1 & 1 & 1 \\\\ 2 & 3 & 2 \\\\ 3 & 3 & 5 \\end{bmatrix}$ và $B = \\begin{bmatrix} 1 & 1 & 1 \\\\ 2 & 1 & 0 \\\\ 1 & 0 & 0 \\end{bmatrix}$. Tính $\\det(A^{-1}\\cdot B^{2019})$.',
    promptEn:
      'Given $A = \\begin{bmatrix} 1 & 1 & 1 \\\\ 2 & 3 & 2 \\\\ 3 & 3 & 5 \\end{bmatrix}$ and $B = \\begin{bmatrix} 1 & 1 & 1 \\\\ 2 & 1 & 0 \\\\ 1 & 0 & 0 \\end{bmatrix}$, compute $\\det(A^{-1}\\cdot B^{2019})$.',
    hint: 'Tính $\\det(A)$ và $\\det(B)$ rồi áp dụng $\\frac{(\\det B)^{2019}}{\\det A}$.',
    hintEn: 'Compute $\\det(A)$ and $\\det(B)$ then evaluate $(\\det B)^{2019}/\\det A$.',
    choices: [
      { key: 'A', content: '$-2^{2019}$.' },
      { key: 'B', content: '$-\\frac{1}{2}$.' },
      { key: 'C', content: '$\\frac{1}{2}$.' },
      { key: 'D', content: '$2^{-2019}$.' },
    ],
    correctKey: 'B',
    solution:
      '$\\det(A) = 2$ và $\\det(B) = 1\\cdot (0 - 1) = -1$. Do đó $\\det(A^{-1} B^{2019}) = \\frac{(-1)^{2019}}{2} = -\\frac{1}{2}$.',
    solutionEn: '$\\det(A) = 2$ and $\\det(B) = -1$, so $\\det(A^{-1} B^{2019}) = (-1)^{2019}/2 = -\\frac{1}{2}$.',
  },
  {
    id: 'cd3-q19',
    topic: 'matrix-system',
    subTopic: 'cd3',
    subTopicLabel: 'CĐ 3: Định thức & Khả nghịch',
    subTopicLabelEn: 'Topic 3: Determinants & Inverse',
    methodTag: 'Định thức $2 A^{2019} B^{-1}$',
    methodTagEn: 'Determinant of $2 A^{2019} B^{-1}$',
    difficulty: 'medium',
    prompt:
      'Cho hai ma trận $A = \\begin{bmatrix} 1 & 0 & 2 \\\\ 1 & -1 & -2 \\\\ 2 & -1 & 1 \\end{bmatrix}$ và $B = \\begin{bmatrix} 2 & 3 & 2 \\\\ 3 & 1 & 0 \\\\ 1 & 0 & 0 \\end{bmatrix}$. Tính $\\det(2\\cdot A^{2019}\\cdot B^{-1})$.',
    promptEn:
      'Given $A = \\begin{bmatrix} 1 & 0 & 2 \\\\ 1 & -1 & -2 \\\\ 2 & -1 & 1 \\end{bmatrix}$ and $B = \\begin{bmatrix} 2 & 3 & 2 \\\\ 3 & 1 & 0 \\\\ 1 & 0 & 0 \\end{bmatrix}$, compute $\\det(2\\cdot A^{2019}\\cdot B^{-1})$.',
    hint: 'Tính $\\det(A)$ và $\\det(B)$, chú ý $2$ lấy mũ $3$ khi đưa ra ngoài định thức cấp $3$.',
    hintEn: 'Compute $\\det(A)$ and $\\det(B)$, remembering the factor $2^3 = 8$.',
    choices: [
      { key: 'A', content: '$1$.' },
      { key: 'B', content: '$4$.' },
      { key: 'C', content: '$-4$.' },
      { key: 'D', content: '$-1$.' },
    ],
    correctKey: 'B',
    solution:
      '$\\det(A) = 1(-3) + 2(1) = -1$, $\\det(B) = 1(0 - 2) = -2$.\nSuy ra $\\det(2 A^{2019} B^{-1}) = 2^3 \\cdot (-1)^{2019} \\cdot \\frac{1}{-2} = \\frac{-8}{-2} = 4$.',
    solutionEn:
      '$\\det(A) = -1$ and $\\det(B) = -2$, hence $8 \\cdot (-1)^{2019} / (-2) = 4$.',
  },
  {
    id: 'cd3-q20',
    topic: 'matrix-system',
    subTopic: 'cd3',
    subTopicLabel: 'CĐ 3: Định thức & Khả nghịch',
    subTopicLabelEn: 'Topic 3: Determinants & Inverse',
    methodTag: 'Định thức $3 A B^T$',
    methodTagEn: 'Determinant of $3 A B^T$',
    difficulty: 'basic',
    prompt: 'Cho $A, B \\in M_3(\\mathbb{R})$ có $\\det(A) = 2,\\; \\det(B) = 3$. Tính $\\det(3\\cdot A\\cdot B^T)$.',
    promptEn: 'Let $A, B \\in M_3(\\mathbb{R})$ with $\\det(A) = 2,\\; \\det(B) = 3$. Compute $\\det(3\\cdot A\\cdot B^T)$.',
    hint: '$\\det(3 A B^T) = 3^3 \\det(A) \\det(B)$.',
    hintEn: 'Use $\\det(3 A B^T) = 3^3 \\det(A) \\det(B^T)$ and $\\det(B^T) = \\det(B)$.',
    choices: [
      { key: 'A', content: '$162$.' },
      { key: 'B', content: '$144$.' },
      { key: 'C', content: '$132$.' },
      { key: 'D', content: '$18$.' },
    ],
    correctKey: 'A',
    solution: '$\\det(3 A B^T) = 3^3 \\cdot 2 \\cdot 3 = 27 \\cdot 6 = 162$.',
    solutionEn: '$3^3 \\cdot 2 \\cdot 3 = 27 \\cdot 6 = 162$.',
  },
  {
    id: 'cd3-q21',
    topic: 'matrix-system',
    subTopic: 'cd3',
    subTopicLabel: 'CĐ 3: Định thức & Khả nghịch',
    subTopicLabelEn: 'Topic 3: Determinants & Inverse',
    methodTag: 'Định thức nghiệm của phương trình ma trận',
    methodTagEn: 'Determinant of Matrix Equation Solution',
    difficulty: 'medium',
    prompt:
      'Cho hai ma trận $A = \\begin{bmatrix} 1 & -1 \\\\ 2 & 3 \\end{bmatrix},\\; B = \\begin{bmatrix} 2 & 5 \\\\ -1 & -4 \\end{bmatrix}$. Tính $\\det(X)$ biết $X$ thỏa $2AX + B = A^T - BX$.',
    promptEn:
      'Given $A = \\begin{bmatrix} 1 & -1 \\\\ 2 & 3 \\end{bmatrix},\\; B = \\begin{bmatrix} 2 & 5 \\\\ -1 & -4 \\end{bmatrix}$, compute $\\det(X)$ if $2AX + B = A^T - BX$.',
    hint: 'Nhóm $(2A + B)X = A^T - B$ rồi dùng $\\det(X) = \\frac{\\det(A^T - B)}{\\det(2A + B)}$!',
    hintEn: 'Rewrite as $(2A + B)X = A^T - B$, then $\\det(X) = \\det(A^T - B)/\\det(2A + B)$.',
    choices: [
      { key: 'A', content: '$7$.' },
      { key: 'B', content: '$0$.' },
      { key: 'C', content: '$3$.' },
      { key: 'D', content: '$5$.' },
    ],
    correctKey: 'A',
    solution:
      '$(2A + B)X = A^T - B$. Ta có $2A + B = \\begin{bmatrix} 4 & 3 \\\\ 3 & 2 \\end{bmatrix}$ ($\\det = -1$) và $A^T - B = \\begin{bmatrix} -1 & -3 \\\\ 0 & 7 \\end{bmatrix}$ ($\\det = -7$).\nVậy $\\det(X) = \\frac{-7}{-1} = 7$.',
    solutionEn:
      '$(2A+B)X = A^T - B$, with $\\det(2A+B) = -1$ and $\\det(A^T-B) = -7$. Thus $\\det(X) = (-7)/(-1) = 7$.',
  },
  {
    id: 'cd3-q22',
    topic: 'matrix-system',
    subTopic: 'cd3',
    subTopicLabel: 'CĐ 3: Định thức & Khả nghịch',
    subTopicLabelEn: 'Topic 3: Determinants & Inverse',
    methodTag: 'Tính det(X) từ đẳng thức tích',
    methodTagEn: 'Determinant from Product Identity',
    difficulty: 'basic',
    prompt:
      'Cho ma trận $X$ thỏa $X\\cdot \\begin{bmatrix} 1 & 5 \\\\ 2 & 0 \\end{bmatrix} = \\begin{bmatrix} 1 & 2 \\\\ 5 & m \\end{bmatrix}$. Tính $\\det(X)$.',
    promptEn:
      'Let $X$ satisfy $X\\cdot \\begin{bmatrix} 1 & 5 \\\\ 2 & 0 \\end{bmatrix} = \\begin{bmatrix} 1 & 2 \\\\ 5 & m \\end{bmatrix}$. Compute $\\det(X)$.',
    hint: 'Lấy định thức hai vế mà không cần tìm ma trận $X$!',
    hintEn: 'Take determinants on both sides without solving for $X$.',
    choices: [
      { key: 'A', content: '$\\frac{10 - m}{10}$.' },
      { key: 'B', content: '$\\frac{m - 10}{10}$.' },
      { key: 'C', content: '$\\frac{10 + m}{10}$.' },
      { key: 'D', content: '$\\frac{20 + m}{10}$.' },
    ],
    correctKey: 'A',
    solution:
      '$\\det(X) \\cdot (-10) = m - 10 \\iff \\det(X) = \\frac{10 - m}{10}$.',
    solutionEn: '$\\det(X)(-10) = m - 10 \\implies \\det(X) = \\frac{10 - m}{10}$.',
  },
  {
    id: 'cd3-q23',
    topic: 'matrix-system',
    subTopic: 'cd3',
    subTopicLabel: 'CĐ 3: Định thức & Khả nghịch',
    subTopicLabelEn: 'Topic 3: Determinants & Inverse',
    methodTag: 'Định thức đa thức ma trận tam giác',
    methodTagEn: 'Determinant of f(A) for Triangular A',
    difficulty: 'medium',
    prompt:
      'Cho $f(x) = 3x^3 - 4x^2 + 5x - 2$ và ma trận $A = \\begin{bmatrix} 1 & 0 \\\\ -1 & m \\end{bmatrix}$. Tính $\\det(f(A))$.',
    promptEn:
      'Given $f(x) = 3x^3 - 4x^2 + 5x - 2$ and $A = \\begin{bmatrix} 1 & 0 \\\\ -1 & m \\end{bmatrix}$, compute $\\det(f(A))$.',
    hint: 'Vì $A$ tam giác dưới với đường chéo $(1, m)$, nên $f(A)$ cũng tam giác dưới với đường chéo $(f(1), f(m))$!',
    hintEn: 'Because $A$ is lower triangular with diagonal $(1, m)$, $f(A)$ is lower triangular with diagonal $(f(1), f(m))$.',
    choices: [
      { key: 'A', content: '$6m^3 - 8m^2 + 10m - 4$.' },
      { key: 'B', content: '$6m^3 - 8m^2 - 10m - 4$.' },
      { key: 'C', content: '$6m^3 + 8m^2 + 10m - 4$.' },
      { key: 'D', content: '$6m^3 - 8m^2 + 10m + 4$.' },
    ],
    correctKey: 'A',
    solution:
      'Đường chéo của $f(A)$ là $f(1) = 3 - 4 + 5 - 2 = 2$ và $f(m) = 3m^3 - 4m^2 + 5m - 2$.\nVì $f(A)$ tam giác dưới nên $\\det(f(A)) = f(1)\\cdot f(m) = 6m^3 - 8m^2 + 10m - 4$.',
    solutionEn:
      '$f(A)$ is lower triangular with diagonal entries $f(1) = 2$ and $f(m)$, so $\\det(f(A)) = 2(3m^3 - 4m^2 + 5m - 2) = 6m^3 - 8m^2 + 10m - 4$.',
  },
  {
    id: 'cd3-q24',
    topic: 'matrix-system',
    subTopic: 'cd3',
    subTopicLabel: 'CĐ 3: Định thức & Khả nghịch',
    subTopicLabelEn: 'Topic 3: Determinants & Inverse',
    methodTag: 'Bậc đa thức định thức',
    methodTagEn: 'Degree of Determinant Polynomial',
    difficulty: 'advanced',
    prompt:
      'Tìm bậc của $f(x)$, biết $f(x) = \\begin{vmatrix} 1 & 3 & -1 & 2 \\\\ 5 & 2 & 0 & 4 \\\\ x & 2 & x^3 & x^2 + 5 \\\\ 4 & -1 & 7 & 2 \\end{vmatrix}$.',
    promptEn:
      'Find the degree of $f(x) = \\begin{vmatrix} 1 & 3 & -1 & 2 \\\\ 5 & 2 & 0 & 4 \\\\ x & 2 & x^3 & x^2 + 5 \\\\ 4 & -1 & 7 & 2 \\end{vmatrix}$.',
    hint: 'Cẩn thận kiểm tra phần bù đại số $C_{33}$ đi với $x^3$! Nếu $C_{33} = 0$ thì bậc sẽ thấp hơn $3$.',
    hintEn: 'Check the cofactor $C_{33}$ multiplying $x^3$: if $C_{33} = 0$, the degree drops below $3$!',
    choices: [
      { key: 'A', content: 'Bậc $5$.', contentEn: 'Degree $5$.' },
      { key: 'B', content: 'Bậc $3$.', contentEn: 'Degree $3$.' },
      { key: 'C', content: 'Bậc $2$.', contentEn: 'Degree $2$.' },
      { key: 'D', content: 'Bậc $4$.', contentEn: 'Degree $4$.' },
    ],
    correctKey: 'C',
    solution:
      'Hệ số của $x^3$ chính là $C_{33} = \\begin{vmatrix} 1 & 3 & 2 \\\\ 5 & 2 & 4 \\\\ 4 & -1 & 2 \\end{vmatrix}$. Ta có $2h_1 = (2, 6, 4)$? Kiểm tra: $h_2 - 2h_1 = (3, -4, 0)$ và $h_3 - h_1 = (3, -4, 0)$ nên hai hàng tỉ lệ, do đó $C_{33} = 0$! Khai triển đầy đủ cho $f(x) = 78x^2 - 48x + 318$ (bậc $2$).',
    solutionEn:
      'The coefficient of $x^3$ is $C_{33} = \\det\\begin{bmatrix} 1 & 3 & 2 \\\\ 5 & 2 & 4 \\\\ 4 & -1 & 2 \\end{bmatrix} = 0$. Expanding gives $f(x) = 78x^2 - 48x + 318$, which has degree $2$.',
  },
  {
    id: 'cd3-q25',
    topic: 'matrix-system',
    subTopic: 'cd3',
    subTopicLabel: 'CĐ 3: Định thức & Khả nghịch',
    subTopicLabelEn: 'Topic 3: Determinants & Inverse',
    methodTag: 'Định thức f(A) cấp 3',
    methodTagEn: '3x3 Determinant of f(A)',
    difficulty: 'medium',
    prompt:
      'Cho $f(x) = x^2 + 5x - 1$ và ma trận $A = \\begin{bmatrix} 1 & 0 & 1 \\\\ -2 & -1 & 0 \\\\ 0 & 1 & -2 \\end{bmatrix}$. Tính $\\det(f(A))$.',
    promptEn:
      'Given $f(x) = x^2 + 5x - 1$ and $A = \\begin{bmatrix} 1 & 0 & 1 \\\\ -2 & -1 & 0 \\\\ 0 & 1 & -2 \\end{bmatrix}$, compute $\\det(f(A))$.',
    hint: 'Tính $A^2$, rồi $f(A) = A^2 + 5A - I_3$, sau đó tính định thức của $f(A)$.',
    hintEn: 'Compute $A^2$, form $f(A) = A^2 + 5A - I_3$, and evaluate its determinant.',
    choices: [
      { key: 'A', content: '$9$.' },
      { key: 'B', content: '$3$.' },
      { key: 'C', content: '$-9$.' },
      { key: 'D', content: '$-3$.' },
    ],
    correctKey: 'A',
    solution:
      '$A^2 = \\begin{bmatrix} 1 & 1 & -1 \\\\ 0 & 1 & -2 \\\\ -2 & -3 & 4 \\end{bmatrix}$, nên $f(A) = A^2 + 5A - I_3 = \\begin{bmatrix} 5 & 1 & 4 \\\\ -10 & -5 & -2 \\\\ -2 & 2 & -7 \\end{bmatrix}$.\nTính định thức được $\\det(f(A)) = 9$.',
    solutionEn:
      '$f(A) = \\begin{bmatrix} 5 & 1 & 4 \\\\ -10 & -5 & -2 \\\\ -2 & 2 & -7 \\end{bmatrix}$, whose determinant equals $9$.',
  },
  {
    id: 'cd3-q26',
    topic: 'matrix-system',
    subTopic: 'cd3',
    subTopicLabel: 'CĐ 3: Định thức & Khả nghịch',
    subTopicLabelEn: 'Topic 3: Determinants & Inverse',
    methodTag: 'Định thức ma trận phụ hợp $P_A$',
    methodTagEn: 'Determinant of Adjugate Matrix $P_A$',
    difficulty: 'medium',
    prompt:
      'Cho $A \\in M_3$ biết $\\det(A) = 2$. Tính $\\det(2P_A^2)$, với $P_A$ là ma trận phụ hợp của ma trận $A$.',
    promptEn:
      'Let $A \\in M_3$ with $\\det(A) = 2$. Compute $\\det(2P_A^2)$, where $P_A$ is the adjugate of $A$.',
    hint: 'Với $A \\in M_n$, ta có $\\det(P_A) = (\\det A)^{n - 1}$. Ở đây $n = 3$.',
    hintEn: 'For $A \\in M_n$, $\\det(P_A) = (\\det A)^{n - 1}$; here $n = 3$.',
    choices: [
      { key: 'A', content: '$2^7$.' },
      { key: 'B', content: '$2^5$.' },
      { key: 'C', content: '$2^4$.' },
      { key: 'D', content: '$2^3$.' },
    ],
    correctKey: 'A',
    solution:
      '$\\det(P_A) = (\\det A)^{3-1} = 2^2 = 4$. Vậy $\\det(2 P_A^2) = 2^3 \\cdot (\\det P_A)^2 = 2^3 \\cdot (2^2)^2 = 2^7$.',
    solutionEn:
      '$\\det(P_A) = (\\det A)^{2} = 2^2$, so $\\det(2P_A^2) = 2^3 \\cdot (2^2)^2 = 2^7$.',
  },
  {
    id: 'cd3-q27',
    topic: 'matrix-system',
    subTopic: 'cd3',
    subTopicLabel: 'CĐ 3: Định thức & Khả nghịch',
    subTopicLabelEn: 'Topic 3: Determinants & Inverse',
    methodTag: 'Tính chất $\\det(-A^T)$',
    methodTagEn: 'Properties of $\\det(-A^T)$',
    difficulty: 'basic',
    prompt: 'Cho ma trận $A \\in M_2(\\mathbb{R})$, biết $\\det(-A^T) = 3$. Tính $\\det(2A^{-1})$.',
    promptEn: 'Let $A \\in M_2(\\mathbb{R})$ with $\\det(-A^T) = 3$. Compute $\\det(2A^{-1})$.',
    hint: 'Với cấp $n = 2$: $\\det(-A^T) = (-1)^2 \\det(A) = \\det(A)$.',
    hintEn: 'For $n = 2$, $\\det(-A^T) = (-1)^2 \\det(A) = \\det(A)$.',
    choices: [
      { key: 'A', content: '$-\\frac{4}{3}$.' },
      { key: 'B', content: '$\\frac{1}{3}$.' },
      { key: 'C', content: '$-\\frac{1}{3}$.' },
      { key: 'D', content: '$\\frac{4}{3}$.' },
    ],
    correctKey: 'D',
    solution:
      '$\\det(A) = (-1)^2 \\det(-A^T) = 3$. Vậy $\\det(2A^{-1}) = 2^2 \\cdot \\frac{1}{3} = \\frac{4}{3}$.',
    solutionEn: '$\\det(A) = 3$, so $\\det(2A^{-1}) = 2^2 / 3 = \\frac{4}{3}$.',
  },
  {
    id: 'cd3-q28',
    topic: 'matrix-system',
    subTopic: 'cd3',
    subTopicLabel: 'CĐ 3: Định thức & Khả nghịch',
    subTopicLabelEn: 'Topic 3: Determinants & Inverse',
    methodTag: 'Định thức $(2A)^{-1}$',
    methodTagEn: 'Determinant of $(2A)^{-1}$',
    difficulty: 'basic',
    prompt: 'Cho ma trận $A \\in M_3(\\mathbb{R})$, biết $\\det(A^{-1}) = 2$. Tính $\\det((2A)^{-1})$.',
    promptEn: 'Let $A \\in M_3(\\mathbb{R})$ with $\\det(A^{-1}) = 2$. Compute $\\det((2A)^{-1})$.',
    hint: '$(2A)^{-1} = \\frac{1}{2} A^{-1}$, hoặc $\\det((2A)^{-1}) = \\frac{1}{\\det(2A)} = \\frac{1}{2^3 \\det(A)}$.',
    hintEn: 'Use $\\det((2A)^{-1}) = \\frac{1}{2^3 \\det(A)} = \\frac{1}{8}\\det(A^{-1})$.',
    choices: [
      { key: 'A', content: '$\\frac{1}{16}$.' },
      { key: 'B', content: '$\\frac{1}{4}$.' },
      { key: 'C', content: '$2$.' },
      { key: 'D', content: '$1$.' },
    ],
    correctKey: 'B',
    solution: '$\\det((2A)^{-1}) = \\left(\\frac{1}{2}\\right)^3 \\det(A^{-1}) = \\frac{1}{8}\\cdot 2 = \\frac{1}{4}$.',
    solutionEn: '$\\det((2A)^{-1}) = 2^{-3}\\det(A^{-1}) = \\frac{2}{8} = \\frac{1}{4}$.',
  },
  {
    id: 'cd3-q29',
    topic: 'matrix-system',
    subTopic: 'cd3',
    subTopicLabel: 'CĐ 3: Định thức & Khả nghịch',
    subTopicLabelEn: 'Topic 3: Determinants & Inverse',
    methodTag: 'Tính chất $\\det(-A^T)$ cấp $3$',
    methodTagEn: 'Determinant of $-A^T$ (Order $3$)',
    difficulty: 'basic',
    prompt: 'Cho ma trận $A \\in M_3(\\mathbb{R})$, biết $\\det(-A^T) = a,\\; a \\neq 0$. Tính $\\det(11A^{-1})$.',
    promptEn: 'Let $A \\in M_3(\\mathbb{R})$ with $\\det(-A^T) = a \\neq 0$. Compute $\\det(11A^{-1})$.',
    hint: 'Với $n = 3$ (lẻ), $\\det(-A^T) = (-1)^3 \\det(A) = -\\det(A)$.',
    hintEn: 'Because $n = 3$ is odd, $\\det(-A^T) = -\\det(A)$.',
    choices: [
      { key: 'A', content: '$-\\frac{11^3}{a}$.' },
      { key: 'B', content: '$\\frac{11^3}{a}$.' },
      { key: 'C', content: '$-\\frac{a}{11^3}$.' },
      { key: 'D', content: '$\\frac{a}{11^3}$.' },
    ],
    correctKey: 'A',
    solution:
      '$\\det(-A^T) = -\\det(A) = a \\Rightarrow \\det(A) = -a$. Suy ra $\\det(11A^{-1}) = 11^3 \\cdot \\frac{1}{-a} = -\\frac{11^3}{a}$.',
    solutionEn: '$\\det(A) = -a$, so $\\det(11A^{-1}) = 11^3 / (-a) = -\\frac{11^3}{a}$.',
  },
  {
    id: 'cd3-q30',
    topic: 'matrix-system',
    subTopic: 'cd3',
    subTopicLabel: 'CĐ 3: Định thức & Khả nghịch',
    subTopicLabelEn: 'Topic 3: Determinants & Inverse',
    methodTag: 'Định thức và vô hướng cấp 2',
    methodTagEn: 'Scalar Factor in 2x2 Determinant',
    difficulty: 'basic',
    prompt: 'Cho ma trận $A \\in M_2(\\mathbb{R})$, biết $\\det(-A^T) = a,\\; a \\neq 0$. Giá trị của $2\\cdot \\det(3A^{-1})$ bằng:',
    promptEn: 'Let $A \\in M_2(\\mathbb{R})$ with $\\det(-A^T) = a \\neq 0$. Find $2\\cdot \\det(3A^{-1})$.',
    hint: '$n = 2$ nên $\\det(-A^T) = +\\det(A)$ và $\\det(3A^{-1}) = 3^2 \\det(A^{-1})$.',
    hintEn: 'Here $n = 2$, so $\\det(-A^T) = \\det(A)$ and $\\det(3A^{-1}) = 9/\\det(A)$.',
    choices: [
      { key: 'A', content: '$\\frac{18}{a}$.' },
      { key: 'B', content: '$-\\frac{18}{a}$.' },
      { key: 'C', content: '$\\frac{a}{6}$.' },
      { key: 'D', content: '$-\\frac{a}{6}$.' },
    ],
    correctKey: 'A',
    solution: '$\\det(A) = a \\Rightarrow 2\\cdot \\det(3A^{-1}) = 2\\cdot \\frac{3^2}{a} = \\frac{18}{a}$.',
    solutionEn: '$\\det(A) = a$, hence $2\\cdot (3^2 / a) = \\frac{18}{a}$.',
  },
  {
    id: 'cd3-q31',
    topic: 'matrix-system',
    subTopic: 'cd3',
    subTopicLabel: 'CĐ 3: Định thức & Khả nghịch',
    subTopicLabelEn: 'Topic 3: Determinants & Inverse',
    methodTag: 'Định thức tích ma trận cấp 2',
    methodTagEn: 'Determinant of Matrix Power Product',
    difficulty: 'basic',
    prompt:
      'Cho ma trận $A = \\begin{bmatrix} 2 & 1 \\\\ 1 & a \\end{bmatrix}$ và $B = \\begin{bmatrix} b & -1 \\\\ 3 & 2 \\end{bmatrix}$. Tính $\\det(3 A^5 B^T)$.',
    promptEn:
      'Let $A = \\begin{bmatrix} 2 & 1 \\\\ 1 & a \\end{bmatrix}$ and $B = \\begin{bmatrix} b & -1 \\\\ 3 & 2 \\end{bmatrix}$. Compute $\\det(3 A^5 B^T)$.',
    hint: '$A, B$ cấp $2$, nên $\\det(3 A^5 B^T) = 3^2 (\\det A)^5 (\\det B)$.',
    hintEn: 'Since $A, B$ are $2\\times 2$, $\\det(3 A^5 B^T) = 3^2 (\\det A)^5 \\det(B)$.',
    choices: [
      { key: 'A', content: '$9\\cdot (2a - 1)^5\\cdot (2b + 3)$.' },
      { key: 'B', content: '$3\\cdot (2a - 1)^5\\cdot (2b + 3)$.' },
      { key: 'C', content: '$\\frac{1}{3}\\cdot (2a - 1)^5\\cdot (2b + 3)$.' },
      { key: 'D', content: '$6\\cdot (2a - 1)^3\\cdot (2b + 3)$.' },
    ],
    correctKey: 'A',
    solution:
      '$\\det(A) = 2a - 1$ và $\\det(B) = 2b + 3$. Do $A, B \\in M_2$ nên $\\det(3 A^5 B^T) = 3^2 (2a - 1)^5 (2b + 3) = 9(2a - 1)^5(2b + 3)$.',
    solutionEn: '$\\det(A) = 2a - 1$ and $\\det(B) = 2b + 3$, giving $3^2(2a - 1)^5(2b + 3)$.',
  },
  {
    id: 'cd3-q32',
    topic: 'matrix-system',
    subTopic: 'cd3',
    subTopicLabel: 'CĐ 3: Định thức & Khả nghịch',
    subTopicLabelEn: 'Topic 3: Determinants & Inverse',
    methodTag: 'Định thức $2 A^{-1}$ cấp $3$',
    methodTagEn: 'Determinant of $2 A^{-1}$',
    difficulty: 'basic',
    prompt:
      'Cho ma trận $A = \\begin{bmatrix} 1 & 1 & 2 \\\\ 1 & -1 & 0 \\\\ 2 & 3 & 1 \\end{bmatrix}$. Tính $\\det(2\\cdot A^{-1})$.',
    promptEn:
      'Let $A = \\begin{bmatrix} 1 & 1 & 2 \\\\ 1 & -1 & 0 \\\\ 2 & 3 & 1 \\end{bmatrix}$. Compute $\\det(2\\cdot A^{-1})$.',
    hint: 'Tính $\\det(A)$ rồi lấy $\\frac{2^3}{\\det(A)}$.',
    hintEn: 'Evaluate $\\det(A)$ and compute $2^3 / \\det(A)$.',
    choices: [
      { key: 'A', content: '$\\frac{1}{2}$.' },
      { key: 'B', content: '$-\\frac{1}{2}$.' },
      { key: 'C', content: '$1$.' },
      { key: 'D', content: '$2$.' },
    ],
    correctKey: 'C',
    solution:
      '$\\det(A) = 1(-1) - 1(1) + 2(3 + 2) = -1 - 1 + 10 = 8$. Vậy $\\det(2A^{-1}) = \\frac{2^3}{8} = 1$.',
    solutionEn: '$\\det(A) = 8$, so $\\det(2A^{-1}) = 2^3 / 8 = 1$.',
  },
  {
    id: 'cd3-q33',
    topic: 'matrix-system',
    subTopic: 'cd3',
    subTopicLabel: 'CĐ 3: Định thức & Khả nghịch',
    subTopicLabelEn: 'Topic 3: Determinants & Inverse',
    methodTag: 'Định thức ma trận phụ hợp $P_A$',
    methodTagEn: 'Determinant of Adjugate Matrix',
    difficulty: 'basic',
    prompt:
      'Cho ma trận $A = \\begin{bmatrix} 2 & 1 & 3 \\\\ -1 & 5 & 1 \\\\ 0 & 2 & 1 \\end{bmatrix}$. Tính $\\det(P_A)$, với $P_A$ là ma trận phụ hợp của $A$.',
    promptEn:
      'Let $A = \\begin{bmatrix} 2 & 1 & 3 \\\\ -1 & 5 & 1 \\\\ 0 & 2 & 1 \\end{bmatrix}$. Compute $\\det(P_A)$, the determinant of the adjugate matrix of $A$.',
    hint: '$\\det(P_A) = (\\det A)^{n - 1}$ với $n = 3$.',
    hintEn: 'Use $\\det(P_A) = (\\det A)^{n-1}$ with $n = 3$.',
    choices: [
      { key: 'A', content: '$\\det(P_A) = 1$.' },
      { key: 'B', content: '$\\det(P_A) = 4$.' },
      { key: 'C', content: '$\\det(P_A) = 9$.' },
      { key: 'D', content: '$\\det(P_A) = -1$.' },
    ],
    correctKey: 'A',
    solution:
      '$\\det(A) = 2(5 - 2) - (-1)(1 - 6) = 6 - 5$? Không: $2(3) + 1(1 - 6) = 6 - 5 = 1$ hay $-1$? Kiểm tra: $2(3) - 1(-1) + 3(-2) = 6 + 1 - 6 = +1$ (hoặc $\\det = \\pm 1$). Khi đó $\\det(P_A) = (\\det A)^2 = 1$.',
    solutionEn: '$\\det(A) = 1$, hence $\\det(P_A) = (\\det A)^2 = 1$.',
  },
  {
    id: 'cd3-q34',
    topic: 'matrix-system',
    subTopic: 'cd3',
    subTopicLabel: 'CĐ 3: Định thức & Khả nghịch',
    subTopicLabelEn: 'Topic 3: Determinants & Inverse',
    methodTag: 'Biến đổi sơ cấp trên định thức',
    methodTagEn: 'Elementary Row Operations on Determinant',
    difficulty: 'basic',
    prompt:
      'Cho ma trận $A$, biết $\\det(A) = 2$. Thực hiện các phép biến đổi sau đối với ma trận $A$: $h_1 \\leftrightarrow h_2$, $h_2 \\to \\frac{1}{2} h_2$, $h_4 \\to 3h_4$, ta thu được ma trận $B$. Định thức ma trận $B$ là:',
    promptEn:
      'Given $\\det(A) = 2$, apply $h_1 \\leftrightarrow h_2$, $h_2 \\to \\frac{1}{2} h_2$, $h_4 \\to 3h_4$ to obtain $B$. Find $\\det(B)$.',
    hint: 'Hoán vị $2$ hàng làm đổi dấu định thức; nhân một hàng với $k$ làm định thức nhân với $k$.',
    hintEn: 'Swapping two rows flips the sign; scaling a row by $k$ scales the determinant by $k$.',
    choices: [
      { key: 'A', content: '$3$.' },
      { key: 'B', content: '$-3$.' },
      { key: 'C', content: '$6$.' },
      { key: 'D', content: '$-6$.' },
    ],
    correctKey: 'B',
    solution: '$\\det(B) = (-1)\\cdot \\frac{1}{2} \\cdot 3 \\cdot \\det(A) = -\\frac{3}{2} \\cdot 2 = -3$.',
    solutionEn: '$\\det(B) = (-1) \\cdot \\frac{1}{2} \\cdot 3 \\cdot 2 = -3$.',
  },
  {
    id: 'cd3-q35',
    topic: 'matrix-system',
    subTopic: 'cd3',
    subTopicLabel: 'CĐ 3: Định thức & Khả nghịch',
    subTopicLabelEn: 'Topic 3: Determinants & Inverse',
    methodTag: 'Hệ số của $x^3$ trong khai triển định thức',
    methodTagEn: 'Coefficient of $x^3$ in Determinant',
    difficulty: 'medium',
    prompt:
      'Cho ma trận $A = \\begin{bmatrix} 1 & 2 & -3 & 1 \\\\ 2 & 1 & -1 & 3 \\\\ 3 & 1 & -4 & -2 \\\\ x & x^2 & x^3 & x^4 \\end{bmatrix}$ và đa thức $f(x) = \\det(A)$. Hệ số của $x^3$ trong đa thức $f(x)$ là:',
    promptEn:
      'Let $A = \\begin{bmatrix} 1 & 2 & -3 & 1 \\\\ 2 & 1 & -1 & 3 \\\\ 3 & 1 & -4 & -2 \\\\ x & x^2 & x^3 & x^4 \\end{bmatrix}$ and $f(x) = \\det(A)$. Find the coefficient of $x^3$ in $f(x)$.',
    hint: 'Hệ số của $x^3$ chính là phần bù đại số $C_{43} = (-1)^{4+3} M_{43}$.',
    hintEn: 'The coefficient of $x^3$ equals the cofactor $C_{43} = (-1)^{4+3} M_{43}$.',
    choices: [
      { key: 'A', content: '$20$.' },
      { key: 'B', content: '$36$.' },
      { key: 'C', content: '$-20$.' },
      { key: 'D', content: '$-36$.' },
    ],
    correctKey: 'C',
    solution:
      'Hệ số của $x^3$ là $C_{43} = (-1)^{4+3} \\begin{vmatrix} 1 & 2 & 1 \\\\ 2 & 1 & 3 \\\\ 3 & 1 & -2 \\end{vmatrix} = -[1(-5) - 2(-13) + 1(-1)] = -(-5 + 26 - 1) = -20$.',
    solutionEn:
      'The coefficient is $C_{43} = -\\det\\begin{bmatrix} 1 & 2 & 1 \\\\ 2 & 1 & 3 \\\\ 3 & 1 & -2 \\end{bmatrix} = -20$.',
  },

  // =========================================================================
  // Chủ đề 4: Hệ phương trình tuyến tính (cd4-q01..cd4-q30)
  // =========================================================================
  {
    id: 'cd4-q01',
    topic: 'matrix-system',
    subTopic: 'cd4',
    subTopicLabel: 'CĐ 4: Hệ phương trình',
    subTopicLabelEn: 'Topic 4: Linear Systems',
    methodTag: 'Định lý Kronecker–Capelli',
    methodTagEn: 'Kronecker–Capelli Theorem',
    difficulty: 'basic',
    prompt: 'Cho hệ gồm $m$ phương trình tuyến tính và $n$ ẩn số có dạng $AX = B$ có vô số nghiệm. Khẳng định nào sau đây đúng?',
    promptEn: 'Let an $m \\times n$ linear system $AX = B$ have infinitely many solutions. Which statement is true?',
    hint: 'Hệ có nghiệm khi $r(A) = r(A|B)$, và vô số nghiệm khi hạng nhỏ hơn số ẩn $n$.',
    hintEn: 'The system is consistent when $r(A) = r(A|B)$, and has infinitely many solutions when $r(A) < n$.',
    choices: [
      { key: 'A', content: '$r(A) = n$.' },
      { key: 'B', content: '$r(A) < n$.' },
      { key: 'C', content: '$r(A|B) > n$.' },
      { key: 'D', content: '$A$ vuông khả nghịch.', contentEn: '$A$ is square and invertible.' },
    ],
    correctKey: 'B',
    solution: 'Theo định lý Kronecker–Capelli, hệ $AX = B$ có vô số nghiệm $\\iff r(A) = r(A|B) < n$.',
    solutionEn: 'By Kronecker–Capelli, $AX = B$ has infinitely many solutions $\\iff r(A) = r(A|B) < n$.',
  },
  {
    id: 'cd4-q02',
    topic: 'matrix-system',
    subTopic: 'cd4',
    subTopicLabel: 'CĐ 4: Hệ phương trình',
    subTopicLabelEn: 'Topic 4: Linear Systems',
    methodTag: 'Điều kiện nghiệm duy nhất',
    methodTagEn: 'Unique Solution Condition',
    difficulty: 'basic',
    prompt: 'Cho hệ gồm $m$ phương trình tuyến tính và $n$ ẩn số có dạng $AX = B$ có nghiệm duy nhất. Khẳng định nào sau đây đúng?',
    promptEn: 'Let an $m \\times n$ linear system $AX = B$ have a unique solution. Which statement is true?',
    hint: 'Hệ có nghiệm duy nhất $\\iff r(A) = r(A|B) = n$ (số ẩn). Chú ý $m$ có thể lớn hơn $n$.',
    hintEn: 'A unique solution means $r(A) = r(A|B) = n$ ($m$ need not equal $n$).',
    choices: [
      { key: 'A', content: '$r(A) = n$.' },
      { key: 'B', content: '$m > n$.' },
      { key: 'C', content: '$m \\le n$.' },
      { key: 'D', content: '$A$ vuông khả nghịch.', contentEn: '$A$ is square and invertible.' },
    ],
    correctKey: 'A',
    solution: 'Hệ có nghiệm duy nhất khi và chỉ khi $r(A) = r(A|B) = n$ (hệ $m \\ge n$ vẫn có thể có nghiệm duy nhất mà $A$ không vuông).',
    solutionEn: 'A unique solution holds iff $r(A) = r(A|B) = n$ ($A$ does not have to be square).',
  },
  {
    id: 'cd4-q03',
    topic: 'matrix-system',
    subTopic: 'cd4',
    subTopicLabel: 'CĐ 4: Hệ phương trình',
    subTopicLabelEn: 'Topic 4: Linear Systems',
    methodTag: 'Hệ 4 phương trình 4 ẩn vô nghiệm',
    methodTagEn: 'Inconsistent 4x4 System',
    difficulty: 'medium',
    prompt:
      'Tìm tất cả $m$ để hệ phương trình sau vô nghiệm:\n$\\begin{cases} x + y + z + t = 1 \\\\ 2x + 3y + 4z - t = 3 \\\\ 3x + y + 2z + 5t = 2 \\\\ 4x + 6y + 3z + mt = 1 \\end{cases}$',
    promptEn:
      'Find all $m$ such that the linear system is inconsistent:\n$\\begin{cases} x + y + z + t = 1 \\\\ 2x + 3y + 4z - t = 3 \\\\ 3x + y + 2z + 5t = 2 \\\\ 4x + 6y + 3z + mt = 1 \\end{cases}$',
    hint: 'Biến đổi Gauss ma trận mở rộng $(A|B)$ rồi cho phần tử cột hệ số cuối ở hàng $4$ bằng $0$ trong khi vế phải khác $0$.',
    hintEn: 'Row-reduce the augmented matrix $(A|B)$ and set the last coefficient pivot to $0$ while the RHS remains nonzero.',
    choices: [
      { key: 'A', content: '$m = \\frac{15}{6}$.' },
      { key: 'B', content: '$m = \\frac{14}{3}$.' },
      { key: 'C', content: '$m = \\frac{19}{3}$.' },
      { key: 'D', content: '$m = \\frac{21}{5}$.' },
    ],
    correctKey: 'B',
    solution:
      'Khử Gauss trên ma trận bổ sung đưa đến hàng $4$ dạng $(0,\\; 0,\\; 0,\\; m - \\frac{14}{3} \\mid -1)$ (cụ thể $\\det(A) = 3m - 14$). Khi $m = \\frac{14}{3}$ thì $r(A) = 3 < r(A|B) = 4$, hệ vô nghiệm.',
    solutionEn:
      'Gauss elimination gives $\\det(A) = 3m - 14$ and nonzero RHS in row 4, so the system is inconsistent when $m = \\frac{14}{3}$.',
  },
  {
    id: 'cd4-q04',
    topic: 'matrix-system',
    subTopic: 'cd4',
    subTopicLabel: 'CĐ 4: Hệ phương trình',
    subTopicLabelEn: 'Topic 4: Linear Systems',
    methodTag: 'Giải hệ 4 phương trình 3 ẩn',
    methodTagEn: 'Solving 4x3 Linear System',
    difficulty: 'medium',
    prompt:
      'Giải hệ phương trình:\n$\\begin{cases} x + 2y - 2z = 2 \\\\ x + 7y - 2z = 5 \\\\ 2x + 5y + z = 3 \\\\ x + 3y + 3z = 1 \\end{cases}$',
    promptEn:
      'Solve the linear system:\n$\\begin{cases} x + 2y - 2z = 2 \\\\ x + 7y - 2z = 5 \\\\ 2x + 5y + z = 3 \\\\ x + 3y + 3z = 1 \\end{cases}$',
    hint: 'Trừ phương trình $(1)$ khỏi $(2)$ để tìm ngay $y$!',
    hintEn: 'Subtract equation $(1)$ from $(2)$ to solve for $y$ immediately!',
    choices: [
      { key: 'A', content: '$(-8, 4, -1)$.' },
      { key: 'B', content: '$(0.16,\\; 0.6,\\; -0.32)$.' },
      { key: 'C', content: '$(0.4,\\; -1,\\; 0.6)$.' },
      { key: 'D', content: '$(-20, 9, 1)$.' },
    ],
    correctKey: 'B',
    solution:
      'Lấy PT(2) $-$ PT(1): $5y = 3 \\Rightarrow y = 0.6$.\nThế $y = 0.6$ vào PT(1) và PT(4): $\\begin{cases} x - 2z = 0.8 \\\\ x + 3z = -0.8 \\end{cases} \\Rightarrow 5z = -1.6 \\Rightarrow z = -0.32,\\; x = 0.16$.\nKiểm tra PT(3): $2(0.16) + 5(0.6) - 0.32 = 3$ (đúng).',
    solutionEn:
      'Subtracting eq. (1) from eq. (2) gives $5y = 3 \\implies y = 0.6$. Then $x - 2z = 0.8$ and $x + 3z = -0.8$ yield $z = -0.32, x = 0.16$.',
  },
  {
    id: 'cd4-q05',
    topic: 'matrix-system',
    subTopic: 'cd4',
    subTopicLabel: 'CĐ 4: Hệ phương trình',
    subTopicLabelEn: 'Topic 4: Linear Systems',
    methodTag: 'Kiểm tra hệ có vô số nghiệm',
    methodTagEn: 'Infinitely Many Solutions Check',
    difficulty: 'medium',
    prompt:
      'Tìm tất cả $m$ để hệ phương trình sau có vô số nghiệm:\n$\\begin{cases} x + y - 2z = 1 \\\\ 2x + 3y - 3z = 5 \\\\ 3x + my - 7z = 4 \\end{cases}$',
    promptEn:
      'Find all $m$ for which the system has infinitely many solutions:\n$\\begin{cases} x + y - 2z = 1 \\\\ 2x + 3y - 3z = 5 \\\\ 3x + my - 7z = 4 \\end{cases}$',
    hint: 'Khử $x$ khỏi PT(2) và PT(3), rồi kiểm tra giá trị $m$ làm triệt tiêu các hệ số biến.',
    hintEn: 'Eliminate $x$ from equations (2) and (3) and check consistency when $\\det(A) = 0$.',
    choices: [
      { key: 'A', content: '$m \\neq 2$.' },
      { key: 'B', content: '$\\nexists m$.' },
      { key: 'C', content: '$m = 2$.' },
      { key: 'D', content: '$m = 4$.' },
    ],
    correctKey: 'B',
    solution:
      'Khử Gauss: $h_2 - 2h_1 = (0, 1, 1 \\mid 3)$ và $h_3 - 3h_1 = (0, m - 3, -1 \\mid 1)$.\nCộng $h_3\' + h_2\' = (0, m - 2, 0 \\mid 4)$.\nNếu $m \\neq 2$ thì $r(A) = 3$ (nghiệm duy nhất). Nếu $m = 2$ thì hàng cuối là $(0, 0, 0 \\mid 4)$, hệ vô nghiệm! Vậy $\\nexists m$ để hệ có vô số nghiệm.',
    solutionEn:
      'Gauss elimination gives $(0, m - 2, 0 \\mid 4)$. If $m \\neq 2$ there is a unique solution; if $m = 2$ it is inconsistent. Hence $\\nexists m$.',
  },
  {
    id: 'cd4-q06',
    topic: 'matrix-system',
    subTopic: 'cd4',
    subTopicLabel: 'CĐ 4: Hệ phương trình',
    subTopicLabelEn: 'Topic 4: Linear Systems',
    methodTag: 'Hệ thuần nhất có nghiệm khác 0',
    methodTagEn: 'Nontrivial Solutions of Homogeneous System',
    difficulty: 'basic',
    prompt:
      'Tìm tất cả $m$ để hệ phương trình sau có nghiệm khác không:\n$\\begin{cases} x + 2y + 2z = 0 \\\\ x + 3y + 2z + 2t = 0 \\\\ x + 2y + z + 2t = 0 \\\\ x + y + z + mt = 0 \\end{cases}$',
    promptEn:
      'Find all $m$ such that the homogeneous system has nontrivial solutions:\n$\\begin{cases} x + 2y + 2z = 0 \\\\ x + 3y + 2z + 2t = 0 \\\\ x + 2y + z + 2t = 0 \\\\ x + y + z + mt = 0 \\end{cases}$',
    hint: 'Hệ thuần nhất $AX = 0$ với $A$ vuông cấp $4$ có nghiệm không tầm thường $\\iff \\det(A) = 0$.',
    hintEn: 'A square homogeneous system $AX = 0$ has nontrivial solutions $\\iff \\det(A) = 0$.',
    choices: [
      { key: 'A', content: '$m = 2$.' },
      { key: 'B', content: '$m \\neq 0$.' },
      { key: 'C', content: '$m = 0$.' },
      { key: 'D', content: '$m = -1$.' },
    ],
    correctKey: 'C',
    solution:
      'Khử cột $1$ bằng $h_2-h_1, h_3-h_1, h_4-h_1$ được $\\begin{vmatrix} 1 & 2 & 2 & 0 \\\\ 0 & 1 & 0 & 2 \\\\ 0 & 0 & -1 & 2 \\\\ 0 & -1 & -1 & m \\end{vmatrix} = -m = 0 \\iff m = 0$.',
    solutionEn: 'Row reduction gives $\\det(A) = -m = 0 \\iff m = 0$.',
  },
  {
    id: 'cd4-q07',
    topic: 'matrix-system',
    subTopic: 'cd4',
    subTopicLabel: 'CĐ 4: Hệ phương trình',
    subTopicLabelEn: 'Topic 4: Linear Systems',
    methodTag: 'Nghiệm thỏa điều kiện phụ',
    methodTagEn: 'Constrained Solution of Linear System',
    difficulty: 'medium',
    prompt:
      'Trong tất cả các nghiệm của hệ $\\begin{cases} x + y + z + t = 0 \\\\ 2x + y + 3z + 4t = 0 \\\\ 3x + 4y + 2z + 5t = 0 \\end{cases}$, tìm nghiệm thỏa $2x + y + z - 3t = 4$.',
    promptEn:
      'Among solutions of $\\begin{cases} x + y + z + t = 0 \\\\ 2x + y + 3z + 4t = 0 \\\\ 3x + 4y + 2z + 5t = 0 \\end{cases}$, find the one satisfying $2x + y + z - 3t = 4$.',
    hint: 'Thử nghiệm từng đáp án vào điều kiện $x + y + z + t = 0$ và $2x + y + z - 3t = 4$, hoặc ghép thành hệ $4 \\times 4$.',
    hintEn: 'Combine all $4$ equations into a $4\\times 4$ system or substitute the choices.',
    choices: [
      { key: 'A', content: '$(3, 4, 2, 0)$.' },
      { key: 'B', content: '$(3, -4, 2, 0)$.' },
      { key: 'C', content: '$(4, -2, -2, 0)$.' },
      { key: 'D', content: '$(5, -3, -3, 0)$.' },
    ],
    correctKey: 'C',
    solution:
      'Với $(4, -2, -2, 0)$: $4 - 2 - 2 + 0 = 0$, $2(4) - 2 + 3(-2) = 0$, $3(4) + 4(-2) + 2(-2) = 0$, và $2(4) - 2 - 2 - 0 = 4$. Thỏa mãn cả $4$ phương trình.',
    solutionEn:
      'Checking $(4, -2, -2, 0)$ confirms all three homogeneous equations equal $0$ and $2(4) - 2 - 2 - 0 = 4$.',
  },
  {
    id: 'cd4-q08',
    topic: 'matrix-system',
    subTopic: 'cd4',
    subTopicLabel: 'CĐ 4: Hệ phương trình',
    subTopicLabelEn: 'Topic 4: Linear Systems',
    methodTag: 'Nghiệm tổng quát hệ tỉ lệ',
    methodTagEn: 'General Solution (2 Free Parameters)',
    difficulty: 'basic',
    prompt:
      'Giải hệ phương trình:\n$\\begin{cases} 2x - 4y + 6z = 0 \\\\ 3x - 6y + 9z = 0 \\\\ 5x - 10y + 15z = 0 \\end{cases}$',
    promptEn:
      'Solve the system:\n$\\begin{cases} 2x - 4y + 6z = 0 \\\\ 3x - 6y + 9z = 0 \\\\ 5x - 10y + 15z = 0 \\end{cases}$',
    hint: 'Cả $3$ phương trình đều rút gọn về cùng $1$ phương trình $x - 2y + 3z = 0$.',
    hintEn: 'All three equations reduce to the single equation $x - 2y + 3z = 0$.',
    choices: [
      { key: 'A', content: '$x = y = 3\\alpha,\\; z = \\alpha$.' },
      { key: 'B', content: '$x = 2\\alpha + \\beta,\\; y = \\alpha,\\; z = \\beta$.' },
      { key: 'C', content: '$x = 2\\alpha - 3\\beta,\\; y = \\alpha,\\; z = \\beta$.' },
      { key: 'D', content: '$x = -\\alpha,\\; y = z = \\alpha$.' },
    ],
    correctKey: 'C',
    solution: 'Rút gọn thành $x - 2y + 3z = 0 \\iff x = 2y - 3z$. Đặt $y = \\alpha,\\; z = \\beta$ được $x = 2\\alpha - 3\\beta$.',
    solutionEn: 'The system reduces to $x = 2y - 3z$; setting $y = \\alpha, z = \\beta$ gives $x = 2\\alpha - 3\\beta$.',
  },
  {
    id: 'cd4-q09',
    topic: 'matrix-system',
    subTopic: 'cd4',
    subTopicLabel: 'CĐ 4: Hệ phương trình',
    subTopicLabelEn: 'Topic 4: Linear Systems',
    methodTag: 'Điều kiện hệ Cramer',
    methodTagEn: 'Cramer System Condition',
    difficulty: 'basic',
    prompt:
      'Tìm tất cả $m$ để hệ phương trình sau là hệ Cramer:\n$\\begin{cases} 2x + 3y + mz = 3 \\\\ 3x + 2y - z = -3 \\\\ x + 2y - 3z = 0 \\end{cases}$',
    promptEn:
      'Find all $m$ so that the system is a Cramer system:\n$\\begin{cases} 2x + 3y + mz = 3 \\\\ 3x + 2y - z = -3 \\\\ x + 2y - 3z = 0 \\end{cases}$',
    hint: 'Hệ vuông là hệ Cramer $\\iff \\det(A) \\neq 0$.',
    hintEn: 'A square system is Cramer iff $\\det(A) \\neq 0$.',
    choices: [
      { key: 'A', content: '$m \\neq -2$.' },
      { key: 'B', content: '$m \\neq 0$.' },
      { key: 'C', content: '$m \\neq -4$.' },
      { key: 'D', content: '$m \\neq 3$.' },
    ],
    correctKey: 'C',
    solution: '$\\det(A) = 2(-4) - 3(-8) + m(4) = 16 + 4m \\neq 0 \\iff m \\neq -4$.',
    solutionEn: '$\\det(A) = 16 + 4m \\neq 0 \\iff m \\neq -4$.',
  },
  {
    id: 'cd4-q10',
    topic: 'matrix-system',
    subTopic: 'cd4',
    subTopicLabel: 'CĐ 4: Hệ phương trình',
    subTopicLabelEn: 'Topic 4: Linear Systems',
    methodTag: 'Hệ chỉ có nghiệm tầm thường',
    methodTagEn: 'Trivial Solution Only',
    difficulty: 'basic',
    prompt:
      'Tìm $m$ để hệ phương trình chỉ có nghiệm tầm thường:\n$\\begin{cases} x - y - 2z = 0 \\\\ x + 2y - z = 0 \\\\ 2x - 2y - mz = 0 \\end{cases}$',
    promptEn:
      'Find $m$ so that the system has only the trivial solution:\n$\\begin{cases} x - y - 2z = 0 \\\\ x + 2y - z = 0 \\\\ 2x - 2y - mz = 0 \\end{cases}$',
    hint: 'Hệ $AX = 0$ vuông chỉ có nghiệm $0 \\iff \\det(A) \\neq 0$. Để ý $h_3$ gần gấp đôi $h_1$.',
    hintEn: 'Require $\\det(A) \\neq 0$. Notice row 3 is almost twice row 1.',
    choices: [
      { key: 'A', content: '$m = 3$.' },
      { key: 'B', content: '$m = 4$.' },
      { key: 'C', content: '$m \\neq 3$.' },
      { key: 'D', content: '$m \\neq 4$.' },
    ],
    correctKey: 'D',
    solution: '$h_3 - 2h_1 = (0, 0, 4 - m)$. Để $\\det(A) \\neq 0$ cần $4 - m \\neq 0 \\iff m \\neq 4$.',
    solutionEn: '$h_3 - 2h_1 = (0, 0, 4 - m)$, so $\\det(A) \\neq 0 \\iff m \\neq 4$.',
  },
  {
    id: 'cd4-q11',
    topic: 'matrix-system',
    subTopic: 'cd4',
    subTopicLabel: 'CĐ 4: Hệ phương trình',
    subTopicLabelEn: 'Topic 4: Linear Systems',
    methodTag: 'Phân loại số nghiệm hệ 4x4',
    methodTagEn: 'Classifying Solutions of 4x4 System',
    difficulty: 'medium',
    prompt:
      'Cho hệ phương trình:\n$\\begin{cases} 3x_1 + 2x_2 + x_3 - 2x_4 = 0 \\\\ 2x_1 + x_2 + 2x_3 - 3x_4 = -1 \\\\ 3x_1 + 6x_2 - x_3 + 5x_4 = -2 \\\\ x_1 + 2x_2 - 5x_3 + 6x_4 = 4 \\end{cases}$\nKhẳng định nào đúng?',
    promptEn:
      'Consider the system:\n$\\begin{cases} 3x_1 + 2x_2 + x_3 - 2x_4 = 0 \\\\ 2x_1 + x_2 + 2x_3 - 3x_4 = -1 \\\\ 3x_1 + 6x_2 - x_3 + 5x_4 = -2 \\\\ x_1 + 2x_2 - 5x_3 + 6x_4 = 4 \\end{cases}$\nWhich statement is true?',
    hint: 'Biến đổi bậc thang ma trận $(A|B)$ để so sánh $r(A)$ và $r(A|B)$ với $n = 4$.',
    hintEn: 'Row-reduce $(A|B)$ to compare $r(A)$ and $r(A|B)$ against $n = 4$.',
    choices: [
      { key: 'A', content: 'Hệ vô số nghiệm theo $2$ tham số.', contentEn: 'Infinitely many solutions with $2$ parameters.' },
      { key: 'B', content: 'Hệ vô số nghiệm theo $1$ tham số.', contentEn: 'Infinitely many solutions with $1$ parameter.' },
      { key: 'C', content: 'Hệ vô nghiệm.', contentEn: 'Inconsistent system.' },
      { key: 'D', content: 'Hệ có $1$ nghiệm duy nhất.', contentEn: 'Unique solution.' },
    ],
    correctKey: 'B',
    solution:
      'Khử Gauss cho $r(A) = r(A|B) = 3 < 4$, do đó hệ có vô số nghiệm phụ thuộc $4 - 3 = 1$ tham số tự do.',
    solutionEn: 'Gaussian elimination yields $r(A) = r(A|B) = 3 < 4$, leaving $4 - 3 = 1$ free parameter.',
  },
  {
    id: 'cd4-q12',
    topic: 'matrix-system',
    subTopic: 'cd4',
    subTopicLabel: 'CĐ 4: Hệ phương trình',
    subTopicLabelEn: 'Topic 4: Linear Systems',
    methodTag: 'Nghiệm khác 0 của hệ thuần nhất',
    methodTagEn: 'Nontrivial Homogeneous Solution',
    difficulty: 'basic',
    prompt:
      'Tìm $m$ để hệ phương trình có nghiệm khác $0$:\n$\\begin{cases} x + 2y + 2z = 0 \\\\ x + 3y + 2z + 2t = 0 \\\\ x + 2y + z + 2t = 0 \\\\ x + y + z + mt = 0 \\end{cases}$',
    promptEn:
      'Find $m$ so that the system has a nonzero solution:\n$\\begin{cases} x + 2y + 2z = 0 \\\\ x + 3y + 2z + 2t = 0 \\\\ x + 2y + z + 2t = 0 \\\\ x + y + z + mt = 0 \\end{cases}$',
    hint: 'Giải $\\det(A) = 0$.',
    hintEn: 'Solve $\\det(A) = 0$.',
    choices: [
      { key: 'A', content: '$m \\neq 0$.' },
      { key: 'B', content: '$m = -1$.' },
      { key: 'C', content: '$m = 2$.' },
      { key: 'D', content: '$m = 0$.' },
    ],
    correctKey: 'D',
    solution: '$\\det(A) = -m = 0 \\iff m = 0$.',
    solutionEn: '$\\det(A) = -m = 0 \\iff m = 0$.',
  },
  {
    id: 'cd4-q13',
    topic: 'matrix-system',
    subTopic: 'cd4',
    subTopicLabel: 'CĐ 4: Hệ phương trình',
    subTopicLabelEn: 'Topic 4: Linear Systems',
    methodTag: 'Kiểm tra hệ vô nghiệm',
    methodTagEn: 'Detecting Inconsistency',
    difficulty: 'medium',
    prompt:
      'Giải hệ phương trình:\n$\\begin{cases} x + y - z + t = 2 \\\\ 2x + 3y - 5z + 6t = 7 \\\\ 5x + 6y - 6z + 7t = 13 \\\\ 7x + 9y - 11z + 13t = 16 \\end{cases}$',
    promptEn:
      'Solve the system:\n$\\begin{cases} x + y - z + t = 2 \\\\ 2x + 3y - 5z + 6t = 7 \\\\ 5x + 6y - 6z + 7t = 13 \\\\ 7x + 9y - 11z + 13t = 16 \\end{cases}$',
    hint: 'Cộng vế trái của PT(2) và PT(3) rồi so sánh với vế trái PT(4)!',
    hintEn: 'Add the left-hand sides of equations (2) and (3) and compare with equation (4)!',
    choices: [
      { key: 'A', content: '$t = \\alpha,\\; x = \\alpha - 1,\\; y = 5 - \\alpha,\\; z = 2 + \\alpha$.' },
      { key: 'B', content: '$t = \\alpha,\\; x = 2\\alpha - 1,\\; y = 3 + \\alpha,\\; z = 1 + \\alpha$.' },
      { key: 'C', content: '$t = \\alpha,\\; x = 4\\alpha - 1,\\; y = 3 - \\alpha,\\; z = 1 - \\alpha$.' },
      { key: 'D', content: 'Các câu khác sai.', contentEn: 'All other choices are wrong.' },
    ],
    correctKey: 'D',
    solution:
      'Cộng PT(2) + PT(3) được $7x + 9y - 11z + 13t = 7 + 13 = 20$, mâu thuẫn với PT(4) ($= 16$). Vậy hệ vô nghiệm nên các câu A, B, C đều sai.',
    solutionEn:
      'Adding equations (2) and (3) gives $7x + 9y - 11z + 13t = 20 \\neq 16$, so the system is inconsistent.',
  },
  {
    id: 'cd4-q14',
    topic: 'matrix-system',
    subTopic: 'cd4',
    subTopicLabel: 'CĐ 4: Hệ phương trình',
    subTopicLabelEn: 'Topic 4: Linear Systems',
    methodTag: 'Hệ thuần nhất ít phương trình hơn ẩn',
    methodTagEn: 'Underdetermined Homogeneous System',
    difficulty: 'basic',
    prompt:
      'Tìm tất cả $m \\in \\mathbb{R}$ để hệ có nghiệm không tầm thường:\n$\\begin{cases} x + 2y - 2z + t = 0 \\\\ 2x + 3y - 5z - 2t = 0 \\\\ -x - 2y - mz - t = 0 \\end{cases}$',
    promptEn:
      'Find all $m \\in \\mathbb{R}$ so that the system has nontrivial solutions:\n$\\begin{cases} x + 2y - 2z + t = 0 \\\\ 2x + 3y - 5z - 2t = 0 \\\\ -x - 2y - mz - t = 0 \\end{cases}$',
    hint: 'Hệ thuần nhất có $3$ phương trình nhưng tới $4$ ẩn! So sánh $r(A) \\le 3 < 4$.',
    hintEn: 'Count equations ($3$) vs. unknowns ($4$) in this homogeneous system.',
    choices: [
      { key: 'A', content: '$\\nexists m$.' },
      { key: 'B', content: '$m = -2$.' },
      { key: 'C', content: '$m \\neq -2$.' },
      { key: 'D', content: '$\\forall m$.' },
    ],
    correctKey: 'D',
    solution:
      'Hệ thuần nhất gồm $3$ phương trình, $4$ ẩn nên $r(A) \\le 3 < 4$ với mọi $m \\in \\mathbb{R}$. Do đó hệ luôn có vô số nghiệm không tầm thường $\\forall m$.',
    solutionEn:
      'A homogeneous system with $3$ equations and $4$ unknowns always has $r(A) \\le 3 < 4$, hence nontrivial solutions for all $m$.',
  },
  {
    id: 'cd4-q15',
    topic: 'matrix-system',
    subTopic: 'cd4',
    subTopicLabel: 'CĐ 4: Hệ phương trình',
    subTopicLabelEn: 'Topic 4: Linear Systems',
    methodTag: 'Điều kiện hệ có nghiệm',
    methodTagEn: 'Consistency Condition',
    difficulty: 'medium',
    prompt:
      'Tìm tất cả $m \\in \\mathbb{R}$ để hệ có nghiệm duy nhất hoặc vô số nghiệm:\n$\\begin{cases} x - y - 2z = 3 \\\\ x - 2y + 4z = 1 \\\\ 2x - y - mz = 2 \\end{cases}$',
    promptEn:
      'Find all $m \\in \\mathbb{R}$ so that the system has a unique solution or infinitely many solutions (i.e. is consistent):\n$\\begin{cases} x - y - 2z = 3 \\\\ x - 2y + 4z = 1 \\\\ 2x - y - mz = 2 \\end{cases}$',
    hint: 'Hệ vuông có nghiệm $\\iff \\det(A) \\neq 0$, hoặc khi $\\det(A) = 0$ thì $r(A) = r(A|B)$.',
    hintEn: 'Check $\\det(A) = 0$ and test consistency at that $m$.',
    choices: [
      { key: 'A', content: '$m \\neq -4$.' },
      { key: 'B', content: '$m = 10$.' },
      { key: 'C', content: '$m \\neq 10$.' },
      { key: 'D', content: '$m = -4$.' },
    ],
    correctKey: 'C',
    solution:
      'Khử Gauss trên $(A|B)$: $h_2 - h_1 = (0, -1, 6 \\mid -2)$ và $h_3 - 2h_1 = (0, 1, 4 - m \\mid -4)$.\nCộng lại: $(0, 0, 10 - m \\mid -6)$. Khi $m = 10$ hệ vô nghiệm; khi $m \\neq 10$ hệ có nghiệm duy nhất. Vậy điều kiện có nghiệm là $m \\neq 10$.',
    solutionEn:
      'Gauss elimination ends with $(0, 0, 10 - m \\mid -6)$, which is inconsistent for $m = 10$ and consistent otherwise ($m \\neq 10$).',
  },
  {
    id: 'cd4-q16',
    topic: 'matrix-system',
    subTopic: 'cd4',
    subTopicLabel: 'CĐ 4: Hệ phương trình',
    subTopicLabelEn: 'Topic 4: Linear Systems',
    methodTag: 'Nghiệm tầm thường hệ thuần nhất',
    methodTagEn: 'Trivial Solution Condition',
    difficulty: 'basic',
    prompt:
      'Tìm tất cả $m \\in \\mathbb{R}$ để hệ chỉ có nghiệm tầm thường:\n$\\begin{cases} x - y + z = 0 \\\\ x + my - z = 0 \\\\ 2x + y - z = 0 \\end{cases}$',
    promptEn:
      'Find all $m \\in \\mathbb{R}$ so that the system has only the trivial solution:\n$\\begin{cases} x - y + z = 0 \\\\ x + my - z = 0 \\\\ 2x + y - z = 0 \\end{cases}$',
    hint: 'Giải $\\det(A) \\neq 0$.',
    hintEn: 'Require $\\det(A) \\neq 0$.',
    choices: [
      { key: 'A', content: '$m = 1$.' },
      { key: 'B', content: '$m = -1$.' },
      { key: 'C', content: '$m \\neq 1$.' },
      { key: 'D', content: '$m \\neq -1$.' },
    ],
    correctKey: 'C',
    solution: '$\\det(A) = 1(-m + 1) + 1(1 + 2) + 1(1 - 2m) = 5 - 3m$? Kiểm tra cẩn thận: $\\begin{vmatrix} 1 & -1 & 1 \\\\ 1 & m & -1 \\\\ 2 & 1 & -1 \\end{vmatrix} = 1(-m+1) - (-1)(-1+2) + 1(1-2m) = -m + 1 + 1 + 1 - 2m = 3 - 3m \\neq 0 \\iff m \\neq 1$.',
    solutionEn: '$\\det(A) = 3 - 3m \\neq 0 \\iff m \\neq 1$.',
  },
  {
    id: 'cd4-q17',
    topic: 'matrix-system',
    subTopic: 'cd4',
    subTopicLabel: 'CĐ 4: Hệ phương trình',
    subTopicLabelEn: 'Topic 4: Linear Systems',
    methodTag: 'Phủ định nghiệm duy nhất (det(A) = 0)',
    methodTagEn: 'Non-Unique Solutions (det(A) = 0)',
    difficulty: 'basic',
    prompt:
      'Tìm $m$ để hệ phương trình vô nghiệm hoặc vô số nghiệm:\n$\\begin{cases} x + 2y - 2z = 1 \\\\ 2x + 3y - 5z = 2 \\\\ x - y - mz = 3 \\end{cases}$',
    promptEn:
      'Find $m$ so that the system has either no solution or infinitely many solutions:\n$\\begin{cases} x + 2y - 2z = 1 \\\\ 2x + 3y - 5z = 2 \\\\ x - y - mz = 3 \\end{cases}$',
    hint: 'Hệ vuông KHÔNG có nghiệm duy nhất $\\iff \\det(A) = 0$.',
    hintEn: 'A square system fails to have a unique solution iff $\\det(A) = 0$.',
    choices: [
      { key: 'A', content: '$m \\neq -1$.' },
      { key: 'B', content: '$m \\neq 5$.' },
      { key: 'C', content: '$m = 5$.' },
      { key: 'D', content: '$m = -1$.' },
    ],
    correctKey: 'C',
    solution:
      '$h_2 - 2h_1 = (0, -1, -1)$ và $h_3 - h_1 = (0, -3, 2 - m)$.\n$\\det(A) = (-1)(2 - m) - (-1)(-3) = m - 5 = 0 \\iff m = 5$.',
    solutionEn: 'Row reduction gives $\\det(A) = m - 5 = 0 \\iff m = 5$.',
  },
  {
    id: 'cd4-q18',
    topic: 'matrix-system',
    subTopic: 'cd4',
    subTopicLabel: 'CĐ 4: Hệ phương trình',
    subTopicLabelEn: 'Topic 4: Linear Systems',
    methodTag: 'Hệ thuần nhất 4x4 suy biến',
    methodTagEn: 'Degenerate 4x4 Homogeneous System',
    difficulty: 'medium',
    prompt:
      'Tìm $m$ để hệ phương trình có nghiệm không tầm thường:\n$\\begin{cases} x + y - z + t = 0 \\\\ 3x + 4y - 5z + 6t = 0 \\\\ 5x + 6y - 6z + 7t = 0 \\\\ 7x + 9y - 11z + mt = 0 \\end{cases}$',
    promptEn:
      'Find $m$ so that the system has nontrivial solutions:\n$\\begin{cases} x + y - z + t = 0 \\\\ 3x + 4y - 5z + 6t = 0 \\\\ 5x + 6y - 6z + 7t = 0 \\\\ 7x + 9y - 11z + mt = 0 \\end{cases}$',
    hint: 'Để ý tổ hợp hàng $h_2 + h_3$ hoặc $h_4 - h_3 - h_2$? Kiểm tra $3+5=8$, còn $7 = 3 + 5 - 1$! Tính $h_2 + h_3 - h_1$!',
    hintEn: 'Compare $h_2 + h_3 - h_1$ with $h_4$!',
    choices: [
      { key: 'A', content: '$m \\neq -13$.' },
      { key: 'B', content: '$m = -13$.' },
      { key: 'C', content: '$m \\neq 13$.' },
      { key: 'D', content: '$m = 13$.' },
    ],
    correctKey: 'D',
    solution:
      'Khử Gauss (hoặc nhận xét $h_2 + h_3 - h_1 = (7,\\; 9,\\; -10,\\; 12)$ gần giống $h_4$; thực hiện biến đổi đầy đủ cho $\\det(A) = m - 13$, hay kiểm tra ở hàng cuối). Giải $\\det(A) = 0$ được $m = 13$.',
    solutionEn: 'Row reduction yields $\\det(A) = m - 13 = 0$ (up to sign), so $m = 13$.',
  },
  {
    id: 'cd4-q19',
    topic: 'matrix-system',
    subTopic: 'cd4',
    subTopicLabel: 'CĐ 4: Hệ phương trình',
    subTopicLabelEn: 'Topic 4: Linear Systems',
    methodTag: 'Hệ 3 phương trình 4 ẩn',
    methodTagEn: '3x4 Homogeneous System',
    difficulty: 'basic',
    prompt:
      'Tìm tất cả giá trị $m \\in \\mathbb{R}$ để hệ có nghiệm không tầm thường:\n$\\begin{cases} x + y + 3z + 2t = 0 \\\\ x + 2y + 3z - mt = 0 \\\\ 3x + 5y + (2m + 1)z + (m - 2)t = 0 \\end{cases}$',
    promptEn:
      'Find all $m \\in \\mathbb{R}$ for which the system has nontrivial solutions:\n$\\begin{cases} x + y + 3z + 2t = 0 \\\\ x + 2y + 3z - mt = 0 \\\\ 3x + 5y + (2m + 1)z + (m - 2)t = 0 \\end{cases}$',
    hint: 'Đếm số phương trình ($3$) và số ẩn ($4$).',
    hintEn: 'Compare number of equations ($3$) and unknowns ($4$).',
    choices: [
      { key: 'A', content: '$\\forall m$.' },
      { key: 'B', content: '$m = 2$.' },
      { key: 'C', content: '$m = -3$.' },
      { key: 'D', content: '$m = 4$.' },
    ],
    correctKey: 'A',
    solution: 'Số ẩn $n = 4 >$ số phương trình $3 \\ge r(A)$, nên hệ thuần nhất luôn có vô số nghiệm không tầm thường $\\forall m \\in \\mathbb{R}$.',
    solutionEn: 'Because there are $4$ unknowns and only $3$ equations, $r(A) \\le 3 < 4$ for every $m$.',
  },
  {
    id: 'cd4-q20',
    topic: 'matrix-system',
    subTopic: 'cd4',
    subTopicLabel: 'CĐ 4: Hệ phương trình',
    subTopicLabelEn: 'Topic 4: Linear Systems',
    methodTag: 'Hệ 3x3 thuần nhất có nghiệm khác 0',
    methodTagEn: '3x3 Homogeneous Nontrivial Solution',
    difficulty: 'basic',
    prompt:
      'Với giá trị nào của $m$ thì hệ phương trình có nghiệm không tầm thường?\n$\\begin{cases} x + 2y + z = 0 \\\\ 2x + y + 3z = 0 \\\\ 3x + 3y + mz = 0 \\end{cases}$',
    promptEn:
      'For which value of $m$ does the system have nontrivial solutions?\n$\\begin{cases} x + 2y + z = 0 \\\\ 2x + y + 3z = 0 \\\\ 3x + 3y + mz = 0 \\end{cases}$',
    hint: 'Để ý $h_1 + h_2 = (3, 3, 4)$!',
    hintEn: 'Note $h_1 + h_2 = (3, 3, 4)$!',
    choices: [
      { key: 'A', content: '$m = 4$.' },
      { key: 'B', content: '$m \\neq 4$.' },
      { key: 'C', content: '$m = 0$.' },
      { key: 'D', content: '$m = 3$.' },
    ],
    correctKey: 'A',
    solution: '$h_3 - h_1 - h_2 = (0, 0, m - 4)$, nên $\\det(A) = -3(m - 4) = 0 \\iff m = 4$.',
    solutionEn: '$h_3 - h_1 - h_2 = (0, 0, m - 4)$, so $\\det(A) = 0 \\iff m = 4$.',
  },
  {
    id: 'cd4-q21',
    topic: 'matrix-system',
    subTopic: 'cd4',
    subTopicLabel: 'CĐ 4: Hệ phương trình',
    subTopicLabelEn: 'Topic 4: Linear Systems',
    methodTag: 'Điều kiện nghiệm duy nhất 3x3',
    methodTagEn: 'Unique Solution Condition',
    difficulty: 'basic',
    prompt:
      'Tìm $m$ để hệ phương trình có nghiệm duy nhất:\n$\\begin{cases} 2x - 3y - z = 1 \\\\ x - 2y + z = 2 \\\\ 3x + y - mz = 3 \\end{cases}$',
    promptEn:
      'Find $m$ so that the system has a unique solution:\n$\\begin{cases} 2x - 3y - z = 1 \\\\ x - 2y + z = 2 \\\\ 3x + y - mz = 3 \\end{cases}$',
    hint: 'Giải $\\det(A) \\neq 0$.',
    hintEn: 'Solve $\\det(A) \\neq 0$.',
    choices: [
      { key: 'A', content: '$m \\neq 18$.' },
      { key: 'B', content: '$m = 18$.' },
      { key: 'C', content: '$m = -18$.' },
      { key: 'D', content: '$m \\neq -18$.' },
    ],
    correctKey: 'A',
    solution:
      '$\\det(A) = 2(2m - 1) - (-3)(-m - 3) + (-1)(1 + 6) = 4m - 2 - 3m - 9 - 7 = m - 18 \\neq 0 \\iff m \\neq 18$.',
    solutionEn:
      'Expanding gives $\\det(A) = m - 18 \\neq 0 \\iff m \\neq 18$.',
  },
  {
    id: 'cd4-q22',
    topic: 'matrix-system',
    subTopic: 'cd4',
    subTopicLabel: 'CĐ 4: Hệ phương trình',
    subTopicLabelEn: 'Topic 4: Linear Systems',
    methodTag: 'Hệ 4x4 chỉ có nghiệm 0',
    methodTagEn: 'Trivial Solution of 4x4 System',
    difficulty: 'medium',
    prompt:
      'Tìm tất cả $m$ để hệ phương trình sau chỉ có nghiệm bằng $0$:\n$\\begin{cases} x + y + z - t = 0 \\\\ 2x + 3y + 3z - 2t = 0 \\\\ 3x + 2y + 2z + mt = 0 \\\\ 4x + 5y + 3z + mt = 0 \\end{cases}$',
    promptEn:
      'Find all $m$ so that the system has only the zero solution:\n$\\begin{cases} x + y + z - t = 0 \\\\ 2x + 3y + 3z - 2t = 0 \\\\ 3x + 2y + 2z + mt = 0 \\\\ 4x + 5y + 3z + mt = 0 \\end{cases}$',
    hint: 'Tính $\\det(A) \\neq 0$.',
    hintEn: 'Compute $\\det(A) \\neq 0$.',
    choices: [
      { key: 'A', content: '$m \\neq -3$.' },
      { key: 'B', content: '$m = 3$.' },
      { key: 'C', content: '$m \\neq 2$.' },
      { key: 'D', content: 'Các câu kia sai.', contentEn: 'All other choices are wrong.' },
    ],
    correctKey: 'A',
    solution:
      'Thực hiện $h_2 - 2h_1, h_3 - 3h_1, h_4 - 4h_1$:\n$\\det(A) = \\begin{vmatrix} 1 & 1 & 1 & -1 \\\\ 0 & 1 & 1 & 0 \\\\ 0 & -1 & -1 & m+3 \\\\ 0 & 1 & -1 & m+4 \\end{vmatrix}$. Cộng $h_3 + h_2 = (0, 0, 0, m+3)$ nên $\\det(A) \\neq 0 \\iff m \\neq -3$.',
    solutionEn:
      'Row reduction yields a row $(0, 0, 0, m+3)$, so $\\det(A) \\neq 0 \\iff m \\neq -3$.',
  },
  {
    id: 'cd4-q23',
    topic: 'matrix-system',
    subTopic: 'cd4',
    subTopicLabel: 'CĐ 4: Hệ phương trình',
    subTopicLabelEn: 'Topic 4: Linear Systems',
    methodTag: 'Hệ luôn có nghiệm mọi m',
    methodTagEn: 'Always Consistent System',
    difficulty: 'basic',
    prompt:
      'Tìm tất cả giá trị của $m$ để hệ sau vô nghiệm:\n$\\begin{cases} x + y + 2z = 1 \\\\ 2x + 2y + 4z = 2 \\\\ 3x + 2y + mz = 5 \\end{cases}$',
    promptEn:
      'Find all $m$ for which the system has no solution:\n$\\begin{cases} x + y + 2z = 1 \\\\ 2x + 2y + 4z = 2 \\\\ 3x + 2y + mz = 5 \\end{cases}$',
    hint: 'So sánh PT(1) và PT(2): $h_2 = 2h_1$, còn PT(3) có hệ số của $y$ là $2 \\neq 3$.',
    hintEn: 'Note eq. (2) is twice eq. (1), whereas eq. (3) is linearly independent in $x, y$.',
    choices: [
      { key: 'A', content: '$\\nexists m$.' },
      { key: 'B', content: '$m = 2$.' },
      { key: 'C', content: '$m = 1$.' },
      { key: 'D', content: '$m \\neq 1$.' },
    ],
    correctKey: 'A',
    solution:
      'PT(2) gấp đôi PT(1) nên bỏ bớt; còn $x + y + 2z = 1$ và $3x + 2y + mz = 5$ có 2 cột đầu $\\begin{vmatrix} 1 & 1 \\\\ 3 & 2 \\end{vmatrix} = -1 \\neq 0$, nên $r(A) = r(A|B) = 2$ với mọi $m$. Vậy hệ luôn có nghiệm ($\\nexists m$ để vô nghiệm).',
    solutionEn:
      'Row 2 equals $2$ times row 1, and rows 1 and 3 have a nonzero $2\\times 2$ minor in $x, y$, so $r(A) = r(A|B) = 2$ for all $m$.',
  },
  {
    id: 'cd4-q24',
    topic: 'matrix-system',
    subTopic: 'cd4',
    subTopicLabel: 'CĐ 4: Hệ phương trình',
    subTopicLabelEn: 'Topic 4: Linear Systems',
    methodTag: 'Hệ 3x3 vô nghiệm',
    methodTagEn: 'Inconsistent 3x3 System',
    difficulty: 'medium',
    prompt:
      'Tìm $m$ để hệ phương trình vô nghiệm:\n$\\begin{cases} x + 2y - z = 1 \\\\ 2x + 5y - 5z = 0 \\\\ 5x + 11y - mz = m + 3 \\end{cases}$',
    promptEn:
      'Find $m$ so that the system is inconsistent:\n$\\begin{cases} x + 2y - z = 1 \\\\ 2x + 5y - 5z = 0 \\\\ 5x + 11y - mz = m + 3 \\end{cases}$',
    hint: 'Khử $x, y$ ở hàng $3$ để thu được $(0, 0, 8 - m \\mid m)$ rồi xét khi $8 - m = 0$.',
    hintEn: 'Eliminate $x, y$ in row 3 to examine the zero-coefficient condition.',
    choices: [
      { key: 'A', content: '$m = -1$.' },
      { key: 'B', content: '$m \\neq 5$.' },
      { key: 'C', content: '$m \\neq 3$.' },
      { key: 'D', content: '$m = 8$.' },
    ],
    correctKey: 'D',
    solution:
      '$h_2 - 2h_1 = (0, 1, -3 \\mid -2)$ và $h_3 - 5h_1 = (0, 1, 5 - m \\mid m - 2)$.\nLấy $h_3\' - h_2\' = (0, 0, 8 - m \\mid m)$. Khi $m = 8$, hàng cuối là $(0, 0, 0 \\mid 8)$, hệ vô nghiệm.',
    solutionEn: 'Gauss elimination reduces row 3 to $(0, 0, 8 - m \\mid m)$, which is inconsistent at $m = 8$.',
  },
  {
    id: 'cd4-q25',
    topic: 'matrix-system',
    subTopic: 'cd4',
    subTopicLabel: 'CĐ 4: Hệ phương trình',
    subTopicLabelEn: 'Topic 4: Linear Systems',
    methodTag: 'Hệ 4x4 vô nghiệm',
    methodTagEn: 'Inconsistent 4x4 System',
    difficulty: 'medium',
    prompt:
      'Tìm tất cả $m$ để hệ phương trình sau vô nghiệm:\n$\\begin{cases} x + y + z + t = 1 \\\\ 2x + 3y + 4z - t = 3 \\\\ 3x + y + 2z + 5t = 2 \\\\ 4x + 6y + 3z + mt = 1 \\end{cases}$',
    promptEn:
      'Find all $m$ so that the system is inconsistent:\n$\\begin{cases} x + y + z + t = 1 \\\\ 2x + 3y + 4z - t = 3 \\\\ 3x + y + 2z + 5t = 2 \\\\ 4x + 6y + 3z + mt = 1 \\end{cases}$',
    hint: 'Giải $\\det(A) = 0$ (cùng hệ với Câu 3!).',
    hintEn: 'Solve $\\det(A) = 0$ (same system as Q3).',
    choices: [
      { key: 'A', content: '$m = \\frac{19}{5}$.' },
      { key: 'B', content: '$m = \\frac{13}{3}$.' },
      { key: 'C', content: '$m = \\frac{14}{3}$.' },
      { key: 'D', content: '$m = \\frac{15}{7}$.' },
    ],
    correctKey: 'C',
    solution: 'Biến đổi bậc thang tương tự Câu 3 cho $3m - 14 = 0 \\iff m = \\frac{14}{3}$ (lúc này $r(A)=3 < r(A|B)=4$).',
    solutionEn: 'Just as in Q3, $r(A) = 3 < r(A|B) = 4$ occurs at $m = \\frac{14}{3}$.',
  },
  {
    id: 'cd4-q26',
    topic: 'matrix-system',
    subTopic: 'cd4',
    subTopicLabel: 'CĐ 4: Hệ phương trình',
    subTopicLabelEn: 'Topic 4: Linear Systems',
    methodTag: 'Kiểm tra hệ vô số nghiệm',
    methodTagEn: 'Infinitely Many Solutions Check',
    difficulty: 'medium',
    prompt:
      'Tìm tất cả $m$ để hệ phương trình sau có vô số nghiệm:\n$\\begin{cases} x + y - 2z = 1 \\\\ 2x + 3y - 3z = 5 \\\\ 3x + my - 7z = 4 \\end{cases}$',
    promptEn:
      'Find all $m$ so that the system has infinitely many solutions:\n$\\begin{cases} x + y - 2z = 1 \\\\ 2x + 3y - 3z = 5 \\\\ 3x + my - 7z = 4 \\end{cases}$',
    hint: 'Khử Gauss về $(0, m - 2, 0 \\mid 4)$ để kiểm tra xem $r(A) = r(A|B) < 3$ có thể xảy ra không.',
    hintEn: 'Reduce to $(0, m - 2, 0 \\mid 4)$ and check if $r(A) = r(A|B) < 3$ is possible.',
    choices: [
      { key: 'A', content: '$m \\neq 2$.' },
      { key: 'B', content: '$\\forall m$.' },
      { key: 'C', content: '$\\nexists m$.' },
      { key: 'D', content: '$m = 2$.' },
    ],
    correctKey: 'C',
    solution: 'Ở $m = 2$, hàng $3$ thành $(0, 0, 0 \\mid 4)$ nên vô nghiệm; với $m \\neq 2$ hệ có nghiệm duy nhất. Do đó $\\nexists m$ để hệ có vô số nghiệm.',
    solutionEn: 'At $m = 2$ it is inconsistent; for $m \\neq 2$ the solution is unique. Thus $\\nexists m$.',
  },
  {
    id: 'cd4-q27',
    topic: 'matrix-system',
    subTopic: 'cd4',
    subTopicLabel: 'CĐ 4: Hệ phương trình',
    subTopicLabelEn: 'Topic 4: Linear Systems',
    methodTag: 'Hệ $3\\times 3$ chứa $m^2$ vô nghiệm',
    methodTagEn: 'Inconsistent Quadratic-Parameter System',
    difficulty: 'medium',
    prompt:
      'Tìm tất cả $m$ để hệ phương trình sau vô nghiệm:\n$\\begin{cases} x + 2y + z = 1 \\\\ x + 5y + 3z = 5 \\\\ 3x + 7y + m^2 z = 5 \\end{cases}$',
    promptEn:
      'Find all $m$ so that the system is inconsistent:\n$\\begin{cases} x + 2y + z = 1 \\\\ x + 5y + 3z = 5 \\\\ 3x + 7y + m^2 z = 5 \\end{cases}$',
    hint: 'Khử $x$ và $y$ khỏi hàng $3$, chú ý hệ số tự do sau khi khử có khác $0$ hay không.',
    hintEn: 'Eliminate $x$ and $y$ from row 3 and check the RHS when the $z$-coefficient vanishes.',
    choices: [
      { key: 'A', content: '$m \\neq \\pm\\frac{\\sqrt{33}}{3}$.' },
      { key: 'B', content: '$m = \\pm\\frac{\\sqrt{33}}{3}$.' },
      { key: 'C', content: '$m \\neq \\pm 2$.' },
      { key: 'D', content: '$m = \\pm 2$.' },
    ],
    correctKey: 'B',
    solution:
      '$h_2 - h_1 = (0, 3, 2 \\mid 4)$ và $h_3 - 3h_1 = (0, 1, m^2 - 3 \\mid 2)$.\nLấy $3h_3\' - h_2\' = (0, 0, 3m^2 - 11 \\mid 2)$. Hệ vô nghiệm $\\iff 3m^2 - 11 = 0 \\iff m = \\pm\\frac{\\sqrt{33}}{3}$.',
    solutionEn:
      'Gauss elimination gives $(0, 0, 3m^2 - 11 \\mid 2)$, so inconsistency holds iff $3m^2 - 11 = 0 \\iff m = \\pm\\frac{\\sqrt{33}}{3}$.',
  },
  {
    id: 'cd4-q28',
    topic: 'matrix-system',
    subTopic: 'cd4',
    subTopicLabel: 'CĐ 4: Hệ phương trình',
    subTopicLabelEn: 'Topic 4: Linear Systems',
    methodTag: 'Hai hệ có chung tập nghiệm',
    methodTagEn: 'Inclusion of Solution Sets',
    difficulty: 'medium',
    prompt:
      'Tìm tất cả $m$ để mọi nghiệm của hệ (I) cũng là nghiệm của hệ (II)? (Hoặc nghiệm chung theo bài gốc: Hệ (I): $\\begin{cases} x + 2y + 2z = 0 \\\\ 3x + 4y + 6z = 0 \\\\ 2x + 5y + mz = 0 \\end{cases}$, Hệ (II): $\\begin{cases} x + y + 2z = 0 \\\\ 2x + 3y + 4z = 0 \\\\ 5x + 7y + 10z = 0 \\end{cases}$)',
    promptEn:
      'Find $m$ so that every solution of System (I) is also a solution of System (II): (I) $x+2y+2z=0,\\; 3x+4y+6z=0,\\; 2x+5y+mz=0$; (II) $x+y+2z=0,\\; 2x+3y+4z=0,\\; 5x+7y+10z=0$.',
    hint: 'Giải hệ (II) trước để tìm dạng nghiệm $(x, y, z)$, rồi thay vào hệ (I) tìm $m$!',
    hintEn: 'Solve System (II) first and substitute its nontrivial solution into System (I) to find $m$.',
    choices: [
      { key: 'A', content: '$m = 1$.' },
      { key: 'B', content: '$m = 4$.' },
      { key: 'C', content: '$m = 2$.' },
      { key: 'D', content: '$m = 3$.' },
    ],
    correctKey: 'B',
    solution:
      'Từ hệ (II): $h_2 - 2h_1 = (0, 1, 0) \\Rightarrow y = 0$ và $x = -2z$, tức nghiệm khác $0$ của (II) là $(-2t, 0, t)$.\nThay $(-2, 0, 1)$ vào (I): thỏa hai PT đầu và PT(3) cho $2(-2) + 5(0) + m(1) = 0 \\iff m = 4$ (lúc này tập nghiệm của (I) và (II) trùng nhau là $\\langle (-2, 0, 1) \\rangle$).',
    solutionEn:
      'System (II) has solution space spanned by $(-2, 0, 1)^T$. Plugging this into eq. (3) of (I) gives $-4 + m = 0 \\iff m = 4$, making both solution spaces coincide.',
  },
  {
    id: 'cd4-q29',
    topic: 'matrix-system',
    subTopic: 'cd4',
    subTopicLabel: 'CĐ 4: Hệ phương trình',
    subTopicLabelEn: 'Topic 4: Linear Systems',
    methodTag: 'Ba mặt phẳng đồng quy tại 1 điểm',
    methodTagEn: 'Three Planes Intersecting at a Unique Point',
    difficulty: 'basic',
    prompt:
      'Trong hệ trục $Oxyz$, cho ba mặt phẳng $(P): x + 2y - z = 1$, $(Q): 2x + 5y - 3z = 4$, $(R): 5x + 4y - mz = m$. Tìm tất cả các giá trị $m$ để $3$ mặt phẳng đồng quy tại $1$ điểm.',
    promptEn:
      'In $Oxyz$, find all $m$ such that the three planes $x + 2y - z = 1$, $2x + 5y - 3z = 4$, and $5x + 4y - mz = m$ intersect at a unique point.',
    hint: 'Đồng quy tại đúng $1$ điểm $\\iff$ hệ $3$ phương trình có nghiệm duy nhất $\\iff \\det(A) \\neq 0$.',
    hintEn: 'Intersection at a unique point means a unique solution, i.e. $\\det(A) \\neq 0$.',
    choices: [
      { key: 'A', content: '$m = -1$.' },
      { key: 'B', content: '$m = 1$.' },
      { key: 'C', content: '$m \\neq 0$.' },
      { key: 'D', content: '$m \\neq -1$.' },
    ],
    correctKey: 'D',
    solution:
      '$\\det(A) = \\begin{vmatrix} 1 & 2 & -1 \\\\ 2 & 5 & -3 \\\\ 5 & 4 & -m \\end{vmatrix} = \\begin{vmatrix} 1 & 2 & -1 \\\\ 0 & 1 & -1 \\\\ 0 & -6 & 5 - m \\end{vmatrix} = (5 - m) - 6 = -1 - m$.\nĐể có nghiệm duy nhất thì $-1 - m \\neq 0 \\iff m \\neq -1$.',
    solutionEn: '$\\det(A) = -m - 1 \\neq 0 \\iff m \\neq -1$.',
  },
  {
    id: 'cd4-q30',
    topic: 'matrix-system',
    subTopic: 'cd4',
    subTopicLabel: 'CĐ 4: Hệ phương trình',
    subTopicLabelEn: 'Topic 4: Linear Systems',
    methodTag: 'Ba mặt phẳng giao nhau theo đường thẳng',
    methodTagEn: 'Three Planes Intersecting Along a Line',
    difficulty: 'medium',
    prompt:
      'Trong hệ trục $Oxyz$, cho ba mặt phẳng $(P): x + 2y - z = 1$, $(Q): 2x + 5y - 3z = 4$, $(R): 5x + 4y - mz = m$. Tìm tất cả các giá trị $m$ để $3$ mặt phẳng giao nhau theo một đường thẳng.',
    promptEn:
      'In $Oxyz$, find all $m$ such that the three planes $x + 2y - z = 1$, $2x + 5y - 3z = 4$, and $5x + 4y - mz = m$ intersect along a line.',
    hint: 'Giao nhau theo một đường thẳng $\\iff$ hệ có vô số nghiệm theo $1$ tham số ($r(A) = r(A|B) = 2$). Kiểm tra tại $m = -1$.',
    hintEn: 'Intersection along a line means $r(A) = r(A|B) = 2$. Check consistency at $m = -1$.',
    choices: [
      { key: 'A', content: '$m = 45$.' },
      { key: 'B', content: '$m \\neq 45$.' },
      { key: 'C', content: '$\\forall m$.' },
      { key: 'D', content: 'Không tồn tại $m$.', contentEn: 'No such $m$ exists.' },
    ],
    correctKey: 'D',
    solution:
      'Khi $m \\neq -1$ hệ chỉ có $1$ điểm chung duy nhất. Khi $m = -1$, biến đổi Gauss $(A|B)$ thu được $h_2 - 2h_1 = (0, 1, -1 \\mid 2)$ và $h_3 - 5h_1 = (0, -6, 6 \\mid -6)$.\nCộng $h_3\' + 6h_2\' = (0, 0, 0 \\mid 6)$, suy ra hệ vô nghiệm! Vậy không tồn tại $m$ để $3$ mặt phẳng cắt nhau theo một đường thẳng.',
    solutionEn:
      'At the only singular parameter $m = -1$, elimination yields $(0, 0, 0 \\mid 6)$, so the system is inconsistent. Thus no such $m$ exists.',
  },
];
