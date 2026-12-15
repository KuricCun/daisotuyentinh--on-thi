import type { ChoiceKey } from '../../types/exam';

export interface ExamMetaEn {
  title: string;
  semester: string;
  source: string;
}

export interface GroupTranslationEn {
  label: string;
  sharedStem: string;
}

export interface QuestionTranslationEn {
  prompt: string;
  explanation: string;
  choices?: Partial<Record<ChoiceKey, string>>;
}

export const EXAM_META_EN: Record<string, ExamMetaEn> = {
  'hk241-1111': {
    title: 'Final Exam — Semester I (2024–2025)',
    semester: 'Sem I · 2024–2025',
    source: 'HCMUT — VNU-HCM',
  },
  'hk242-1111': {
    title: 'Final Exam — Semester II (2024–2025)',
    semester: 'Sem II · 2024–2025',
    source: 'HCMUT — VNU-HCM',
  },
  'hk251-2512': {
    title: 'Final Exam — Term 251 (2025)',
    semester: 'Term 251 · 2025',
    source: 'Henly Course',
  },
  'hk252-0007': {
    title: 'Final Exam — Term 252 (2025)',
    semester: 'Term 252 · 2025',
    source: 'Henly Course',
  },
  'hk253-2086': {
    title: 'Final Exam — Term 253 (2025)',
    semester: 'Term 253 · 2025',
    source: 'Henly Course',
  },
};

export const GROUP_EN: Record<string, GroupTranslationEn> = {
  'hk241-g-2-5': {
    label: 'Context for Questions 2 to 5',
    sharedStem:
      'In the vector space $\\mathbb{R}_3$, consider the inner product $(x, y) = x_1 y_1 + 3x_2 y_2 + 2x_3 y_3$ and the subspace $F = \\langle u = (1, 2, -2),\\; v = (3, 1, -2) \\rangle$.',
  },
  'hk241-g-6-7': {
    label: 'Context for Questions 6 to 7',
    sharedStem:
      'Consider the linear map $f : \\mathbb{R}_3 \\to \\mathbb{R}_3$, $f(x_1, x_2, x_3) = (x_1 + x_2 + 3x_3,\\; 2x_1 + 3x_2 - 2x_3,\\; x_1 + 11x_3)$.',
  },
  'hk241-g-8-9': {
    label: 'Context for Questions 8 to 9',
    sharedStem:
      'In the $(Oxy)$ plane, let $f$ be the counterclockwise rotation around the origin $O$ by $135^\\circ$, and let $g$ be the shear along the $Ox$ axis with factor $k = 4$ (i.e., $g(x, y) = (x + 4y, y)$).',
  },
  'hk241-g-10-12': {
    label: 'Context for Questions 10 to 12',
    sharedStem:
      'Consider the linear map $f : \\mathbb{R}_3 \\to \\mathbb{R}_3$ satisfying $f(1, -1, 2) = (2, 2, 1)$, $f(-2, 3, 1) = (2, 1, -1)$, and $f(4, -5, 2) = (-2, 0, 3)$.',
  },
  'hk241-g-13-16': {
    label: 'Context for Questions 13 to 16',
    sharedStem: 'Consider the matrix $A = \\begin{bmatrix} 4 & m \\\\ 2 & 7 \\end{bmatrix}$.',
  },
  'hk241-g-17-19': {
    label: 'Context for Questions 17 to 19',
    sharedStem:
      'In a town of $13000$ households using services $A, B$, and $C$, each household uses exactly one service. After each year, some households switch from one service to another according to the Markov transition matrix\n$$M = \\begin{bmatrix} 0.86 & 0.14 & 0.06 \\\\ 0.06 & 0.72 & 0.1 \\\\ 0.08 & 0.14 & 0.84 \\end{bmatrix}.$$\nInitially, $4400$ households use service $A$, $3600$ use service $B$, and $5000$ use service $C$. Assume new sign-ups and dropouts are negligible.',
  },
  'hk241-g-20-22': {
    label: 'Context for Questions 20 to 22',
    sharedStem:
      'Let $A \\in M_2(\\mathbb{R})$ and let $E = \\{e_1, e_2\\}$ be a basis of $\\mathbb{R}^2$. Given that $Ae_1 = -e_1 + 2e_2$ and $Ae_2 = 2e_1 + 2e_2$.',
  },
  'hk242-g-3-6': {
    label: 'Context for Questions 3 to 6',
    sharedStem:
      'In the vector space $\\mathbb{R}_3$ equipped with the inner product\n$$\\langle (x_1, x_2, x_3), (y_1, y_2, y_3) \\rangle = 2x_1 y_1 - x_1 y_2 - x_2 y_1 + 2x_2 y_2 + x_3 y_3,$$\nconsider the subspace $F = \\langle u = (1, 2, -2),\\; v = (-1, 0, 1) \\rangle$ and two vectors $z = (-8, -2, -17)$ and $x = (2, m, n)$, where $m, n \\in \\mathbb{R}$.',
  },
  'hk242-g-8-11': {
    label: 'Context for Questions 8 to 11',
    sharedStem:
      'Consider the linear map $f : \\mathbb{R}_3 \\to \\mathbb{R}_3$, $f(x_1, x_2, x_3) = (x_1 - 2x_2 - 3x_3,\\; -x_1 - x_2 - x_3,\\; 3x_1 - x_3)$.',
  },
  'hk242-g-12-14': {
    label: 'Context for Questions 12 to 14',
    sharedStem:
      'In the vector space $\\mathbb{R}_2$ with the standard inner product, let $f : \\mathbb{R}_2 \\to \\mathbb{R}_2$ be a linear map satisfying $f(3, 2) = (1, 1)$ and $f(2, 1) = (2, 1)$.\nLet $g : \\mathbb{R}_2 \\to \\mathbb{R}_2$ be the reflection across the line $\\Delta : 3x + 2y = 0$.',
  },
  'hk242-g-15-17': {
    label: 'Context for Questions 15 to 17',
    sharedStem: 'Consider the matrix $A = \\begin{bmatrix} 4 & 0 \\\\ -1 & 3 \\end{bmatrix}$.',
  },
  'hk242-g-18-20': {
    label: 'Context for Questions 18 to 20',
    sharedStem: 'Consider the matrix $A = \\begin{bmatrix} 1 & 1 & 3 \\\\ 1 & 1 & m \\\\ -2 & 2 & 6 \\end{bmatrix}$.',
  },
  'hk242-g-21-22': {
    label: 'Context for Questions 21 to 22',
    sharedStem:
      'Initially, all students at HCMUT — VNU-HCM bought meals only from canteen $A$. Later, the university opened canteen $B$. A study shows that after each quarter ($3$ months), $30\\%$ switch from $A$ to $B$ and $15\\%$ switch in the opposite direction.',
  },
  'hk251-g-21-22': {
    label: 'Context for Questions 21 to 22',
    sharedStem:
      'A city is divided into two regions: the suburbs (I) and the city center (II). Each year, the probability of a resident moving from the suburbs to the center is $0.04$, and from the center to the suburbs is $0.04$. The total population of the city remains constant over time.',
  },
  'hk252-g-21-22': {
    label: 'Context for Questions 21 to 22',
    sharedStem:
      'The age of an animal species is divided into $3$ classes: class I ($0$ to $4$ months), class II ($4$ to $8$ months), and class III ($8$ months and older). Every $4$ months, each individual in class I produces an average of $0.6$ offspring, each in class II produces $2.3$, and each in class III produces $3$. The survival rates of class I, II, and III after each $4$-month cycle are $70\\%$, $80\\%$, and $30\\%$, respectively. Initially, $200$ individuals are purchased in each class.',
  },
  'hk253-g-21-22': {
    label: 'Context for Questions 21 to 22',
    sharedStem:
      'The age of an animal species is divided into $3$ classes: class I ($0$ to $2$ years), class II ($2$ to $4$ years), and class III ($4$ years and older). Every $2$ years, each individual in class I produces an average of $0.8$ offspring, each in class II produces $5.3$, and each in class III produces $2$. The survival rates of class I, II, and III after each $2$-year cycle are $70\\%$, $80\\%$, and $30\\%$, respectively. Initially, $100$ individuals are purchased in each class.',
  },
};

const OTHER_WRONG = 'All other choices are incorrect.';
const OTHER_ANS = 'Another answer.';

export const QUESTION_EN: Record<string, QuestionTranslationEn> = {
  // ================= EXAM 1 (HK241 - 1111) =================
  'hk241-1111-q01': {
    prompt:
      'In the vector space $P_2[x]$ with inner product $(f, g) = \\int_0^1 f(x)g(x)\\,dx$, let $p(x) = 5x^2 - 12x + 9$. Compute the norm (length) of $p$.',
    choices: { E: OTHER_WRONG },
    explanation:
      'We have $\\|p\\|^2 = (p, p) = \\int_0^1 (5x^2 - 12x + 9)^2\\,dx = \\int_0^1 (25x^4 - 120x^3 + 234x^2 - 216x + 81)\\,dx = 5 - 30 + 78 - 108 + 81 = 26$. Thus $\\|p\\| = \\sqrt{26}$.',
  },
  'hk241-1111-q02': {
    prompt: 'Compute the inner product of the two vectors $u$ and $v$.',
    choices: { B: OTHER_WRONG },
    explanation:
      'Using the formula: $(u, v) = 1\\cdot 3 + 3\\cdot(2\\cdot 1) + 2\\cdot((-2)(-2)) = 3 + 6 + 8 = 17$.',
  },
  'hk241-1111-q03': {
    prompt: 'Find all values of $m$ such that $y = \\left(4, \\frac{8}{3}, m\\right) \\in F^\\perp$.',
    choices: { B: OTHER_WRONG },
    explanation:
      '$y \\in F^\\perp \\iff (y, u) = 0$ and $(y, v) = 0$. From $(y, u) = 4\\cdot 1 + 3\\cdot\\frac{8}{3}\\cdot 2 + 2\\cdot m(-2) = 20 - 4m = 0$, we get $m = 5$. Checking $(y, v) = 12 + 8 - 20 = 0$ confirms $m = 5$.',
  },
  'hk241-1111-q04': {
    prompt: 'Given real numbers $m, n$ and $x = (-7, m, n)$, find the condition on $m, n$ for $x \\in F$.',
    choices: { A: OTHER_ANS },
    explanation:
      '$x \\in F = \\langle u, v\\rangle$ iff $x$ is a linear combination of $u, v$, i.e., $\\det\\begin{bmatrix} 1 & 3 & -7 \\\\ 2 & 1 & m \\\\ -2 & -2 & n \\end{bmatrix} = 0 \\iff -4m - 5n + 14 = 0$.',
  },
  'hk241-1111-q05': {
    prompt: 'Given that $x = (-7, m, n)$ is the orthogonal projection of $z = \\left(-11, -\\frac{5}{3}, -3\\right)$ onto $F$, find $m + n$.',
    choices: { E: OTHER_WRONG },
    explanation:
      'Since $x = \\operatorname{proj}_F(z)$, we have $z - x = \\left(-4, -\\frac{5}{3} - m, -3 - n\\right) \\in F^\\perp$. Solving $(z - x, u) = 0$ and $(z - x, v) = 0$ yields $m = 1, n = 2$, hence $m + n = 3$.',
  },
  'hk241-1111-q06': {
    prompt: 'The standard matrix of $f$ is',
    choices: { E: OTHER_WRONG },
    explanation:
      'Place the coefficients of $(x_1, x_2, x_3)$ in each output component as rows of the matrix: row 1 is $(1, 1, 3)$, row 2 is $(2, 3, -2)$, and row 3 is $(1, 0, 11)$.',
  },
  'hk241-1111-q07': {
    prompt: 'Find all values of $m$ such that $x = (-11, m, 1) \\in \\operatorname{Ker}(f)$.',
    choices: { D: OTHER_WRONG },
    explanation:
      '$x \\in \\operatorname{Ker}(f) \\iff f(-11, m, 1) = (0, 0, 0) \\iff -11 + m + 3 = 0,\\; -22 + 3m - 2 = 0,\\; -11 + 11 = 0 \\iff m = 8$.',
  },
  'hk241-1111-q08': {
    prompt: 'The standard matrix of $f$ is',
    choices: { A: OTHER_WRONG },
    explanation:
      'The matrix of a counterclockwise rotation by $\\alpha = 135^\\circ$ is $\\begin{bmatrix} \\cos 135^\\circ & -\\sin 135^\\circ \\\\ \\sin 135^\\circ & \\cos 135^\\circ \\end{bmatrix} = \\begin{bmatrix} -\\frac{\\sqrt{2}}{2} & -\\frac{\\sqrt{2}}{2} \\\\ \\frac{\\sqrt{2}}{2} & -\\frac{\\sqrt{2}}{2} \\end{bmatrix}$.',
  },
  'hk241-1111-q09': {
    prompt: 'Rotating the vector $(1, 4)$ counterclockwise around the origin by $135^\\circ$ and then shearing along $Ox$ with factor $4$ yields which vector?',
    choices: { C: OTHER_WRONG },
    explanation:
      'Rotate first, then shear: $g(f(1, 4))$. First $f(1, 4) = \\left(-\\frac{5\\sqrt{2}}{2}, -\\frac{3\\sqrt{2}}{2}\\right)^T$. Then $g(x, y) = (x + 4y, y)$ gives $\\left(-\\frac{17\\sqrt{2}}{2}, -\\frac{3\\sqrt{2}}{2}\\right)$.',
  },
  'hk241-1111-q10': {
    prompt: 'Compute $f(1, 2, 3)$.',
    choices: { A: OTHER_WRONG },
    explanation:
      'Write $(1, 2, 3) = a(1, -1, 2) + b(-2, 3, 1) + c(4, -5, 2)$, giving $a = -21,\\; b = 17,\\; c = 14$. By linearity, $f(1, 2, 3) = -21(2, 2, 1) + 17(2, 1, -1) + 14(-2, 0, 3) = (-36, -25, 4)$.',
  },
  'hk241-1111-q11': {
    prompt: 'Find all values of $m$ such that $u = (-1, 2, m) \\in \\operatorname{Im}(f)$.',
    choices: { B: OTHER_WRONG },
    explanation:
      'Since the three domain vectors are linearly independent, $\\operatorname{Im}(f) = \\operatorname{span}\\{(2, 2, 1), (2, 1, -1), (-2, 0, 3)\\}$, which has dimension $2$. Setting $(-1, 2, m) = c_1(2, 2, 1) + c_2(2, 1, -1)$ yields $c_1 = \\frac{5}{2}, c_2 = -3$, so $m = c_1 - c_2 = \\frac{11}{2}$.',
  },
  'hk241-1111-q12': {
    prompt: 'Find all vectors $x$ such that $f(x) = (6, 4, -1)$.',
    choices: { C: OTHER_WRONG },
    explanation:
      'Note $(6, 4, -1) = f(-3, 5, 4)$ and $\\operatorname{Ker}(f) = \\operatorname{span}\\{(-\\frac{1}{2}, 1, 1)\\}$. Shifting the parameter gives the general solution $x = \\left(-\\frac{t}{2} - 1,\\; t + 1,\\; t\\right)$ for $t \\in \\mathbb{R}$.',
  },
  'hk241-1111-q13': {
    prompt: 'Find all values of $m$ such that $\\lambda = -2$ is an eigenvalue of $A$.',
    choices: { C: OTHER_WRONG },
    explanation:
      '$\\lambda = -2$ is an eigenvalue of $A \\iff \\det(A + 2I) = 0 \\iff \\det\\begin{bmatrix} 6 & m \\\\ 2 & 9 \\end{bmatrix} = 54 - 2m = 0 \\iff m = 27$.',
  },
  'hk241-1111-q14': {
    prompt: 'For $m = 2$, find all values of $t$ such that $u = (1, t)^T$ is an eigenvector of $A$.',
    choices: { E: OTHER_WRONG },
    explanation:
      'For $m = 2$, $Au = (4 + 2t, 2 + 7t)^T$ is parallel to $(1, t)^T \\iff (4 + 2t)t = 2 + 7t \\iff 2t^2 - 3t - 2 = 0 \\iff t \\in \\left\\{-\\frac{1}{2}, 2\\right\\}$.',
  },
  'hk241-1111-q15': {
    prompt: 'For $m = 2$, find all eigenvalues of the matrix $A$.',
    choices: { C: OTHER_WRONG },
    explanation:
      'Characteristic equation: $\\lambda^2 - \\operatorname{tr}(A)\\lambda + \\det(A) = \\lambda^2 - 11\\lambda + 24 = 0 \\iff \\lambda = 3$ or $\\lambda = 8$.',
  },
  'hk241-1111-q16': {
    prompt: 'Given the polynomial $f(x) = x^2 - 11x + 23$ and $m = 2$, find all eigenvalues of $B = f(A)$.',
    choices: { C: OTHER_ANS },
    explanation:
      'Since $A$ has eigenvalues $3$ and $8$, the eigenvalues of $f(A)$ are $f(3) = -1$ and $f(8) = -1$. Thus the eigenvalue set is $\\{-1\\}$.',
  },
  'hk241-1111-q17': {
    prompt: 'After one year, how many households currently using service $A$ switch to service $B$?',
    choices: { B: OTHER_WRONG },
    explanation:
      'Column $1$ corresponds to initial state $A$ and row $2$ corresponds to $B$, so the transition rate from $A$ to $B$ is $M_{21} = 0.06$. Thus $0.06 \\times 4400 = 264$ households.',
  },
  'hk241-1111-q18': {
    prompt: 'Predict the number of households using service $C$ after $2$ years (rounded to the nearest integer).',
    choices: { A: OTHER_WRONG },
    explanation:
      'With $X_0 = (4400, 3600, 5000)^T$, we get $X_1 = MX_0 = (4588, 3356, 5056)^T$. After $2$ years, the 3rd component of $X_2 = MX_1$ is $0.08(4588) + 0.14(3356) + 0.84(5056) = 5083.92 \\approx 5084$.',
  },
  'hk241-1111-q19': {
    prompt: 'At steady state (equilibrium), how many households use service $C$ (rounded to the nearest integer)?',
    choices: { B: OTHER_WRONG },
    explanation:
      'Solving $(M - I)X = 0$ together with $a + b + c = 13000$ gives $c = \\frac{13000 \\times 14}{36} \\approx 5055.56 \\approx 5056$.',
  },
  'hk241-1111-q20': {
    prompt: 'Given $m \\in \\mathbb{R}$ and $u = e_1 + m \\cdot e_2$, express $Au$ in terms of $e_1, e_2$.',
    choices: { A: OTHER_WRONG },
    explanation:
      '$Au = A(e_1 + m e_2) = (-e_1 + 2e_2) + m(2e_1 + 2e_2) = e_1(2m - 1) + e_2(2m + 2)$.',
  },
  'hk241-1111-q21': {
    prompt: 'Find the set of all values of $m$ such that $u = e_1 + m \\cdot e_2$ is an eigenvector of $A$.',
    choices: { B: OTHER_WRONG },
    explanation:
      '$Au = \\lambda u \\iff 2m - 1 = \\lambda$ and $2m + 2 = \\lambda m \\Rightarrow 2m^2 - 3m - 2 = 0 \\iff m \\in \\left\\{-\\frac{1}{2}, 2\\right\\}$.',
  },
  'hk241-1111-q22': {
    prompt: 'Given $e_1 = (1, 3)^T$ and $e_2 = (2, 5)^T$, find the matrix $A$.',
    choices: { A: OTHER_WRONG },
    explanation:
      'We have $A = E A_E E^{-1}$ where $E = \\begin{bmatrix} 1 & 2 \\\\ 3 & 5 \\end{bmatrix}$ and $A_E = \\begin{bmatrix} -1 & 2 \\\\ 2 & 2 \\end{bmatrix}$. Computing $E^{-1}$ gives $A = \\begin{bmatrix} 3 & 0 \\\\ 13 & -2 \\end{bmatrix}$.',
  },

  // ================= EXAM 2 (HK242 - 1111) =================
  'hk242-1111-q01': {
    prompt:
      'How many of the following operations define an inner product?\n1. $\\langle x, y \\rangle = x_1 y_1 + 3x_2 y_2 + 4x_3 y_3,\\; \\forall x, y \\in \\mathbb{R}_3$.\n2. $\\langle x, y \\rangle = 2x_1 y_2 + 3x_2 y_1,\\; \\forall x, y \\in \\mathbb{R}_2$.\n3. $\\langle x, y \\rangle = x_1 y_1 - x_1 y_2 - x_2 y_1 + 6x_2 y_2 + 3x_3 y_3,\\; \\forall x, y \\in \\mathbb{R}_3$.\n4. $\\langle x, y \\rangle = 3x_1 x_2 + y_1 y_2,\\; \\forall x, y \\in \\mathbb{R}_2$.\n5. $\\langle f, g \\rangle = \\int_0^1 f(x)g(x)\\,dx,\\; \\forall f, g \\in P_2[x]$.',
    choices: { C: OTHER_WRONG },
    explanation:
      '(1) Symmetric positive definite $\\Rightarrow$ YES. (2) Not symmetric ($2 \\neq 3$) $\\Rightarrow$ NO. (3) Symmetric with leading principal minors $1, 5, 15 > 0$ $\\Rightarrow$ YES. (4) Not bilinear $\\Rightarrow$ NO. (5) Standard $L^2$ inner product on $P_2[x]$ $\\Rightarrow$ YES. Total: $3$.',
  },
  'hk242-1111-q02': {
    prompt:
      'In $P_2[x]$ with inner product $\\langle f, g \\rangle = \\int_0^1 f(x)g(x)\\,dx$, compute the inner product of $f(x) = x^2 + 3$ and $g(x) = 3x + 2$.',
    choices: { C: OTHER_WRONG },
    explanation:
      '$\\langle f, g \\rangle = \\int_0^1 (x^2 + 3)(3x + 2)\\,dx = \\int_0^1 (3x^3 + 2x^2 + 9x + 6)\\,dx = \\frac{3}{4} + \\frac{2}{3} + \\frac{9}{2} + 6 = \\frac{143}{12}$.',
  },
  'hk242-1111-q03': {
    prompt: 'Compute the norm (length) of vector $u$.',
    choices: { D: OTHER_WRONG },
    explanation:
      '$\\langle u, u \\rangle = 2(1)^2 - 1\\cdot 2 - 2\\cdot 1 + 2(2)^2 + (-2)^2 = 10$, so $\\|u\\| = \\sqrt{10}$.',
  },
  'hk242-1111-q04': {
    prompt: 'Find the necessary and sufficient condition on $m, n$ such that $x \\in F$.',
    choices: { C: OTHER_WRONG },
    explanation:
      '$x = (2, m, n) \\in \\langle (1, 2, -2), (-1, 0, 1) \\rangle \\iff \\det\\begin{bmatrix} 1 & -1 & 2 \\\\ 2 & 0 & m \\\\ -2 & 1 & n \\end{bmatrix} = 0 \\iff m + 2n + 4 = 0$.',
  },
  'hk242-1111-q05': {
    prompt: 'Find the necessary and sufficient condition on $m, n$ such that $(z - x) \\in F^\\perp$.',
    choices: { D: OTHER_WRONG },
    explanation:
      'With $z - x = (-10, -2 - m, -17 - n)$ and Gram matrix $M = \\begin{bmatrix} 2 & -1 & 0 \\\\ -1 & 2 & 0 \\\\ 0 & 0 & 1 \\end{bmatrix}$, solving $\\langle z - x, u\\rangle = 0$ and $\\langle z - x, v\\rangle = 0$ gives $m = 6, n = -5$.',
  },
  'hk242-1111-q06': {
    prompt: 'Find the orthogonal projection of $z$ onto the subspace $F$.',
    choices: { B: OTHER_WRONG },
    explanation:
      'From Questions 4 and 5, $(m, n) = (6, -5)$ satisfies both $x \\in F$ and $(z - x) \\in F^\\perp$. Hence $\\operatorname{proj}_F(z) = (2, 6, -5)$.',
  },
  'hk242-1111-q07': {
    prompt:
      'How many of the following maps are linear transformations?\n- $f : \\mathbb{R}_2 \\to \\mathbb{R}_2,\\; f(x_1, x_2) = (3x_1^2, 3x_1 - 2x_2)$\n- $f : \\mathbb{R}_2 \\to \\mathbb{R}_3,\\; f(x_1, x_2) = (x_1 + 3x_2, 3x_1 + 3x_2, -2x_1 + x_2)$\n- $f : \\mathbb{R}_2 \\to \\mathbb{R}_2,\\; f(x_1, x_2) = (x_1, 3x_1 x_2, 2x_1 + 1)$\n- $f : P_2[x] \\to P_2[x],\\; f(p)(x) = 2p(x) - 3p\'(x)$\n- $f : M_2 \\to M_2,\\; f(X) = AX$, where $A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$',
    choices: { B: OTHER_WRONG },
    explanation:
      'Maps 2, 4, and 5 satisfy $f(\\alpha u + \\beta v) = \\alpha f(u) + \\beta f(v)$. Map 1 has $x_1^2$ and Map 3 has $x_1 x_2$ and $+1$. So there are $3$ linear maps.',
  },
  'hk242-1111-q08': {
    prompt: 'Find all values of $m$ such that $x = (1, -4, m) \\in \\ker(f)$.',
    choices: { B: OTHER_WRONG },
    explanation:
      '$f(1, -4, m) = (0, 0, 0) \\iff 1 + 8 - 3m = 0,\\; -1 + 4 - m = 0,\\; 3 - m = 0 \\iff m = 3$.',
  },
  'hk242-1111-q09': {
    prompt: 'Find all values of $m$ such that $y = (2, 3, m) \\in \\operatorname{Im}(f)$.',
    choices: { B: OTHER_WRONG },
    explanation:
      'From the standard matrix $A = \\begin{bmatrix} 1 & -2 & -3 \\\\ -1 & -1 & -1 \\\\ 3 & 0 & -1 \\end{bmatrix}$, row $3 = $ row $1 - 2\\cdot$ row $2$, so $y_3 = y_1 - 2y_2 \\Rightarrow m = 2 - 2(3) = -4$.',
  },
  'hk242-1111-q10': {
    prompt: 'The matrix of $f$ with respect to the basis $E = \\{(1, 1, 1), (0, 1, 1), (0, 0, 1)\\}$ is',
    choices: { D: OTHER_WRONG },
    explanation:
      'Using $A_E = E^{-1} A E$ with $E = \\begin{bmatrix} 1 & 0 & 0 \\\\ 1 & 1 & 0 \\\\ 1 & 1 & 1 \\end{bmatrix}$, we obtain $A_E = \\begin{bmatrix} -4 & -5 & -3 \\\\ 1 & 3 & 2 \\\\ 5 & 1 & 0 \\end{bmatrix}$.',
  },
  'hk242-1111-q11': {
    prompt: 'Find all vectors $x \\in \\mathbb{R}_3$ satisfying $f(x) = (2, 3, -4)$.',
    choices: { B: OTHER_WRONG },
    explanation:
      'Since $-4 = 2 - 2(3)$, the system is consistent. Solving gives $(x_1, x_2, x_3) = \\left(t - \\frac{4}{3},\\; -4t - \\frac{5}{3},\\; 3t\\right)$ for $t \\in \\mathbb{R}$. None of A, C, D, E matches, so choose "All other choices are incorrect."',
  },
  'hk242-1111-q12': {
    prompt: 'Find $f(4, 2)$.',
    choices: { E: OTHER_WRONG },
    explanation: 'Since $(4, 2) = 2(2, 1)$, by linearity $f(4, 2) = 2f(2, 1) = (4, 2)$.',
  },
  'hk242-1111-q13': {
    prompt: 'Find the standard matrix of $g$.',
    choices: { E: OTHER_WRONG },
    explanation:
      'For the line $\\Delta: 3x + 2y = 0$, take normal $n = (3, 2)^T$ ($g(n) = -n$) and direction $u = (-2, 3)^T$ ($g(u) = u$). Then $A_g = \\begin{bmatrix} -3 & -2 \\\\ -2 & 3 \\end{bmatrix}\\begin{bmatrix} 3 & -2 \\\\ 2 & 3 \\end{bmatrix}^{-1} = \\frac{1}{13}\\begin{bmatrix} -5 & -12 \\\\ -12 & 5 \\end{bmatrix}$.',
  },
  'hk242-1111-q14': {
    prompt: 'Find $f(g(2, 4))$.',
    choices: { A: OTHER_WRONG },
    explanation:
      'First $g(2, 4) = \\left(-\\frac{58}{13}, -\\frac{4}{13}\\right)^T$, and $A_f = \\begin{bmatrix} 3 & -4 \\\\ 1 & -1 \\end{bmatrix}$. Multiplying yields $f(g(2, 4)) = \\left(-\\frac{158}{13}, -\\frac{54}{13}\\right)$.',
  },
  'hk242-1111-q15': {
    prompt: 'The smaller eigenvalue $\\lambda_1$ of matrix $A$ is',
    choices: { E: OTHER_WRONG },
    explanation:
      'Since $A$ is lower triangular, its eigenvalues are the diagonal entries $4$ and $3$. The smaller one is $\\lambda_1 = 3$.',
  },
  'hk242-1111-q16': {
    prompt: 'An eigenvector corresponding to the eigenvalue $\\lambda = 4$ is',
    choices: { B: OTHER_WRONG },
    explanation:
      'Solving $(A - 4I)x = 0$ gives $x_1 + x_2 = 0$. Taking $x_1 = 1$ gives $(1, -1)^T$. (Note: $(0, 0)^T$ is never an eigenvector.)',
  },
  'hk242-1111-q17': {
    prompt: 'Given $f(x) = x^2 - 7x + 2$, find all eigenvalues of $B = f(A)$.',
    choices: { C: OTHER_WRONG },
    explanation:
      'The eigenvalues of $f(A)$ are $f(3) = -10$ and $f(4) = -10$, so the eigenvalue set is $\\{-10\\}$.',
  },
  'hk242-1111-q18': {
    prompt: 'Find all values of $m$ such that $\\lambda = 3$ is an eigenvalue of $A$.',
    choices: {
      D: 'No such $m$ exists.',
      E: OTHER_WRONG,
    },
    explanation:
      'Computing $\\det(A - 3I) = 2m + 3 = 0$ gives $m = -\\frac{3}{2}$.',
  },
  'hk242-1111-q19': {
    prompt: 'For $m = -1$, find the set of all eigenvalues of $A$.',
    choices: { E: OTHER_WRONG },
    explanation:
      'For $m = -1$, the characteristic polynomial is $-(\\lambda - 4)(\\lambda - 2)^2 = 0$, giving eigenvalue set $\\{2, 4\\}$.',
  },
  'hk242-1111-q20': {
    prompt: 'For $m = -1$, which statement about matrix $A$ is correct?',
    choices: {
      A: OTHER_WRONG,
      B: '$A$ has a repeated eigenvalue and is diagonalizable.',
      C: '$\\operatorname{Alg}(\\lambda) = \\operatorname{Geo}(\\lambda)$ for any eigenvalue $\\lambda$ of $A$.',
      D: '$A$ is not diagonalizable.',
      E: '$A$ has $3$ distinct eigenvalues.',
    },
    explanation:
      'For $\\lambda = 2$, algebraic multiplicity is $2$, but $\\operatorname{rank}(A - 2I) = 2$, so geometric multiplicity is $3 - 2 = 1 < 2$. Hence $A$ is not diagonalizable.',
  },
  'hk242-1111-q21': {
    prompt: 'After $9$ months since canteen $B$ opened, what percentage of students buy food at canteen $A$? (Round to one decimal place.)',
    choices: { C: OTHER_WRONG },
    explanation:
      'With transition matrix $M = \\begin{bmatrix} 0.70 & 0.15 \\\\ 0.30 & 0.85 \\end{bmatrix}$ and $X_0 = (1, 0)^T$, after $3$ quarters ($9$ months): $X_3 = M^3 X_0 = (0.44425, 0.55575)^T \\approx 44.4\\%$.',
  },
  'hk242-1111-q22': {
    prompt: 'Canteen $A$ will close if the share of students buying from $A$ drops below $50\\%$. After how many quarters since $B$ opened will canteen $A$ close?',
    choices: {
      A: OTHER_WRONG,
      D: 'Canteen $A$ will never close.',
    },
    explanation:
      'From Question 21: after quarter 1 it is $70\\%$, after quarter 2 it is $53.5\\% > 50\\%$, and after quarter 3 it drops to $44.425\\% < 50\\%$. Thus after $3$ quarters.',
  },

  // ================= EXAM 3 (HK251 - 2512) =================
  'hk251-2512-q01': {
    prompt:
      'Consider $A = \\begin{bmatrix} -2 & 3 & 3 & -1 \\\\ -3 & -1 & -2 & a \\\\ 3 & -2 & -1 & b \\\\ -1 & 3 & 3 & -2 \\end{bmatrix}$ with $a, b \\in \\mathbb{R}$. Find the necessary and sufficient condition for $A$ to be invertible.',
    explanation:
      '$A$ is invertible iff $\\det(A) \\neq 0$. Expanding the determinant yields $\\det(A) = 3a + 3b - 9$, so $3a + 3b - 9 \\neq 0$.',
  },
  'hk251-2512-q02': {
    prompt:
      'In $\\mathbb{R}^4$, let $M = \\{(3, -2, 5, -3),\\; (-1, -2, 1, -1),\\; (-2, -3, 3, m)\\}$ and $x = (-4, 1, -2, 4)$. Find $m$ so that $x$ is a linear combination of $M$.',
    explanation:
      'Forming $(M \\mid x)$ as columns gives $\\det(M \\mid x) = 2(12m + 5) = 0 \\Rightarrow m = -\\frac{5}{12}$, where $\\operatorname{rank}(M) = \\operatorname{rank}(M \\mid x) = 3$.',
  },
  'hk251-2512-q03': {
    prompt:
      'In $\\mathbb{R}^3$, let $M = \\{(-4, 4, 2),\\; (-5, -4, -2),\\; (-2, 3, m)\\}$. Find $m$ so that $M$ spans $\\mathbb{R}^3$.',
    explanation:
      'Since $|M| = 3 = \\dim \\mathbb{R}^3$, $M$ spans $\\mathbb{R}^3 \\iff \\det \\neq 0 \\iff 36m - 54 \\neq 0 \\iff m \\neq \\frac{3}{2}$.',
  },
  'hk251-2512-q04': {
    prompt:
      'In $\\mathbb{R}^2$, the change-of-basis matrix from $E$ to $F$ is $P_{F \\leftarrow E} = \\begin{bmatrix} -2 & -1 \\\\ -1 & -1 \\end{bmatrix}$. Given $[x]_F = (-5, -4)^T$, find $[x]_E$.',
    explanation:
      '$[x]_E = P_{F \\leftarrow E}^{-1}[x]_F = \\begin{bmatrix} -1 & 1 \\\\ 1 & -2 \\end{bmatrix}\\begin{bmatrix} -5 \\\\ -4 \\end{bmatrix} = \\begin{bmatrix} 1 \\\\ 3 \\end{bmatrix}$.',
  },
  'hk251-2512-q05': {
    prompt:
      'In $\\mathbb{R}^3$, given basis $E = \\{(2, 2, 1),\\; (3, 3, 1),\\; (3, 2, 4)\\}$ and $[x]_E = (2, 3, 5)^T$, find $x$.',
    explanation:
      '$x = 2(2, 2, 1) + 3(3, 3, 1) + 5(3, 2, 4) = (28, 23, 25)^T$.',
  },
  'hk251-2512-q06': {
    prompt:
      'Consider $A = \\begin{bmatrix} 1 & 3 & 1 & 1 \\\\ -1 & -3 & -1 & -1 \\\\ 6 & 18 & 6 & 6 \\end{bmatrix}$. Find a basis for the solution space $V = \\{x \\in \\mathbb{R}^4 \\mid Ax = 0\\}$.',
    explanation:
      'All three rows are proportional, so $x_1 = -3x_2 - x_3 - x_4$. Setting $(x_2, x_3, x_4)$ to the standard basis of $\\mathbb{R}^3$ gives $\{(-3, 1, 0, 0)^T,\\; (-1, 0, 1, 0)^T,\\; (-1, 0, 0, 1)^T\}$.',
  },
  'hk251-2512-q07': {
    prompt: 'Which expression below defines an inner product?',
    explanation:
      'Choice A has diagonal positive matrix $\\operatorname{diag}(2, 4)$. Choice B is not symmetric; C is not linear/positive definite; D fails Sylvester’s criterion ($\\Delta_2 = 2 - 9 = -7 < 0$).',
  },
  'hk251-2512-q08': {
    prompt:
      'In $\\mathbb{R}^3$ with inner product $\\langle x, y \\rangle = 4x_1 y_1 + 2x_2 y_2 + 5x_3 y_3$, let $u = (2, 3, 3)$. Compute $\\|u\\|$.',
    explanation: '$\\|u\\| = \\sqrt{4(4) + 2(9) + 5(9)} = \\sqrt{16 + 18 + 45} = \\sqrt{79}$.',
  },
  'hk251-2512-q09': {
    prompt:
      'In $\\mathbb{R}^3$ with inner product $\\langle x, y \\rangle = 2x_1 y_1 + 2x_2 y_2 - x_1 y_3 - x_3 y_1 + x_3 y_3$, let $u = (3, -1, 1)$ and $v = (-1, 1, m)$. Find $m$ such that $u \\perp v$.',
    explanation: '$\\langle u, v \\rangle = -6 - 2 - 3m + 1 + m = -7 - 2m = 0 \\iff m = -\\frac{7}{2}$.',
  },
  'hk251-2512-q10': {
    prompt:
      'In $\\mathbb{R}^2$ with inner product $\\langle x, y \\rangle = 3x_1 y_1 - x_1 y_2 - x_2 y_1 + x_2 y_2$, let $V = \\langle u = (3, -3) \\rangle$. Find $m$ such that $v = (-2, m) \\in V^\\perp$.',
    explanation: '$\\langle u, v \\rangle = -18 - 3m - 6 - 3m = -24 - 6m = 0 \\iff m = -4$.',
  },
  'hk251-2512-q11': {
    prompt:
      'How many of the following maps are linear?\n(1) $f: \\mathbb{R}^3 \\to \\mathbb{R}^3,\\; f(x_1, x_2, x_3) = (4x_1 - 4x_2,\\; 2x_2 + x_3,\\; 4x_2 - 4x_3)$.\n(2) $f: \\mathbb{R}^2 \\to \\mathbb{R}^4,\\; f(x_1, x_2) = (-5x_1 + 3x_2,\\; 0,\\; -2x_1,\\; -4x_2)$.\n(3) $f: \\mathbb{R}^2 \\to \\mathbb{R}^3,\\; f(x_1, x_2) = (5x_2 - x_2,\\; -x_1 - 2x_2,\\; -5x_1 - 3x_2)$.\n(4) $f: \\mathbb{R}^2 \\to \\mathbb{R}^2,\\; f(x_1, x_2) = (-12x_1 x_2,\\; x_1 - 2)$.',
    explanation: 'Maps (1), (2), and (3) are homogeneous linear combinations of degree $1$. Map (4) contains $x_1 x_2$ and $-2$. So $3$ maps are linear.',
  },
  'hk251-2512-q12': {
    prompt:
      'Consider $f: \\mathbb{R}^3 \\to \\mathbb{R}^3$ given by $f(x_1, x_2, x_3) = (-2x_1 - 5x_2 + 2x_3,\\; 4x_1 + 4x_2 + 2x_3,\\; 2x_1 - x_2 + 4x_3)$. Find $m$ so that $u = (-5, 2, m) \\in \\ker(f)$.',
    choices: { A: 'No such $m$ exists.' },
    explanation:
      'Setting $f(-5, 2, m) = (0, 0, 0)$ yields conflicting equations $m = 0$, $m = 6$, and $m = 3$. Therefore no such $m$ exists.',
  },
  'hk251-2512-q13': {
    prompt:
      'Consider $f: \\mathbb{R}^3 \\to \\mathbb{R}^3$ given by $f(x_1, x_2, x_3) = (2x_1 + 2x_2 - 2x_3,\\; 3x_1 - 5x_2 - 3x_3,\\; -2x_1 + 2x_2 + 2x_3)$. Find $m$ so that $v = (-2, -1, m) \\in \\operatorname{Im}(f)$.',
    explanation:
      'Solving $a(2, 3, -2)^T + b(2, -5, 2)^T = (-2, -1, m)^T$ gives $a = -\\frac{3}{4}, b = -\\frac{1}{4}$, hence $m = -2a + 2b = 1$.',
  },
  'hk251-2512-q14': {
    prompt:
      'Given $f(x_1, x_2, x_3) = (x_1 - x_2 - 2x_3,\\; -x_1 - x_2 + 2x_3,\\; -x_1 - x_2 + 2x_3)$ and $g(x_1, x_2, x_3) = (-3x_1 + 2x_2 + 3x_3,\\; 4x_1 - 2x_2 - x_3,\\; -2x_1 + 2x_2 + 5x_3)$, find the standard matrix of $f \\circ g$.',
    explanation:
      'Multiply $A_f \\cdot A_g = \\begin{bmatrix} -3 & 0 & -6 \\\\ -5 & 4 & 8 \\\\ -5 & 4 & 8 \\end{bmatrix}$.',
  },
  'hk251-2512-q15': {
    prompt:
      'In $\\mathbb{R}^2$ with the standard inner product, let $f: \\mathbb{R}^2 \\to \\mathbb{R}^2$ be the orthogonal projection onto $\\Delta: -2x_1 - x_2 = 0$. Find $f(x_1, x_2)$.',
    explanation:
      'Using direction $(1, -2)$ and normal $(2, 1)$, $A = \\begin{bmatrix} 1 & 0 \\\\ -2 & 0 \\end{bmatrix}\\begin{bmatrix} 1 & 2 \\\\ -2 & 1 \\end{bmatrix}^{-1} = \\frac{1}{5}\\begin{bmatrix} 1 & -2 \\\\ -2 & 4 \\end{bmatrix}$, so $f(x_1, x_2) = \\left(\\frac{-2x_2 + x_1}{5},\\; \\frac{-2x_1 + 4x_2}{5}\\right)$.',
  },
  'hk251-2512-q16': {
    prompt:
      'Consider $A = \\begin{bmatrix} 11 & -21 & 48 \\\\ 30 & -58 & 132 \\\\ 10 & -19 & 43 \\end{bmatrix}$. The set of all eigenvalues of $A$ is:',
    explanation:
      '$\\operatorname{tr}(A) = -4$ and $\\det(A) = 4$. Checking $\\det(A - \\lambda I) = 0$ verifies the eigenvalues are $\\{-1, -4, 1\\}$.',
  },
  'hk251-2512-q17': {
    prompt:
      'Consider $A = \\begin{bmatrix} -27 & 66 & 42 \\\\ -30 & 69 & 42 \\\\ 30 & -66 & -39 \\end{bmatrix}$ and $x = (m, -1, 1)^T$. Find all values of $m$ for which $x$ is an eigenvector of $A$.',
    explanation:
      'Equating $Ax = \\lambda x$ from components 2 and 3 yields $\\lambda = 30m + 27$. Substituting into component 1 gives $5m^2 + 9m + 4 = 0 \\iff m = -1$ or $m = -\\frac{4}{5}$.',
  },
  'hk251-2512-q18': {
    prompt:
      'Let $A \\in M_3(\\mathbb{R})$ have eigenvector $v = (3, -1, 2)^T$ corresponding to $\\lambda = 4$. Compute $(A^2 - A)v$.',
    explanation: '$(A^2 - A)v = (4^2 - 4)v = 12(3, -1, 2)^T = (36, -12, 24)^T$.',
  },
  'hk251-2512-q19': {
    prompt:
      'Consider $A = \\begin{bmatrix} -7 & -2 & 4 \\\\ 15 & 4 & -12 \\\\ 0 & 0 & -2 \\end{bmatrix}$. Find all eigenvectors corresponding to $\\lambda = -1$.',
    explanation:
      'Solving $(A + I)x = 0$ gives $x_3 = 0$ and $-6x_1 - 2x_2 = 0 \\Rightarrow x_2 = -3x_1$, yielding $(-t, 3t, 0)$ (strictly $t \\neq 0$; the original exam writes $t \\in \\mathbb{R}$).',
  },
  'hk251-2512-q20': {
    prompt: 'Consider $A = \\begin{bmatrix} 3 & 4 \\\\ -9 & -9 \\end{bmatrix}$. Which statement is true?',
    choices: {
      A: '$A$ has 2 complex eigenvalues and is not diagonalizable.',
      B: '$A$ has 2 distinct real eigenvalues and is diagonalizable.',
      C: '$A$ has 1 repeated eigenvalue and is diagonalizable.',
      D: '$A$ has 1 repeated eigenvalue and is not diagonalizable.',
    },
    explanation:
      '$(\\lambda + 3)^2 = 0$ gives one repeated eigenvalue $\\lambda = -3$ (algebraic multiplicity $2$), while $\\operatorname{rank}(A + 3I) = 1 \\Rightarrow$ geometric multiplicity $1 < 2$, so $A$ is not diagonalizable.',
  },
  'hk251-2512-q21': {
    prompt:
      'Suppose initially the suburban population is $6000$ and the city center population is $7997$. After $5$ years, what is the suburban population (rounded to the nearest integer)?',
    explanation:
      'With symmetric Markov matrix $M = \\begin{bmatrix} 0.96 & 0.04 \\\\ 0.04 & 0.96 \\end{bmatrix}$, computing $M^5 (6000, 7997)^T$ gives approximately $6339.67 \\approx 6340$ residents in the suburbs.',
  },
  'hk251-2512-q22': {
    prompt: 'At equilibrium, what percentage of the total city population lives in the suburbs?',
    explanation:
      'Solving $MX = X$ gives $x_1 = x_2$, so each region holds $50.0\\%$ of the population.',
  },

  // ================= EXAM 4 (HK252 - 0007) =================
  'hk252-0007-q01': {
    prompt:
      'Let $A$ be a square matrix of order $n \\ge 2$ with exactly $2$ distinct eigenvalues $\\lambda_1 = 2$ and $\\lambda_2 = -2$. Let $f(x) = 4x^2 + 5$. What is the set of eigenvalues of $B = f(A)$?',
    explanation:
      '$f(2) = 4(4) + 5 = 21$ and $f(-2) = 4(4) + 5 = 21$, so the only eigenvalue of $B$ is $21$.',
  },
  'hk252-0007-q02': {
    prompt:
      'Consider the linear map $f: \\mathbb{R}^2 \\to \\mathbb{R}^2$ given by $f(x_1, x_2) = (2x_1 + 2x_2,\\; -x_1 - x_2)$. Given $y = (m, -5) \\in \\operatorname{Im}(f)$, find $m$.',
    explanation:
      'Every vector in $\\operatorname{Im}(f)$ has the form $(2t, -t)$, so $m = -2(-5) = 10$.',
  },
  'hk252-0007-q03': {
    prompt:
      'In $\\mathbb{R}^3$, let $M = \\{(2, 5, 5),\\; (5, 1, 4),\\; (2, -1, m)\\}$. Find $m$ so that $M$ spans $\\mathbb{R}^3$.',
    explanation:
      'Taking the determinant of the $3 \\times 3$ matrix gives $-23m + 13 \\neq 0 \\iff m \\neq \\frac{13}{23}$.',
  },
  'hk252-0007-q04': {
    prompt:
      'Let $f : \\mathbb{R}^3 \\to \\mathbb{R}^3$ have matrix $A_E = \\begin{bmatrix} 22 & 31 & -41 \\\\ -2 & -6 & 3 \\\\ 13 & 14 & -25 \\end{bmatrix}$ in basis $E = \\{(-1, 2, 1),\\; (-3, 3, 1),\\; (1, -3, -2)\\}$. Find $f(5, -2, -2)$.',
    explanation:
      'First solve $E[x]_E = (5, -2, -2)^T$ to get $[x]_E = (2, -2, 1)^T$. Then $[f(x)]_E = A_E [x]_E = (-59, 11, -27)^T$, and $f(x) = E[f(x)]_E = (-7, -13, -3)^T$.',
  },
  'hk252-0007-q05': {
    prompt:
      'In $\\mathbb{R}^3$, let $M = \\{(3, 2, 1),\\; (2, 1, -1),\\; (1, 1, 1)\\}$ and $x = (1, 1, m)$. Find $m$ so that $x$ is a linear combination of $M$.',
    choices: { D: 'No such $m$ exists.' },
    explanation:
      'The determinant of the 3 vectors in $M$ is $-3 \\neq 0$, so $M$ is a basis of $\\mathbb{R}^3$. Hence every vector $x$ is a linear combination of $M$, i.e., $m \\in \\mathbb{R}$.',
  },
  'hk252-0007-q06': {
    prompt:
      'How many of the following are sufficient conditions for a square matrix $A$ to be diagonalizable?\n(1) Every eigenvalue of $A$ has a corresponding eigenvector.\n(2) $\\det(A) \\neq 0$ or $\\det(A) = 0$.\n(3) $A$ is invertible.\n(4) $A = P \\cdot D \\cdot P^{-1}$, where $P$ is invertible and $D$ is diagonal.',
    explanation:
      '(1), (2) hold for all square matrices; (3) only excludes $\\lambda = 0$. Only (4) is the definition of diagonalizability, so there is $1$ sufficient condition.',
  },
  'hk252-0007-q07': {
    prompt:
      'Consider $f: \\mathbb{R}^2 \\to \\mathbb{R}^2$ given by $f(x_1, x_2) = (x_1 + 2x_2,\\; x_1 + 2x_2)$. Find $m$ so that $x = (-5, m) \\in \\ker(f)$.',
    explanation: '$-5 + 2m = 0 \\iff m = \\frac{5}{2}$.',
  },
  'hk252-0007-q08': {
    prompt:
      'Consider $A = \\begin{bmatrix} 5 & 1 & -2 & -1 \\\\ -3 & -3 & 3 & 3 \\\\ -4 & -4 & 4 & 4 \\end{bmatrix}$. Find a basis for the solution space $V = \\{x \\in \\mathbb{R}^4 \\mid Ax = 0\\}$.',
    explanation:
      'Row reduction yields $x_1 = \\frac{1}{4} x_3$ and $x_2 = \\frac{3}{4} x_3 + x_4$. Setting $(x_3, x_4) = (1, 0)$ and $(0, 1)$ gives $\\left\\{\\left(\\frac{1}{4}, \\frac{3}{4}, 1, 0\\right),\\; (0, 1, 0, 1)\\right\\}$.',
  },
  'hk252-0007-q09': {
    prompt:
      'Let $f: \\mathbb{R}^3 \\to \\mathbb{R}^3$ be linear with $f(2, 1, 3) = (15, 5, -2)$, $f(-3, 3, -2) = (-4, -1, 1)$, and $f(2, -1, -3) = (-3, 7, -6)$. Find the formula for $f(x_1, x_2, x_3)$.',
    explanation:
      'Computing $A = f(E) E^{-1}$ yields $\\begin{bmatrix} 3 & 3 & 2 \\\\ 3 & 2 & -1 \\\\ -2 & -1 & 1 \\end{bmatrix}$, so $f(x_1, x_2, x_3) = (3x_1 + 3x_2 + 2x_3,\\; 3x_1 + 2x_2 - x_3,\\; -2x_1 - x_2 + x_3)$.',
  },
  'hk252-0007-q10': {
    prompt:
      'Consider $A = \\begin{bmatrix} 2 & -3 & 2 & 2 \\\\ 1 & -2 & 1 & a \\\\ 2 & 1 & -2 & b \\\\ 1 & 3 & -2 & c \\end{bmatrix}$. Find the coefficient of $b$ in the expansion of $\\det(A)$.',
    explanation:
      'The coefficient of $b = a_{34}$ is its cofactor $C_{34} = -\\det\\begin{bmatrix} 2 & -3 & 2 \\\\ 1 & -2 & 1 \\\\ 1 & 3 & -2 \\end{bmatrix} = -3$.',
  },
  'hk252-0007-q11': {
    prompt:
      'Consider $A = \\begin{bmatrix} 2 & -16 \\\\ 0 & -2 \\end{bmatrix}$. Among $v_1 = (-1, -4)$, $v_2 = (-1, 5)$, $v_3 = (-2, 0)$, and $v_4 = (4, 1)$, how many are eigenvectors of $A$?',
    explanation:
      '$Av_3 = 2v_3$ and $Av_4 = -2v_4$, whereas $Av_1$ and $Av_2$ are not scalar multiples of $v_1, v_2$. Thus $2$ vectors are eigenvectors.',
  },
  'hk252-0007-q12': {
    prompt:
      'In $\\mathbb{R}^2$ with inner product $(x, y) = 4x_1 y_1 - 4x_1 y_2 - 4x_2 y_1 + 5x_2 y_2$, compute the length of $u = (2, -1)$.',
    explanation: '$\\|u\\| = \\sqrt{4(4) - 4(-2) - 4(-2) + 5(1)} = \\sqrt{37}$.',
  },
  'hk252-0007-q13': {
    prompt:
      'In $\\mathbb{R}^2$, let $P = \\begin{bmatrix} 2 & -1 \\\\ 1 & -1 \\end{bmatrix}$ be the change-of-basis matrix from $E$ to $F$. Given $[x]_E = \\begin{bmatrix} 1 \\\\ 5 \\end{bmatrix}$, find $[x]_F$.',
    explanation: '$[x]_F = P [x]_E = \\begin{bmatrix} 2 & -1 \\\\ 1 & -1 \\end{bmatrix}\\begin{bmatrix} 1 \\\\ 5 \\end{bmatrix} = \\begin{bmatrix} -3 \\\\ -4 \\end{bmatrix}$.',
  },
  'hk252-0007-q14': {
    prompt: 'Consider $A = \\begin{bmatrix} -3 & -1 \\\\ 0 & -4 \\end{bmatrix}$. All eigenvalues of $A$ are:',
    explanation: 'Since $A$ is upper triangular, its eigenvalues are the diagonal entries $-3$ and $-4$.',
  },
  'hk252-0007-q15': {
    prompt: 'Which map from $\\mathbb{R}^2 \\to \\mathbb{R}^2$ is NOT a linear transformation?',
    explanation: 'Choice C contains $\\frac{2}{x_2}$, which is nonlinear (and undefined at $x_2 = 0$).',
  },
  'hk252-0007-q16': {
    prompt:
      'In $\\mathbb{R}^2$ with inner product $(x, y) = 3x_1 y_1 + x_1 y_2 + x_2 y_1 + 3x_2 y_2$, let $u = (1, 3)$ and $v = (3, m)$. Find $m$ such that $u \\perp v$.',
    explanation: '$(u, v) = 9 + m + 9 + 9m = 18 + 10m = 0 \\iff m = -\\frac{9}{5}$.',
  },
  'hk252-0007-q17': {
    prompt:
      'In $\\mathbb{R}^2$ with inner product $(x, y) = 2x_1 y_1 + 2x_1 y_2 + 2x_2 y_1 + 3x_2 y_2$, let $V = \\langle (-2, 2) \\rangle$. Find $m$ such that $u = (-1, m) \\in V^\\perp$.',
    explanation: '$((-2, 2), (-1, m)) = 4 - 4m - 4 + 6m = 2m = 0 \\iff m = 0$.',
  },
  'hk252-0007-q18': {
    prompt:
      'Consider $A = \\begin{bmatrix} -30 & 24 & -16 \\\\ -56 & 46 & -32 \\\\ -28 & 24 & -18 \\end{bmatrix}$. Find all eigenvectors corresponding to $\\lambda = 2$.',
    explanation: 'Solving $(A - 2I)x = 0$ gives $x_1 = x_3$ and $x_2 = 2x_3$, hence $(t, 2t, t)$ with $t \\neq 0$.',
  },
  'hk252-0007-q19': {
    prompt:
      'In $\\mathbb{R}^2$, given basis $E = \\{(-1, 0),\\; (4, 1)\\}$ and $x = (-2, -4)$, find $[x]_E$.',
    explanation: 'Solving $a(-1, 0) + b(4, 1) = (-2, -4)$ gives $b = -4$ and $a = -14$.',
  },
  'hk252-0007-q20': {
    prompt: 'Which expression below defines an inner product on $\\mathbb{R}^3$?',
    explanation:
      'Choice C is the standard dot product on $\\mathbb{R}^3$. Choice A has a negative diagonal entry, B is asymmetric, and D vanishes on $e_3$.',
  },
  'hk252-0007-q21': {
    prompt: 'The Leslie matrix of this model is:',
    explanation:
      'Row 1 holds birth rates $(0.6, 2.3, 3)$, the subdiagonal holds survival rates $(0.7, 0.8)$, and the open class III ("8 months and older") keeps survival rate $0.3$ at entry $(3, 3)$.',
  },
  'hk252-0007-q22': {
    prompt: 'After $12$ months, how many individuals are in class II? (Round to the nearest integer.)',
    explanation:
      '12 months corresponds to $3$ cycles of $4$ months starting from $X_0 = (200, 200, 200)^T$. $X_1 = (1180, 140, 220)^T$, $X_2 = (1690, 826, 178)^T$, and class II of $X_3$ is $0.7 \\times 1690 = 1183$.',
  },

  // ================= EXAM 5 (HK253 - 2086) =================
  'hk253-2086-q01': {
    prompt: 'Which expression below defines an inner product?',
    explanation:
      'Choice A is the standard inner product on $\\mathbb{R}^3$. B is neither symmetric nor bilinear, C has $\\Delta_2 = -7 < 0$, and D has negative entry $-2$.',
  },
  'hk253-2086-q02': {
    prompt:
      'In $\\mathbb{R}^2$ with the standard inner product, let $f$ be the orthogonal projection onto $\\Delta: 4x_1 + 2x_2 = 0$. Find $f(x_1, x_2)$.',
    explanation:
      'Using direction $(1, -2)$ and normal $(2, 1)$, $A = \\frac{1}{5}\\begin{bmatrix} 1 & -2 \\\\ -2 & 4 \\end{bmatrix}$, so $f(x_1, x_2) = \\left(\\frac{x_1}{5} - \\frac{2x_2}{5},\\; -\\frac{2x_1}{5} + \\frac{4x_2}{5}\\right)$.',
  },
  'hk253-2086-q03': {
    prompt:
      'In $\\mathbb{R}^2$ with inner product $(x, y) = 3x_1 y_1 - 2x_1 y_2 - 2x_2 y_1 + 5x_2 y_2$, compute the length of $u = (3, -2)$.',
    explanation: '$\\|u\\| = \\sqrt{27 + 12 + 12 + 20} = \\sqrt{71}$.',
  },
  'hk253-2086-q04': {
    prompt: 'Consider $A = \\begin{bmatrix} 2 & 0 & 0 \\\\ -1 & 1 & 0 \\\\ 2 & 4 & 3 \\end{bmatrix}$. The set of all eigenvalues of $A$ is:',
    explanation: 'Since $A$ is lower triangular, its eigenvalues are the diagonal entries $\\{2, 1, 3\\}$.',
  },
  'hk253-2086-q05': {
    prompt:
      'Consider $f: \\mathbb{R}^2 \\to \\mathbb{R}^2$ given by $f(x_1, x_2) = (3x_1 + 2x_2,\\; 6x_1 + 4x_2)$. Find $m$ so that $x = (-3, m) \\in \\ker(f)$.',
    explanation: '$3(-3) + 2m = 0 \\iff m = \\frac{9}{2}$.',
  },
  'hk253-2086-q06': {
    prompt: 'Consider $A = \\begin{bmatrix} 3 & -2 \\\\ m & 1 \\end{bmatrix}$. The characteristic polynomial $P_A(x)$ of $A$ is:',
    explanation: '$P_A(x) = \\det(A - xI) = (3 - x)(1 - x) + 2m = x^2 - 4x + 3 + 2m$.',
  },
  'hk253-2086-q07': {
    prompt:
      'Consider $A = \\begin{bmatrix} -28 & -42 & -54 \\\\ 48 & 80 & 108 \\\\ -24 & -42 & -58 \\end{bmatrix}$ and $x = (m, -2, 3)^T$. Find $m$ so that $x$ is an eigenvector of $A$.',
    explanation:
      'Matching ratios of $Ax$ and $x$ on components 2 and 3 yields $\\frac{48m + 164}{-2} = \\frac{-24m - 90}{3} \\iff m = -\\frac{13}{4}$ (with $\\lambda = -4$).',
  },
  'hk253-2086-q08': {
    prompt:
      'In $\\mathbb{R}^3$ with inner product $(x, y) = 3x_1 y_1 + x_2 y_2 - x_2 y_3 - x_3 y_2 + 3x_3 y_3$, let $u = (-2, 1, 3)$ and $v = (3, -2, m)$. Find $m$ so that $u \\perp v$.',
    explanation: '$(u, v) = -18 - 2 - m + 6 + 9m = -14 + 8m = 0 \\iff m = \\frac{7}{4}$.',
  },
  'hk253-2086-q09': {
    prompt:
      'Given $f(x_1, x_2, x_3) = (2x_1 - 2x_2 - 3x_3,\\; -3x_1 - x_2 - 3x_3,\\; -x_1 + 3x_2 + x_3)$ and $g(x_1, x_2, x_3) = (x_1 - 3x_2 - 3x_3,\\; 3x_1 + x_2 + x_3,\\; -x_1 + 2x_2 + 2x_3)$, find the standard matrix of $f \\circ g$.',
    explanation:
      '$A_{f \\circ g} = A_f \\cdot A_g = \\begin{bmatrix} -1 & -14 & -14 \\\\ -3 & 2 & 2 \\\\ 7 & 8 & 8 \\end{bmatrix}$.',
  },
  'hk253-2086-q10': {
    prompt:
      'Let $A$ of order $3$ have eigenvector $v = (4, 2, 2)^T$ corresponding to $\\lambda = -4$. Compute $(A^2 + 3A) \\cdot v$.',
    explanation: '$(A^2 + 3A)v = ((-4)^2 + 3(-4))v = 4(4, 2, 2)^T = (16, 8, 8)^T$.',
  },
  'hk253-2086-q11': {
    prompt:
      'Consider $A = \\begin{bmatrix} 1 & 2 & -1 & 3 \\\\ 2 & 1 & -3 & a \\\\ 3 & -1 & 2 & b \\\\ -1 & 2 & 1 & c \\end{bmatrix}$. Find the coefficient of $b$ in the expansion of $\\det(A)$.',
    explanation:
      'The coefficient of $b = a_{34}$ is $C_{34} = -\\det\\begin{bmatrix} 1 & 2 & -1 \\\\ 2 & 1 & -3 \\\\ -1 & 2 & 1 \\end{bmatrix} = -4$.',
  },
  'hk253-2086-q12': {
    prompt:
      'Consider $f: \\mathbb{R}^2 \\to \\mathbb{R}^2$ given by $f(x_1, x_2) = (-x_1 + 2x_2,\\; x_1 - 2x_2)$. Find $m$ so that $y = (-6, m) \\in \\operatorname{Im}(f)$.',
    explanation: 'Every vector in $\\operatorname{Im}(f)$ has the form $(t, -t)$, so $m = 6$.',
  },
  'hk253-2086-q13': {
    prompt:
      'Find $m$ so that $A = \\begin{bmatrix} 1 & -3 & 1 & -1 & -2 \\\\ 2 & 1 & 2 & 0 & -1 \\\\ -1 & -4 & -1 & m & -1 \\\\ 0 & -7 & 0 & -2 & -3 \\end{bmatrix}$ has rank $2$.',
    explanation:
      'Row operations reduce row 2 to $(0, 7, 0, 2, 3)$, row 3 to $(0, -7, 0, m-1, -3)$, and row 4 to $(0, -7, 0, -2, -3)$. For $\\operatorname{rank}(A) = 2$, row 3 must match row 4, giving $m - 1 = -2 \\iff m = -1$.',
  },
  'hk253-2086-q14': {
    prompt:
      'In $\\mathbb{R}^3$, let $M = \\{(1, 2, -1),\\; (2, 1, 1),\\; (3, 3, 0)\\}$ and $x = (4, 5, m)$. Find $m$ so that $x$ is a linear combination of $M$.',
    choices: { C: 'No such $m$ exists.' },
    explanation:
      'Since $(3, 3, 0) = (1, 2, -1) + (2, 1, 1)$, $\\operatorname{rank}(M) = 2$. Solving $a(1, 2, -1) + b(2, 1, 1) = (4, 5, m)$ gives $a = 2, b = 1$, hence $m = -1$.',
  },
  'hk253-2086-q15': {
    prompt:
      'In $\\mathbb{R}^2$, given $P_{F \\leftarrow E} = \\begin{bmatrix} -1 & 4 \\\\ 0 & -1 \\end{bmatrix}$ and $[x]_F = (15, -4)^T$, find $[x]_E$.',
    explanation:
      '$[x]_E = P_{F \\leftarrow E}^{-1}[x]_F = \\begin{bmatrix} -1 & -4 \\\\ 0 & -1 \\end{bmatrix}\\begin{bmatrix} 15 \\\\ -4 \\end{bmatrix} = \\begin{bmatrix} 1 \\\\ 4 \\end{bmatrix}$.',
  },
  'hk253-2086-q16': {
    prompt:
      'Consider $A = \\begin{bmatrix} 3 & 1 & -5 & 5 \\\\ -2 & -2 & 4 & -2 \\\\ 3 & 3 & -6 & 3 \\end{bmatrix}$. Find a basis for the solution space $V = \\{x \\in \\mathbb{R}^4 \\mid Ax = 0\\}$.',
    explanation:
      'Row reduction yields $x_1 = \\frac{3}{2} x_3 - 2x_4$ and $x_2 = \\frac{1}{2} x_3 + x_4$. Setting $(x_3, x_4) = (1, 0)$ and $(0, 1)$ gives $\\left\\{\\left(\\frac{3}{2}, \\frac{1}{2}, 1, 0\\right),\\; (-2, 1, 0, 1)\\right\\}$.',
  },
  'hk253-2086-q17': {
    prompt:
      'In $\\mathbb{R}^3$, let $M = \\{(1, 3, 2),\\; (2, -1, 3),\\; (4, 1, m)\\}$. Find $m$ so that $M$ spans $\\mathbb{R}^3$.',
    explanation: 'Taking the determinant gives $-7m + 45 \\neq 0 \\iff m \\neq \\frac{45}{7}$.',
  },
  'hk253-2086-q18': {
    prompt:
      'In $\\mathbb{R}^2$ with inner product $(x, y) = 5x_1 y_1 - 2x_1 y_2 - 2x_2 y_1 + 2x_2 y_2$, let $V = \\langle (2, 1) \\rangle$. Find $m$ so that $u = (-1, m) \\in V^\\perp$.',
    explanation: '$((2, 1), (-1, m)) = -10 - 4m + 2 + 2m = -8 - 2m = 0 \\iff m = -4$.',
  },
  'hk253-2086-q19': {
    prompt:
      'Let $f : \\mathbb{R}^3 \\to \\mathbb{R}^3$ have matrix $A_E = \\begin{bmatrix} -11 & -9 & 10 \\\\ 11 & 10 & -7 \\\\ -6 & -5 & 4 \\end{bmatrix}$ in basis $E = \\{(1, 0, 1),\\; (2, 1, 1),\\; (1, 2, 0)\\}$. Find $f(2, -3, 4)$.',
    explanation:
      'Solve $E[x]_E = (2, -3, 4)^T \\Rightarrow [x]_E = (5, -1, -1)^T$, then $[f(x)]_E = A_E [x]_E = (-56, 52, -29)^T$, and $f(2, -3, 4) = E[f(x)]_E = (19, -6, -4)^T$.',
  },
  'hk253-2086-q20': {
    prompt:
      'Consider $A = \\begin{bmatrix} 5 & 2 & -2 \\\\ 3 & 12 & 3 \\\\ -2 & 0 & 7 \\end{bmatrix}$. Find all eigenvectors corresponding to $\\lambda = 3$.',
    explanation:
      'Solving $(A - 3I)x = 0$ gives $x_1 = 2x_3$ and $x_2 = -x_3$, hence $(2t, -t, t)$ with $t \\neq 0$.',
  },
  'hk253-2086-q21': {
    prompt: 'The Leslie matrix of this model is:',
    explanation:
      'Row 1 holds birth rates $(0.8, 5.3, 2)$, the subdiagonal holds survival rates $(0.7, 0.8)$, and the open class III ("4 years and older") has survival rate $0.3$ at entry $(3, 3)$.',
  },
  'hk253-2086-q22': {
    prompt: 'After $6$ years, how many individuals are in class II? (Round to the nearest integer.)',
    explanation:
      '6 years corresponds to $3$ cycles of $2$ years starting from $X_0 = (100, 100, 100)^T$. $X_1 = (810, 70, 110)^T$, $X_2 = (1239, 567, 89)^T$, and class II of $X_3$ is $0.7 \\times 1239 = 867.3 \\approx 867$.',
  },
};

export function getExamMetaEn(examId: string): ExamMetaEn | undefined {
  return EXAM_META_EN[examId];
}

export function getGroupEn(groupId: string): GroupTranslationEn | undefined {
  return GROUP_EN[groupId];
}

export function getQuestionEn(questionId: string): QuestionTranslationEn | undefined {
  return QUESTION_EN[questionId];
}
