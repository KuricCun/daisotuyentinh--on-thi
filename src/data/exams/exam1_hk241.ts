import type { Exam } from '../../types/exam';

export const EXAM_1_HK241: Exam = {
  id: 'hk241-1111',
  title: 'Đề thi Cuối kỳ — HK I (2024–2025)',
  semester: 'HK I · 2024–2025',
  examDate: '23/12/2024',
  examCode: '1111',
  source: 'ĐH Bách Khoa — ĐHQG TP.HCM',
  durationMinutes: 70,
  totalQuestions: 22,
  choiceCount: 5,
  groups: [
    {
      id: 'hk241-g-2-5',
      label: 'Đề từ Câu 2 đến Câu 5',
      sharedStem:
        'Trong không gian véc tơ $\\mathbb{R}_3$, cho tích vô hướng $(x, y) = x_1 y_1 + 3x_2 y_2 + 2x_3 y_3$ và không gian con $F = \\langle u = (1, 2, -2),\\; v = (3, 1, -2) \\rangle$.',
    },
    {
      id: 'hk241-g-6-7',
      label: 'Đề từ Câu 6 đến Câu 7',
      sharedStem:
        'Cho ánh xạ tuyến tính $f : \\mathbb{R}_3 \\to \\mathbb{R}_3$, $f(x_1, x_2, x_3) = (x_1 + x_2 + 3x_3,\\; 2x_1 + 3x_2 - 2x_3,\\; x_1 + 11x_3)$.',
    },
    {
      id: 'hk241-g-8-9',
      label: 'Đề từ Câu 8 đến Câu 9',
      sharedStem:
        'Trong mặt phẳng $(Oxy)$, cho $f$ là phép quay quanh gốc tọa độ $O$ một góc $135^\\circ$ ngược chiều kim đồng hồ và $g$ là phép trượt theo phương $Ox$ với tỉ số $k = 4$ (tức là $g(x, y) = (x + 4y, y)$).',
    },
    {
      id: 'hk241-g-10-12',
      label: 'Đề từ Câu 10 đến Câu 12',
      sharedStem:
        'Cho ánh xạ tuyến tính $f : \\mathbb{R}_3 \\to \\mathbb{R}_3$ thỏa mãn $f(1, -1, 2) = (2, 2, 1)$, $f(-2, 3, 1) = (2, 1, -1)$, $f(4, -5, 2) = (-2, 0, 3)$.',
    },
    {
      id: 'hk241-g-13-16',
      label: 'Đề từ Câu 13 đến Câu 16',
      sharedStem: 'Cho ma trận $A = \\begin{bmatrix} 4 & m \\\\ 2 & 7 \\end{bmatrix}$.',
    },
    {
      id: 'hk241-g-17-19',
      label: 'Đề từ Câu 17 đến Câu 19',
      sharedStem:
        'Trong một thị trấn có $13000$ hộ dân sử dụng dịch vụ $A, B$ và $C$, mỗi hộ chỉ dùng đúng một dịch vụ. Sau mỗi năm sẽ có một số hộ thay đổi từ dịch vụ này sang dịch vụ kia. Ma trận Markov thể hiện sự thay đổi là\n$$M = \\begin{bmatrix} 0.86 & 0.14 & 0.06 \\\\ 0.06 & 0.72 & 0.1 \\\\ 0.08 & 0.14 & 0.84 \\end{bmatrix}.$$\nGiả sử ban đầu có $4400$ hộ sử dụng dịch vụ $A$, $3600$ hộ sử dụng dịch vụ $B$ và $5000$ hộ sử dụng dịch vụ $C$. Giả thiết rằng số người đăng ký mới và bỏ không sử dụng dịch vụ là không đáng kể.',
    },
    {
      id: 'hk241-g-20-22',
      label: 'Đề từ Câu 20 đến Câu 22',
      sharedStem:
        'Cho $A \\in M_2(\\mathbb{R})$ và $E = \\{e_1, e_2\\}$ là một cơ sở của $\\mathbb{R}^2$. Biết rằng $Ae_1 = -e_1 + 2e_2$ và $Ae_2 = 2e_1 + 2e_2$.',
    },
  ],
  questions: [
    {
      id: 'hk241-1111-q01',
      number: 1,
      topic: 'euclidean',
      prompt:
        'Trong không gian véc tơ $P_2[x]$ với tích vô hướng $(f, g) = \\int_0^1 f(x)g(x)\\,dx$, cho đa thức $p(x) = 5x^2 - 12x + 9$. Tính độ dài của $p$.',
      choices: [
        { key: 'A', content: '$\\sqrt{13}$.' },
        { key: 'B', content: '$\\sqrt{33}$.' },
        { key: 'C', content: '$\\sqrt{26}$.' },
        { key: 'D', content: '$\\sqrt{73}$.' },
        { key: 'E', content: 'Các câu khác sai.' },
      ],
      correctKey: 'C',
      explanation:
        'Ta có $\\|p\\|^2 = (p, p) = \\int_0^1 (5x^2 - 12x + 9)^2\\,dx = \\int_0^1 (25x^4 - 120x^3 + 234x^2 - 216x + 81)\\,dx = 5 - 30 + 78 - 108 + 81 = 26$. Vậy $\\|p\\| = \\sqrt{26}$.',
    },
    {
      id: 'hk241-1111-q02',
      number: 2,
      groupId: 'hk241-g-2-5',
      topic: 'euclidean',
      prompt: 'Tính tích vô hướng giữa 2 véc tơ $u$ và $v$.',
      choices: [
        { key: 'A', content: '$7$.' },
        { key: 'B', content: 'Các câu khác sai.' },
        { key: 'C', content: '$17$.' },
        { key: 'D', content: '$9$.' },
        { key: 'E', content: '$18$.' },
      ],
      correctKey: 'C',
      explanation:
        'Áp dụng công thức $(u, v) = 1\\cdot 3 + 3\\cdot (2\\cdot 1) + 2\\cdot ((-2)\\cdot(-2)) = 3 + 6 + 8 = 17$.',
    },
    {
      id: 'hk241-1111-q03',
      number: 3,
      groupId: 'hk241-g-2-5',
      topic: 'euclidean',
      prompt: 'Tìm tất cả các giá trị của $m$ để véc tơ $y = \\left(4, \\frac{8}{3}, m\\right) \\in F^\\perp$.',
      choices: [
        { key: 'A', content: '$m = 3$.' },
        { key: 'B', content: 'Các câu khác sai.' },
        { key: 'C', content: '$m = 5$.' },
        { key: 'D', content: '$m = 0$.' },
        { key: 'E', content: '$m = 8$.' },
      ],
      correctKey: 'C',
      explanation:
        '$y \\in F^\\perp \\iff \\begin{cases} (y, u) = 0 \\\\ (y, v) = 0 \\end{cases}$. Với $(y, u) = 4\\cdot 1 + 3\\cdot \\frac{8}{3}\\cdot 2 + 2\\cdot m(-2) = 4 + 16 - 4m = 0 \\Rightarrow m = 5$. Kiểm tra $(y, v) = 4\\cdot 3 + 3\\cdot \\frac{8}{3}\\cdot 1 + 2\\cdot 5(-2) = 12 + 8 - 20 = 0$ (thỏa mãn). Vậy $m = 5$.',
    },
    {
      id: 'hk241-1111-q04',
      number: 4,
      groupId: 'hk241-g-2-5',
      topic: 'vector-subspace',
      prompt: 'Cho hai số thực $m, n$ và véc tơ $x = (-7, m, n)$. Tìm điều kiện của $m, n$ để $x \\in F$.',
      choices: [
        { key: 'A', content: 'Đáp án khác.' },
        { key: 'B', content: '$-4m - 5n + 14 = 0$.' },
        { key: 'C', content: '$-3m - 7n + 17 = 0$.' },
        { key: 'D', content: '$-6m - 4n + 11 = 0$.' },
        { key: 'E', content: '$-2m - 5n + 15 = 0$.' },
      ],
      correctKey: 'B',
      explanation:
        '$x \\in F = \\langle u, v\\rangle$ khi và chỉ khi $x$ là tổ hợp tuyến tính của $u, v$, tức định thức $\\det\\begin{bmatrix} 1 & 3 & -7 \\\\ 2 & 1 & m \\\\ -2 & -2 & n \\end{bmatrix} = 0$. Khai triển được $(-2n - 2m) + 14 - 4m - 3n = -4m - 5n + 14 = 0$ (chính xác hơn: $1(n+2m) - 3(2n+2m) - 7(-4+2) = -4m - 5n + 14 = 0$).',
    },
    {
      id: 'hk241-1111-q05',
      number: 5,
      groupId: 'hk241-g-2-5',
      topic: 'euclidean',
      prompt: 'Biết $x = (-7, m, n)$ là hình chiếu của $z = \\left(-11, -\\frac{5}{3}, -3\\right)$ xuống không gian con $F$. Tìm $m + n$.',
      choices: [
        { key: 'A', content: '$6$.' },
        { key: 'B', content: '$8$.' },
        { key: 'C', content: '$3$.' },
        { key: 'D', content: '$2$.' },
        { key: 'E', content: 'Các câu khác sai.' },
      ],
      correctKey: 'C',
      explanation:
        'Vì $x$ là hình chiếu vuông góc của $z$ xuống $F$, ta có $z - x = \\left(-4, -\\frac{5}{3} - m, -3 - n\\right) \\in F^\\perp$. Giải hệ $(z - x, u) = 0$ và $(z - x, v) = 0$:\n$\\begin{cases} -4 + 3\\cdot 2(-\\frac{5}{3}-m) + 2(-2)(-3-n) = 0 \\\\ -12 + 3\\cdot 1(-\\frac{5}{3}-m) + 2(-2)(-3-n) = 0 \\end{cases} \\iff \\begin{cases} -6m + 4n = 2 \\\\ -3m + 4n = 5 \\end{cases} \\Rightarrow m = 1, n = 2$. Do đó $m + n = 3$.',
    },
    {
      id: 'hk241-1111-q06',
      number: 6,
      groupId: 'hk241-g-6-7',
      topic: 'linear-map',
      prompt: 'Ma trận của $f$ trong cơ sở chính tắc là',
      choices: [
        { key: 'A', content: '$\\begin{bmatrix} 1 & 1 & 3 \\\\ 2 & 3 & -2 \\\\ 1 & 0 & 11 \\end{bmatrix}$.' },
        { key: 'B', content: '$\\begin{bmatrix} 6 & 7 & 10 \\\\ 7 & 10 & -3 \\\\ 10 & -3 & 134 \\end{bmatrix}$.' },
        { key: 'C', content: '$\\begin{bmatrix} 1 & 2 & 1 \\\\ 1 & 3 & 0 \\\\ 3 & -2 & 11 \\end{bmatrix}$.' },
        { key: 'D', content: '$\\begin{bmatrix} 11 & -1 & 34 \\\\ -1 & 17 & -20 \\\\ 34 & -20 & 122 \\end{bmatrix}$.' },
        { key: 'E', content: 'Các câu khác sai.' },
      ],
      correctKey: 'A',
      explanation:
        'Xếp hệ số của $(x_1, x_2, x_3)$ trong từng thành phần ảnh thành các hàng của ma trận: hàng 1 là $(1, 1, 3)$, hàng 2 là $(2, 3, -2)$, hàng 3 là $(1, 0, 11)$.',
    },
    {
      id: 'hk241-1111-q07',
      number: 7,
      groupId: 'hk241-g-6-7',
      topic: 'linear-map',
      prompt: 'Tìm tất cả các giá trị của $m$ để véc tơ $x = (-11, m, 1) \\in \\operatorname{Ker}(f)$.',
      choices: [
        { key: 'A', content: '$m = 9$.' },
        { key: 'B', content: '$m = 8$.' },
        { key: 'C', content: '$m = 6$.' },
        { key: 'D', content: 'Các câu khác sai.' },
        { key: 'E', content: '$m = 7$.' },
      ],
      correctKey: 'B',
      explanation:
        '$x \\in \\operatorname{Ker}(f) \\iff f(-11, m, 1) = (0, 0, 0) \\iff \\begin{cases} -11 + m + 3 = 0 \\\\ -22 + 3m - 2 = 0 \\\\ -11 + 11 = 0 \\end{cases} \\iff m = 8$.',
    },
    {
      id: 'hk241-1111-q08',
      number: 8,
      groupId: 'hk241-g-8-9',
      topic: 'linear-map',
      prompt: 'Ma trận của $f$ trong cơ sở chính tắc là',
      choices: [
        { key: 'A', content: 'Các câu khác sai.' },
        { key: 'B', content: '$\\begin{bmatrix} -1 & 1 \\\\ -1 & -1 \\end{bmatrix}$.' },
        { key: 'C', content: '$\\begin{bmatrix} -\\frac{\\sqrt{2}}{2} & -\\frac{\\sqrt{2}}{2} \\\\ \\frac{\\sqrt{2}}{2} & -\\frac{\\sqrt{2}}{2} \\end{bmatrix}$.' },
        { key: 'D', content: '$\\begin{bmatrix} -\\frac{\\sqrt{2}}{2} & \\frac{\\sqrt{2}}{2} \\\\ -\\frac{\\sqrt{2}}{2} & -\\frac{\\sqrt{2}}{2} \\end{bmatrix}$.' },
        { key: 'E', content: '$\\begin{bmatrix} -1 & -1 \\\\ 1 & -1 \\end{bmatrix}$.' },
      ],
      correctKey: 'C',
      explanation:
        'Ma trận phép quay ngược chiều kim đồng hồ góc $\\alpha = 135^\\circ$ là $\\begin{bmatrix} \\cos 135^\\circ & -\\sin 135^\\circ \\\\ \\sin 135^\\circ & \\cos 135^\\circ \\end{bmatrix} = \\begin{bmatrix} -\\frac{\\sqrt{2}}{2} & -\\frac{\\sqrt{2}}{2} \\\\ \\frac{\\sqrt{2}}{2} & -\\frac{\\sqrt{2}}{2} \\end{bmatrix}$.',
    },
    {
      id: 'hk241-1111-q09',
      number: 9,
      groupId: 'hk241-g-8-9',
      topic: 'linear-map',
      prompt: 'Cho véc tơ $(1, 4)$ quay quanh gốc tọa độ một góc $135^\\circ$, sau đó trượt theo phương $x$ với tỉ số $4$ ta thu được véc tơ nào sau đây?',
      choices: [
        { key: 'A', content: '$\\left(-\\frac{17\\sqrt{2}}{2}, -\\frac{3\\sqrt{2}}{2}\\right)$.' },
        { key: 'B', content: '$\\left(-\\frac{17\\sqrt{2}}{2}, -\\frac{5\\sqrt{2}}{2}\\right)$.' },
        { key: 'C', content: 'Các câu khác sai.' },
        { key: 'D', content: '$\\left(-\\frac{21\\sqrt{2}}{2}, \\frac{13\\sqrt{2}}{2}\\right)$.' },
        { key: 'E', content: '$\\left(-\\frac{13\\sqrt{2}}{2}, -\\frac{21\\sqrt{2}}{2}\\right)$.' },
      ],
      correctKey: 'A',
      explanation:
        'Quay trước rồi trượt sau tức là tính $g(f(1, 4))$:\n$f(1, 4) = \\begin{bmatrix} -\\frac{\\sqrt{2}}{2} & -\\frac{\\sqrt{2}}{2} \\\\ \\frac{\\sqrt{2}}{2} & -\\frac{\\sqrt{2}}{2} \\end{bmatrix} \\begin{bmatrix} 1 \\\\ 4 \\end{bmatrix} = \\begin{bmatrix} -\\frac{5\\sqrt{2}}{2} \\\\ -\\frac{3\\sqrt{2}}{2} \\end{bmatrix}$.\nSau đó $g(x, y) = (x + 4y, y) \\Rightarrow \\left(-\\frac{5\\sqrt{2}}{2} + 4\\left(-\\frac{3\\sqrt{2}}{2}\\right),\\; -\\frac{3\\sqrt{2}}{2}\\right) = \\left(-\\frac{17\\sqrt{2}}{2}, -\\frac{3\\sqrt{2}}{2}\\right)$.',
    },
    {
      id: 'hk241-1111-q10',
      number: 10,
      groupId: 'hk241-g-10-12',
      topic: 'linear-map',
      prompt: 'Tính $f(1, 2, 3)$.',
      choices: [
        { key: 'A', content: 'Các câu khác sai.' },
        { key: 'B', content: '$(-33, -19, 13)$.' },
        { key: 'C', content: '$(-44, -35, 4)$.' },
        { key: 'D', content: '$(-42, -31, 10)$.' },
        { key: 'E', content: '$(-36, -25, 4)$.' },
      ],
      correctKey: 'E',
      explanation:
        'Biểu diễn $(1, 2, 3) = a(1, -1, 2) + b(-2, 3, 1) + c(4, -5, 2)$. Giải hệ phương trình tuyến tính tìm được $a = -21,\\; b = 17,\\; c = 14$. Do tính tuyến tính của $f$:\n$f(1, 2, 3) = -21(2, 2, 1) + 17(2, 1, -1) + 14(-2, 0, 3) = (-36, -25, 4)$.',
    },
    {
      id: 'hk241-1111-q11',
      number: 11,
      groupId: 'hk241-g-10-12',
      topic: 'linear-map',
      prompt: 'Tìm tất cả các giá trị của $m$ để $u = (-1, 2, m) \\in \\operatorname{Im}(f)$.',
      choices: [
        { key: 'A', content: '$m = \\frac{13}{2}$.' },
        { key: 'B', content: 'Các câu khác sai.' },
        { key: 'C', content: '$m = \\frac{11}{2}$.' },
        { key: 'D', content: '$m = \\frac{9}{2}$.' },
        { key: 'E', content: '$m = \\frac{15}{2}$.' },
      ],
      correctKey: 'C',
      explanation:
        'Vì $3$ véc tơ nguồn độc lập tuyến tính nên $\\operatorname{Im}(f) = \\operatorname{span}\\{(2, 2, 1), (2, 1, -1), (-2, 0, 3)\\}$. Nhận thấy $(-2, 0, 3) = 2(2, 1, -1) - 3(2, 2, 1)$ (tỉ lệ phụ thuộc, thực chất $2(2,1,-1) - (2,2,1) = (2, 0, -3) = -(-2,0,3)$), nên $\\dim(\\operatorname{Im} f) = 2$. Đặt $(-1, 2, m) = c_1(2, 2, 1) + c_2(2, 1, -1) \\Rightarrow c_1 = \\frac{5}{2}, c_2 = -3$, suy ra $m = c_1 - c_2 = \\frac{11}{2}$.',
    },
    {
      id: 'hk241-1111-q12',
      number: 12,
      groupId: 'hk241-g-10-12',
      topic: 'linear-map',
      prompt: 'Tìm tất cả các véc tơ $x$ sao cho $f(x) = (6, 4, -1)$.',
      choices: [
        { key: 'A', content: '$\\left(-\\frac{t}{2} - 13,\\; t - 7,\\; t + 2\\right),\\; t \\in \\mathbb{R}$.' },
        { key: 'B', content: '$(1, 2, -1)$.' },
        { key: 'C', content: 'Các câu khác sai.' },
        { key: 'D', content: '$\\left(5 - \\frac{t}{2},\\; t + 5,\\; t - 1\\right),\\; t \\in \\mathbb{R}$.' },
        { key: 'E', content: '$\\left(-\\frac{t}{2} - 1,\\; t + 1,\\; t\\right),\\; t \\in \\mathbb{R}$.' },
      ],
      correctKey: 'E',
      explanation:
        'Ta thấy $(6, 4, -1) = (2, 2, 1) + 2(2, 1, -1) = f((1,-1,2) + 2(-2,3,1)) = f(-3, 5, 4)$. Hơn nữa $\\operatorname{Ker}(f)$ được sinh bởi $(1,-1,2) - 2(-2,3,1) + (-1)\\dots$: cụ thể $f((1,-1,2) - 2(-2,3,1) - (4,-5,2)) = (2,2,1) - 2(2,1,-1) - (-2,0,3) = (0,0,0)$, cho véc tơ cơ sở $\\operatorname{Ker}(f)$ là $(1, -2, -2)$ hay $(-\\frac{1}{2}, 1, 1)$. Vậy nghiệm tổng quát $x = (-3, 5, 4) + (t - 4)\\left(-\\frac{1}{2}, 1, 1\\right) = \\left(-\\frac{t}{2} - 1, t + 1, t\\right)$ ($t \\in \\mathbb{R}$).',
    },
    {
      id: 'hk241-1111-q13',
      number: 13,
      groupId: 'hk241-g-13-16',
      topic: 'eigen-diag',
      prompt: 'Tìm tất cả các giá trị của $m$ để $\\lambda = -2$ là một trị riêng của $A$.',
      choices: [
        { key: 'A', content: '$m = 32$.' },
        { key: 'B', content: '$m = 16$.' },
        { key: 'C', content: 'Các câu khác sai.' },
        { key: 'D', content: '$m = 27$.' },
        { key: 'E', content: '$m = 24$.' },
      ],
      correctKey: 'D',
      explanation:
        '$\\lambda = -2$ là trị riêng của $A \\iff \\det(A + 2I) = 0 \\iff \\det\\begin{bmatrix} 6 & m \\\\ 2 & 9 \\end{bmatrix} = 54 - 2m = 0 \\iff m = 27$.',
    },
    {
      id: 'hk241-1111-q14',
      number: 14,
      groupId: 'hk241-g-13-16',
      topic: 'eigen-diag',
      prompt: 'Với $m = 2$, hãy tìm tất cả các giá trị của $t$ để $u = (1, t)^T$ là một véc tơ riêng của $A$.',
      choices: [
        { key: 'A', content: '$\\left\\{-\\frac{3}{2}\\right\\}$.' },
        { key: 'B', content: '$\\left\\{-\\frac{3}{2}, 4\\right\\}$.' },
        { key: 'C', content: '$\\left\\{-\\frac{1}{2}, 2\\right\\}$.' },
        { key: 'D', content: '$\\{3\\}$.' },
        { key: 'E', content: 'Các câu khác sai.' },
      ],
      correctKey: 'C',
      explanation:
        'Với $m = 2$, $Au = \\begin{bmatrix} 4 & 2 \\\\ 2 & 7 \\end{bmatrix}\\begin{bmatrix} 1 \\\\ t \\end{bmatrix} = \\begin{bmatrix} 4 + 2t \\\\ 2 + 7t \\end{bmatrix}$ cùng phương $(1, t)^T \\iff (4 + 2t)t = 2 + 7t \\iff 2t^2 - 3t - 2 = 0 \\iff t \\in \\left\\{-\\frac{1}{2}, 2\\right\\}$.',
    },
    {
      id: 'hk241-1111-q15',
      number: 15,
      groupId: 'hk241-g-13-16',
      topic: 'eigen-diag',
      prompt: 'Với $m = 2$, hãy tìm tất cả trị riêng của ma trận $A$.',
      choices: [
        { key: 'A', content: '$\\{6, 7\\}$.' },
        { key: 'B', content: '$\\{3, 8\\}$.' },
        { key: 'C', content: 'Các câu khác sai.' },
        { key: 'D', content: '$\\{3\\}$.' },
        { key: 'E', content: '$\\{7\\}$.' },
      ],
      correctKey: 'B',
      explanation:
        'Phương trình đặc trưng: $\\lambda^2 - \\operatorname{tr}(A)\\lambda + \\det(A) = \\lambda^2 - 11\\lambda + (28 - 4) = \\lambda^2 - 11\\lambda + 24 = 0 \\iff \\lambda = 3$ hoặc $\\lambda = 8$.',
    },
    {
      id: 'hk241-1111-q16',
      number: 16,
      groupId: 'hk241-g-13-16',
      topic: 'eigen-diag',
      prompt: 'Cho đa thức $f(x) = x^2 - 11x + 23$ và $m = 2$. Hãy tìm tất cả trị riêng của ma trận $B = f(A)$.',
      choices: [
        { key: 'A', content: '$\\{-1\\}$.' },
        { key: 'B', content: '$\\{3, 8\\}$.' },
        { key: 'C', content: 'Đáp án khác.' },
        { key: 'D', content: '$\\{3, 0\\}$.' },
        { key: 'E', content: '$\\{-1, 3\\}$.' },
      ],
      correctKey: 'A',
      explanation:
        'Vì $A$ có hai trị riêng $\\lambda_1 = 3, \\lambda_2 = 8$, nên $f(A)$ có tập trị riêng là $\\{f(3), f(8)\\}$. Tính được $f(3) = 9 - 33 + 23 = -1$ và $f(8) = 64 - 88 + 23 = -1$. Vậy tập trị riêng là $\\{-1\\}$.',
    },
    {
      id: 'hk241-1111-q17',
      number: 17,
      groupId: 'hk241-g-17-19',
      topic: 'applications',
      prompt: 'Hỏi sau một năm có bao nhiêu hộ đang dùng dịch vụ $A$ chuyển sang dùng $B$?',
      choices: [
        { key: 'A', content: '$216$.' },
        { key: 'B', content: 'Các câu khác sai.' },
        { key: 'C', content: '$504$.' },
        { key: 'D', content: '$616$.' },
        { key: 'E', content: '$264$.' },
      ],
      correctKey: 'E',
      explanation:
        'Cột $1$ ứng với trạng thái ban đầu là dịch vụ $A$, hàng $2$ là dịch vụ $B$, nên tỉ lệ chuyển từ $A$ sang $B$ sau $1$ năm là $M_{21} = 0.06$. Số hộ chuyển từ $A$ sang $B$ là $0.06 \\times 4400 = 264$.',
    },
    {
      id: 'hk241-1111-q18',
      number: 18,
      groupId: 'hk241-g-17-19',
      topic: 'applications',
      prompt: 'Hãy dự đoán số hộ sử dụng dịch vụ $C$ sau $2$ năm (kết quả làm tròn đến số nguyên).',
      choices: [
        { key: 'A', content: 'Các câu khác sai.' },
        { key: 'B', content: '$5084$.' },
        { key: 'C', content: '$3197$.' },
        { key: 'D', content: '$4719$.' },
        { key: 'E', content: '$3000$.' },
      ],
      correctKey: 'B',
      explanation:
        'Ta có $X_1 = M X_0 = \\begin{bmatrix} 4588 \\\\ 3356 \\\\ 5056 \\end{bmatrix}$ với $X_0 = \\begin{bmatrix} 4400 \\\\ 3600 \\\\ 5000 \\end{bmatrix}$. Sau $2$ năm, số hộ dùng dịch vụ $C$ là dòng $3$ của $X_2 = M X_1$: $0.08(4588) + 0.14(3356) + 0.84(5056) = 5083.92 \\approx 5084$.',
    },
    {
      id: 'hk241-1111-q19',
      number: 19,
      groupId: 'hk241-g-17-19',
      topic: 'applications',
      prompt: 'Khi mô hình đạt trạng thái cân bằng thì có bao nhiêu hộ sử dụng dịch vụ $C$ (kết quả làm tròn đến số nguyên)?',
      choices: [
        { key: 'A', content: '$5599$.' },
        { key: 'B', content: 'Các câu khác sai.' },
        { key: 'C', content: '$4723$.' },
        { key: 'D', content: '$5056$.' },
        { key: 'E', content: '$6377$.' },
      ],
      correctKey: 'D',
      explanation:
        'Giải hệ $(M - I)X = 0$ kết hợp $a + b + c = 13000$:\n$\\begin{cases} -0.14a + 0.14b + 0.06c = 0 \\\\ 0.06a - 0.28b + 0.10c = 0 \\\\ a + b + c = 13000 \\end{cases} \\Rightarrow c = \\frac{13000 \\times 14}{36} \\approx 5055.56 \\approx 5056$.',
    },
    {
      id: 'hk241-1111-q20',
      number: 20,
      groupId: 'hk241-g-20-22',
      topic: 'eigen-diag',
      prompt: 'Cho số thực $m$ và véc tơ $u = e_1 + m \\cdot e_2$. Tính $Au$ theo $e_1, e_2$.',
      choices: [
        { key: 'A', content: 'Các câu khác sai.' },
        { key: 'B', content: '$Au = e_1 m + e_2$.' },
        { key: 'C', content: '$Au = e_1(2m - 1) + e_2(2m + 2)$.' },
        { key: 'D', content: '$Au = e_1 + e_2 m$.' },
        { key: 'E', content: '$Au = e_1(2m - 5) + e_2(2m + 3)$.' },
      ],
      correctKey: 'C',
      explanation:
        '$Au = A(e_1 + m e_2) = Ae_1 + m(Ae_2) = (-e_1 + 2e_2) + m(2e_1 + 2e_2) = e_1(2m - 1) + e_2(2m + 2)$.',
    },
    {
      id: 'hk241-1111-q21',
      number: 21,
      groupId: 'hk241-g-20-22',
      topic: 'eigen-diag',
      prompt: 'Tìm tập hợp tất cả các giá trị của $m$ để $u = e_1 + m \\cdot e_2$ là một véc tơ riêng của $A$.',
      choices: [
        { key: 'A', content: '$\\{0\\}$.' },
        { key: 'B', content: 'Các câu khác sai.' },
        { key: 'C', content: '$\\left\\{-\\frac{1}{2}, 2\\right\\}$.' },
        { key: 'D', content: '$\\left\\{\\frac{1}{2}\\right\\}$.' },
        { key: 'E', content: '$\\left\\{\\frac{1}{2}, 1\\right\\}$.' },
      ],
      correctKey: 'C',
      explanation:
        '$Au = \\lambda u \\iff \\begin{cases} 2m - 1 = \\lambda \\\\ 2m + 2 = \\lambda m \\end{cases} \\Rightarrow (2m - 1)m = 2m + 2 \\iff 2m^2 - 3m - 2 = 0 \\iff m \\in \\left\\{-\\frac{1}{2}, 2\\right\\}$.',
    },
    {
      id: 'hk241-1111-q22',
      number: 22,
      groupId: 'hk241-g-20-22',
      topic: 'linear-map',
      prompt: 'Cho $e_1 = (1, 3)^T,\\; e_2 = (2, 5)^T$. Hãy tìm ma trận $A$.',
      choices: [
        { key: 'A', content: 'Các câu khác sai.' },
        { key: 'B', content: '$A = \\begin{bmatrix} -1 & 2 \\\\ 2 & 2 \\end{bmatrix}$.' },
        { key: 'C', content: '$A = \\begin{bmatrix} -9 & 7 \\\\ -12 & 10 \\end{bmatrix}$.' },
        { key: 'D', content: '$A = \\begin{bmatrix} -7 & 9 \\\\ -10 & 12 \\end{bmatrix}$.' },
        { key: 'E', content: '$A = \\begin{bmatrix} 3 & 0 \\\\ 13 & -2 \\end{bmatrix}$.' },
      ],
      correctKey: 'E',
      explanation:
        'Ta có $A E = E A_E \\Rightarrow A = E A_E E^{-1}$ với $E = \\begin{bmatrix} 1 & 2 \\\\ 3 & 5 \\end{bmatrix}$ và $A_E = \\begin{bmatrix} -1 & 2 \\\\ 2 & 2 \\end{bmatrix}$. Tính $E^{-1} = -\\begin{bmatrix} 5 & -2 \\\\ -3 & 1 \\end{bmatrix}$, suy ra $A = \\begin{bmatrix} 3 & 0 \\\\ 13 & -2 \\end{bmatrix}$.',
    },
  ],
};
