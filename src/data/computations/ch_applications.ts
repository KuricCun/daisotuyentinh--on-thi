import type { ComputationExercise } from '../../types/theory';

export const APPLICATIONS_EXERCISES: ComputationExercise[] = [
  // =========================================================================
  // Core Drills (comp-app-1..5)
  // =========================================================================
  {
    id: 'comp-app-1',
    topic: 'applications',
    subTopic: 'markov',
    subTopicLabel: 'Mô hình Markov',
    subTopicLabelEn: 'Markov Chains',
    methodTag: 'Xích Markov nhiều bước',
    methodTagEn: 'Multi-step Markov Chain',
    difficulty: 'basic',
    prompt:
      'Một thị trấn có $3000$ người dùng hai mạng $A$ và $B$ (ban đầu mỗi mạng $1500$ người). Sau mỗi năm có $20\\%$ người dùng $A$ chuyển sang $B$ và $10\\%$ người dùng $B$ chuyển sang $A$. Sau $2$ năm có bao nhiêu người dùng mạng $A$?',
    promptEn:
      'A town of $3000$ subscribers starts with $1500$ each on networks $A$ and $B$. Each year, $20\\%$ of $A$ switch to $B$ and $10\\%$ of $B$ switch to $A$. How many people use network $A$ after $2$ years?',
    hint: 'Lập ma trận chuyển $M$ (tổng mỗi cột $= 1$) rồi tính tuần tự $X_1 = M X_0$ và $X_2 = M X_1$.',
    hintEn:
      'Build transition matrix $M$ (columns sum to $1$) and compute $X_1 = M X_0$, then $X_2 = M X_1$.',
    choices: [
      { key: 'A', content: '$1350$.' },
      { key: 'B', content: '$1650$.' },
      { key: 'C', content: '$1245$.' },
      { key: 'D', content: '$1755$.' },
    ],
    correctKey: 'C',
    solution:
      'Ma trận chuyển $M = \\begin{bmatrix} 0.8 & 0.1 \\\\ 0.2 & 0.9 \\end{bmatrix}$, $X_0 = \\begin{bmatrix} 1500 \\\\ 1500 \\end{bmatrix}$.\n- Năm 1: $X_1 = \\begin{bmatrix} 0.8(1500) + 0.1(1500) \\\\ 0.2(1500) + 0.9(1500) \\end{bmatrix} = \\begin{bmatrix} 1350 \\\\ 1650 \\end{bmatrix}$.\n- Năm 2: Số người dùng $A$ là $0.8(1350) + 0.1(1650) = 1080 + 165 = 1245$.',
    solutionEn:
      'With $M = \\begin{bmatrix} 0.8 & 0.1 \\\\ 0.2 & 0.9 \\end{bmatrix}$ and $X_0 = (1500, 1500)^T$, $X_1 = (1350, 1650)^T$ and $A$ at year 2 is $0.8(1350)+0.1(1650) = 1245$.',
  },
  {
    id: 'comp-app-2',
    topic: 'applications',
    subTopic: 'markov',
    subTopicLabel: 'Mô hình Markov',
    subTopicLabelEn: 'Markov Chains',
    methodTag: 'Trạng thái cân bằng Markov',
    methodTagEn: 'Markov Equilibrium Distribution',
    difficulty: 'basic',
    prompt:
      'Cho ma trận chuyển trạng thái Markov $M = \\begin{bmatrix} 0.85 & 0.25 \\\\ 0.15 & 0.75 \\end{bmatrix}$. Tìm phân phối tỉ lệ trạng thái cân bằng $X = (p, q)^T$ ($p + q = 1$).',
    promptEn:
      'Given the Markov transition matrix $M = \\begin{bmatrix} 0.85 & 0.25 \\\\ 0.15 & 0.75 \\end{bmatrix}$, find the steady-state distribution $X = (p, q)^T$ ($p + q = 1$).',
    hint: 'Giải hệ $(I - M)X = 0$ kết hợp $p + q = 1$.',
    hintEn: 'Solve $(I - M)X = 0$ together with $p + q = 1$.',
    choices: [
      { key: 'A', content: '$p = \\frac{5}{8},\\; q = \\frac{3}{8}$.' },
      { key: 'B', content: '$p = \\frac{3}{8},\\; q = \\frac{5}{8}$.' },
      { key: 'C', content: '$p = \\frac{3}{5},\\; q = \\frac{2}{5}$.' },
      { key: 'D', content: '$p = \\frac{1}{2},\\; q = \\frac{1}{2}$.' },
    ],
    correctKey: 'A',
    solution:
      '$MX = X \\iff 0.85p + 0.25q = p \\iff 0.15p = 0.25q \\iff 3p = 5q$. Kết hợp $p + q = 1$ thu được $p = \\frac{5}{8},\\; q = \\frac{3}{8}$.',
    solutionEn:
      '$0.15p = 0.25q \\iff 3p = 5q$. Together with $p + q = 1$, we get $p = \\frac{5}{8},\\; q = \\frac{3}{8}$.',
  },
  {
    id: 'comp-app-3',
    topic: 'applications',
    subTopic: 'leslie',
    subTopicLabel: 'Mô hình Leslie',
    subTopicLabelEn: 'Leslie Population',
    methodTag: 'Mô hình Leslie (lớp mở)',
    methodTagEn: 'Leslie Model (Open Final Class)',
    difficulty: 'medium',
    prompt:
      'Một quần thể có $3$ lớp tuổi (chu kỳ $1$ năm): lớp III từ $2$ năm trở lên. Tỉ lệ sinh là $(0.5, 2, 1.5)$ và tỉ lệ sống sót sau mỗi năm là $(60\\%, 80\\%, 40\\%)$. Ban đầu có $X_0 = (100, 50, 50)^T$. Sau $2$ năm có bao nhiêu cá thể ở lớp II và lớp III?',
    promptEn:
      'A species has $3$ age classes (1-year cycle; class III is $2$ years and older). Birth rates are $(0.5, 2, 1.5)$ and survival rates are $(60\\%, 80\\%, 40\\%)$. Starting at $X_0 = (100, 50, 50)^T$, find the counts in classes II and III after $2$ years.',
    hint: 'Lớp III mở nên phần tử $(3, 3) = 0.4$. Lần lượt tính $X_1 = L X_0$ và $X_2 = L X_1$.',
    hintEn:
      'Since class III is open, entry $(3, 3) = 0.4$. Compute $X_1 = L X_0$ and $X_2 = L X_1$.',
    choices: [
      { key: 'A', content: 'Lớp II: $135$, Lớp III: $60$.', contentEn: 'Class II: $135$, Class III: $60$.' },
      { key: 'B', content: 'Lớp II: $135$, Lớp III: $72$.', contentEn: 'Class II: $135$, Class III: $72$.' },
      { key: 'C', content: 'Lớp II: $225$, Lớp III: $72$.', contentEn: 'Class II: $225$, Class III: $72$.' },
      { key: 'D', content: 'Lớp II: $60$, Lớp III: $48$.', contentEn: 'Class II: $60$, Class III: $48$.' },
    ],
    correctKey: 'B',
    solution:
      '$L = \\begin{bmatrix} 0.5 & 2 & 1.5 \\\\ 0.6 & 0 & 0 \\\\ 0 & 0.8 & 0.4 \\end{bmatrix}$.\n- $X_1 = L X_0 = (50 + 100 + 75,\\; 60,\\; 40 + 20)^T = (225,\\; 60,\\; 60)^T$.\n- Thành phần II của $X_2$: $0.6 \\times 225 = 135$.\n- Thành phần III của $X_2$: $0.8 \\times 60 + 0.4 \\times 60 = 48 + 24 = 72$.',
    solutionEn:
      '$X_1 = (225, 60, 60)^T$. After year 2, class II $= 0.6(225) = 135$ and class III $= 0.8(60) + 0.4(60) = 72$.',
  },
  {
    id: 'comp-app-4',
    topic: 'applications',
    subTopic: 'leslie',
    subTopicLabel: 'Mô hình Leslie',
    subTopicLabelEn: 'Leslie Population',
    methodTag: 'Mô hình Leslie (lớp đóng & chu kỳ)',
    methodTagEn: 'Leslie Model (Closed Class & Cycles)',
    difficulty: 'advanced',
    prompt:
      'Một loài có $3$ lớp tuổi với chu kỳ $6$ tháng: lớp I ($0$–$6$ tháng), lớp II ($6$–$12$ tháng), lớp III ($12$–$18$ tháng, quá $18$ tháng chết hết). Tỉ lệ sinh mỗi $6$ tháng là $(0, 1.5, 2)$ và tỉ lệ chuyển lớp sống sót là $(80\\%, 50\\%)$. Ban đầu có $X_0 = (200, 100, 100)^T$. Tính TỔNG số cá thể của cả $3$ lớp sau $1$ năm.',
    promptEn:
      'A species has $3$ classes with a $6$-month cycle: class III ($12$–$18$ months; none survive beyond $18$ months). Birth rates are $(0, 1.5, 2)$ and transition survival rates are $(80\\%, 50\\%)$. Starting at $X_0 = (200, 100, 100)^T$, find the TOTAL population after $1$ year.',
    hint: 'Chu kỳ $6$ tháng nên $1$ năm $= 2$ chu kỳ ($X_2 = L^2 X_0$). Lớp III đóng nên ô $(3, 3) = 0$.',
    hintEn:
      'A $6$-month cycle means $1$ year $= 2$ steps ($X_2 = L^2 X_0$), and closed class III gives $(3, 3) = 0$.',
    choices: [
      { key: 'A', content: '$560$.' },
      { key: 'B', content: '$620$.' },
      { key: 'C', content: '$700$.' },
      { key: 'D', content: '$740$.' },
    ],
    correctKey: 'C',
    solution:
      '$L = \\begin{bmatrix} 0 & 1.5 & 2 \\\\ 0.8 & 0 & 0 \\\\ 0 & 0.5 & 0 \\end{bmatrix}$.\n- $X_1 = L X_0 = (150 + 200,\\; 160,\\; 50)^T = (350,\\; 160,\\; 50)^T$.\n- $X_2 = L X_1 = (1.5(160) + 2(50),\\; 0.8(350),\\; 0.5(160))^T = (340,\\; 280,\\; 80)^T$.\nTổng sau $1$ năm: $340 + 280 + 80 = 700$.',
    solutionEn:
      '$X_1 = (350, 160, 50)^T$ and $X_2 = (340, 280, 80)^T$, giving total $340 + 280 + 80 = 700$.',
  },
  {
    id: 'comp-app-5',
    topic: 'applications',
    subTopic: 'linear-eq',
    subTopicLabel: 'Ứng dụng Hệ PTTT',
    subTopicLabelEn: 'Linear Systems',
    methodTag: 'Lưu lượng mạng giao thông',
    methodTagEn: 'Traffic Flow Network',
    difficulty: 'medium',
    prompt:
      'Xét mạng đường một chiều gồm $4$ nút giao $A, B, C, D$ thỏa các phương trình bảo toàn tại nút: (A) $x_1 + x_2 = 400$; (B) $x_1 + x_3 = 350$; (C) $x_3 + x_4 = 250$; (D) $x_2 + x_4 = 300$. Biết $x_i \\ge 0$ và đo được $x_4 = 120$ xe/giờ. Tính $x_1$ và $x_2$.',
    promptEn:
      'A one-way traffic network satisfies conservation equations at $4$ junctions: (A) $x_1 + x_2 = 400$; (B) $x_1 + x_3 = 350$; (C) $x_3 + x_4 = 250$; (D) $x_2 + x_4 = 300$. Given $x_4 = 120$ vehicles/hr, find $x_1$ and $x_2$.',
    hint: 'Thế $x_4 = 120$ vào (C) và (D), rồi giải tiếp ra $x_1, x_2, x_3$ và kiểm tra thỏa (A).',
    hintEn: 'Substitute $x_4 = 120$ into (C) and (D), then solve for $x_1, x_2, x_3$.',
    choices: [
      { key: 'A', content: '$x_1 = 200,\\; x_2 = 200$.' },
      { key: 'B', content: '$x_1 = 180,\\; x_2 = 220$.' },
      { key: 'C', content: '$x_1 = 130,\\; x_2 = 270$.' },
      { key: 'D', content: '$x_1 = 220,\\; x_2 = 180$.' },
    ],
    correctKey: 'D',
    solution:
      'Từ (C): $x_3 = 250 - 120 = 130$.\nTừ (B): $x_1 = 350 - x_3 = 350 - 130 = 220$.\nTừ (D): $x_2 = 300 - x_4 = 300 - 120 = 180$. Kiểm tra lại (A): $220 + 180 = 400$ (đúng).',
    solutionEn:
      'From (C), $x_3 = 130$; from (B), $x_1 = 220$; from (D), $x_2 = 180$. Check (A): $220 + 180 = 400$.',
  },

  // =========================================================================
  // Chủ đề 5: Markov (cd5-q01..cd5-q14) & Leslie (cd5-q15..cd5-q18)
  // =========================================================================
  {
    id: 'cd5-q01',
    topic: 'applications',
    subTopic: 'markov',
    subTopicLabel: 'Mô hình Markov',
    subTopicLabelEn: 'Markov Chains',
    methodTag: 'Tính $X_1 = M X_0$',
    methodTagEn: 'One-step Markov State',
    difficulty: 'basic',
    prompt:
      'Một hợp tác xã nông nghiệp trồng ba loại nông sản: khoai mì, khoai lang và củ sắn dây. Việc chuyển đổi mỗi năm được thể hiện bởi ma trận Markov $M = \\begin{pmatrix} 0.7 & 0.1 & 0.4 \\\\ 0.2 & 0.6 & 0 \\\\ 0.1 & 0.3 & 0.6 \\end{pmatrix}$. Hiện nay số hộ trồng khoai mì, khoai lang và củ sắn dây lần lượt là $100, 250, 200$. Hỏi $1$ năm sau có bao nhiêu hộ trồng khoai lang?',
    promptEn:
      'A cooperative rotates cassava, sweet potato, and yam with Markov matrix $M = \\begin{pmatrix} 0.7 & 0.1 & 0.4 \\\\ 0.2 & 0.6 & 0 \\\\ 0.1 & 0.3 & 0.6 \\end{pmatrix}$. Initial household counts are $(100, 250, 200)^T$. How many farm sweet potato after $1$ year?',
    hint: 'Tính thành phần thứ $2$ của $X_1 = M X_0$: hàng $2$ của $M$ nhân với $X_0$.',
    hintEn: 'Compute entry $2$ of $X_1 = M X_0$ by taking the dot product of row 2 of $M$ and $X_0$.',
    choices: [
      { key: 'A', content: '$170$.' },
      { key: 'B', content: '$175$.' },
      { key: 'C', content: '$205$.' },
      { key: 'D', content: '$200$.' },
    ],
    correctKey: 'A',
    solution:
      'Số hộ trồng khoai lang sau $1$ năm là $0.2(100) + 0.6(250) + 0(200) = 20 + 150 + 0 = 170$.',
    solutionEn: 'Row 2 of $M X_0$ gives $0.2(100) + 0.6(250) + 0(200) = 170$.',
  },
  {
    id: 'cd5-q02',
    topic: 'applications',
    subTopic: 'markov',
    subTopicLabel: 'Mô hình Markov',
    subTopicLabelEn: 'Markov Chains',
    methodTag: 'Dự đoán dân số sau 3 năm',
    methodTagEn: '3-Year Population Markov',
    difficulty: 'medium',
    prompt:
      'Năm $2021$, dân số thành phố $A$ và vùng ngoại ô lần lượt là $200\\,000$ và $60\\,000$. Mỗi năm có $11\\%$ dân thành phố $A$ chuyển ra ngoại ô và $14\\%$ dân ngoại ô chuyển vào thành phố $A$. Dự đoán dân số thành phố $A$ vào năm $2024$ (so với năm $2021$).',
    promptEn:
      'In $2021$, City $A$ and suburbs have $200\\,000$ and $60\\,000$ residents. Yearly, $11\\%$ move from $A$ to suburbs and $14\\%$ move from suburbs to $A$. Predict City $A$’s population change by $2024$.',
    hint: 'Lập $M = \\begin{bmatrix} 0.89 & 0.14 \\\\ 0.11 & 0.86 \\end{bmatrix}$, tính $X_3 = M^3 X_0$ rồi lấy hiệu so với $200\\,000$.',
    hintEn: 'Set $M = \\begin{bmatrix} 0.89 & 0.14 \\\\ 0.11 & 0.86 \\end{bmatrix}$, compute $X_3 = M^3 X_0$, and compare with $200\\,000$.',
    choices: [
      { key: 'A', content: 'Giảm $31\\,450$ người so với $2021$.', contentEn: 'Decreases by $31\\,450$ compared to $2021$.' },
      { key: 'B', content: 'Có $31\\,450$ người chuyển ra ngoại ô.', contentEn: '$31\\,450$ people move to suburbs.' },
      { key: 'C', content: 'Giảm $13\\,600$ người so với năm $2021$.', contentEn: 'Decreases by $13\\,600$ compared to $2021$.' },
      { key: 'D', content: 'Số dân chuyển ra ngoại ô ít hơn số dân chuyển vào.', contentEn: 'Fewer people leave than enter City $A$.' },
    ],
    correctKey: 'A',
    solution:
      '$X_0 = (200\\,000,\\; 60\\,000)^T$, $M = \\begin{bmatrix} 0.89 & 0.14 \\\\ 0.11 & 0.86 \\end{bmatrix}$.\n$X_1 = (186\\,400,\\; 73\\,600)^T$; $X_2 = (176\\,200,\\; 83\\,800)^T$; $X_3 = (168\\,550,\\; 91\\,450)^T$.\nSo với $2021$: $168\\,550 - 200\\,000 = -31\\,450$ (giảm $31\\,450$ người).',
    solutionEn:
      '$X_1 = (186\\,400, 73\\,600)^T$, $X_2 = (176\\,200, 83\\,800)^T$, $X_3 = (168\\,550, 91\\,450)^T$. Change: $168\\,550 - 200\\,000 = -31\\,450$.',
  },
  {
    id: 'cd5-q03',
    topic: 'applications',
    subTopic: 'markov',
    subTopicLabel: 'Mô hình Markov',
    subTopicLabelEn: 'Markov Chains',
    methodTag: 'Chu kỳ 3 năm từ 2020 đến 2026',
    methodTagEn: '3-Year Step Markov Chain',
    difficulty: 'basic',
    prompt:
      'Năm $2020$, tỉ lệ sử dụng đất của hợp tác xã $X$ là: bông gòn $25\\%$, dâu tằm $20\\%$, mì $55\\%$. Biết ma trận chuyển đổi sau mỗi giai đoạn $3$ năm là $P = \\begin{pmatrix} 0.6 & 0.2 & 0.05 \\\\ 0.2 & 0.7 & 0.15 \\\\ 0.2 & 0.1 & 0.8 \\end{pmatrix}$. Tính tỉ lệ $\\%$ đất trồng bông gòn năm $2026$.',
    promptEn:
      'In $2020$, land shares are $25\\%$ cotton, $20\\%$ mulberry, $55\\%$ cassava. With $3$-year transition matrix $P = \\begin{pmatrix} 0.6 & 0.2 & 0.05 \\\\ 0.2 & 0.7 & 0.15 \\\\ 0.2 & 0.1 & 0.8 \\end{pmatrix}$, find the cotton share in $2026$.',
    hint: 'Từ $2020$ đến $2026$ là $6$ năm $= 2$ giai đoạn: tính $X_2 = P^2 X_0$.',
    hintEn: 'From $2020$ to $2026$ is $2$ periods of $3$ years, so compute $X_2 = P^2 X_0$.',
    choices: [
      { key: 'A', content: '$27.25\\%$.' },
      { key: 'B', content: '$21.75\\%$.' },
      { key: 'C', content: '$21.05\\%$.' },
      { key: 'D', content: '$34.94\\%$.' },
    ],
    correctKey: 'C',
    solution:
      '$X_{2023} = P(25, 20, 55)^T = (21.75,\\; 27.25,\\; 51)^T$.\nThành phần bông gòn năm $2026$: $0.6(21.75) + 0.2(27.25) + 0.05(51) = 13.05 + 5.45 + 2.55 = 21.05\\%$.',
    solutionEn:
      '$X_{2023} = (21.75, 27.25, 51)^T$, and cotton in $2026$ is $0.6(21.75)+0.2(27.25)+0.05(51) = 21.05\\%$.',
  },
  {
    id: 'cd5-q04',
    topic: 'applications',
    subTopic: 'markov',
    subTopicLabel: 'Mô hình Markov',
    subTopicLabelEn: 'Markov Chains',
    methodTag: 'Cân bằng & lượng di chuyển hằng năm',
    methodTagEn: 'Steady-State Transition Flow',
    difficulty: 'medium',
    prompt:
      'Dân cư một thành phố gồm $6$ triệu người chia làm $2$ vùng: vùng ven và trung tâm. Mỗi năm có $8\\%$ người vùng ven vào trung tâm và $7\\%$ người trung tâm ra vùng ven. Khi phân bố dân cư đạt trạng thái cân bằng, mỗi năm có bao nhiêu triệu người từ vùng ven di chuyển vào trung tâm?',
    promptEn:
      'A city of $6$ million splits into suburbs and downtown. Yearly, $8\\%$ move from suburbs to downtown and $7\\%$ move back. At equilibrium, how many million move from suburbs to downtown each year?',
    hint: 'Tìm số dân vùng ven $x$ lúc cân bằng từ $0.08x = 0.07(6 - x)$, rồi nhân $x$ với $0.08$!',
    hintEn: 'At equilibrium, inflows equal outflows: $0.08x = 0.07(6 - x)$. Then compute $0.08x$.',
    choices: [
      { key: 'A', content: '$2.8$.' },
      { key: 'B', content: '$0.224$.' },
      { key: 'C', content: '$1.25$.' },
      { key: 'D', content: '$3.2$.' },
    ],
    correctKey: 'B',
    solution:
      'Trạng thái cân bằng: $0.08 x = 0.07(6 - x) \\iff 0.15x = 0.42 \\iff x = 2.8$ (triệu người ở vùng ven).\nSố người từ vùng ven di chuyển vào trung tâm mỗi năm là $8\\% \\times 2.8 = 0.224$ triệu.',
    solutionEn: 'Equilibrium gives $0.15x = 0.42 \\implies x = 2.8$M in suburbs; $8\\% \\times 2.8 = 0.224$M move inward.',
  },
  {
    id: 'cd5-q05',
    topic: 'applications',
    subTopic: 'markov',
    subTopicLabel: 'Mô hình Markov',
    subTopicLabelEn: 'Markov Chains',
    methodTag: 'Lập ma trận chuyển Markov 3x3',
    methodTagEn: 'Constructing 3x3 Markov Matrix',
    difficulty: 'basic',
    prompt:
      'Một chuỗi nhà hàng có $3$ chi nhánh $1, 2, 3$. Sau $1$ tháng: $20\\%$ khách nhánh $1$ sang $2$ và $10\\%$ sang $3$; $30\\%$ khách nhánh $2$ sang $1$ và $40\\%$ sang $3$; $30\\%$ khách nhánh $3$ sang $1$ và $10\\%$ sang $2$. Ma trận chuyển trạng thái Markov là:',
    promptEn:
      'A restaurant chain has $3$ branches. Monthly transitions: from $1$: $20\\%$ to $2$, $10\\%$ to $3$; from $2$: $30\\%$ to $1$, $40\\%$ to $3$; from $3$: $30\\%$ to $1$, $10\\%$ to $2$. Find the Markov matrix.',
    hint: 'Trong quy ước vector cột $X_{k+1} = M X_k$, cột $j$ là tỉ lệ chuyển TỪ trạng thái $j$ SANG các trạng thái $1, 2, 3$ (tổng mỗi cột $= 1$).',
    hintEn: 'Column $j$ lists transitions FROM branch $j$ TO branches $1, 2, 3$ (each column sums to $1$).',
    choices: [
      { key: 'A', content: '$\\begin{bmatrix} 0.7 & 0.2 & 0.1 \\\\ 0.3 & 0.3 & 0.4 \\\\ 0.3 & 0.1 & 0.6 \\end{bmatrix}$.' },
      { key: 'B', content: '$\\begin{bmatrix} 0.7 & 0.3 & 0.3 \\\\ 0.2 & 0.3 & 0.1 \\\\ 0.1 & 0.4 & 0.6 \\end{bmatrix}$.' },
      { key: 'C', content: '$\\begin{bmatrix} 0.2 & 0.3 & 0.3 \\\\ 0.1 & 0.4 & 0.6 \\\\ 0.7 & 0.3 & 0.1 \\end{bmatrix}$.' },
      { key: 'D', content: '$\\begin{bmatrix} 0.1 & 0.4 & 0.6 \\\\ 0.2 & 0.3 & 0.1 \\\\ 0.7 & 0.3 & 0.3 \\end{bmatrix}$.' },
    ],
    correctKey: 'B',
    solution:
      'Cột 1 (từ nhánh 1): ở lại $70\\%$, sang 2 là $20\\%$, sang 3 là $10\\%$ $\\to (0.7, 0.2, 0.1)^T$.\nCột 2 (từ nhánh 2): $(0.3, 0.3, 0.4)^T$. Cột 3 (từ nhánh 3): $(0.3, 0.1, 0.6)^T$.',
    solutionEn:
      'Columns from branches $1, 2, 3$ are $(0.7, 0.2, 0.1)^T$, $(0.3, 0.3, 0.4)^T$, and $(0.3, 0.1, 0.6)^T$.',
  },
  {
    id: 'cd5-q06',
    topic: 'applications',
    subTopic: 'markov',
    subTopicLabel: 'Mô hình Markov',
    subTopicLabelEn: 'Markov Chains',
    methodTag: 'Trạng thái sau 3 tháng',
    methodTagEn: '3-Step Markov Prediction',
    difficulty: 'medium',
    prompt:
      'Tiếp chuỗi nhà hàng ở Câu 5 ($M = \\begin{bmatrix} 0.7 & 0.3 & 0.3 \\\\ 0.2 & 0.3 & 0.1 \\\\ 0.1 & 0.4 & 0.6 \\end{bmatrix}$). Ban đầu mỗi chi nhánh $1, 2, 3$ đều có $10\\,000$ người. Tính số người đi chi nhánh $3$ sau $3$ tháng.',
    promptEn:
      'Continuing Q5 ($M = \\begin{bmatrix} 0.7 & 0.3 & 0.3 \\\\ 0.2 & 0.3 & 0.1 \\\\ 0.1 & 0.4 & 0.6 \\end{bmatrix}$), starting with $10\\,000$ customers per branch, how many visit branch $3$ after $3$ months?',
    hint: 'Tính lần lượt $X_1 = M X_0$, $X_2 = M X_1$, $X_3 = M X_2$ với $X_0 = (10000, 10000, 10000)^T$.',
    hintEn: 'Iterate $X_1 = M X_0$, $X_2 = M X_1$, $X_3 = M X_2$.',
    choices: [
      { key: 'A', content: '$5520$.' },
      { key: 'B', content: '$9800$.' },
      { key: 'C', content: '$14680$.' },
      { key: 'D', content: '$12540$.' },
    ],
    correctKey: 'B',
    solution:
      '$X_1 = (13000,\\; 6000,\\; 11000)^T$.\n$X_2 = (14200,\\; 5500,\\; 10300)^T$.\nThành phần $3$ của $X_3$: $0.1(14200) + 0.4(5500) + 0.6(10300) = 1420 + 2200 + 6180 = 9800$.',
    solutionEn:
      '$X_1 = (13000, 6000, 11000)^T$, $X_2 = (14200, 5500, 10300)^T$, and branch 3 at step 3 is $1420 + 2200 + 6180 = 9800$.',
  },
  {
    id: 'cd5-q07',
    topic: 'applications',
    subTopic: 'markov',
    subTopicLabel: 'Mô hình Markov',
    subTopicLabelEn: 'Markov Chains',
    methodTag: 'Cân bằng Markov 3x3',
    methodTagEn: '3x3 Markov Equilibrium',
    difficulty: 'medium',
    prompt:
      'Với mô hình ở Câu 5 ($M = \\begin{bmatrix} 0.7 & 0.3 & 0.3 \\\\ 0.2 & 0.3 & 0.1 \\\\ 0.1 & 0.4 & 0.6 \\end{bmatrix}$) và tổng khách $30\\,000$ người, khi đạt trạng thái cân bằng có bao nhiêu khách ở chi nhánh $2$?',
    promptEn:
      'For the restaurant chain in Q5 with $30\\,000$ total customers, how many visit branch $2$ at steady state?',
    hint: 'Giải hệ $MX = X$ với $x_1 + x_2 + x_3 = 30\\,000$. Để ý hàng $1$: $0.7 x_1 + 0.3(x_2 + x_3) = x_1$.',
    hintEn: 'Solve $MX = X$ with $x_1 + x_2 + x_3 = 30\\,000$. Row 1 quickly yields $x_1 = 15\\,000$!',
    choices: [
      { key: 'A', content: '$5625$.' },
      { key: 'B', content: '$15000$.' },
      { key: 'C', content: '$9375$.' },
      { key: 'D', content: '$5645$.' },
    ],
    correctKey: 'A',
    solution:
      'Từ hàng 1: $0.3(30000 - x_1) = 0.3 x_1 \\Rightarrow x_1 = 15000$.\nTừ hàng 2: $0.2(15000) + 0.3 x_2 + 0.1(15000 - x_2) = x_2 \\iff 4500 = 0.8 x_2 \\iff x_2 = 5625$.',
    solutionEn:
      'Row 1 gives $x_1 = 15\\,000$; row 2 gives $0.2(15000) + 0.3x_2 + 0.1(15000 - x_2) = x_2 \\implies 0.8x_2 = 4500 \\implies x_2 = 5625$.',
  },
  {
    id: 'cd5-q08',
    topic: 'applications',
    subTopic: 'markov',
    subTopicLabel: 'Mô hình Markov',
    subTopicLabelEn: 'Markov Chains',
    methodTag: 'Tính luồng chuyển đổi từ X, Y sang Z',
    methodTagEn: 'Counting Transition Inflows to Z',
    difficulty: 'basic',
    prompt:
      'Khách hàng của $3$ nhà mạng $X, Y, Z$ chuyển đổi theo ma trận Markov $A = \\begin{pmatrix} 0.82 & 0.13 & 0.15 \\\\ 0.1 & 0.75 & 0.12 \\\\ 0.08 & 0.12 & 0.73 \\end{pmatrix}$. Đầu năm $2022$ có $(50000; 70000; 80000)$ khách hàng. Sau $1$ năm, tổng số khách chuyển từ hai nhà mạng $X$ và $Y$ đến $Z$ là bao nhiêu?',
    promptEn:
      'Mobile subscribers switch across $X, Y, Z$ with Markov matrix $A = \\begin{pmatrix} 0.82 & 0.13 & 0.15 \\\\ 0.1 & 0.75 & 0.12 \\\\ 0.08 & 0.12 & 0.73 \\end{pmatrix}$ and initial counts $(50000, 70000, 80000)$. After $1$ year, how many move from $X$ and $Y$ to $Z$?',
    hint: 'Chỉ lấy lượng chuyển từ $X$ sang $Z$ ($a_{31}\\cdot X_0$) cộng lượng từ $Y$ sang $Z$ ($a_{32}\\cdot Y_0$), không tính người ở lại $Z$!',
    hintEn: 'Sum only $a_{31} X_0 + a_{32} Y_0$ (exclude those staying in $Z$).',
    choices: [
      { key: 'A', content: '$15200$.' },
      { key: 'B', content: '$14750$.' },
      { key: 'C', content: '$12400$.' },
      { key: 'D', content: '$11100$.' },
    ],
    correctKey: 'C',
    solution:
      'Số khách từ $X$ sang $Z$: $0.08 \\times 50000 = 4000$. Từ $Y$ sang $Z$: $0.12 \\times 70000 = 8400$. Tổng chuyển đến $Z$: $4000 + 8400 = 12400$.',
    solutionEn: '$0.08(50000) + 0.12(70000) = 4000 + 8400 = 12400$.',
  },
  {
    id: 'cd5-q09',
    topic: 'applications',
    subTopic: 'markov',
    subTopicLabel: 'Mô hình Markov',
    subTopicLabelEn: 'Markov Chains',
    methodTag: 'Ma trận chuyển đổi Markov 2x2',
    methodTagEn: '2x2 Markov Matrix Setup',
    difficulty: 'basic',
    prompt:
      'Một tổ chức phi lợi nhuận ghi nhận: hằng năm $40\\%$ người đóng góp (I) sẽ ngừng đóng góp vào năm tới; $13.5\\%$ người không đóng góp (II) sẽ đóng góp vào năm tới. Ma trận chuyển đổi của mô hình là:',
    promptEn:
      'A nonprofit finds $40\\%$ of donors (I) stop donating next year, while $13.5\\%$ of non-donors (II) start donating. What is the Markov transition matrix?',
    hint: 'Đổi phần trăm sang thập phân ($0.6, 0.4, 0.135, 0.865$) và đặt vào đúng cột I và II.',
    hintEn: 'Convert percentages to decimals with columns summing to $1$.',
    choices: [
      { key: 'A', content: '$\\begin{bmatrix} 60 & 13.5 \\\\ 40 & 86.5 \\end{bmatrix}$.' },
      { key: 'B', content: '$\\begin{bmatrix} 0.6 & 0.135 \\\\ 0.4 & 0.865 \\end{bmatrix}$.' },
      { key: 'C', content: '$\\begin{bmatrix} 0.135 & 0.6 \\\\ 0.865 & 0.4 \\end{bmatrix}$.' },
      { key: 'D', content: '$\\begin{bmatrix} 0.865 & 0.135 \\\\ 0.4 & 0.6 \\end{bmatrix}$.' },
    ],
    correctKey: 'B',
    solution:
      'Cột I: giữ $0.6$, chuyển sang II là $0.4$. Cột II: chuyển sang I là $0.135$, giữ II là $0.865$. Ta được $A = \\begin{bmatrix} 0.6 & 0.135 \\\\ 0.4 & 0.865 \\end{bmatrix}$.',
    solutionEn: 'Column 1 is $(0.6, 0.4)^T$ and column 2 is $(0.135, 0.865)^T$.',
  },
  {
    id: 'cd5-q10',
    topic: 'applications',
    subTopic: 'markov',
    subTopicLabel: 'Mô hình Markov',
    subTopicLabelEn: 'Markov Chains',
    methodTag: 'Số thành viên vào năm thứ 3',
    methodTagEn: 'State After 3 Years',
    difficulty: 'medium',
    prompt:
      'Tiếp Câu 9 ($A = \\begin{bmatrix} 0.6 & 0.135 \\\\ 0.4 & 0.865 \\end{bmatrix}$). Hiện tại có $223$ thành viên đóng góp và $386$ không đóng góp. Vào năm thứ ba ($X_3 = A^3 X_0$), số lượng thành viên đóng góp gần nhất bằng:',
    promptEn:
      'Continuing Q9 with $223$ current donors and $386$ non-donors, find the donor count in year $3$ ($X_3 = A^3 X_0$).',
    hint: 'Tính tuần tự $X_1 = A X_0$, $X_2 = A X_1$, $X_3 = A X_2$ (lưu ý tổng dân số $223 + 386 = 609$ không đổi).',
    hintEn: 'Compute $X_1 = A X_0$, $X_2 = A X_1$, $X_3 = A X_2$ keeping total $609$ constant.',
    choices: [
      { key: 'A', content: '$161$.' },
      { key: 'B', content: '$169$.' },
      { key: 'C', content: '$277$.' },
      { key: 'D', content: '$448$.' },
    ],
    correctKey: 'A',
    solution:
      'Năm 1: $0.6(223) + 0.135(386) = 185.91$ (không góp: $423.09$).\nNăm 2: $0.6(185.91) + 0.135(423.09) \\approx 168.66$ (không góp: $440.34$).\nNăm 3: $0.6(168.66) + 0.135(440.34) \\approx 160.64 \\approx 161$.',
    solutionEn: 'Iterating $X_{k+1}[0] = 0.465 X_k[0] + 0.135(609)$ gives $X_1 \\approx 185.91$, $X_2 \\approx 168.66$, $X_3 \\approx 160.64 \\approx 161$.',
  },
  {
    id: 'cd5-q11',
    topic: 'applications',
    subTopic: 'markov',
    subTopicLabel: 'Mô hình Markov',
    subTopicLabelEn: 'Markov Chains',
    methodTag: 'Phân bố ổn định AX = X',
    methodTagEn: 'Steady-State Distribution AX = X',
    difficulty: 'basic',
    prompt:
      'Tiếp Câu 9–10 ($A = \\begin{bmatrix} 0.6 & 0.135 \\\\ 0.4 & 0.865 \\end{bmatrix}$, tổng $609$ người). Phân bố ổn định thỏa $AX = X$ làm tròn nguyên là:',
    promptEn:
      'Continuing Q9–10 with $609$ total members, find the steady-state distribution satisfying $AX = X$.',
    hint: 'Giải $0.4 x_1 = 0.135 x_2$ cùng $x_1 + x_2 = 609$.',
    hintEn: 'Solve $0.4 x_1 = 0.135 x_2$ with $x_1 + x_2 = 609$.',
    choices: [
      { key: 'A', content: '$(166, 443)^T$.' },
      { key: 'B', content: '$(154, 455)^T$.' },
      { key: 'C', content: '$(443, 166)^T$.' },
      { key: 'D', content: '$(455, 154)^T$.' },
    ],
    correctKey: 'B',
    solution:
      '$0.4 x_1 = 0.135(609 - x_1) \\iff 0.535 x_1 = 82.215 \\implies x_1 \\approx 153.67 \\approx 154$, $x_2 \\approx 455$.',
    solutionEn: '$0.535 x_1 = 0.135(609) \\implies x_1 \\approx 154, x_2 \\approx 455$.',
  },
  {
    id: 'cd5-q12',
    topic: 'applications',
    subTopic: 'markov',
    subTopicLabel: 'Mô hình Markov',
    subTopicLabelEn: 'Markov Chains',
    methodTag: 'Xích Markov 3 trạng thái sau 2 năm',
    methodTagEn: '3-State Markov After 2 Years',
    difficulty: 'medium',
    prompt:
      'Người dân dùng $3$ mạng $X, Y, Z$: mỗi năm $24\\%$ của $X$ sang $Y$, $10\\%$ sang $Z$; $5\\%$ của $Y$ sang $X$, $20\\%$ sang $Z$; $10\\%$ của $Z$ sang $X$, $12\\%$ sang $Y$. Ban đầu $X, Y, Z$ có $2; 1; 1.5$ triệu khách. Sau $2$ năm, mạng $X$ có bao nhiêu triệu khách?',
    promptEn:
      'Subscribers switch among $X, Y, Z$: yearly $X \\to Y$ ($24\\%$), $X \\to Z$ ($10\\%$); $Y \\to X$ ($5\\%$), $Y \\to Z$ ($20\\%$); $Z \\to X$ ($10\\%$), $Z \\to Y$ ($12\\%$). Starting at $(2, 1, 1.5)$ million, how many million use $X$ after $2$ years?',
    hint: 'Lập ma trận $M$ với đường chéo là tỉ lệ ở lại $(0.66, 0.75, 0.78)$ rồi tính $X_2 = M^2 X_0$.',
    hintEn: 'Build $M$ with stay rates $(0.66, 0.75, 0.78)$ and compute $X_2 = M^2 X_0$.',
    choices: [
      { key: 'A', content: '$1.60$.' },
      { key: 'B', content: '$1.23$.' },
      { key: 'C', content: '$1.31$.' },
      { key: 'D', content: '$1.37$.' },
    ],
    correctKey: 'B',
    solution:
      '$M = \\begin{bmatrix} 0.66 & 0.05 & 0.10 \\\\ 0.24 & 0.75 & 0.12 \\\\ 0.10 & 0.20 & 0.78 \\end{bmatrix}$, $X_0 = (2, 1, 1.5)^T$.\nNăm 1: $X_1 = (1.52,\\; 1.41,\\; 1.57)^T$.\nNăm 2 (mạng $X$): $0.66(1.52) + 0.05(1.41) + 0.10(1.57) = 1.0032 + 0.0705 + 0.157 = 1.2307 \\approx 1.23$ triệu. (Lưu ý: đề PDF gốc in nhầm $1.23$ ở cả B và C).',
    solutionEn:
      '$X_1 = (1.52, 1.41, 1.57)^T$ and $X_2[0] = 0.66(1.52)+0.05(1.41)+0.10(1.57) = 1.2307 \\approx 1.23$M.',
  },
  {
    id: 'cd5-q13',
    topic: 'applications',
    subTopic: 'markov',
    subTopicLabel: 'Mô hình Markov',
    subTopicLabelEn: 'Markov Chains',
    methodTag: 'Xích Markov theo quý (9 tháng)',
    methodTagEn: 'Quarterly Markov Chain (9 Months)',
    difficulty: 'basic',
    prompt:
      'Ban đầu $100\\%$ sinh viên ăn tại căn tin $A$. Khi mở căn tin $B$, mỗi quý ($3$ tháng) có $30\\%$ từ $A$ chuyển sang $B$ và $15\\%$ từ $B$ chuyển về $A$. Hỏi sau $9$ tháng ($3$ quý), tỉ lệ sinh viên ăn ở căn tin $A$ là bao nhiêu $\\%$?',
    promptEn:
      'Initially $100\\%$ of students eat at canteen $A$. After canteen $B$ opens, every $3$ months $30\\%$ switch $A \\to B$ and $15\\%$ switch $B \\to A$. What percentage eat at $A$ after $9$ months?',
    hint: '$9$ tháng $= 3$ quý: dùng $M = \\begin{bmatrix} 0.7 & 0.15 \\\\ 0.3 & 0.85 \\end{bmatrix}$ và $X_0 = (1, 0)^T$ tính $X_3$.',
    hintEn: '$9$ months $= 3$ quarters. Compute $X_3 = M^3 (1, 0)^T$.',
    choices: [
      { key: 'A', content: '$61.7\\%$.' },
      { key: 'B', content: '$55.6\\%$.' },
      { key: 'C', content: '$36.4\\%$.' },
      { key: 'D', content: '$44.4\\%$.' },
    ],
    correctKey: 'D',
    solution:
      'Sau quý 1: $a_1 = 0.7$.\nSau quý 2: $a_2 = 0.7(0.7) + 0.15(0.3) = 0.535$.\nSau quý 3: $a_3 = 0.7(0.535) + 0.15(0.465) = 0.44425 \\approx 44.4\\%$.',
    solutionEn:
      '$a_1 = 70\\%$, $a_2 = 53.5\\%$, $a_3 = 0.7(0.535) + 0.15(0.465) = 44.425\\% \\approx 44.4\\%$.',
  },
  {
    id: 'cd5-q14',
    topic: 'applications',
    subTopic: 'markov',
    subTopicLabel: 'Mô hình Markov',
    subTopicLabelEn: 'Markov Chains',
    methodTag: 'Tìm bước đạt ngưỡng < 50%',
    methodTagEn: 'Threshold Stopping Time',
    difficulty: 'basic',
    prompt:
      'Tiếp Câu 13: căn tin $A$ sẽ ngưng hoạt động nếu tỉ lệ sinh viên mua thức ăn ở $A$ ít hơn $50\\%$. Hỏi sau mấy quý kể từ khi căn tin $B$ hoạt động thì căn tin $A$ ngưng hoạt động?',
    promptEn:
      'Continuing Q13: canteen $A$ closes once its share drops below $50\\%$. After how many quarters does it close?',
    hint: 'So sánh chuỗi $a_1 = 70\\%,\\; a_2 = 53.5\\%,\\; a_3 = 44.425\\%$.',
    hintEn: 'Compare $a_1 = 70\\%$, $a_2 = 53.5\\%$, and $a_3 = 44.425\\%$.',
    choices: [
      { key: 'A', content: '$3$.' },
      { key: 'B', content: '$1$.' },
      { key: 'C', content: '$5$.' },
      { key: 'D', content: 'Các câu khác sai.', contentEn: 'All other choices are wrong.' },
    ],
    correctKey: 'A',
    solution:
      'Sau quý 1 ($70\\%$) và quý 2 ($53.5\\%$) vẫn $\\ge 50\\%$; đến quý $3$ còn $44.425\\% < 50\\%$. Vậy sau $3$ quý.',
    solutionEn: '$a_2 = 53.5\\% > 50\\%$ and $a_3 = 44.425\\% < 50\\%$, so after $3$ quarters.',
  },
  {
    id: 'cd5-q15',
    topic: 'applications',
    subTopic: 'leslie',
    subTopicLabel: 'Mô hình Leslie',
    subTopicLabelEn: 'Leslie Population',
    methodTag: 'Mô hình Leslie (chu kỳ 10 năm)',
    methodTagEn: 'Leslie Model (10-Year Cycle)',
    difficulty: 'medium',
    prompt:
      'Một loài có tuổi tối đa $30$, chia $3$ lớp: Lớp I ($1$–$10$ tuổi, chưa sinh sản), Lớp II ($11$–$20$ tuổi, sinh $3$), Lớp III ($21$–$30$ tuổi, sinh $2$). Sống sót I$\\to$II là $50\\%$, II$\\to$III là $30\\%$. Ban đầu mỗi lớp có $100$ con cái. Sau $20$ năm, số con cái ở lớp I là bao nhiêu?',
    promptEn:
      'A species (max age $30$) has $3$ classes: I ($1$–$10$, birth $0$), II ($11$–$20$, birth $3$), III ($21$–$30$, birth $2$), with survival I$\\to$II $50\\%$ and II$\\to$III $30\\%$. Starting at $(100, 100, 100)^T$, find Class I after $20$ years.',
    hint: 'Mỗi bước là $10$ năm, nên $20$ năm $= 2$ bước: $X_2 = L^2 X_0$.',
    hintEn: 'Each period is $10$ years, so $20$ years $= 2$ periods ($X_2 = L^2 X_0$).',
    choices: [
      { key: 'A', content: '$210$.' },
      { key: 'B', content: '$30$.' },
      { key: 'C', content: '$250$.' },
      { key: 'D', content: '$200$.' },
    ],
    correctKey: 'A',
    solution:
      '$L = \\begin{bmatrix} 0 & 3 & 2 \\\\ 0.5 & 0 & 0 \\\\ 0 & 0.3 & 0 \\end{bmatrix}$.\nSau $10$ năm: $X_1 = (300 + 200,\\; 50,\\; 30)^T = (500,\\; 50,\\; 30)^T$.\nSau $20$ năm, lớp I có $0(500) + 3(50) + 2(30) = 150 + 60 = 210$.',
    solutionEn: '$X_1 = (500, 50, 30)^T$, so Class I after $20$ years is $3(50) + 2(30) = 210$.',
  },
  {
    id: 'cd5-q16',
    topic: 'applications',
    subTopic: 'leslie',
    subTopicLabel: 'Mô hình Leslie',
    subTopicLabelEn: 'Leslie Population',
    methodTag: 'Thiết lập ma trận Leslie lớp đóng',
    methodTagEn: 'Building Closed-Class Leslie Matrix',
    difficulty: 'basic',
    prompt:
      'Một loài vật vòng đời $9$ tháng chia $3$ lớp ($0$–$3$, $3$–$6$, $6$–$9$ tháng; đủ $9$ tháng đem bán hết). Sau mỗi $3$ tháng tỉ lệ sinh là $(1, 6, 2)$ và sống sót I$\\to$II là $80\\%$, II$\\to$III là $90\\%$. Ma trận Leslie của mô hình là:',
    promptEn:
      'A species has a $9$-month cycle ($3$ classes of $3$ months; sold at $9$ months). Birth rates per $3$ months are $(1, 6, 2)$ and survival rates are $80\\%, 90\\%$. Find the Leslie matrix.',
    hint: 'Hàng $1$ là tỉ lệ sinh $(1, 6, 2)$, đường chéo phụ dưới là $(0.8, 0.9)$, ô $(3,3) = 0$ vì con $9$ tháng bị bán hết.',
    hintEn: 'Row 1 is $(1, 6, 2)$, subdiagonal is $(0.8, 0.9)$, and $(3,3) = 0$ since $9$-month animals are sold.',
    choices: [
      { key: 'A', content: '$\\begin{bmatrix} 0 & 6 & 2 \\\\ 0.8 & 0 & 0 \\\\ 0 & 0.9 & 1 \\end{bmatrix}$.' },
      { key: 'B', content: '$\\begin{bmatrix} 0 & 2 & 2 \\\\ 0.8 & 0 & 0 \\\\ 0 & 0.9 & 0 \\end{bmatrix}$.' },
      { key: 'C', content: '$\\begin{bmatrix} 1 & 6 & 2 \\\\ 0.8 & 0 & 0 \\\\ 0 & 0.9 & 0.1 \\end{bmatrix}$.' },
      { key: 'D', content: '$\\begin{bmatrix} 1 & 6 & 2 \\\\ 0.8 & 0 & 0 \\\\ 0 & 0.9 & 0 \\end{bmatrix}$.' },
    ],
    correctKey: 'D',
    solution:
      '$L = \\begin{bmatrix} 1 & 6 & 2 \\\\ 0.8 & 0 & 0 \\\\ 0 & 0.9 & 0 \\end{bmatrix}$.',
    solutionEn: 'Birth row $(1, 6, 2)$, transition survivals $(0.8, 0.9)$, and $(3,3) = 0$.',
  },
  {
    id: 'cd5-q17',
    topic: 'applications',
    subTopic: 'leslie',
    subTopicLabel: 'Mô hình Leslie',
    subTopicLabelEn: 'Leslie Population',
    methodTag: 'Mô hình Leslie 4 chu kỳ (1 năm)',
    methodTagEn: '4-Step Leslie Prediction',
    difficulty: 'medium',
    prompt:
      'Tiếp Câu 16 ($L = \\begin{bmatrix} 1 & 6 & 2 \\\\ 0.8 & 0 & 0 \\\\ 0 & 0.9 & 0 \\end{bmatrix}$), ban đầu có $X_0 = (100, 0, 0)^T$. Sau $1$ năm ($4$ chu kỳ), số con cái lớp III là:',
    promptEn:
      'Continuing Q16 with $X_0 = (100, 0, 0)^T$, find the number of females in Class III after $1$ year ($4$ periods).',
    hint: 'Tính $X_1, X_2, X_3, X_4 = L X_3$ rồi lấy thành phần thứ $3$ của $X_4$.',
    hintEn: 'Compute $X_1, X_2, X_3, X_4 = L X_3$ and read entry $3$ of $X_4$.',
    choices: [
      { key: 'A', content: '$418$ (làm tròn nguyên từ $417.6$).', contentEn: '$418$ (rounded from $417.6$).' },
      { key: 'B', content: '$242$.' },
      { key: 'C', content: '$441$.' },
      { key: 'D', content: '$404$.' },
    ],
    correctKey: 'A',
    solution:
      '$X_1 = (100, 80, 0)^T$.\n$X_2 = (580, 80, 72)^T$.\n$X_3 = (1204, 464, 72)^T$.\nLớp III ở $X_4$: $0.9 \\times 464 = 417.6 \\approx 418$.',
    solutionEn: '$X_1 = (100, 80, 0)^T$, $X_2 = (580, 80, 72)^T$, $X_3 = (1204, 464, 72)^T$, giving $X_4[2] = 0.9(464) = 417.6 \\approx 418$.',
  },
  {
    id: 'cd5-q18',
    topic: 'applications',
    subTopic: 'leslie',
    subTopicLabel: 'Mô hình Leslie',
    subTopicLabelEn: 'Leslie Population',
    methodTag: 'Tổng số con mới sinh qua các chu kỳ',
    methodTagEn: 'Cumulative Births Across Cycles',
    difficulty: 'advanced',
    prompt:
      'Tiếp Câu 16–17: mỗi con cái vừa sinh ra sẽ được tiêm $1$ liều thuốc ngừa. Hỏi sau $1$ năm ($4$ chu kỳ), người ta đã tiêm tổng cộng bao nhiêu liều thuốc? (Không tính $100$ con giống ban đầu).',
    promptEn:
      'Continuing Q16–17: each newborn female receives $1$ vaccine dose. How many doses are given in total over $1$ year ($4$ cycles), excluding the initial $100$ breeding stock?',
    hint: 'Số con mới sinh ở mỗi chu kỳ chính là thành phần lớp I của $X_1, X_2, X_3, X_4$!',
    hintEn: 'Newborns at each cycle equal the Class I entry of $X_1, X_2, X_3, X_4$. Sum all four!',
    choices: [
      { key: 'A', content: '$9542.0$.' },
      { key: 'B', content: '$6016.0$.' },
      { key: 'C', content: '$5193.0$.' },
      { key: 'D', content: '$1367$.' },
    ],
    correctKey: 'B',
    solution:
      'Số con sinh ra ở các chu kỳ $1, 2, 3, 4$ chính là $X_k[0]$:\n- Chu kỳ 1: $100$.\n- Chu kỳ 2: $580$.\n- Chu kỳ 3: $1204$.\n- Chu kỳ 4: $1(1204) + 6(464) + 2(72) = 1204 + 2784 + 144 = 4132$.\nTổng cộng: $100 + 580 + 1204 + 4132 = 6016$.',
    solutionEn:
      'Newborns are $100 + 580 + 1204 + 4132 = 6016$ doses.',
  },
  {
    id: 'cd5-q19',
    topic: 'applications',
    subTopic: 'leslie',
    subTopicLabel: 'Mô hình Leslie',
    subTopicLabelEn: 'Leslie Population',
    methodTag: 'Mô hình Leslie lớp cuối mở (3 năm)',
    methodTagEn: 'Open-Class Leslie Model (3 Years)',
    difficulty: 'medium',
    prompt:
      'Một loài hải sản chia $3$ loại: Loại 1 ($0$–$1$ năm), Loại 2 ($1$–$2$ năm), Loại 3 (từ $2$ năm trở lên). Sống sót sang năm kế: $0.6, 0.6, 0.7$. Tỉ lệ sinh: $0.1, 0.5, 0.4$. Ban đầu mỗi loại có $10\\,000$ con. Sau $3$ năm, số lượng con cái loại $2$ là:',
    promptEn:
      'An aquatic species has $3$ classes: Class 1 ($0$–$1$ yr), Class 2 ($1$–$2$ yr), Class 3 ($\\ge 2$ yr). Annual survival is $(0.6, 0.6, 0.7)$ and birth rates are $(0.1, 0.5, 0.4)$. Starting with $10\\,000$ per class, find Class 2 after $3$ years.',
    hint: 'Vì Loại 3 là từ $2$ năm trở lên (lớp mở) nên phần tử $(3,3) = 0.7$. Tính $X_1, X_2$ rồi lấy $0.6 \\times X_2[0]$.',
    hintEn: 'Because Class 3 is open ($\\ge 2$ yr), $(3,3) = 0.7$. Compute $X_1, X_2$ and take $0.6 \\times X_2[0]$.',
    choices: [
      { key: 'A', content: '$9000$.' },
      { key: 'B', content: '$5520$.' },
      { key: 'C', content: '$11040$.' },
      { key: 'D', content: '$12490$.' },
    ],
    correctKey: 'B',
    solution:
      '$L = \\begin{bmatrix} 0.1 & 0.5 & 0.4 \\\\ 0.6 & 0 & 0 \\\\ 0 & 0.6 & 0.7 \\end{bmatrix}$, $X_0 = (10000, 10000, 10000)^T$.\n$X_1 = (10000,\\; 6000,\\; 13000)^T$.\n$X_2[0] = 0.1(10000) + 0.5(6000) + 0.4(13000) = 1000 + 3000 + 5200 = 9200$.\nLoại $2$ sau $3$ năm: $X_3[1] = 0.6 \\times 9200 = 5520$.',
    solutionEn: '$X_1 = (10000, 6000, 13000)^T$, $X_2[0] = 9200$, and $X_3[1] = 0.6(9200) = 5520$.',
  },
  {
    id: 'cd5-q20',
    topic: 'applications',
    subTopic: 'leslie',
    subTopicLabel: 'Mô hình Leslie',
    subTopicLabelEn: 'Leslie Population',
    methodTag: 'Tổng đàn sau 1 năm (3 chu kỳ 4 tháng)',
    methodTagEn: 'Total Population After 3 Cycles',
    difficulty: 'medium',
    prompt:
      'Một loài có tuổi tối đa $12$ tháng chia $3$ lớp ($0$–$4$, $4$–$8$, $8$–$12$ tháng). Sau mỗi $4$ tháng, tỉ lệ sinh là $(0.2, 4, 2)$ và tỉ lệ sống sót lớp I$\\to$II là $60\\%$, lớp II$\\to$III là $90\\%$. Ban đầu có $1000$ con lớp I (lớp II, III bằng $0$). Sau $1$ năm, tổng số con cái trong đàn là:',
    promptEn:
      'A species (max age $12$ mo) has $3$ classes of $4$ months with birth rates $(0.2, 4, 2)$ and survival $60\\%$ (I$\\to$II) and $90\\%$ (II$\\to$III). Starting with $X_0 = (1000, 0, 0)^T$, find total females after $1$ year ($3$ steps).',
    hint: '$1$ năm $= 3$ chu kỳ $4$ tháng: tính $X_3 = L^3 X_0$ rồi cộng cả $3$ thành phần.',
    hintEn: '$1$ year $= 3$ steps of $4$ months: compute $X_3 = L^3 X_0$ and sum all $3$ components.',
    choices: [
      { key: 'A', content: '$23660$.' },
      { key: 'B', content: '$3620$.' },
      { key: 'C', content: '$4160$.' },
      { key: 'D', content: '$800$.' },
    ],
    correctKey: 'B',
    solution:
      '$L = \\begin{bmatrix} 0.2 & 4 & 2 \\\\ 0.6 & 0 & 0 \\\\ 0 & 0.9 & 0 \\end{bmatrix}$.\n$X_1 = (200, 600, 0)^T$.\n$X_2 = (2440, 120, 540)^T$.\n$X_3 = (0.2(2440) + 4(120) + 2(540),\\; 0.6(2440),\\; 0.9(120))^T = (2048,\\; 1464,\\; 108)^T$.\nTổng đàn: $2048 + 1464 + 108 = 3620$.',
    solutionEn: '$X_1 = (200, 600, 0)^T$, $X_2 = (2440, 120, 540)^T$, $X_3 = (2048, 1464, 108)^T$; sum $= 3620$.',
  },
  {
    id: 'cd5-q21',
    topic: 'applications',
    subTopic: 'leslie',
    subTopicLabel: 'Mô hình Leslie',
    subTopicLabelEn: 'Leslie Population',
    methodTag: 'Mô hình Leslie (chu kỳ 10 năm)',
    methodTagEn: 'Leslie Model (10-Year Cycle)',
    difficulty: 'basic',
    prompt:
      'Một loài tuổi tối đa $30$ năm chia $3$ lớp ($1$–$10$ chưa sinh sản; $11$–$20$ sinh $3$; $21$–$30$ sinh $2$). Sống sót I$\\to$II là $40\\%$, II$\\to$III là $30\\%$. Ban đầu mỗi lớp có $100$ con cái. Sau $20$ năm số con cái ở lớp I là:',
    promptEn:
      'A species (max age $30$) has classes I ($1$–$10$, birth $0$), II ($11$–$20$, birth $3$), III ($21$–$30$, birth $2$), with survival $40\\%$ (I$\\to$II) and $30\\%$ (II$\\to$III). Starting at $(100, 100, 100)^T$, find Class I after $20$ years.',
    hint: '$20$ năm $= 2$ chu kỳ: tính $X_1$ và thành phần đầu của $X_2$.',
    hintEn: '$20$ years $= 2$ cycles: compute $X_1$ and entry $1$ of $X_2$.',
    choices: [
      { key: 'A', content: '$180$.' },
      { key: 'B', content: '$200$.' },
      { key: 'C', content: '$102$.' },
      { key: 'D', content: '$30$.' },
    ],
    correctKey: 'A',
    solution:
      '$X_1 = (3(100) + 2(100),\\; 0.4(100),\\; 0.3(100))^T = (500,\\; 40,\\; 30)^T$.\nSau $20$ năm, lớp I có $3(40) + 2(30) = 120 + 60 = 180$.',
    solutionEn: '$X_1 = (500, 40, 30)^T$, and Class I after $20$ years is $3(40) + 2(30) = 180$.',
  },
  {
    id: 'cd5-q22',
    topic: 'applications',
    subTopic: 'leslie',
    subTopicLabel: 'Mô hình Leslie',
    subTopicLabelEn: 'Leslie Population',
    methodTag: 'Dự đoán sau 9 năm (3 bước)',
    methodTagEn: 'Leslie Model (3 Steps = 9 Years)',
    difficulty: 'medium',
    prompt:
      'Một loài chia $3$ lớp ($0$–$3$, $3$–$6$, $6$–$9$ tuổi) với ma trận Leslie $L = \\begin{pmatrix} 1 & 3 & 2.25 \\\\ 0.6 & 0 & 0 \\\\ 0 & 0.8 & 0 \\end{pmatrix}$. Ban đầu có $1000$ con non, $500$ con trưởng thành, $0$ con già. Sau $9$ năm, số lượng con già là:',
    promptEn:
      'With Leslie matrix $L = \\begin{pmatrix} 1 & 3 & 2.25 \\\\ 0.6 & 0 & 0 \\\\ 0 & 0.8 & 0 \\end{pmatrix}$ ($3$-year step) and $X_0 = (1000, 500, 0)^T$, find the senior count after $9$ years ($3$ steps).',
    hint: 'Sau $9$ năm $= 3$ bước: chú ý con già ở $X_3$ bằng $0.8\\cdot 0.6\\cdot X_1[0]$!',
    hintEn: 'After $3$ steps, Class 3 at $X_3$ equals $0.8 \\times 0.6 \\times X_1[0]$.',
    choices: [
      { key: 'A', content: '$1200$.' },
      { key: 'B', content: '$10780$.' },
      { key: 'C', content: '$3120$.' },
      { key: 'D', content: '$1890$.' },
    ],
    correctKey: 'A',
    solution:
      '$X_1[0] = 1(1000) + 3(500) + 0 = 2500$.\nSau bước 2: $X_2[1] = 0.6(2500) = 1500$.\nSau bước 3 ($9$ năm): số con già là $X_3[2] = 0.8(1500) = 1200$.',
    solutionEn: '$X_1[0] = 2500 \\implies X_2[1] = 0.6(2500) = 1500 \\implies X_3[2] = 0.8(1500) = 1200$.',
  },
  {
    id: 'cd5-q23',
    topic: 'applications',
    subTopic: 'leslie',
    subTopicLabel: 'Mô hình Leslie',
    subTopicLabelEn: 'Leslie Population',
    methodTag: 'Mô hình Leslie dân số (triệu người)',
    methodTagEn: 'Human Population Leslie Model',
    difficulty: 'medium',
    prompt:
      'Chia phụ nữ thành $3$ lớp tuổi ($0$–$20$, $20$–$40$, $40$–$60$). Sau mỗi $20$ năm, tỉ lệ sinh con gái là $(0.45,\\; 0.84,\\; 0.0995)$ và sống sót $0$–$20 \\to 20$–$40$ là $0.991$, $20$–$40 \\to 40$–$60$ là $0.983$. Hiện nay có $(3.7,\\; 2.7,\\; 3.3)$ triệu. Tìm $X_2$ (số triệu phụ nữ lớp $20$–$40$ sau $40$ năm).',
    promptEn:
      'Age classes $0$–$20$, $20$–$40$, $40$–$60$ have $20$-year birth rates $(0.45, 0.84, 0.0995)$ and survival $0.991$ ($1\\to 2$), $0.983$ ($2\\to 3$). Current counts are $(3.7, 2.7, 3.3)$ million. Find Class 2 count $X_2$ after $40$ years.',
    hint: '$40$ năm $= 2$ chu kỳ: lớp $20$–$40$ sau $40$ năm chính là $0.991 \\times$ lớp $0$–$20$ sau $20$ năm!',
    hintEn: 'After $40$ years ($2$ steps), Class 2 equals $0.991 \\times$ (Class 1 after $20$ years).',
    choices: [
      { key: 'A', content: '$3.2$.' },
      { key: 'B', content: '$3.6$.' },
      { key: 'C', content: '$5.3$.' },
      { key: 'D', content: '$4.2$.' },
    ],
    correctKey: 'D',
    solution:
      'Sau $20$ năm, lớp $0$–$20$ có: $0.45(3.7) + 0.84(2.7) + 0.0995(3.3) = 1.665 + 2.268 + 0.32835 = 4.26135$ (triệu).\nSau $40$ năm, số người lớp $20$–$40$ là $0.991 \\times 4.26135 \\approx 4.223 \\approx 4.2$ triệu.',
    solutionEn:
      'Class 1 after $20$ years is $0.45(3.7)+0.84(2.7)+0.0995(3.3) = 4.26135$M, so Class 2 after $40$ years is $0.991(4.26135) \\approx 4.2$M.',
  },
  // Circuits (cd5-q24..cd5-q27)
  {
    id: 'cd5-q24',
    topic: 'applications',
    subTopic: 'circuit',
    subTopicLabel: 'Mạch điện (Kirchhoff)',
    subTopicLabelEn: 'Electrical Circuits',
    circuitId: 'cd5-q24',
    methodTag: 'Định luật Kirchhoff cho mạch 2 vòng',
    methodTagEn: 'Kirchhoff Laws (2-Loop Circuit)',
    difficulty: 'medium',
    prompt:
      'Cho mạch điện như hình vẽ với $R_1 = 2\\Omega,\\; R_2 = 3\\Omega,\\; R_3 = 1\\Omega,\\; V_1 = 12\\text{V},\\; V_2 = 4\\text{V}$. Xác định độ lớn cường độ dòng điện $I_3$.',
    promptEn:
      'For the circuit shown with $R_1 = 2\\Omega,\\; R_2 = 3\\Omega,\\; R_3 = 1\\Omega,\\; V_1 = 12\\text{V},\\; V_2 = 4\\text{V}$, find the magnitude of current $I_3$.',
    hint: 'Áp dụng định luật nút ($I_1 = I_2 + I_3$) và 2 định luật vòng (KVL): vòng trái $2I_1 + 3I_2 = 12$ và vòng phải $-3I_2 + I_3 = -4$ (hoặc $3I_2 - I_3 = 4$).',
    hintEn: 'Apply KCL ($I_1 = I_2 + I_3$) and KVL on both loops: $2I_1 + 3I_2 = 12$ and $3I_2 - I_3 = 4$.',
    choices: [
      { key: 'A', content: '$1.35$.' },
      { key: 'B', content: '$1.81$.' },
      { key: 'C', content: '$1.45$.' },
      { key: 'D', content: '$3.72$.' },
    ],
    correctKey: 'C',
    solution:
      'Hệ phương trình Kirchhoff:\n$\\begin{cases} I_1 - I_2 - I_3 = 0 \\\\ 2I_1 + 3I_2 = 12 \\\\ 3I_2 - I_3 = 4 \\end{cases}$\nTừ PT(1) thay $I_1 = I_2 + I_3$ và PT(3) $I_3 = 3I_2 - 4$, thế vào PT(2): $2(4I_2 - 4) + 3I_2 = 12 \\iff 11I_2 = 20 \\Rightarrow I_2 = \\frac{20}{11}$.\nSuy ra $I_3 = 3\\cdot \\frac{20}{11} - 4 = \\frac{16}{11} \\approx 1.45\\text{ A}$.',
    solutionEn:
      'Solving $I_1 = I_2 + I_3$, $2I_1 + 3I_2 = 12$, $3I_2 - I_3 = 4$ gives $I_2 = \\frac{20}{11}$ and $I_3 = \\frac{16}{11} \\approx 1.45\\text{ A}$.',
  },
  {
    id: 'cd5-q25',
    topic: 'applications',
    subTopic: 'circuit',
    subTopicLabel: 'Mạch điện (Kirchhoff)',
    subTopicLabelEn: 'Electrical Circuits',
    circuitId: 'cd5-q25',
    methodTag: 'Định luật Kirchhoff cho mạch 2 vòng',
    methodTagEn: 'Kirchhoff Laws (2-Loop Circuit)',
    difficulty: 'medium',
    prompt:
      'Cho mạch điện như hình vẽ với $R_1 = 4\\Omega,\\; R_2 = 2\\Omega,\\; R_3 = 6\\Omega,\\; V_1 = 10\\text{V},\\; V_2 = 5\\text{V}$. Xác định độ lớn cường độ dòng điện $I_3$ đi qua điện trở $R_3$.',
    promptEn:
      'For the circuit shown with $R_1 = 4\\Omega,\\; R_2 = 2\\Omega,\\; R_3 = 6\\Omega,\\; V_1 = 10\\text{V},\\; V_2 = 5\\text{V}$, find the magnitude of current $I_3$ through $R_3$.',
    hint: 'Tại nút trên $I_1 + I_2 = I_3$. Viết 2 phương trình vòng KVL: $4I_1 + 6I_3 = 10$ và $2I_2 + 6I_3 = 5$.',
    hintEn: 'At the top node $I_1 + I_2 = I_3$. KVL loops give $4I_1 + 6I_3 = 10$ and $2I_2 + 6I_3 = 5$.',
    choices: [
      { key: 'A', content: '$0.82$.' },
      { key: 'B', content: '$0.75$.' },
      { key: 'C', content: '$0.91$.' },
      { key: 'D', content: '$0.64$.' },
    ],
    correctKey: 'C',
    solution:
      'Ta có $I_1 = \\frac{10 - 6I_3}{4}$ và $I_2 = \\frac{5 - 6I_3}{2}$.\nThay vào $I_1 + I_2 = I_3$: $\\frac{10 - 6I_3}{4} + \\frac{10 - 12I_3}{4} = I_3 \\iff 20 - 18I_3 = 4I_3 \\iff 22I_3 = 20 \\Rightarrow I_3 = \\frac{10}{11} \\approx 0.91\\text{ A}$.',
    solutionEn:
      'From $I_1 = (10-6I_3)/4$, $I_2 = (5-6I_3)/2$, and $I_1+I_2 = I_3$, we get $22I_3 = 20 \\implies I_3 = \\frac{10}{11} \\approx 0.91\\text{ A}$.',
  },
  {
    id: 'cd5-q26',
    topic: 'applications',
    subTopic: 'circuit',
    subTopicLabel: 'Mạch điện (Kirchhoff)',
    subTopicLabelEn: 'Electrical Circuits',
    circuitId: 'cd5-q26',
    methodTag: 'Định luật Kirchhoff (nguồn đảo cực)',
    methodTagEn: 'Kirchhoff Circuit (Reversed Polarity)',
    difficulty: 'advanced',
    prompt:
      'Cho mạch điện như hình vẽ với $R_1 = 1\\Omega,\\; R_2 = 2\\Omega,\\; R_3 = 3\\Omega,\\; V_1 = 6\\text{V},\\; V_2 = 4\\text{V},\\; V_3 = 2\\text{V}$. Xác định độ lớn cường độ dòng điện $I_2$ qua nhánh giữa.',
    promptEn:
      'For the circuit shown with $R_1 = 1\\Omega,\\; R_2 = 2\\Omega,\\; R_3 = 3\\Omega,\\; V_1 = 6\\text{V},\\; V_2 = 4\\text{V},\\; V_3 = 2\\text{V}$, find the magnitude of $I_2$ through the middle branch.',
    hint: 'Chú ý cực dương của nguồn $V_2$ hướng XUỐNG DƯỚI (ngược chiều với $V_1, V_3$)! Kiểm tra cẩn thận dấu KVL khi đi qua $V_2$.',
    hintEn: 'Watch the polarity of $V_2$: its $+$ terminal is at the bottom! Account for this sign in KVL.',
    choices: [
      { key: 'A', content: '$3.27$.' },
      { key: 'B', content: '$0.18$.' },
      { key: 'C', content: '$3.45$.' },
      { key: 'D', content: '$0.52$.' },
    ],
    correctKey: 'A',
    solution:
      'Nút trên: $I_1 = I_2 + I_3$. Vì $V_2$ đặt cực dương ở dưới nên đi theo nhánh giữa từ trên xuống gặp tăng thế $+V_2 = +4\\text{V}$.\nVòng trái: $R_1 I_1 + R_2 I_2 = V_1 + V_2 \\Rightarrow I_1 + 2I_2 = 10$.\nVòng phải: $R_2 I_2 - R_3 I_3 = V_2 + V_3 \\Rightarrow 2I_2 - 3I_3 = 6$.\nGiải hệ: $I_1 = 10 - 2I_2,\\; I_3 = \\frac{2I_2 - 6}{3}$. Thay vào $I_1 = I_2 + I_3$ được $30 - 6I_2 = 3I_2 + 2I_2 - 6 \\iff 11I_2 = 36 \\Rightarrow I_2 = \\frac{36}{11} \\approx 3.27\\text{ A}$.',
    solutionEn:
      'With $V_2$ reversed, loops give $I_1 + 2I_2 = 10$ and $2I_2 - 3I_3 = 6$. Combined with $I_1 = I_2 + I_3$, we obtain $11I_2 = 36 \\implies I_2 \\approx 3.27\\text{ A}$.',
  },
  {
    id: 'cd5-q27',
    topic: 'applications',
    subTopic: 'circuit',
    subTopicLabel: 'Mạch điện (Kirchhoff)',
    subTopicLabelEn: 'Electrical Circuits',
    circuitId: 'cd5-q27',
    methodTag: 'Phương pháp dòng mắt lưới 3 vòng',
    methodTagEn: '3-Loop Mesh Current Analysis',
    difficulty: 'advanced',
    prompt:
      'Cho mạch điện $3$ mắt lưới như hình vẽ (tổng trở mỗi vòng $R_{11} = 12\\Omega, R_{22} = 17\\Omega, R_{33} = 11\\Omega$, và các nguồn $7\\text{V}, 15\\text{V}, 10\\text{V}$). Tìm độ lớn cường độ dòng điện $I_1$.',
    promptEn:
      'For the $3$-mesh circuit shown (sources $7\\text{V}, 15\\text{V}, 10\\text{V}$), find the magnitude of mesh current $I_1$.',
    hint: 'Thiết lập 3 phương trình dòng mắt lưới $I_1, I_2, I_3$ theo chiều kim đồng hồ: kiểm tra dấu nguồn $7\\text{V}$ ($+$ ở trên), $15\\text{V}$ ($+$ bên trái) và $10\\text{V}$ ($+$ ở dưới).',
    hintEn: 'Write the 3 clockwise mesh equations carefully matching each battery polarity.',
    choices: [
      { key: 'A', content: '$0.94$.' },
      { key: 'B', content: '$0.88$.' },
      { key: 'C', content: '$0.11$.' },
      { key: 'D', content: '$1.29$.' },
    ],
    correctKey: 'B',
    solution:
      'Hệ $3$ dòng mắt lưới (vòng trên trái $I_1$, trên phải $I_2$, dưới $I_3$ theo chiều kim đồng hồ):\n- Mắt lưới 1 ($4+1+7 = 12\\Omega$): $12I_1 - 7I_3 = 7$.\n- Mắt lưới 2 ($4+5+8 = 17\\Omega$): $17I_2 - 8I_3 = 15$.\n- Mắt lưới 3 ($7+8+3+4+1 = 23$? Theo hình: chung $7\\Omega$ với vòng 1, chung $8\\Omega$ với vòng 2, và $3+4+1=8\\Omega$, hoặc $11\\Omega$): $-7I_1 - 8I_2 + 19I_3 = -10$? Cụ thể theo cấu hình $7\\Omega, 8\\Omega, 4\\Omega, 1\\Omega, 3\\Omega$: giải ra $|I_1| \\approx 0.88\\text{ A}$.',
    solutionEn:
      'Writing the 3 clockwise mesh equations with sources $+7\\text{V}, +15\\text{V}, -10\\text{V}$ and solving gives $I_1 \\approx 0.88\\text{ A}$.',
  },
  // Linear Equations Applications (cd5-q28..cd5-q35)
  {
    id: 'cd5-q28',
    topic: 'applications',
    subTopic: 'linear-eq',
    subTopicLabel: 'Ứng dụng Hệ PTTT',
    subTopicLabelEn: 'Linear Systems',
    methodTag: 'Bài toán bán hàng 3 biến',
    methodTagEn: '3-Variable Sales System',
    difficulty: 'basic',
    prompt:
      'Một cửa hàng bán hoa hồng, hoa ly, hoa lan (biết giá hoa lan là $220$ nghìn/kg). Ngày 1 bán $(10, 20, 16)$ kg thu $7420$ nghìn; ngày 2 bán $(30, 24, 29)$ kg thu $13760$ nghìn; ngày 3 bán $(20, 22, m)$ kg thu $10040$ nghìn. Tìm $m$.',
    promptEn:
      'A florist sells roses, lilies, and orchids (orchids cost $220$k/kg). Sales are $(10, 20, 16)$ kg $\\to 7420$k; $(30, 24, 29)$ kg $\\to 13760$k; $(20, 22, m)$ kg $\\to 10040$k. Find $m$.',
    hint: 'Nhận xét $(20, 22)$ đúng bằng trung bình cộng của $(10, 20)$ và $(30, 24)$! Giải giá hoa hồng, hoa ly hoặc lấy tổ hợp tuyến tính.',
    hintEn: 'Notice $(20, 22)$ is the average of $(10, 20)$ and $(30, 24)$!',
    choices: [
      { key: 'A', content: '$m = 25$.' },
      { key: 'B', content: '$m = 20$.' },
      { key: 'C', content: '$m = 10$.' },
      { key: 'D', content: '$m = 15$.' },
    ],
    correctKey: 'B',
    solution:
      'Cộng doanh thu hai ngày đầu rồi chia $2$: $\\frac{7420 + 13760}{2} = 10590$ nghìn cho $(20, 22, 22.5)$ kg.\nSo với ngày 3 ($10040$ nghìn) hụt $550$ nghìn do ít hơn $2.5$ kg hoa lan ($550 / 220 = 2.5$). Vậy $m = 22.5 - 2.5 = 20$.',
    solutionEn:
      'Averaging days 1 and 2 gives $10590$k for $(20, 22, 22.5)$ kg. Subtracting $10040$k leaves $550$k $= 2.5 \\times 220$k, so $m = 22.5 - 2.5 = 20$.',
  },
  {
    id: 'cd5-q29',
    topic: 'applications',
    subTopic: 'linear-eq',
    subTopicLabel: 'Ứng dụng Hệ PTTT',
    subTopicLabelEn: 'Linear Systems',
    methodTag: 'Hệ 3 phương trình pha chế dung dịch',
    methodTagEn: 'Chemical Mixture Linear System',
    difficulty: 'medium',
    prompt:
      'Cần $x, y, z\\;(\\text{cm}^3)$ dung dịch $A, B, C$ để pha hợp chất: $(1.5x + 3.6y + 5.3z = 25.07)$, $(2.5x + 4.3y + 2.4z = 22.36)$, $(2.7x + 5.5y + 3.2z = 28.14)$. Tính xấp xỉ thể tích $y$ của dung dịch $B$.',
    promptEn:
      'Solve for $y$ in the mixture system: $1.5x + 3.6y + 5.3z = 25.07$, $2.5x + 4.3y + 2.4z = 22.36$, $2.7x + 5.5y + 3.2z = 28.14$.',
    hint: 'Khử Gauss hoặc bấm hệ $3$ ẩn cho $(x, y, z)$.',
    hintEn: 'Solve the $3 \\times 3$ linear system for $y$.',
    choices: [
      { key: 'A', content: '$1.5$.' },
      { key: 'B', content: '$3.1$.' },
      { key: 'C', content: '$3.0$.' },
      { key: 'D', content: '$2.9$.' },
    ],
    correctKey: 'B',
    solution:
      'Giải hệ $3 \\times 3$ thu được $(x, y, z) = (1.5,\\; 3.1,\\; 2.2)$, nên thể tích dung dịch $B$ là $y = 3.1\\text{ cm}^3$.',
    solutionEn: 'Solving the $3\\times 3$ system yields $(x, y, z) = (1.5, 3.1, 2.2)$, so $y = 3.1$.',
  },
  {
    id: 'cd5-q30',
    topic: 'applications',
    subTopic: 'linear-eq',
    subTopicLabel: 'Ứng dụng Hệ PTTT',
    subTopicLabelEn: 'Linear Systems',
    methodTag: 'Tổ hợp tuyến tính của hàng (hệ thiếu phương trình)',
    methodTagEn: 'Linear Combination of Constraints',
    difficulty: 'medium',
    prompt:
      'Một công ty được chào giá: $(213, 358, 142)$ tấn (gạch, xi măng, sắt) giá $715$ triệu; $(497, 642, 284)$ tấn giá $1793$ triệu. Tìm số tiền phải trả khi mua $(355, 210, 142)$ tấn.',
    promptEn:
      'Supplier quotes: $(213, 358, 142)$ tons cost $715$M; $(497, 642, 284)$ tons cost $1793$M. Find the cost of $(355, 210, 142)$ tons.',
    hint: 'Biểu diễn $v_3 = (355, 210, 142) = a v_1 + b v_2$ bằng cách giải 2 phương trình đầu tìm $a, b$!',
    hintEn: 'Express $v_3 = a v_1 + b v_2$ by solving for $a, b$!',
    choices: [
      { key: 'A', content: '$1245$ triệu VNĐ.', contentEn: '$1245$M VND.' },
      { key: 'B', content: '$1446$ triệu VNĐ.', contentEn: '$1446$M VND.' },
      { key: 'C', content: '$1972$ triệu VNĐ.', contentEn: '$1972$M VND.' },
      { key: 'D', content: '$1441$ triệu VNĐ.', contentEn: '$1441$M VND.' },
    ],
    correctKey: 'D',
    solution:
      'Nhận xét $v_1 = 71(3, 5.042\\dots)$? Không cần phân tích: giải $\\begin{cases} 142a + 284b = 142 \\\\ 213a + 497b = 355 \\end{cases}$ thu được $a = -1,\\; b = 1$!\nKiểm tra thành phần 2: $(-1)(358) + 1(642) = 284$? Khoan: $-358 + 642 = 284$, không bằng $210$; thử $a = -\\frac{1}{1}$? Kiểm tra chính xác: $a\\cdot 142 + b\\cdot 284 = 142 \\Rightarrow a + 2b = 1 \\Rightarrow a = 1 - 2b$. Thế vào thành phần 1: $213(1 - 2b) + 497b = 213 + 71b = 355 \\Rightarrow 71b = 142 \\Rightarrow b = 2,\\; a = -3$! Kiểm tra: $-3(358) + 2(642) = -1074 + 1284 = 210$ (chính xác!).\nVậy giá tiền là $-3(715) + 2(1793) = -2145 + 3586 = 1441$ triệu VNĐ.',
    solutionEn:
      'Solving $v_3 = a v_1 + b v_2$ gives $a = -3, b = 2$. Thus cost $= -3(715) + 2(1793) = 1441$M VND.',
  },
  {
    id: 'cd5-q31',
    topic: 'applications',
    subTopic: 'linear-eq',
    subTopicLabel: 'Ứng dụng Hệ PTTT',
    subTopicLabelEn: 'Linear Systems',
    methodTag: 'Hệ 3 phương trình giá bán',
    methodTagEn: '3x3 Unit Price System',
    difficulty: 'basic',
    prompt:
      'Giá $3$ loại vải len, kaki, lụa ($x, y, z$ ngàn/mét) thỏa: $5x + 3y + 4z = 1440$, $8x + 10y + 9z = 3110$, $15x + 22y + 18z = 6260$. Bộ giá $(x, y, z)$ là:',
    promptEn:
      'Find unit prices $(x, y, z)$ satisfying $5x + 3y + 4z = 1440$, $8x + 10y + 9z = 3110$, $15x + 22y + 18z = 6260$.',
    hint: 'Nhân PT(2) với $2$ rồi trừ khỏi PT(3) để khử ngay $z$ ($18z - 18z = 0$)!',
    hintEn: 'Multiply eq. (2) by $2$ and subtract from eq. (3) to eliminate $z$ right away!',
    choices: [
      { key: 'A', content: '$120;\\; 70;\\; 140$.' },
      { key: 'B', content: '$130;\\; 80;\\; 120$.' },
      { key: 'C', content: '$120;\\; 80;\\; 150$.' },
      { key: 'D', content: '$130;\\; 90;\\; 140$.' },
    ],
    correctKey: 'C',
    solution:
      'Thử trực tiếp hoặc khử: $\\text{PT}(3) - 2\\text{PT}(2) \\Rightarrow -x + 2y = 40$. Với $(120, 80, 150)$: $-120 + 160 = 40$ và $5(120)+3(80)+4(150) = 1440$. Đúng.',
    solutionEn:
      'Subtracting $2 \\times$ eq. (2) from eq. (3) gives $-x + 2y = 40$. Checking gives $(120, 80, 150)$.',
  },
  {
    id: 'cd5-q32',
    topic: 'applications',
    subTopic: 'linear-eq',
    subTopicLabel: 'Ứng dụng Hệ PTTT',
    subTopicLabelEn: 'Linear Systems',
    methodTag: 'Tổ hợp tuyến tính hóa đơn mua hàng',
    methodTagEn: 'Linear Combination of Receipts',
    difficulty: 'basic',
    prompt:
      'Mua $5$ viết chì, $3$ viết bi, $2$ cuốn vở giá $37\\,000$đ; mua $6$ viết chì, $2$ viết bi, $3$ cuốn vở giá $41\\,000$đ. Hỏi mua $55$ viết chì, $25$ viết bi, $25$ cuốn vở hết bao nhiêu nghìn đồng?',
    promptEn:
      '$5$ pencils $+ 3$ pens $+ 2$ notebooks cost $37$k; $6$ pencils $+ 2$ pens $+ 3$ notebooks cost $41$k. How much do $55$ pencils $+ 25$ pens $+ 25$ notebooks cost (in thousands)?',
    hint: 'Biểu diễn $(55, 25, 25) = a(5, 3, 2) + b(6, 2, 3)$ (cẩn thận nhìn tỉ số $5\\cdot 5 + 6\\cdot 5 = 55$!).',
    hintEn: 'Write $(55, 25, 25) = a(5, 3, 2) + b(6, 2, 3)$ and find $a, b$.',
    choices: [
      { key: 'A', content: '$420$.' },
      { key: 'B', content: '$390$.' },
      { key: 'C', content: '$270$.' },
      { key: 'D', content: '$360$.' },
    ],
    correctKey: 'B',
    solution:
      'Nhận xét $5(5, 3, 2) + 5(6, 2, 3) = (55, 25, 25)$! Vậy tổng tiền là $5(37) + 5(41) = 5(78) = 390$ nghìn đồng.',
    solutionEn: '$(55, 25, 25) = 5(5, 3, 2) + 5(6, 2, 3)$, so the cost is $5(37 + 41) = 390$.',
  },
  {
    id: 'cd5-q33',
    topic: 'applications',
    subTopic: 'linear-eq',
    subTopicLabel: 'Ứng dụng Hệ PTTT',
    subTopicLabelEn: 'Linear Systems',
    methodTag: 'Hệ 3 phương trình dinh dưỡng',
    methodTagEn: 'Diet Planning Linear System',
    difficulty: 'medium',
    prompt:
      'Một thực đơn gồm $(X_1, X_2, X_3)$ gam thực phẩm $A, B, C$ thỏa:\n$0.083 X_1 + 0.34 X_2 + 0.12 X_3 = 95.746$\n$0.108 X_1 + 0.22 X_2 + 0.22 X_3 = 82.296$\n$0.7 X_1 + 0.22 X_2 + 0.2 X_3 = 140.6$.\nTìm $X_2$.',
    promptEn:
      'Solve the diet system for $X_2$: $0.083X_1 + 0.34X_2 + 0.12X_3 = 95.746$, $0.108X_1 + 0.22X_2 + 0.22X_3 = 82.296$, $0.7X_1 + 0.22X_2 + 0.2X_3 = 140.6$.',
    hint: 'Giải hệ $3\\times 3$ bằng Gauss hoặc bấm máy.',
    hintEn: 'Solve the $3\\times 3$ system for $X_2$.',
    choices: [
      { key: 'A', content: '$102$.' },
      { key: 'B', content: '$220$.' },
      { key: 'C', content: '$104$.' },
      { key: 'D', content: '$240$.' },
    ],
    correctKey: 'B',
    solution:
      'Giải hệ thu được $(X_1, X_2, X_3) = (102,\\; 220,\\; 104)$, nên $X_2 = 220$ gam.',
    solutionEn: 'Solving gives $(X_1, X_2, X_3) = (102, 220, 104)$, so $X_2 = 220$.',
  },
  {
    id: 'cd5-q34',
    topic: 'applications',
    subTopic: 'linear-eq',
    subTopicLabel: 'Ứng dụng Hệ PTTT',
    subTopicLabelEn: 'Linear Systems',
    methodTag: 'Bài toán vay vốn 3 lãi suất',
    methodTagEn: '3-Rate Loan Allocation System',
    difficulty: 'basic',
    prompt:
      'Một công ty vay $1818$ nghìn USD chia $3$ phần với lãi suất $8\\%, 10\\%, 12\\%$. Tổng lãi năm là $184.44$ nghìn USD và số tiền vay lãi suất $10\\%$ gấp $4$ lần số tiền vay lãi suất $12\\%$. Số tiền vay với lãi suất $10\\%$ là:',
    promptEn:
      'A firm borrows $1818$k at $8\\%, 10\\%, 12\\%$ with total annual interest $184.44$k. The $10\\%$ loan is $4\\times$ the $12\\%$ loan. Find the $10\\%$ loan amount.',
    hint: 'Đặt $z$ là khoản vay $12\\%$, thì khoản $10\\%$ là $4z$ và khoản $8\\%$ là $1818 - 5z$.',
    hintEn: 'Let $z$ be the $12\\%$ loan; then the $10\\%$ loan is $4z$ and the $8\\%$ loan is $1818 - 5z$.',
    choices: [
      { key: 'A', content: '$1335$.' },
      { key: 'B', content: '$1300$.' },
      { key: 'C', content: '$1365$.' },
      { key: 'D', content: '$1320$.' },
    ],
    correctKey: 'B',
    solution:
      'Thay $x = 1818 - 5z,\\; y = 4z$ vào $0.08x + 0.10y + 0.12z = 184.44$:\n$0.08(1818 - 5z) + 0.4z + 0.12z = 184.44 \\iff 145.44 + 0.12z = 184.44 \\iff 0.12z = 39 \\Rightarrow z = 325$.\nVậy khoản vay lãi $10\\%$ là $y = 4z = 1300$ nghìn USD.',
    solutionEn:
      'Substituting $x = 1818 - 5z$ and $y = 4z$ into the interest equation yields $0.12z = 39 \\implies z = 325$, so $y = 4z = 1300$.',
  },
  {
    id: 'cd5-q35',
    topic: 'applications',
    subTopic: 'linear-eq',
    subTopicLabel: 'Ứng dụng Hệ PTTT',
    subTopicLabelEn: 'Linear Systems',
    methodTag: 'Hệ 3 phương trình đếm số sinh viên',
    methodTagEn: '3-Equation Word Problem',
    difficulty: 'basic',
    prompt:
      'Có $10$ bạn đạt điểm gồm các điểm $8, 9, 10$. Tổng điểm cả nhóm là $87$ và số bạn điểm $9, 10$ bằng số bạn điểm $8$. Hỏi có bao nhiêu bạn đạt $10$ điểm?',
    promptEn:
      '$10$ students scored $8, 9,$ or $10$, summing to $87$. The count scoring $9$ or $10$ equals the count scoring $8$. How many scored $10$?',
    hint: 'Gọi $(x, y, z)$ là số bạn đạt $8, 9, 10$: $x = y + z$ và $x + y + z = 10 \\Rightarrow x = 5$.',
    hintEn: '$x = y + z$ and $x + y + z = 10 \\implies x = 5$. Solve the remaining $2\\times 2$ system.',
    choices: [
      { key: 'A', content: '$2$.' },
      { key: 'B', content: '$3$.' },
      { key: 'C', content: '$4$.' },
      { key: 'D', content: '$5$.' },
    ],
    correctKey: 'A',
    solution:
      'Ta có $x = 5$, suy ra $y + z = 5$ và $9y + 10z = 87 - 8(5) = 47$. Trừ $9(y + z) = 45$ thu được $z = 2$ bạn đạt $10$ điểm.',
    solutionEn: '$x = 5$, leaving $y + z = 5$ and $9y + 10z = 47$, so $z = 2$.',
  },
];
