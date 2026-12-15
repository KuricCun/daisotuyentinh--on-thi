import type { TheoryChapter } from '../types/theory';

export const THEORY_CHAPTERS: TheoryChapter[] = [
  {
    id: 'matrix-system',
    slideRef: 'Chủ đề 2–4 · Henly Course',
    slideRefEn: 'Topics 2–4 · Henly Course',
    title: 'Ma trận, Định thức & Hệ phương trình tuyến tính',
    titleEn: 'Matrices, Determinants & Linear Systems',
    subtitle:
      'Phép toán ma trận, chuyển vị, định thức, ma trận phụ hợp khả nghịch, hạng và định lý Kronecker–Capelli.',
    subtitleEn:
      'Matrix operations, transpose, determinants, adjugate & invertibility, rank, and the Kronecker–Capelli theorem.',
    cards: [
      {
        id: 'ms-card-1',
        kind: 'trap',
        title: 'Quy tắc "Đảo ngược thứ tự" khi chuyển vị & nghịch đảo',
        titleEn: 'The "Reverse-Order" Rule for Transpose & Inverse',
        body: 'Khi lấy chuyển vị hoặc nghịch đảo của một tích nhiều ma trận, thứ tự nhân BẮT BUỘC phải đảo ngược. Lưu ý đính chính lỗi in trên slide Ch2 (trang 25): trên slide ghi nhầm $(AB)^T = A^T B^T$, công thức đúng phải là $(AB)^T = B^T A^T$.',
        bodyEn:
          'When taking the transpose or inverse of a matrix product, you MUST reverse the multiplication order. Note the slide Ch2 (p.25) typo correction: $(AB)^T = B^T A^T$, not $A^T B^T$.',
        formula:
          '$$(AB)^T = B^T A^T, \\qquad (AB)^{-1} = B^{-1} A^{-1}, \\qquad (A^T)^{-1} = (A^{-1})^T, \\qquad (\\alpha A)^{-1} = \\frac{1}{\\alpha} A^{-1}$$',
        trapNote:
          'Khi giải phương trình $AXB = C$ (với $A, B$ khả nghịch), phải nhân $A^{-1}$ vào BÊN TRÁI và $B^{-1}$ vào BÊN PHẢI: $X = A^{-1} C B^{-1}$, tuyệt đối không đổi chỗ thành $A^{-1} B^{-1} C$.',
        trapNoteEn:
          'When solving $AXB = C$ ($A, B$ invertible), multiply $A^{-1}$ on the LEFT and $B^{-1}$ on the RIGHT: $X = A^{-1} C B^{-1}$. Never swap sides.',
      },
      {
        id: 'ms-card-2',
        kind: 'formula',
        title: 'Đa thức ma trận & Ma trận quay cấp 2',
        titleEn: 'Matrix Polynomials & 2D Rotation Powers',
        body: 'Với đa thức $f(x) = a_k x^k + \\dots + a_1 x + a_0$, khi thay bằng ma trận vuông $A$, số hạng tự do $a_0$ PHẢI nhân với ma trận đơn vị $I$. Đặc biệt ma trận quay góc $\\alpha$ có công thức lũy thừa nhanh.',
        bodyEn:
          'When evaluating $f(x) = a_k x^k + \\dots + a_1 x + a_0$ at a square matrix $A$, the constant term $a_0$ MUST multiply the identity matrix $I$. A 2D rotation matrix multiplies its angle under powers.',
        formula:
          '$$f(A) = a_k A^k + \\dots + a_1 A + a_0 I, \\qquad \\begin{bmatrix} \\cos\\alpha & -\\sin\\alpha \\\\ \\sin\\alpha & \\cos\\alpha \\end{bmatrix}^n = \\begin{bmatrix} \\cos(n\\alpha) & -\\sin(n\\alpha) \\\\ \\sin(n\\alpha) & \\cos(n\\alpha) \\end{bmatrix}$$',
      },
      {
        id: 'ms-card-3',
        kind: 'formula',
        title: 'Biến đổi sơ cấp trên định thức & Các tính chất bẫy',
        titleEn: 'Elementary Row Operations on Determinants & Common Traps',
        body: 'Nắm vững tác động của 3 phép biến đổi sơ cấp lên định thức cấp $n$ và cẩn thận với phép nhân hằng số $\\alpha A$.',
        bodyEn:
          'Master how the 3 elementary operations affect an order-$n$ determinant, and remember the $n$-th power rule for scalar multiplication $\\alpha A$.',
        formula:
          '$$h_i \\leftrightarrow h_j \\Rightarrow |B| = -|A|; \\quad \\alpha h_i + \\beta h_j \\to h_i \\Rightarrow |B| = \\alpha |A|; \\quad \\det(\\alpha A) = \\alpha^n |A|$$',
        trapNote:
          'KHÔNG có công thức $\\det(A + B) = \\det(A) + \\det(B)$ và KHÔNG có $\\operatorname{rank}(A + B) = \\operatorname{rank}(A) + \\operatorname{rank}(B)$. Phép biến đổi $h_i + \\alpha h_j \\to h_i$ giữ nguyên hoàn toàn định thức ($|B| = |A|$).',
        trapNoteEn:
          'Determinants and ranks are NOT additive: $\\det(A+B) \\neq \\det(A)+\\det(B)$ and $\\operatorname{rank}(A+B) \\neq \\operatorname{rank}(A)+\\operatorname{rank}(B)$ in general. Replacing $h_i \\leftarrow h_i + \\alpha h_j$ leaves $\\det$ unchanged.',
      },
      {
        id: 'ms-card-4',
        kind: 'concept',
        title: 'Phần bù đại số, Ma trận phụ hợp $P_A$ & Nghịch đảo',
        titleEn: 'Cofactors, Adjugate Matrix $P_A$ & Inverse',
        body: 'Phần bù đại số $C_{ij} = (-1)^{i+j} M_{ij}$ trong đó $M_{ij}$ là định thức con bỏ hàng $i$, cột $j$. Ma trận phụ hợp $P_A = C^T$ (nhớ CHUYỂN VỊ). Khai triển $\\det(A)$ theo cột chứa tham số giúp tìm hệ số cực nhanh.',
        bodyEn:
          'The cofactor is $C_{ij} = (-1)^{i+j} M_{ij}$ where $M_{ij}$ is the minor deleting row $i$, col $j$. The adjugate matrix is $P_A = C^T$ (remember the transpose!). Expanding along a parameter column gives its coefficient directly.',
        formula:
          '$$A^{-1} = \\frac{1}{|A|} P_A \\;(|A|\\neq 0), \\qquad |P_A| = |A|^{n-1}, \\qquad r(P_A) = \\begin{cases} n & r(A) = n \\\\ 1 & r(A) = n - 1 \\\\ 0 & r(A) < n - 1 \\end{cases}$$',
      },
      {
        id: 'ms-card-5',
        kind: 'concept',
        title: 'Định lý Kronecker–Capelli & Hệ thuần nhất $AX = 0$',
        titleEn: 'Kronecker–Capelli Theorem & Homogeneous Systems $AX = 0$',
        body: 'Xét hệ $m$ phương trình $n$ ẩn $AX = B$. So sánh hạng ma trận hệ số $r(A)$ và hạng ma trận mở rộng $r(A \\mid B)$:',
        bodyEn:
          'For an $m \\times n$ system $AX = B$ ($n$ unknowns), compare $\\operatorname{rank}(A)$ and $\\operatorname{rank}(A \\mid B)$:',
        formula:
          '$$\\begin{cases} r(A) \\neq r(A \\mid B) & \\Rightarrow \\text{Vô nghiệm} \\\\ r(A) = r(A \\mid B) = n & \\Rightarrow \\text{Nghiệm duy nhất} \\\\ r(A) = r(A \\mid B) < n & \\Rightarrow \\text{Vô số nghiệm } (n - r(A) \\text{ ẩn tự do}) \\end{cases}$$',
        formulaEn:
          '$$\\begin{cases} r(A) \\neq r(A \\mid B) & \\Rightarrow \\text{No solution} \\\\ r(A) = r(A \\mid B) = n & \\Rightarrow \\text{Unique solution} \\\\ r(A) = r(A \\mid B) < n & \\Rightarrow \\infty \\text{ solutions } (n - r(A) \\text{ free vars}) \\end{cases}$$',
        trapNote:
          'Hệ thuần nhất $AX = 0$ luôn có ít nhất nghiệm tầm thường $X = 0$. Hệ có nghiệm không tầm thường $\\iff r(A) < n$ (nếu $A$ vuông $\\iff \\det(A) = 0$).',
        trapNoteEn:
          'Homogeneous systems $AX = 0$ always have at least the trivial solution $X = 0$. Non-trivial solutions exist iff $r(A) < n$ (for square $A$, iff $\\det(A) = 0$).',
      },
    ],
    quizzes: [
      {
        id: 'ms-q1',
        prompt: 'Cho $A, B \\in M_n(\\mathbb{R})$ là các ma trận vuông khả nghịch. Khẳng định nào sau đây ĐÚNG?',
        promptEn: 'Let $A, B \\in M_n(\\mathbb{R})$ be invertible square matrices. Which statement is TRUE?',
        choices: [
          { key: 'A', content: '$(AB)^T = A^T B^T$.' },
          { key: 'B', content: '$(AB)^{-1} = B^{-1} A^{-1}$.' },
          { key: 'C', content: '$\\det(A + B) = \\det(A) + \\det(B)$.' },
          { key: 'D', content: '$(2A)^{-1} = 2 A^{-1}$.' },
        ],
        correctKey: 'B',
        explanation:
          'Đảo ngược thứ tự đúng là $(AB)^{-1} = B^{-1}A^{-1}$ và $(AB)^T = B^T A^T$. Ngoài ra $(2A)^{-1} = \\frac{1}{2}A^{-1}$ và $\\det(A+B) \\neq \\det(A)+\\det(B)$ nói chung.',
        explanationEn:
          'The reverse-order rule gives $(AB)^{-1} = B^{-1}A^{-1}$ and $(AB)^T = B^T A^T$. Also $(2A)^{-1} = \\frac{1}{2}A^{-1}$ and determinants are not additive.',
      },
      {
        id: 'ms-q2',
        prompt: 'Cho ma trận $A$ vuông cấp $3$ có $\\det(A) = 2$. Tính $\\det(3A)$ và $\\det(P_A)$ (với $P_A$ là ma trận phụ hợp của $A$).',
        promptEn: 'Let $A$ be a $3 \\times 3$ matrix with $\\det(A) = 2$. Compute $\\det(3A)$ and $\\det(P_A)$ (where $P_A$ is the adjugate of $A$).',
        choices: [
          { key: 'A', content: '$\\det(3A) = 6$, $\\det(P_A) = 4$.' },
          { key: 'B', content: '$\\det(3A) = 54$, $\\det(P_A) = 2$.' },
          { key: 'C', content: '$\\det(3A) = 54$, $\\det(P_A) = 4$.' },
          { key: 'D', content: '$\\det(3A) = 18$, $\\det(P_A) = 8$.' },
        ],
        correctKey: 'C',
        explanation:
          'Vì $A$ cấp $n = 3$ nên $\\det(3A) = 3^3 \\det(A) = 27 \\cdot 2 = 54$, và $\\det(P_A) = \\det(A)^{n-1} = 2^2 = 4$.',
        explanationEn:
          'Since $A$ has order $n = 3$, $\\det(3A) = 3^3 \\det(A) = 27 \\cdot 2 = 54$, and $\\det(P_A) = \\det(A)^{n-1} = 2^2 = 4$.',
      },
      {
        id: 'ms-q3',
        prompt: 'Cho $A, B, C$ là các ma trận vuông cấp $n$ khả nghịch thỏa mãn $AXB = C$. Biểu thức nào sau đây đúng cho $X$?',
        promptEn: 'Let $A, B, C$ be invertible $n \\times n$ matrices satisfying $AXB = C$. Which expression equals $X$?',
        choices: [
          { key: 'A', content: '$X = A^{-1} B^{-1} C$.' },
          { key: 'B', content: '$X = C A^{-1} B^{-1}$.' },
          { key: 'C', content: '$X = B^{-1} C A^{-1}$.' },
          { key: 'D', content: '$X = A^{-1} C B^{-1}$.' },
        ],
        correctKey: 'D',
        explanation:
          'Nhân trái hai vế với $A^{-1}$ được $XB = A^{-1}C$, sau đó nhân phải hai vế với $B^{-1}$ được $X = A^{-1} C B^{-1}$.',
        explanationEn:
          'Multiply on the left by $A^{-1}$ to get $XB = A^{-1}C$, then on the right by $B^{-1}$ to get $X = A^{-1} C B^{-1}$.',
      },
      {
        id: 'ms-q4',
        prompt: 'Cho ma trận $A$ vuông cấp $4$ có $\\operatorname{rank}(A) = 2$. Hạng của ma trận phụ hợp $P_A$ bằng bao nhiêu?',
        promptEn: 'Let $A$ be a $4 \\times 4$ matrix with $\\operatorname{rank}(A) = 2$. What is $\\operatorname{rank}(P_A)$?',
        choices: [
          { key: 'A', content: '$0$.' },
          { key: 'B', content: '$1$.' },
          { key: 'C', content: '$2$.' },
          { key: 'D', content: '$3$.' },
        ],
        correctKey: 'A',
        explanation:
          'Vì $\\operatorname{rank}(A) = 2 < n - 1 = 3$, mọi định thức con cấp $3$ của $A$ đều bằng $0$, suy ra mọi phần tử của $P_A$ bằng $0$, tức $\\operatorname{rank}(P_A) = 0$.',
        explanationEn:
          'Since $\\operatorname{rank}(A) = 2 < n - 1 = 3$, every $3 \\times 3$ minor vanishes, so $P_A = 0$ and $\\operatorname{rank}(P_A) = 0$.',
      },
      {
        id: 'ms-q5',
        prompt: 'Cho hệ phương trình tuyến tính thuần nhất $AX = 0$ với $A$ cỡ $4 \\times 5$. Khẳng định nào chắc chắn đúng?',
        promptEn: 'Consider the homogeneous system $AX = 0$ where $A$ is $4 \\times 5$. Which statement must hold?',
        choices: [
          { key: 'A', content: 'Hệ có thể vô nghiệm.', contentEn: 'The system may have no solution.' },
          { key: 'B', content: 'Hệ có nghiệm duy nhất $X = 0$.', contentEn: 'The system has the unique solution $X = 0$.' },
          { key: 'C', content: 'Hệ luôn có vô số nghiệm (nghiệm không tầm thường).', contentEn: 'The system always has infinitely many (non-trivial) solutions.' },
          { key: 'D', content: 'Không gian nghiệm có số chiều bằng $4$.', contentEn: 'The solution space has dimension $4$.' },
        ],
        correctKey: 'C',
        explanation:
          'Vì $A$ cỡ $4 \\times 5$ nên $\\operatorname{rank}(A) \\le 4 < 5 = n$. Do đó hệ thuần nhất $AX = 0$ luôn có ít nhất $5 - 4 = 1$ ẩn tự do, tức luôn có vô số nghiệm.',
        explanationEn:
          'Because $A$ is $4 \\times 5$, $\\operatorname{rank}(A) \\le 4 < 5 = n$, guaranteeing at least $5 - 4 = 1$ free variable and infinitely many solutions.',
      },
      {
        id: 'ms-q6',
        prompt: 'Trên ma trận $A$, ta thực hiện phép biến đổi sơ cấp $2h_1 - 3h_2 \\to h_1$ để được ma trận $B$. Liên hệ giữa $\\det(B)$ và $\\det(A)$ là:',
        promptEn: 'Applying row operation $2h_1 - 3h_2 \\to h_1$ to $A$ produces $B$. How are $\\det(B)$ and $\\det(A)$ related?',
        choices: [
          { key: 'A', content: '$\\det(B) = \\det(A)$.' },
          { key: 'B', content: '$\\det(B) = 2\\det(A)$.' },
          { key: 'C', content: '$\\det(B) = -3\\det(A)$.' },
          { key: 'D', content: '$\\det(B) = -6\\det(A)$.' },
        ],
        correctKey: 'B',
        explanation:
          'Theo quy tắc $\\alpha h_i + \\beta h_j \\to h_i$, hàng $1$ được thay bằng $2h_1 - 3h_2$ (hàng thay thế $h_1$ mang hệ số $\\alpha = 2$). Nhân hàng với $2$ làm định thức nhân $2$, cộng thêm bội hàng khác không đổi định thức, nên $\\det(B) = 2\\det(A)$.',
        explanationEn:
          'Under $\\alpha h_1 + \\beta h_2 \\to h_1$, scaling the target row $h_1$ by $\\alpha = 2$ scales the determinant by $2$, while adding $-3h_2$ does not change it. Thus $\\det(B) = 2\\det(A)$.',
      },
      {
        id: 'ms-q7',
        prompt: 'Cho $A = \\begin{bmatrix} \\cos 30^\\circ & -\\sin 30^\\circ \\\\ \\sin 30^\\circ & \\cos 30^\\circ \\end{bmatrix}$. Tính $A^6$.',
        promptEn: 'Let $A = \\begin{bmatrix} \\cos 30^\\circ & -\\sin 30^\\circ \\\\ \\sin 30^\\circ & \\cos 30^\\circ \\end{bmatrix}$. Compute $A^6$.',
        choices: [
          { key: 'A', content: '$I_2$.' },
          { key: 'B', content: '$-I_2$.' },
          { key: 'C', content: '$\\begin{bmatrix} 0 & -1 \\\\ 1 & 0 \\end{bmatrix}$.' },
          { key: 'D', content: '$\\begin{bmatrix} 0 & 1 \\\\ -1 & 0 \\end{bmatrix}$.' },
        ],
        correctKey: 'B',
        explanation:
          '$A^6$ là ma trận quay góc $6 \\times 30^\\circ = 180^\\circ$: $\\begin{bmatrix} \\cos 180^\\circ & -\\sin 180^\\circ \\\\ \\sin 180^\\circ & \\cos 180^\\circ \\end{bmatrix} = \\begin{bmatrix} -1 & 0 \\\\ 0 & -1 \\end{bmatrix} = -I_2$.',
        explanationEn:
          '$A^6$ represents rotation by $6 \\times 30^\\circ = 180^\\circ$, which equals $\\begin{bmatrix} -1 & 0 \\\\ 0 & -1 \\end{bmatrix} = -I_2$.',
      },
      {
        id: 'ms-q8',
        prompt: 'Cho $A$ là ma trận phản đối xứng ($A^T = -A$) vuông cấp lẻ $n = 2k + 1$. Giá trị của $\\det(A)$ luôn bằng:',
        promptEn: 'Let $A$ be a skew-symmetric matrix ($A^T = -A$) of odd order $n = 2k + 1$. What is $\\det(A)$ always equal to?',
        choices: [
          { key: 'A', content: '$1$.' },
          { key: 'B', content: '$-1$.' },
          { key: 'C', content: '$0$.' },
          { key: 'D', content: 'Chưa thể kết luận.', contentEn: 'Cannot be determined.' },
        ],
        correctKey: 'C',
        explanation:
          'Ta có $\\det(A) = \\det(A^T) = \\det(-A) = (-1)^n \\det(A) = -\\det(A)$ (vì $n$ lẻ), suy ra $2\\det(A) = 0 \\Rightarrow \\det(A) = 0$.',
        explanationEn:
          'Since $\\det(A) = \\det(A^T) = \\det(-A) = (-1)^n \\det(A) = -\\det(A)$ for odd $n$, we get $2\\det(A) = 0 \\Rightarrow \\det(A) = 0$.',
      },
      {
        id: 'ms-q9',
        prompt: 'Với mọi ma trận vuông $A, B$ cùng cấp, biểu thức $(A + B)^2$ luôn bằng biểu thức nào sau đây?',
        promptEn: 'For arbitrary square matrices $A, B$ of the same size, $(A + B)^2$ always equals:',
        choices: [
          { key: 'A', content: '$A^2 + 2AB + B^2$.' },
          { key: 'B', content: '$A^2 + AB + BA + B^2$.' },
          { key: 'C', content: '$A^2 + B^2$.' },
          { key: 'D', content: '$2AB + 2BA$.' },
        ],
        correctKey: 'B',
        explanation:
          'Phép nhân ma trận không giao hoán ($AB \\neq BA$ nói chung), nên $(A+B)(A+B) = A^2 + AB + BA + B^2$.',
        explanationEn:
          'Matrix multiplication is non-commutative in general ($AB \\neq BA$), so $(A+B)^2 = A^2 + AB + BA + B^2$.',
      },
      {
        id: 'ms-q10',
        prompt: 'Cho ma trận vuông $A$ cấp $n$ thỏa mãn $A^2 - 3A + 2I = 0$. Khẳng định nào sau đây ĐÚNG về tính khả nghịch của $A$?',
        promptEn: 'Let a square matrix $A$ satisfy $A^2 - 3A + 2I = 0$. Which statement about $A^{-1}$ is TRUE?',
        choices: [
          { key: 'A', content: '$A$ không khả nghịch.', contentEn: '$A$ is singular.' },
          { key: 'B', content: '$A^{-1} = \\frac{1}{2}(3I - A)$.' },
          { key: 'C', content: '$A^{-1} = A - 3I$.' },
          { key: 'D', content: '$A^{-1} = \\frac{1}{2}(A - 3I)$.' },
        ],
        correctKey: 'B',
        explanation:
          'Từ $A(3I - A) = 2I \\iff A \\cdot \\left[\\frac{1}{2}(3I - A)\\right] = I$, suy ra $A$ khả nghịch và $A^{-1} = \\frac{1}{2}(3I - A)$.',
        explanationEn:
          'Rewrite as $A \\cdot \\frac{1}{2}(3I - A) = I$. Therefore $A$ is invertible with $A^{-1} = \\frac{1}{2}(3I - A)$.',
      },
      {
        id: 'ms-q11',
        prompt: 'Cho $A$ là ma trận cỡ $3 \\times 4$ và $P, Q$ là hai ma trận vuông khả nghịch lần lượt cấp $3$ và $4$. So sánh $\\operatorname{rank}(PAQ)$ và $\\operatorname{rank}(A)$.',
        promptEn: 'Let $A$ be $3 \\times 4$, and let $P, Q$ be invertible square matrices of orders $3$ and $4$. Compare $\\operatorname{rank}(PAQ)$ with $\\operatorname{rank}(A)$.',
        choices: [
          { key: 'A', content: '$\\operatorname{rank}(PAQ) = \\operatorname{rank}(A)$.' },
          { key: 'B', content: '$\\operatorname{rank}(PAQ) \\le \\operatorname{rank}(A)$ (có thể nhỏ hơn hẳn).', contentEn: '$\\operatorname{rank}(PAQ) \\le \\operatorname{rank}(A)$ (can be strictly smaller).' },
          { key: 'C', content: '$\\operatorname{rank}(PAQ) = \\det(P)\\det(Q)\\operatorname{rank}(A)$.' },
          { key: 'D', content: '$\\operatorname{rank}(PAQ) \\ge \\operatorname{rank}(A)$.' },
        ],
        correctKey: 'A',
        explanation:
          'Nhân trái hoặc nhân phải với ma trận khả nghịch tương đương với thực hiện các phép biến đổi sơ cấp theo hàng/cột, nên hạng của ma trận hoàn toàn không đổi.',
        explanationEn:
          'Multiplying on either side by an invertible matrix corresponds to elementary operations and strictly preserves rank.',
      },
      {
        id: 'ms-q12',
        prompt: 'Với hai ma trận $A, B$ bất kỳ nhân được với nhau ($AB$ xác định), bất đẳng thức nào sau đây luôn đúng?',
        promptEn: 'For any compatible matrices $A, B$ (so $AB$ is defined), which rank inequality always holds?',
        choices: [
          { key: 'A', content: '$\\operatorname{rank}(AB) = \\operatorname{rank}(A) + \\operatorname{rank}(B)$.' },
          { key: 'B', content: '$\\operatorname{rank}(AB) \\ge \\max\\{\\operatorname{rank}(A),\\; \\operatorname{rank}(B)\\}$.' },
          { key: 'C', content: '$\\operatorname{rank}(AB) \\le \\min\\{\\operatorname{rank}(A),\\; \\operatorname{rank}(B)\\}$.' },
          { key: 'D', content: '$\\operatorname{rank}(AB) = \\min\\{\\operatorname{rank}(A),\\; \\operatorname{rank}(B)\\}$.' },
        ],
        correctKey: 'C',
        explanation:
          'Mỗi cột của $AB$ là tổ hợp tuyến tính các cột của $A$ và mỗi hàng của $AB$ là tổ hợp tuyến tính các hàng của $B$, nên $\\operatorname{rank}(AB) \\le \\min\\{\\operatorname{rank}(A), \\operatorname{rank}(B)\\}$. (Có thể nhỏ hơn hẳn, ví dụ tích hai ma trận khác $0$ cho ra $0$).',
        explanationEn:
          'The column space of $AB$ lies in that of $A$ and its row space lies in that of $B$, so $\\operatorname{rank}(AB) \\le \\min\\{\\operatorname{rank}(A), \\operatorname{rank}(B)\\}$.',
      },
      {
        id: 'ms-q13',
        prompt: 'Cho ma trận $A$ vuông cấp $n$ có $\\operatorname{rank}(A) = n - 1$. Hạng của ma trận phụ hợp $P_A$ luôn bằng:',
        promptEn: 'Let $A$ be an $n \\times n$ matrix ($n \\ge 2$) with $\\operatorname{rank}(A) = n - 1$. What is $\\operatorname{rank}(P_A)$?',
        choices: [
          { key: 'A', content: '$0$.' },
          { key: 'B', content: '$1$.' },
          { key: 'C', content: '$n - 1$.' },
          { key: 'D', content: '$n$.' },
        ],
        correctKey: 'B',
        explanation:
          'Khi $\\operatorname{rank}(A) = n - 1$, $P_A \\neq 0$ (nên $\\operatorname{rank}(P_A) \\ge 1$), đồng thời $A P_A = (\\det A) I = 0$ suy ra các cột của $P_A$ nằm trong $\\operatorname{Null}(A)$ có số chiều $n - (n-1) = 1$. Do đó $\\operatorname{rank}(P_A) = 1$.',
        explanationEn:
          'Since $\\operatorname{rank}(A)=n-1$, some cofactor is nonzero ($P_A \\neq 0$), and $AP_A = (\\det A)I = 0$ forces columns of $P_A$ into the $1$-dimensional null space of $A$. Hence $\\operatorname{rank}(P_A)=1$.',
      },
      {
        id: 'ms-q14',
        prompt: 'Cho hệ phương trình tuyến tính $AX = B$ ($n$ ẩn) có hai nghiệm phân biệt $X_1 \\neq X_2$. Khẳng định nào sau đây ĐÚNG?',
        promptEn: 'Suppose a linear system $AX = B$ ($n$ unknowns) has two distinct solutions $X_1 \\neq X_2$. Which statement is TRUE?',
        choices: [
          { key: 'A', content: '$\\operatorname{rank}(A) = n$.' },
          { key: 'B', content: '$X_1 - X_2$ là một nghiệm không tầm thường của hệ thuần nhất $AX = 0$.', contentEn: '$X_1 - X_2$ is a non-trivial solution of $AX = 0$.' },
          { key: 'C', content: '$X_1 + X_2$ cũng là một nghiệm của hệ $AX = B$.', contentEn: '$X_1 + X_2$ is also a solution of $AX = B$.' },
          { key: 'D', content: 'Hệ chỉ có đúng $2$ nghiệm.', contentEn: 'The system has exactly $2$ solutions.' },
        ],
        correctKey: 'B',
        explanation:
          '$A(X_1 - X_2) = AX_1 - AX_2 = B - B = 0$ và $X_1 - X_2 \\neq 0$, nên $X_1 - X_2$ là nghiệm không tầm thường của $AX = 0$ (và khi đó hệ $AX=B$ có vô số nghiệm). Chú ý $A(X_1 + X_2) = 2B \\neq B$ nếu $B \\neq 0$.',
        explanationEn:
          '$A(X_1 - X_2) = B - B = 0$ with $X_1 - X_2 \\neq 0$, so $X_1 - X_2$ is a non-trivial solution to $AX=0$ (implying infinitely many solutions).',
      },
      {
        id: 'ms-q15',
        prompt: 'Cho $A, B \\in M_3(\\mathbb{R})$ với $\\det(A) = 4$ và $\\det(B) = -2$. Tính $\\det(2 A^T B^{-1})$.',
        promptEn: 'Let $A, B \\in M_3(\\mathbb{R})$ with $\\det(A) = 4$ and $\\det(B) = -2$. Compute $\\det(2 A^T B^{-1})$.',
        choices: [
          { key: 'A', content: '$-4$.' },
          { key: 'B', content: '$-16$.' },
          { key: 'C', content: '$16$.' },
          { key: 'D', content: '$-8$.' },
        ],
        correctKey: 'B',
        explanation:
          'Vì cấp $n = 3$: $\\det(2 A^T B^{-1}) = 2^3 \\det(A^T) \\det(B)^{-1} = 8 \\cdot 4 \\cdot \\left(-\\frac{1}{2}\\right) = -16$.',
        explanationEn:
          'Since order $n = 3$, $\\det(2 A^T B^{-1}) = 2^3 \\det(A) \\det(B)^{-1} = 8 \\cdot 4 \\cdot (-\\frac{1}{2}) = -16$.',
      },
    ],
  },
  {
    id: 'applications',
    slideRef: 'Chủ đề 5 · Henly Course',
    slideRefEn: 'Topic 5 · Henly Course',
    title: 'Ứng dụng Đại số tuyến tính (Markov, Leslie & Mạng)',
    titleEn: 'Applications (Markov Chains, Leslie Models & Networks)',
    subtitle:
      'Xích Markov, trạng thái cân bằng, mô hình quần thể Leslie và bài toán lưu lượng giao thông / mạch điện.',
    subtitleEn:
      'Markov chains, steady-state distributions, Leslie population models, and traffic flow / Kirchhoff circuit systems.',
    cards: [
      {
        id: 'app-card-1',
        kind: 'concept',
        title: 'Xích Markov: Hướng chuyển từ CỘT sang HÀNG',
        titleEn: 'Markov Chains: Transition Direction is COLUMN → ROW',
        body: 'Trong ma trận chuyển trạng thái $M = (p_{ij})$, phần tử $p_{ij}$ (ở hàng $i$, cột $j$) biểu thị tỉ lệ phần trăm chuyển TỪ trạng thái $j$ SANG trạng thái $i$ sau một bước thời gian.',
        bodyEn:
          'In the transition matrix $M = (p_{ij})$, entry $p_{ij}$ (row $i$, column $j$) represents the fraction moving FROM state $j$ TO state $i$ in one step.',
        formula:
          '$$X_n = M^n X_0, \\qquad \\sum_{i=1}^k p_{ij} = 1 \\;(\\text{tổng mỗi CỘT luôn bằng } 1)$$',
        formulaEn:
          '$$X_n = M^n X_0, \\qquad \\sum_{i=1}^k p_{ij} = 1 \\;(\\text{each COLUMN sums to } 1)$$',
        trapNote:
          'Khi lập ma trận $M$, kiểm tra ngay tổng từng CỘT có bằng $1$ hay không. Phần tử nằm trên đường chéo $p_{jj}$ là tỉ lệ Ở LẠI trạng thái $j$, bằng $1$ trừ tổng các tỉ lệ rời đi khỏi $j$.',
        trapNoteEn:
          'Always verify that every column of $M$ sums to $1$. Diagonal entry $p_{jj}$ is the retention rate in state $j$ ($1$ minus outgoing rates).',
      },
      {
        id: 'app-card-2',
        kind: 'formula',
        title: 'Trạng thái cân bằng (Ổn định) của Xích Markov',
        titleEn: 'Steady-State (Equilibrium) of a Markov Chain',
        body: 'Khi hệ tiến về trạng thái ổn định $X$, phân phối không còn thay đổi sau mỗi bước chuyển ($MX = X$). Để tìm $X$, giải hệ thuần nhất kết hợp điều kiện bảo toàn tổng.',
        bodyEn:
          'At equilibrium $X$, the distribution stays invariant ($MX = X$). Solve the homogeneous system together with total conservation.',
        formula:
          '$$(I - M) X = 0 \\quad \\text{kết hợp} \\quad x_1 + x_2 + \\dots + x_k = S \\;(\\text{hoặc } = 1 \\text{ nếu tính tỉ lệ})$$',
        formulaEn:
          '$$(I - M) X = 0 \\quad \\text{with} \\quad x_1 + x_2 + \\dots + x_k = S \\;(\\text{or } = 1 \\text{ for shares})$$',
      },
      {
        id: 'app-card-3',
        kind: 'trap',
        title: 'Ma trận Leslie: Bẫy lớp tuổi cuối (Lớp mở vs Lớp đóng)',
        titleEn: 'Leslie Matrix: Open vs Closed Final Age Class Trap',
        body: 'Cho quần thể chia $3$ lớp tuổi với tỉ lệ sinh $(b_1, b_2, b_3)$ và tỉ lệ sống sót sau 1 chu kỳ $(s_1, s_2, s_3)$. Hàng 1 luôn là $(b_1, b_2, b_3)$, đường chéo phụ dưới là $s_1, s_2$. Cần đọc cực kỹ đề ở phần tử $(3, 3)$:',
        bodyEn:
          'For $3$ age classes with birth rates $(b_1, b_2, b_3)$ and survival rates $(s_1, s_2, s_3)$, row 1 is $(b_1, b_2, b_3)$ and the subdiagonal is $s_1, s_2$. Check entry $(3, 3)$ carefully:',
        formula:
          '$$L_{\\text{mở}} = \\begin{bmatrix} b_1 & b_2 & b_3 \\\\ s_1 & 0 & 0 \\\\ 0 & s_2 & s_3 \\end{bmatrix}, \\qquad L_{\\text{đóng}} = \\begin{bmatrix} b_1 & b_2 & b_3 \\\\ s_1 & 0 & 0 \\\\ 0 & s_2 & 0 \\end{bmatrix}$$',
        formulaEn:
          '$$L_{\\text{open}} = \\begin{bmatrix} b_1 & b_2 & b_3 \\\\ s_1 & 0 & 0 \\\\ 0 & s_2 & s_3 \\end{bmatrix}, \\qquad L_{\\text{closed}} = \\begin{bmatrix} b_1 & b_2 & b_3 \\\\ s_1 & 0 & 0 \\\\ 0 & s_2 & 0 \\end{bmatrix}$$',
        trapNote:
          'Nếu lớp III ghi "từ $8$ tháng trở lên" và có tỉ lệ sống sót $s_3 = 30\\%$ thì ô $(3,3) = 0.3$ (lớp mở). Nếu lớp III ghi "từ $8$ đến $12$ tháng" (quá $12$ tháng bán/chết hết) thì ô $(3,3) = 0$. Chú ý đơn vị thời gian mỗi chu kỳ khi tính $n$ bước!',
        trapNoteEn:
          'An open final class ("$8$ months and older") with survival $s_3$ puts $s_3$ at $(3,3)$. A closed final class ("$8$ to $12$ months") puts $0$ at $(3,3)$. Always convert total duration into cycle counts $n$.',
      },
      {
        id: 'app-card-4',
        kind: 'concept',
        title: 'Lưu lượng giao thông & Mạch điện Kirchhoff',
        titleEn: 'Traffic Flow & Kirchhoff Circuit Laws',
        body: 'Bài toán lưu lượng đường một chiều áp dụng bảo toàn tại mỗi nút giao (Tổng lưu lượng đi vào = Tổng lưu lượng đi ra) cùng điều kiện các lưu lượng không âm ($x_i \\ge 0$). Với mạch điện gồm $n$ nút, dùng $n - 1$ phương trình nút (Kirchhoff 1) và các mắt lưới độc lập $\\sum \\Delta V = 0$ (Kirchhoff 2).',
        bodyEn:
          'One-way traffic networks enforce flow conservation at every junction (Flow In = Flow Out) plus $x_i \\ge 0$. An $n$-node circuit uses $n-1$ independent node equations (KCL) and independent mesh loop equations $\\sum \\Delta V = 0$ (KVL).',
      },
    ],
    quizzes: [
      {
        id: 'app-q1',
        prompt: 'Trong ma trận Markov $M = (p_{ij})$ chuẩn dùng trong giáo trình MT1007 ($X_{k+1} = M X_k$), tính chất nào sau đây luôn đúng?',
        promptEn: 'In the standard Markov matrix $M = (p_{ij})$ ($X_{k+1} = M X_k$), which property always holds?',
        choices: [
          { key: 'A', content: 'Tổng các phần tử trên mỗi hàng luôn bằng $1$.', contentEn: 'Every row sums to $1$.' },
          { key: 'B', content: 'Tổng các phần tử trên mỗi cột luôn bằng $1$.', contentEn: 'Every column sums to $1$.' },
          { key: 'C', content: '$p_{ij}$ là xác suất chuyển từ trạng thái $i$ sang $j$.', contentEn: '$p_{ij}$ is the probability of moving from $i$ to $j$.' },
          { key: 'D', content: '$M$ luôn là ma trận đối xứng.', contentEn: '$M$ is always symmetric.' },
        ],
        correctKey: 'B',
        explanation:
          'Do $X_{k+1} = M X_k$ viết theo véc tơ cột nên tổng mỗi cột của $M$ phải bằng $1$ để bảo toàn tổng dân số/xác suất, và $p_{ij}$ là tỉ lệ chuyển từ $j$ sang $i$.',
        explanationEn:
          'Because $X_{k+1} = M X_k$ uses column state vectors, each column of $M$ sums to $1$ to conserve total population/probability, and $p_{ij}$ moves from $j$ to $i$.',
      },
      {
        id: 'app-q2',
        prompt: 'Một thị trấn dùng hai dịch vụ $A, B$. Hàng năm $10\\%$ khách $A$ chuyển sang $B$, và $20\\%$ khách $B$ chuyển sang $A$. Ở trạng thái cân bằng, tỉ lệ khách dùng $A$ là bao nhiêu?',
        promptEn: 'In a town with services $A, B$, each year $10\\%$ of $A$ switch to $B$ and $20\\%$ of $B$ switch to $A$. At equilibrium, what fraction uses $A$?',
        choices: [
          { key: 'A', content: '$\\frac{1}{3}$.' },
          { key: 'B', content: '$\\frac{2}{3}$.' },
          { key: 'C', content: '$\\frac{1}{2}$.' },
          { key: 'D', content: '$\\frac{3}{4}$.' },
        ],
        correctKey: 'B',
        explanation:
          'Ma trận $M = \\begin{bmatrix} 0.9 & 0.2 \\\\ 0.1 & 0.8 \\end{bmatrix}$. Giải $(I - M)X = 0 \\Rightarrow 0.1 x_A - 0.2 x_B = 0 \\Rightarrow x_A = 2x_B$. Kết hợp $x_A + x_B = 1$ thu được $x_A = \\frac{2}{3}$.',
        explanationEn:
          'With $M = \\begin{bmatrix} 0.9 & 0.2 \\\\ 0.1 & 0.8 \\end{bmatrix}$, $(I - M)X = 0$ gives $0.1 x_A = 0.2 x_B \\Rightarrow x_A = 2x_B$. Since $x_A + x_B = 1$, $x_A = \\frac{2}{3}$.',
      },
      {
        id: 'app-q3',
        prompt: 'Loài vật chia 3 lớp tuổi (chu kỳ 1 năm): lớp I ($0$–$1$ tuổi), lớp II ($1$–$2$ tuổi), lớp III (trên $2$ tuổi). Tỉ lệ sinh tương ứng $(0.5, 2, 1.5)$ và tỉ lệ sống sót mỗi năm tương ứng $(60\\%, 70\\%, 40\\%)$. Phần tử hàng 3 cột 3 của ma trận Leslie là:',
        promptEn: 'A species has 3 age classes (1-year cycle): class I ($0$–$1$), class II ($1$–$2$), class III (over $2$). Birth rates are $(0.5, 2, 1.5)$ and survival rates are $(60\\%, 70\\%, 40\\%)$. What is entry $(3, 3)$ of the Leslie matrix?',
        choices: [
          { key: 'A', content: '$0$.' },
          { key: 'B', content: '$0.7$.' },
          { key: 'C', content: '$0.4$.' },
          { key: 'D', content: '$1.5$.' },
        ],
        correctKey: 'C',
        explanation:
          'Lớp III là lớp mở ("trên $2$ tuổi") nên các cá thể lớp III sống sót sau 1 năm ($40\\%$) tiếp tục ở lại lớp III. Vậy phần tử $(3,3) = 0.4$.',
        explanationEn:
          'Class III is open ("over $2$ years"), so surviving individuals ($40\\%$) stay in class III, giving entry $(3, 3) = 0.4$.',
      },
      {
        id: 'app-q4',
        prompt: 'Với mô hình Leslie ở câu 3, nếu ban đầu có $X_0 = (100, 100, 100)^T$, hỏi sau $2$ năm số cá thể lớp II là bao nhiêu?',
        promptEn: 'In the Leslie model from Q3, starting with $X_0 = (100, 100, 100)^T$, how many class II individuals are there after $2$ years?',
        choices: [
          { key: 'A', content: '$240$.' },
          { key: 'B', content: '$400$.' },
          { key: 'C', content: '$60$.' },
          { key: 'D', content: '$180$.' },
        ],
        correctKey: 'A',
        explanation:
          'Lớp I sau năm 1 là $0.5(100) + 2(100) + 1.5(100) = 400$. Sau năm 2, số con lớp II bằng $60\\%$ của lớp I năm 1: $0.6 \\times 400 = 240$.',
        explanationEn:
          'After year 1, class I is $0.5(100)+2(100)+1.5(100)=400$. After year 2, class II equals $60\\%$ of year-1 class I: $0.6 \\times 400 = 240$.',
      },
      {
        id: 'app-q5',
        prompt: 'Trong mô hình Leslie có chu kỳ mỗi bước là $4$ tháng, muốn tính số lượng cá thể sau $1$ năm cần tính trạng thái nào?',
        promptEn: 'In a Leslie model with a $4$-month cycle, which state vector gives the population after $1$ year?',
        choices: [
          { key: 'A', content: '$X_1 = L X_0$.' },
          { key: 'B', content: '$X_3 = L^3 X_0$.' },
          { key: 'C', content: '$X_4 = L^4 X_0$.' },
          { key: 'D', content: '$X_{12} = L^{12} X_0$.' },
        ],
        correctKey: 'B',
        explanation:
          '$1$ năm $= 12$ tháng, chia cho chu kỳ $4$ tháng được $n = \\frac{12}{4} = 3$ bước thời gian, nên cần tính $X_3 = L^3 X_0$.',
        explanationEn:
          '$1$ year $= 12$ months, divided by $4$ months per cycle gives $n = 3$ steps, so compute $X_3 = L^3 X_0$.',
      },
      {
        id: 'app-q6',
        prompt: 'Tại một nút giao thông một chiều có dòng xe đi vào là $300$ và $x_1$, dòng xe đi ra là $220$ và $x_2$. Phương trình bảo toàn tại nút này là:',
        promptEn: 'At a one-way traffic junction, incoming flows are $300$ and $x_1$, and outgoing flows are $220$ and $x_2$. The conservation equation is:',
        choices: [
          { key: 'A', content: '$x_1 - x_2 = 80$.' },
          { key: 'B', content: '$x_1 + x_2 = 520$.' },
          { key: 'C', content: '$x_1 - x_2 = -80$.' },
          { key: 'D', content: '$300 - x_1 = 220 + x_2$.' },
        ],
        correctKey: 'C',
        explanation:
          'Tổng đi vào = Tổng đi ra $\\iff 300 + x_1 = 220 + x_2 \\iff x_1 - x_2 = -80$.',
        explanationEn:
          'Flow In = Flow Out $\\iff 300 + x_1 = 220 + x_2 \\iff x_1 - x_2 = -80$.',
      },
      {
        id: 'app-q7',
        prompt: 'Trong một mạch điện có $4$ nút và $3$ mắt lưới độc lập, ta thu được bao nhiêu phương trình dòng điện nút độc lập theo định luật Kirchhoff 1?',
        promptEn: 'In a connected circuit with $4$ nodes and $3$ independent loops, how many linearly independent KCL node equations are obtained?',
        choices: [
          { key: 'A', content: '$4$.' },
          { key: 'B', content: '$3$.' },
          { key: 'C', content: '$2$.' },
          { key: 'D', content: '$1$.' },
        ],
        correctKey: 'B',
        explanation:
          'Mạch điện liên thông có $n$ nút chỉ cho tối đa $n - 1$ phương trình nút độc lập tuyến tính (phương trình nút thứ $n$ là tổ hợp tuyến tính của $n-1$ phương trình đầu). Với $n = 4$ có $3$ phương trình nút độc lập.',
        explanationEn:
          'A connected $n$-node circuit yields at most $n - 1$ independent KCL equations (the $n$-th is redundant). For $n = 4$, there are $3$.',
      },
      {
        id: 'app-q8',
        prompt: 'Một ma trận Markov $M$ cấp $n$ (tổng mỗi cột bằng $1$) luôn chắc chắn có trị riêng nào sau đây?',
        promptEn: 'A column-stochastic Markov matrix $M$ of order $n$ is always guaranteed to have which eigenvalue?',
        choices: [
          { key: 'A', content: '$\\lambda = 0$.' },
          { key: 'B', content: '$\\lambda = 1$.' },
          { key: 'C', content: '$\\lambda = -1$.' },
          { key: 'D', content: '$\\lambda = n$.' },
        ],
        correctKey: 'B',
        explanation:
          'Do tổng mỗi cột của $M$ bằng $1$ nên véc tơ hàng toàn $1$ ($\\mathbf{1}^T$) thỏa $\\mathbf{1}^T M = \\mathbf{1}^T \\iff M^T \\mathbf{1} = 1 \\cdot \\mathbf{1}$. Vì $M$ và $M^T$ có cùng trị riêng, $\\lambda = 1$ luôn là trị riêng của $M$.',
        explanationEn:
          'Because every column sums to $1$, $M^T \\mathbf{1} = 1 \\cdot \\mathbf{1}$. Since $M$ and $M^T$ share eigenvalues, $\\lambda = 1$ is always an eigenvalue of $M$.',
      },
      {
        id: 'app-q9',
        prompt: 'Trong mô hình Leslie với lớp tuổi cuối là lớp ĐÓNG (ví dụ lớp III từ $2$–$3$ năm, quá $3$ năm toàn bộ bị bán/chết hết), phần tử hàng 3 cột 3 của $L$ bằng bao nhiêu?',
        promptEn: 'In a 3-class Leslie model with a CLOSED final class (e.g., all individuals leave/die after age 3), what is entry $(3, 3)$ of $L$?',
        choices: [
          { key: 'A', content: '$1$.' },
          { key: 'B', content: '$s_3 > 0$.' },
          { key: 'C', content: '$0$.' },
          { key: 'D', content: '$s_2$.' },
        ],
        correctKey: 'C',
        explanation:
          'Vì không có cá thể nào ở lại lớp III sang chu kỳ tiếp theo trong mô hình lớp đóng, phần tử $(3, 3)$ phải bằng $0$.',
        explanationEn:
          'Since no individuals remain in class III across the next cycle in a closed-class model, entry $(3, 3) = 0$.',
      },
      {
        id: 'app-q10',
        prompt: 'Trong Xích Markov $X_{k+1} = M X_k$, phần tử $M_{32} = 0.25$ có ý nghĩa gì?',
        promptEn: 'In a Markov chain $X_{k+1} = M X_k$, what does the entry $M_{32} = 0.25$ represent?',
        choices: [
          { key: 'A', content: '$25\\%$ đối tượng ở trạng thái $3$ chuyển sang trạng thái $2$.', contentEn: '$25\\%$ in state $3$ move to state $2$.' },
          { key: 'B', content: '$25\\%$ đối tượng ở trạng thái $2$ chuyển sang trạng thái $3$.', contentEn: '$25\\%$ in state $2$ move to state $3$.' },
          { key: 'C', content: '$25\\%$ đối tượng ở lại trạng thái $2$.', contentEn: '$25\\%$ stay in state $2$.' },
          { key: 'D', content: 'Trạng thái cân bằng của nhóm $2$ là $25\\%$.', contentEn: 'Steady-state share of state $2$ is $25\\%$.' },
        ],
        correctKey: 'B',
        explanation:
          'Quy ước chỉ số là $M_{\\text{hàng } i,\\; \\text{cột } j}$ tương ứng chuyển TỪ trạng thái $j$ SANG trạng thái $i$. Vậy $M_{32} = 0.25$ là tỉ lệ chuyển từ $2$ sang $3$.',
        explanationEn:
          'Entry $M_{ij}$ represents transition FROM column $j$ TO row $i$. Hence $M_{32}=0.25$ is the transition from state $2$ to state $3$.',
      },
      {
        id: 'app-q11',
        prompt: 'Cho ma trận chuyển Markov giữa 2 trạng thái có dạng đối xứng $M = \\begin{bmatrix} 1 - p & p \\\\ p & 1 - p \\end{bmatrix}$ với $0 < p < 1$. Tỉ lệ cân bằng luôn là:',
        promptEn: 'For a symmetric 2-state Markov matrix $M = \\begin{bmatrix} 1 - p & p \\\\ p & 1 - p \\end{bmatrix}$ with $0 < p < 1$, the steady-state distribution is always:',
        choices: [
          { key: 'A', content: '$(p,\\; 1 - p)^T$.' },
          { key: 'B', content: '$(0.5,\\; 0.5)^T$.' },
          { key: 'C', content: '$(1 - p,\\; p)^T$.' },
          { key: 'D', content: 'Phụ thuộc vào phân phối ban đầu $X_0$.', contentEn: 'Depends on initial state $X_0$.' },
        ],
        correctKey: 'B',
        explanation:
          'Giải $(I - M)X = 0 \\iff p x_1 - p x_2 = 0 \\iff x_1 = x_2$ (do $p > 0$). Kết hợp $x_1 + x_2 = 1$ luôn cho $(0.5, 0.5)^T$ không phụ thuộc $p$ hay $X_0$.',
        explanationEn:
          '$(I - M)X = 0$ gives $p x_1 = p x_2 \\Rightarrow x_1 = x_2$ for $p > 0$, so $(0.5, 0.5)^T$ regardless of $X_0$.',
      },
      {
        id: 'app-q12',
        prompt: 'Trong Xích Markov đều (mọi phần tử của $M$ dương), nếu tổng dân số ban đầu tăng gấp đôi từ $S$ lên $2S$ (giữ nguyên tỉ lệ từng nhóm), thì vector trạng thái cân bằng $X^*$ sẽ:',
        promptEn: 'In a regular Markov chain, if the initial total population doubles from $S$ to $2S$ (keeping ratios), the equilibrium vector $X^*$ will:',
        choices: [
          { key: 'A', content: 'Giữ nguyên không đổi.', contentEn: 'Remain unchanged.' },
          { key: 'B', content: 'Tăng gấp đôi và tỉ lệ phần trăm mỗi nhóm giữ nguyên.', contentEn: 'Double in magnitude while percentages remain unchanged.' },
          { key: 'C', content: 'Chỉ nhóm lớn nhất tăng gấp đôi.', contentEn: 'Only the largest group doubles.' },
          { key: 'D', content: 'Không tồn tại trạng thái cân bằng mới.', contentEn: 'No equilibrium exists.' },
        ],
        correctKey: 'B',
        explanation:
          'Vì phương trình $(I - M)X = 0$ là tuyến tính thuần nhất nên nếu $X^*$ là nghiệm tổng $S$, thì $2X^*$ là nghiệm tổng $2S$, còn tỉ lệ phần trăm từng nhóm không đổi.',
        explanationEn:
          'Since $(I - M)X = 0$ is homogeneous, scaling total sum from $S$ to $2S$ simply scales $X^*$ to $2X^*$, preserving percentages.',
      },
      {
        id: 'app-q13',
        prompt: 'Tại một nút trong mạng lưới giao thông, nếu giải hệ phương trình bảo toàn thu được nghiệm tham số có một dòng xe $x_2 = 150 - t$. Điều kiện nào bắt buộc phải kiểm tra cho tham số $t$?',
        promptEn: 'In a traffic network, solving the flow conservation equations yields $x_2 = 150 - t$ for one branch. What physical constraint must hold for $t$?',
        choices: [
          { key: 'A', content: '$x_2 \\ge 0$ (lưu lượng đường một chiều không âm), tức $t \\le 150$.', contentEn: '$x_2 \\ge 0$ (non-negative one-way flow), i.e., $t \\le 150$.' },
          { key: 'B', content: '$t$ phải là số nguyên tố.', contentEn: '$t$ must be prime.' },
          { key: 'C', content: '$x_2$ luôn bằng $0$.', contentEn: '$x_2$ must equal $0$.' },
          { key: 'D', content: 'Không có điều kiện ràng buộc cho $x_2$.', contentEn: 'No constraint on $x_2$.' },
        ],
        correctKey: 'A',
        explanation:
          'Trên đường một chiều, lưu lượng xe chạy theo chiều mũi tên không thể âm ($x_i \\ge 0$), từ đó suy ra khoảng giá trị hợp lệ cho biến tự do $t$.',
        explanationEn:
          'One-way street flows cannot be negative ($x_i \\ge 0$), which bounds the free parameter $t$.',
      },
      {
        id: 'app-q14',
        prompt: 'Trong ma trận Leslie $L = \\begin{bmatrix} b_1 & b_2 & b_3 \\\\ s_1 & 0 & 0 \\\\ 0 & s_2 & s_3 \\end{bmatrix}$, phần tử $s_1$ ở hàng $2$ cột $1$ biểu thị:',
        promptEn: 'In the Leslie matrix $L = \\begin{bmatrix} b_1 & b_2 & b_3 \\\\ s_1 & 0 & 0 \\\\ 0 & s_2 & s_3 \\end{bmatrix}$, what does entry $s_1$ at $(2, 1)$ represent?',
        choices: [
          { key: 'A', content: 'Tỉ lệ sinh của lớp tuổi I.', contentEn: 'Birth rate of age class I.' },
          { key: 'B', content: 'Tỉ lệ cá thể lớp I sống sót chuyển lên lớp II sau $1$ chu kỳ.', contentEn: 'Survival rate of class I moving into class II after $1$ cycle.' },
          { key: 'C', content: 'Tỉ lệ cá thể lớp II chuyển xuống lớp I.', contentEn: 'Rate moving from class II back to class I.' },
          { key: 'D', content: 'Tổng dân số của lớp I và lớp II.', contentEn: 'Total population of classes I and II.' },
        ],
        correctKey: 'B',
        explanation:
          'Từ $X_{k+1} = L X_k$, thành phần thứ 2 của $X_{k+1}$ (lớp II) bằng $s_1 \\cdot x_1^{(k)}$, chính là phần cá thể lớp I sống sót để bước sang lớp II.',
        explanationEn:
          'From $X_{k+1} = L X_k$, the second component is $s_1 x_1^{(k)}$, the fraction of class I surviving to enter class II.',
      },
      {
        id: 'app-q15',
        prompt: 'Một Xích Markov có trạng thái $2$ thỏa mãn $p_{22} = 1$ (tức $100\\%$ ở lại trạng thái $2$ và không bao giờ chuyển sang trạng thái khác). Trạng thái $2$ được gọi là gì?',
        promptEn: 'If state $2$ in a Markov chain satisfies $p_{22} = 1$ ($100\\%$ stay in state $2$ forever), what is state $2$ called?',
        choices: [
          { key: 'A', content: 'Trạng thái hấp thụ (Absorbing state).', contentEn: 'Absorbing state.' },
          { key: 'B', content: 'Trạng thái tuần hoàn.', contentEn: 'Periodic state.' },
          { key: 'C', content: 'Trạng thái không khả nghịch.', contentEn: 'Singular state.' },
          { key: 'D', content: 'Trạng thái rỗng.', contentEn: 'Empty state.' },
        ],
        correctKey: 'A',
        explanation:
          'Khi $p_{jj} = 1$, mọi thành phần khác trong cột $j$ đều bằng $0$, nghĩa là một khi đã vào trạng thái $j$ thì hệ không thể thoát ra nữa — gọi là trạng thái hấp thụ.',
        explanationEn:
          'When $p_{jj} = 1$, all off-diagonal entries in column $j$ are $0$; once entered, the system never leaves — an absorbing state.',
      },
    ],
  },
  {
    id: 'vector-subspace',
    slideRef: 'Chủ đề 6–7 · Henly Course',
    slideRefEn: 'Topics 6–7 · Henly Course',
    title: 'Không gian véc tơ, Cơ sở & Không gian con',
    titleEn: 'Vector Spaces, Bases & Subspaces',
    subtitle:
      'Quy tắc xếp hàng/cột, độc lập tuyến tính, tập sinh, tọa độ, ma trận chuyển cơ sở và giao/tổng không gian con.',
    subtitleEn:
      'Row vs column layout rule, linear independence, spanning sets, coordinates, change of basis, and sum/intersection of subspaces.',
    cards: [
      {
        id: 'vs-card-1',
        kind: 'trap',
        title: 'Quy tắc vàng: Khi nào xếp HÀNG, khi nào xếp CỘT?',
        titleEn: 'Golden Rule: Rows vs Columns',
        body: 'Nhầm lẫn giữa xếp véc tơ theo hàng hay theo cột là lỗi mất điểm phổ biến nhất. Hãy nhớ quy tắc bất biến sau:',
        bodyEn:
          'Mixing up row vs column placement is the most frequent exam mistake. Follow this invariant rule:',
        formula:
          '$$\\text{Xếp HÀNG: tìm } \\operatorname{rank}(M),\\; \\text{tìm cơ sở từ tập sinh.} \\qquad \\text{Xếp CỘT: } [x] = E[x]_E,\\; (M \\mid x) \\text{ xét THTT.}$$',
        formulaEn:
          '$$\\text{Use ROWS: find } \\operatorname{rank}(M),\\; \\text{basis from span.} \\qquad \\text{Use COLUMNS: } [x] = E[x]_E,\\; (M \\mid x) \\text{ linear combo.}$$',
        trapNote:
          'Khi xét $x$ có là tổ hợp tuyến tính của $M$ hay không, nếu bạn xếp véc tơ thành hàng rồi ghép $x$ ở hàng cuối thì đó KHÔNG PHẢI ma trận mở rộng của hệ phương trình $(M\\mid x)$!',
        trapNoteEn:
          'When testing whether $x$ is a linear combination of $M$, vectors MUST be placed as COLUMNS in $(M \\mid x)$, never as rows!',
      },
      {
        id: 'vs-card-2',
        kind: 'formula',
        title: 'Tọa độ $[x]_E$ & Ma trận chuyển cơ sở $P_{F \\leftarrow E}$',
        titleEn: 'Coordinates $[x]_E$ & Change-of-Basis Matrix $P_{F \\leftarrow E}$',
        body: 'Với cơ sở $E = \\{e_1, \\dots, e_n\\}$ xếp thành các CỘT của ma trận $E$ và cơ sở $F$ xếp thành các CỘT của ma trận $F$:',
        bodyEn:
          'Place basis $E$ as columns of matrix $E$ and basis $F$ as columns of matrix $F$:',
        formula:
          '$$[x]_E = E^{-1}[x], \\qquad P_{F \\leftarrow E} = F^{-1} E, \\qquad [x]_F = P_{F \\leftarrow E}[x]_E, \\qquad P_{E \\leftarrow F} = P_{F \\leftarrow E}^{-1}$$',
        trapNote:
          'Cẩn thận chiều mũi tên! Nếu đề cho $P$ là ma trận chuyển từ $E$ sang $F$ ($P_{F \\leftarrow E}$), thì $[x]_F = P [x]_E$ (lấy $P$ nhân $[x]_E$), nhưng ngược lại muốn tìm $[x]_E$ từ $[x]_F$ thì phải tính $P^{-1}[x]_F$!',
        trapNoteEn:
          'Watch the arrow direction! Given $P = P_{F \\leftarrow E}$ (from $E$ to $F$), $[x]_F = P [x]_E$, whereas $[x]_E = P^{-1} [x]_F$.',
      },
      {
        id: 'vs-card-3',
        kind: 'concept',
        title: 'Điều kiện số lượng véc tơ: ĐLTT, Tập sinh & Cơ sở',
        titleEn: 'Vector Count Criteria: Independence, Span & Basis',
        body: 'Trong không gian $V$ có số chiều $\\dim V = n$ ($\\dim \\mathbb{R}^n = n$, $\\dim P_n[x] = n + 1$, $\\dim M_{m\\times n} = mn$):',
        bodyEn:
          'In an $n$-dimensional space $V$ ($\\dim \\mathbb{R}^n = n$, $\\dim P_n[x] = n + 1$, $\\dim M_{m\\times n} = mn$):',
        formula:
          '$$m > n \\Rightarrow \\text{PTTT}; \\qquad m < n \\Rightarrow \\text{Không sinh } V; \\qquad m = n: \\text{ĐLTT} \\iff \\text{Tập sinh} \\iff \\text{Cơ sở} \\iff \\det \\neq 0$$',
        formulaEn:
          '$$m > n \\Rightarrow \\text{Lin. Dep.}; \\qquad m < n \\Rightarrow \\text{Cannot span } V; \\qquad m = n: \\text{LI} \\iff \\text{Span} \\iff \\text{Basis} \\iff \\det \\neq 0$$',
        trapNote:
          'Lưu ý đính chính suy luận ở slide Ch6 (trang 91): nếu $\\{x, y, z, t\\}$ sinh $V$ thì KHÔNG tự động suy ra $\\{x, y, z\\}$ không sinh $V$, vì có thể $t$ là tổ hợp tuyến tính của $\\{x, y, z\\}$ (chỉ đúng khi $\\dim V = 4$ và $t \\notin \\langle x, y, z\\rangle$).',
        trapNoteEn:
          'Slide Ch6 (p.91) correction: $\\{x, y, z, t\\}$ spanning $V$ does NOT imply $\\{x, y, z\\}$ fails to span $V$, because $t$ could be redundant!',
      },
      {
        id: 'vs-card-4',
        kind: 'concept',
        title: 'Không gian con, Không gian nghiệm $N(A)$ & Hạng họ véc tơ',
        titleEn: 'Subspaces, Null Space $N(A)$ & Vector Rank',
        body: '$W \\neq \\emptyset$ là không gian con khi và chỉ khi $0 \\in W$ và đóng với phép cộng + nhân vô hướng. Không gian nghiệm $N(A) = \\{x \\in \\mathbb{R}^n \\mid Ax = 0\\}$ luôn có số chiều $\\dim N(A) = n - \\operatorname{rank}(A)$. Hạng của họ véc tơ $S$ bằng số chiều của $\\langle S \\rangle$ (tính bằng số hàng khác $0$ sau khi xếp thành hàng và đưa về bậc thang).',
        bodyEn:
          'A nonempty subset $W$ is a subspace iff it is closed under addition and scalar multiplication (hence $0 \\in W$). The null space $N(A) = \\{x \\mid Ax = 0\\}$ has dimension $n - \\operatorname{rank}(A)$, and $\\operatorname{rank}(S) = \\dim\\langle S \\rangle$.',
        formula:
          '$$\\dim N(A) = n - \\operatorname{rank}(A), \\qquad \\operatorname{rank}(S) = \\dim\\langle S \\rangle$$',
        formulaEn:
          '$$\\dim N(A) = n - \\operatorname{rank}(A), \\qquad \\operatorname{rank}(S) = \\dim\\langle S \\rangle$$',
        trapNote:
          'Theo nội dung giảm tải HK261: KHÔNG thi phần Tổng và Giao của hai không gian con ($F + G$, $F \\cap G$).',
        trapNoteEn:
          'Per HK261 syllabus reductions: Sum and Intersection of two subspaces ($F + G$, $F \\cap G$) are NOT tested.',
      },
    ],
    quizzes: [
      {
        id: 'vs-q1',
        prompt: 'Số chiều của không gian véc tơ các đa thức $P_3[x]$ là bao nhiêu?',
        promptEn: 'What is the dimension of the polynomial space $P_3[x]$?',
        choices: [
          { key: 'A', content: '$3$.' },
          { key: 'B', content: '$4$.' },
          { key: 'C', content: '$2$.' },
          { key: 'D', content: '$5$.' },
        ],
        correctKey: 'B',
        explanation:
          'Một cơ sở chính tắc của $P_3[x]$ là $\\{1, x, x^2, x^3\\}$ gồm $4$ phần tử, nên $\\dim P_3[x] = 3 + 1 = 4$.',
        explanationEn:
          'The standard basis $\\{1, x, x^2, x^3\\}$ of $P_3[x]$ has $4$ vectors, so $\\dim P_3[x] = 3 + 1 = 4$.',
      },
      {
        id: 'vs-q2',
        prompt: 'Trong $\\mathbb{R}^4$, cho tập $M$ gồm $5$ véc tơ. Phát biểu nào sau đây CHẮC CHẮN đúng?',
        promptEn: 'In $\\mathbb{R}^4$, let $M$ contain $5$ vectors. Which statement MUST be true?',
        choices: [
          { key: 'A', content: '$M$ luôn là tập sinh của $\\mathbb{R}^4$.', contentEn: '$M$ always spans $\\mathbb{R}^4$.' },
          { key: 'B', content: '$M$ luôn độc lập tuyến tính.', contentEn: '$M$ is always linearly independent.' },
          { key: 'C', content: '$M$ luôn phụ thuộc tuyến tính.', contentEn: '$M$ is always linearly dependent.' },
          { key: 'D', content: '$M$ là một cơ sở của $\\mathbb{R}^4$.', contentEn: '$M$ is a basis of $\\mathbb{R}^4$.' },
        ],
        correctKey: 'C',
        explanation:
          'Vì số véc tơ ($m = 5$) lớn hơn số chiều ($n = 4$) nên $M$ luôn phụ thuộc tuyến tính. ($M$ chưa chắc là tập sinh nếu tất cả $5$ véc tơ cùng phương).',
        explanationEn:
          'With more vectors ($m = 5$) than dimension ($n = 4$), $M$ is guaranteed to be linearly dependent (it does not have to span $\\mathbb{R}^4$).',
      },
      {
        id: 'vs-q3',
        prompt: 'Cho $P_{F \\leftarrow E}$ là ma trận chuyển cơ sở từ $E$ sang $F$. Nếu biết $[x]_F$, công thức nào tìm $[x]_E$?',
        promptEn: 'Given the change-of-basis matrix $P_{F \\leftarrow E}$ from $E$ to $F$ and $[x]_F$, which formula gives $[x]_E$?',
        choices: [
          { key: 'A', content: '$[x]_E = P_{F \\leftarrow E} [x]_F$.' },
          { key: 'B', content: '$[x]_E = P_{F \\leftarrow E}^{-1} [x]_F$.' },
          { key: 'C', content: '$[x]_E = P_{F \\leftarrow E}^T [x]_F$.' },
          { key: 'D', content: '$[x]_E = F^{-1} E [x]_F$.' },
        ],
        correctKey: 'B',
        explanation:
          'Ta luôn có $[x]_F = P_{F \\leftarrow E} [x]_E$, suy ra $[x]_E = P_{F \\leftarrow E}^{-1} [x]_F = P_{E \\leftarrow F} [x]_F$.',
        explanationEn:
          'Since $[x]_F = P_{F \\leftarrow E} [x]_E$, inverting gives $[x]_E = P_{F \\leftarrow E}^{-1} [x]_F$.',
      },
      {
        id: 'vs-q4',
        prompt: 'Tập hợp $W$ nào sau đây là một không gian véc tơ con của $\\mathbb{R}^3$?',
        promptEn: 'Which subset $W$ below is a vector subspace of $\\mathbb{R}^3$?',
        choices: [
          { key: 'A', content: '$W_1 = \\{(x_1, x_2, x_3) \\mid x_1 + x_2 + x_3 = 1\\}$.' },
          { key: 'B', content: '$W_2 = \\{(x_1, x_2, x_3) \\mid x_1 x_2 = 0\\}$.' },
          { key: 'C', content: '$W_3 = \\{(x_1, x_2, x_3) \\mid x_1 - 2x_2 + 5x_3 = 0\\}$.' },
          { key: 'D', content: '$W_4 = \\{(x_1, x_2, x_3) \\mid x_1 \\ge 0\\}$.' },
        ],
        correctKey: 'C',
        explanation:
          '$W_1$ không chứa $(0,0,0)$; $W_2$ không đóng với phép cộng ($(1,0,0)+(0,1,0)=(1,1,0)\\notin W_2$); $W_4$ không đóng với nhân số âm; $W_3$ là không gian nghiệm của hệ thuần nhất nên là không gian con.',
        explanationEn:
          '$W_1$ misses $0$; $W_2$ is not closed under addition; $W_4$ fails negative scaling; $W_3$ is the null space of a homogeneous linear equation, hence a subspace.',
      },
      {
        id: 'vs-q5',
        prompt: 'Trong $\\mathbb{R}^3$, cho họ $S = \\{v_1, v_2, v_3, v_4\\}$ có hạng $\\operatorname{rank}(S) = 3$. Kết luận nào sau đây ĐÚNG?',
        promptEn: 'In $\\mathbb{R}^3$, let $S = \\{v_1, v_2, v_3, v_4\\}$ have $\\operatorname{rank}(S) = 3$. Which statement is TRUE?',
        choices: [
          { key: 'A', content: '$S$ là một cơ sở của $\\mathbb{R}^3$.', contentEn: '$S$ is a basis of $\\mathbb{R}^3$.' },
          { key: 'B', content: '$S$ là tập sinh của $\\mathbb{R}^3$ nhưng phụ thuộc tuyến tính.', contentEn: '$S$ spans $\\mathbb{R}^3$ but is linearly dependent.' },
          { key: 'C', content: '$S$ độc lập tuyến tính nhưng không sinh $\\mathbb{R}^3$.', contentEn: '$S$ is linearly independent but does not span $\\mathbb{R}^3$.' },
          { key: 'D', content: '$S$ không phải là tập sinh của $\\mathbb{R}^3$.', contentEn: '$S$ does not span $\\mathbb{R}^3$.' },
        ],
        correctKey: 'B',
        explanation:
          'Vì $\\dim \\langle S \\rangle = \\operatorname{rank}(S) = 3 = \\dim \\mathbb{R}^3$ nên $S$ sinh toàn bộ $\\mathbb{R}^3$. Tuy nhiên $S$ có $4 > 3$ véc tơ nên luôn phụ thuộc tuyến tính (không thể là cơ sở).',
        explanationEn:
          'Since $\\dim\\langle S \\rangle = \\operatorname{rank}(S) = 3 = \\dim\\mathbb{R}^3$, $S$ spans $\\mathbb{R}^3$; having $4 > 3$ vectors makes $S$ linearly dependent.',
      },
      {
        id: 'vs-q6',
        prompt: 'Cho ma trận $A$ cỡ $3 \\times 5$ có hạng $r(A) = 2$. Số chiều của không gian nghiệm $V = \\{x \\in \\mathbb{R}^5 \\mid Ax = 0\\}$ là:',
        promptEn: 'A $3 \\times 5$ matrix $A$ has $\\operatorname{rank}(A) = 2$. What is $\\dim\\{x \\in \\mathbb{R}^5 \\mid Ax = 0\\}$?',
        choices: [
          { key: 'A', content: '$1$.' },
          { key: 'B', content: '$2$.' },
          { key: 'C', content: '$3$.' },
          { key: 'D', content: '$5$.' },
        ],
        correctKey: 'C',
        explanation:
          '$\\dim \\operatorname{Null}(A) = n - \\operatorname{rank}(A) = 5 - 2 = 3$.',
        explanationEn:
          '$\\dim \\operatorname{Null}(A) = n - \\operatorname{rank}(A) = 5 - 2 = 3$.',
      },
      {
        id: 'vs-q7',
        prompt: 'Phát biểu nào sau đây SAI?',
        promptEn: 'Which statement below is FALSE?',
        choices: [
          { key: 'A', content: 'Nếu tập $S$ chứa véc tơ $0$ thì $S$ phụ thuộc tuyến tính.', contentEn: 'Any set containing the zero vector is linearly dependent.' },
          { key: 'B', content: 'Mọi tập con khác rỗng của một tập độc lập tuyến tính đều độc lập tuyến tính.', contentEn: 'Every nonempty subset of a linearly independent set is linearly independent.' },
          { key: 'C', content: 'Nếu $\\{x, y, z, t\\}$ sinh $V$ thì $\\{x, y, z\\}$ chắc chắn không sinh $V$.', contentEn: 'If $\\{x, y, z, t\\}$ spans $V$, then $\\{x, y, z\\}$ cannot span $V$.' },
          { key: 'D', content: 'Nếu $\\dim F = \\dim G$ và $F \\subset G$ thì $F = G$.', contentEn: 'If $\\dim F = \\dim G < \\infty$ and $F \\subset G$, then $F = G$.' },
        ],
        correctKey: 'C',
        explanation:
          'Nếu $t$ là tổ hợp tuyến tính của $\\{x, y, z\\}$ thì $\\{x, y, z\\}$ vẫn sinh $V$. Do đó phát biểu C sai.',
        explanationEn:
          'If $t$ is a linear combination of $\\{x, y, z\\}$, then $\\{x, y, z\\}$ still spans $V$. Thus C is false.',
      },
      {
        id: 'vs-q8',
        prompt: 'Số chiều của không gian các ma trận thực cỡ $2 \\times 3$, ký hiệu $M_{2\\times 3}(\\mathbb{R})$, bằng bao nhiêu?',
        promptEn: 'What is the dimension of the space of $2 \\times 3$ real matrices $M_{2\\times 3}(\\mathbb{R})$?',
        choices: [
          { key: 'A', content: '$5$.' },
          { key: 'B', content: '$6$.' },
          { key: 'C', content: '$2$.' },
          { key: 'D', content: '$3$.' },
        ],
        correctKey: 'B',
        explanation:
          '$\\dim M_{m\\times n}(\\mathbb{R}) = m \\cdot n = 2 \\times 3 = 6$ (tương ứng $6$ ma trận đơn vị chỉ có một số $1$ ở từng vị trí).',
        explanationEn:
          '$\\dim M_{m\\times n}(\\mathbb{R}) = m \\cdot n = 2 \\times 3 = 6$.',
      },
      {
        id: 'vs-q9',
        prompt: 'Cho $F, G$ là hai không gian con của $V$. Hợp $F \\cup G$ cũng là một không gian con của $V$ khi và chỉ khi:',
        promptEn: 'For two subspaces $F, G$ of $V$, their union $F \\cup G$ is also a subspace iff:',
        choices: [
          { key: 'A', content: '$F \\cap G = \\{0\\}$.' },
          { key: 'B', content: '$F \\subset G$ hoặc $G \\subset F$.', contentEn: '$F \\subset G$ or $G \\subset F$.' },
          { key: 'C', content: '$\\dim F = \\dim G$.' },
          { key: 'D', content: 'Luôn đúng với mọi $F, G$.', contentEn: 'Always true for any $F, G$.' },
        ],
        correctKey: 'B',
        explanation:
          'Hợp hai không gian con chỉ đóng với phép cộng khi một không gian nằm trọn trong không gian còn lại ($F \\subset G$ hoặc $G \\subset F$).',
        explanationEn:
          'The union of two subspaces is closed under addition if and only if one is contained in the other.',
      },
      {
        id: 'vs-q10',
        prompt: 'Trong $V$ ($\\dim V = n$), cho $M$ gồm $k$ véc tơ với $k < n$. Khẳng định nào chắc chắn đúng?',
        promptEn: 'In an $n$-dimensional space $V$, let $M$ have $k < n$ vectors. Which statement is guaranteed?',
        choices: [
          { key: 'A', content: '$M$ luôn độc lập tuyến tính.', contentEn: '$M$ is always linearly independent.' },
          { key: 'B', content: '$M$ không thể là tập sinh của $V$.', contentEn: '$M$ cannot span $V$.' },
          { key: 'C', content: '$M$ là cơ sở của $V$.', contentEn: '$M$ is a basis of $V$.' },
          { key: 'D', content: '$\\dim \\langle M \\rangle = k$.' },
        ],
        correctKey: 'B',
        explanation:
          'Số phần tử tối thiểu của một tập sinh của $V$ là $\\dim V = n$, nên tập có ít hơn $n$ véc tơ không bao giờ sinh được $V$. (Chưa chắc ĐLTT vì có thể chứa véc tơ $0$).',
        explanationEn:
          'Any spanning set of $V$ must contain at least $n$ vectors, so $k < n$ vectors can never span $V$.',
      },
      {
        id: 'vs-q11',
        prompt: 'Xét $x$ có là tổ hợp tuyến tính của tập $M$ gồm các véc tơ trong $\\mathbb{R}^n$ hay không bằng cách lập ma trận $(M \\mid x)$ (xếp theo CỘT). Điều kiện cần và đủ là:',
        promptEn: 'To test whether $x \\in \\mathbb{R}^n$ is a linear combination of $M$ using the column-augmented matrix $(M \\mid x)$, what is the exact criterion?',
        choices: [
          { key: 'A', content: '$\\operatorname{rank}(M) = \\operatorname{rank}(M \\mid x)$.' },
          { key: 'B', content: '$\\operatorname{rank}(M) < \\operatorname{rank}(M \\mid x)$.' },
          { key: 'C', content: '$\\det(M) \\neq 0$.' },
          { key: 'D', content: '$\\operatorname{rank}(M) = n$.' },
        ],
        correctKey: 'A',
        explanation:
          '$x$ là tổ hợp tuyến tính của các cột trong $M$ khi và chỉ khi hệ $Mc = x$ có nghiệm, theo Kronecker–Capelli tương đương $\\operatorname{rank}(M) = \\operatorname{rank}(M \\mid x)$.',
        explanationEn:
          'System $Mc = x$ is consistent iff $\\operatorname{rank}(M) = \\operatorname{rank}(M \\mid x)$.',
      },
      {
        id: 'vs-q12',
        prompt: 'Cho $3$ cơ sở $E, F, G$ của $\\mathbb{R}^n$. Công thức hợp thành đúng cho ma trận chuyển cơ sở là:',
        promptEn: 'For three bases $E, F, G$ of $\\mathbb{R}^n$, which change-of-basis composition identity holds?',
        choices: [
          { key: 'A', content: '$P_{G \\leftarrow E} = P_{F \\leftarrow E} \\cdot P_{G \\leftarrow F}$.' },
          { key: 'B', content: '$P_{G \\leftarrow E} = P_{G \\leftarrow F} \\cdot P_{F \\leftarrow E}$.' },
          { key: 'C', content: '$P_{G \\leftarrow E} = P_{G \\leftarrow F} + P_{F \\leftarrow E}$.' },
          { key: 'D', content: '$P_{G \\leftarrow E} = (P_{G \\leftarrow F} \\cdot P_{F \\leftarrow E})^{-1}$.' },
        ],
        correctKey: 'B',
        explanation:
          'Từ $[x]_G = P_{G \\leftarrow F} [x]_F = P_{G \\leftarrow F} (P_{F \\leftarrow E} [x]_E)$ suy ra $P_{G \\leftarrow E} = P_{G \\leftarrow F} \\cdot P_{F \\leftarrow E}$ (nhân nối đuôi từ phải sang trái).',
        explanationEn:
          'Since $[x]_G = P_{G \\leftarrow F}[x]_F = P_{G \\leftarrow F} P_{F \\leftarrow E} [x]_E$, we get $P_{G \\leftarrow E} = P_{G \\leftarrow F} \\cdot P_{F \\leftarrow E}$.',
      },
      {
        id: 'vs-q13',
        prompt: 'Cho $E = \\{e_1, e_2, \\dots, e_n\\}$ và $F$ là hai cơ sở của $\\mathbb{R}^n$ (xếp cột thành ma trận $E, F$). Ma trận $A$ chuyển cơ sở từ $E$ sang $F$ được định nghĩa và tính như thế nào?',
        promptEn: 'Let $E = \\{e_1, \\dots, e_n\\}$ and $F$ be two bases of $\\mathbb{R}^n$ (columns of $E, F$). How is the change-of-basis matrix $A$ from $E$ to $F$ defined and computed?',
        choices: [
          { key: 'A', content: 'Cột $j$ của $A$ là tọa độ $[e_j]_F$, suy ra $A = F^{-1} E$ và $[x]_F = A [x]_E$.', contentEn: 'Column $j$ of $A$ is $[e_j]_F$, so $A = F^{-1} E$ and $[x]_F = A [x]_E$.' },
          { key: 'B', content: 'Cột $j$ của $A$ là tọa độ $[f_j]_E$, suy ra $A = E^{-1} F$ và $[x]_F = A [x]_E$.', contentEn: 'Column $j$ of $A$ is $[f_j]_E$, so $A = E^{-1} F$ and $[x]_F = A [x]_E$.' },
          { key: 'C', content: 'Hàng $j$ của $A$ là tọa độ $[e_j]_F$, suy ra $A = E F^{-1}$.', contentEn: 'Row $j$ of $A$ is $[e_j]_F$, so $A = E F^{-1}$.' },
          { key: 'D', content: 'Cột $j$ của $A$ là $e_j - f_j$, suy ra $A = E - F$.', contentEn: 'Column $j$ of $A$ is $e_j - f_j$, so $A = E - F$.' },
        ],
        correctKey: 'A',
        explanation:
          'Theo định nghĩa giáo trình MT1007: chuyển từ $E$ sang $F$ thì cột $j$ của $A$ là tọa độ $[e_j]_F = F^{-1} e_j$, nên $A = F^{-1} E$ và $F[x]_F = E[x]_E \\Rightarrow [x]_F = A[x]_E$.',
        explanationEn:
          'Column $j$ of $A$ is $[e_j]_F = F^{-1} e_j$, giving $A = F^{-1} E$ and $[x]_F = A[x]_E$.',
      },
      {
        id: 'vs-q14',
        prompt: 'Cho $3$ véc tơ $M = \\{v_1, v_2, v_3\\} \\subset \\mathbb{R}^3$ và ma trận $A$ nhận $v_1, v_2, v_3$ làm $3$ cột. Điều kiện cần và đủ để $M$ là một cơ sở của $\\mathbb{R}^3$ là:',
        promptEn: 'Let $A$ be the $3\\times 3$ matrix with columns $v_1, v_2, v_3 \\in \\mathbb{R}^3$. A necessary and sufficient condition for $M = \\{v_1, v_2, v_3\\}$ to be a basis of $\\mathbb{R}^3$ is:',
        choices: [
          { key: 'A', content: '$\\det(A) = 0$.' },
          { key: 'B', content: '$\\operatorname{rank}(A) = 2$.' },
          { key: 'C', content: '$\\det(A) \\neq 0$.' },
          { key: 'D', content: 'Tổng ba cột bằng $0$.', contentEn: 'The sum of the three columns is $0$.' },
        ],
        correctKey: 'C',
        explanation:
          'Vì số véc tơ bằng đúng số chiều $3$, $M$ là cơ sở khi và chỉ khi $M$ độc lập tuyến tính, tương đương $\\operatorname{rank}(A) = 3 \\iff \\det(A) \\neq 0$.',
        explanationEn:
          'With $3 = \\dim \\mathbb{R}^3$ vectors, $M$ is a basis iff the columns are linearly independent, i.e., $\\det(A) \\neq 0$.',
      },
      {
        id: 'vs-q15',
        prompt: 'Khi xếp $4$ véc tơ trong $\\mathbb{R}^3$ thành $4$ HÀNG của ma trận $M$ và đưa về bậc thang thu được $3$ hàng khác $0$. Kết luận đúng là:',
        promptEn: 'Stacking $4$ vectors of $\\mathbb{R}^3$ as ROWS of $M$ and row-reducing yields $3$ nonzero rows. What is the valid conclusion?',
        choices: [
          { key: 'A', content: 'Cả $4$ véc tơ ban đầu độc lập tuyến tính.', contentEn: 'All $4$ original vectors are linearly independent.' },
          { key: 'B', content: '$3$ hàng khác $0$ sau khi rút gọn lập thành một cơ sở của không gian sinh bởi $4$ véc tơ đó (tức $\\mathbb{R}^3$).', contentEn: 'The $3$ nonzero echelon rows form a basis of their span ($\\mathbb{R}^3$).' },
          { key: 'C', content: 'Số chiều của không gian sinh bằng $4$.', contentEn: 'The span has dimension $4$.' },
          { key: 'D', content: 'Không thể kết luận về tập sinh.', contentEn: 'Cannot conclude about spanning.' },
        ],
        correctKey: 'B',
        explanation:
          'Các phép biến đổi sơ cấp theo hàng bảo toàn không gian hàng, nên $3$ hàng khác $0$ ở dạng bậc thang chính là một cơ sở của không gian con sinh bởi tập véc tơ ban đầu (và vì $\\dim = 3 = \\dim \\mathbb{R}^3$ nên tập ban đầu sinh toàn bộ $\\mathbb{R}^3$).',
        explanationEn:
          'Elementary row operations preserve the row space, so the $3$ nonzero echelon rows form a basis for the span (which is all of $\\mathbb{R}^3$).',
      },
    ],
  },
  {
    id: 'euclidean',
    slideRef: 'Chủ đề 8 · Henly Course',
    slideRefEn: 'Topic 8 · Henly Course',
    title: 'Không gian Euclid & Phần bù vuông góc',
    titleEn: 'Euclidean Spaces & Orthogonal Complement',
    subtitle:
      'Tiên đề tích vô hướng, tiêu chuẩn Sylvester, độ dài, khoảng cách giữa 2 véc tơ, góc và phần bù vuông góc $F^\\perp$.',
    subtitleEn:
      'Inner product axioms, Sylvester criterion, norms, vector distance, angles, and orthogonal complement $F^\\perp$.',
    cards: [
      {
        id: 'eu-card-1',
        kind: 'trap',
        title: 'Kiểm tra biểu thức có là Tích vô hướng (Tiêu chuẩn Sylvester)',
        titleEn: 'Inner Product Test (Sylvester Criterion)',
        body: 'Biểu thức dạng song tuyến tính $(x, y) = x^T M y$ trên $\\mathbb{R}^n$ là tích vô hướng khi và chỉ khi ma trận $M$ ĐỐI XỨNG ($M = M^T$) và XÁC ĐỊNH DƯƠNG.',
        bodyEn:
          'A bilinear form $(x, y) = x^T M y$ on $\\mathbb{R}^n$ is an inner product iff $M$ is symmetric ($M = M^T$) and positive definite.',
        formula:
          '$$M = M^T \\quad \\text{và} \\quad \\Delta_1 > 0,\\; \\Delta_2 > 0,\\; \\dots,\\; \\Delta_n = \\det(M) > 0$$',
        formulaEn:
          '$$M = M^T \\quad \\text{and} \\quad \\Delta_1 > 0,\\; \\Delta_2 > 0,\\; \\dots,\\; \\Delta_n = \\det(M) > 0$$',
        trapNote:
          'Mất đối xứng (ví dụ $x_1 y_2 + 2 x_2 y_1$), có tích $x_1 x_2$ cùng phía, thiếu biến trên đường chéo ($x_1 y_1 + 2x_2 y_2$ trên $\\mathbb{R}^3$), hoặc $\\Delta_2 \\le 0$ (ví dụ $x_1 y_1 + 3x_1 y_2 + 3x_2 y_1 + 2x_2 y_2$ có $\\Delta_2 = 2 - 9 = -7 < 0$) ĐỀU KHÔNG PHẢI tích vô hướng!',
        trapNoteEn:
          'Asymmetry, missing diagonal terms in $\\mathbb{R}^3$, or any leading principal minor $\\Delta_k \\le 0$ immediately disqualifies an inner product.',
      },
      {
        id: 'eu-card-2',
        kind: 'formula',
        title: 'Độ dài, Khoảng cách, Góc & Hằng đẳng thức Hình bình hành',
        titleEn: 'Norm, Distance, Angle & Parallelogram Identity',
        body: 'Mọi đại lượng hình học trong không gian Euclid đều định nghĩa qua tích vô hướng $(x, y)$ (hoặc $\\int_a^b f(x)g(x)\\,dx$ trên $P_n[x]$):',
        bodyEn:
          'Norms, distances, and angles follow directly from the inner product $(x, y)$:',
        formula:
          '$$\\|x\\| = \\sqrt{(x, x)}, \\quad d(x, y) = \\|x - y\\|, \\quad \\cos\\alpha = \\frac{(x, y)}{\\|x\\| \\|y\\|}, \\quad \\|u+v\\|^2 + \\|u-v\\|^2 = 2(\\|u\\|^2 + \\|v\\|^2)$$',
      },
      {
        id: 'eu-card-3',
        kind: 'concept',
        title: 'Phần bù vuông góc $F^\\perp$ & Số chiều $\\dim(F^\\perp)$',
        titleEn: 'Orthogonal Complement $F^\\perp$ & Dimension $\\dim(F^\\perp)$',
        body: 'Với không gian con $F = \\langle u_1, \\dots, u_k \\rangle$ trong không gian Euclid hữu hạn chiều $V$, một véc tơ $y \\in F^\\perp$ khi và chỉ khi $y$ vuông góc với mọi véc tơ sinh của $F$. Quan hệ số chiều luôn thỏa $\\dim F + \\dim F^\\perp = \\dim V$.',
        bodyEn:
          'For subspace $F = \\langle u_1, \\dots, u_k \\rangle$ in a finite-dimensional Euclidean space $V$, $y \\in F^\\perp \\iff (y, u_i) = 0\\; \\forall i$, and $\\dim F + \\dim F^\\perp = \\dim V$.',
        formula:
          '$$y \\in F^\\perp \\iff (y, u_i) = 0\\; (\\forall i = 1, \\dots, k), \\qquad \\dim(F^\\perp) = \\dim V - \\dim F$$',
        trapNote:
          'Theo giảm tải HK261: KHÔNG thi phần Hình chiếu vuông góc của $v$ xuống $F$ và Khoảng cách từ $v$ đến $F$ (chỉ thi phần bù vuông góc $F^\\perp$ và khoảng cách giữa hai véc tơ).',
        trapNoteEn:
          'Per HK261 reductions: Orthogonal projection onto $F$ and distance from $v$ to $F$ are NOT tested (focus on $F^\\perp$ and vector-to-vector distance).',
      },
      {
        id: 'eu-card-4',
        kind: 'formula',
        title: 'Tích vô hướng tích phân trên $P_n[x]$ & Bất đẳng thức Cauchy–Schwarz',
        titleEn: 'Integral Inner Products on $P_n[x]$ & Cauchy–Schwarz',
        body: 'Trên không gian đa thức $P_n[x]$ hoặc ma trận $M_n(\\mathbb{R})$, các bài thi hay dùng tích vô hướng tích phân $\\int_a^b f(x)g(x)\\,dx$, tích vô hướng rời rạc hoặc $\\operatorname{tr}(B^T A)$. Mọi tích vô hướng đều thỏa bất đẳng thức Cauchy–Schwarz và định lý Pythagore.',
        bodyEn:
          'Exams frequently define inner products via integrals on $P_n[x]$ or trace $\\operatorname{tr}(B^T A)$ on matrices. Every inner product obeys Cauchy–Schwarz and Pythagoras.',
        formula:
          '$$(f, g) = \\int_a^b f(x)g(x)\\,dx, \\qquad |(u, v)| \\le \\|u\\|\\|v\\|, \\qquad u \\perp v \\implies \\|u \\pm v\\|^2 = \\|u\\|^2 + \\|v\\|^2$$',
      },
    ],
    quizzes: [
      {
        id: 'eu-q1',
        prompt: 'Trong $\\mathbb{R}^2$, biểu thức nào sau đây là một tích vô hướng?',
        promptEn: 'In $\\mathbb{R}^2$, which expression defines an inner product?',
        choices: [
          { key: 'A', content: '$(x, y) = x_1 y_1 + 3x_1 y_2 + 3x_2 y_1 + 2x_2 y_2$.' },
          { key: 'B', content: '$(x, y) = 2x_1 y_1 - 3x_1 y_2 - 3x_2 y_1 + 5x_2 y_2$.' },
          { key: 'C', content: '$(x, y) = x_1 y_1 + 2x_1 y_2 + x_2 y_1 + 5x_2 y_2$.' },
          { key: 'D', content: '$(x, y) = 4x_1 y_1 - x_2 y_2$.' },
        ],
        correctKey: 'B',
        explanation:
          'Đáp án B có ma trận đối xứng $M = \\begin{bmatrix} 2 & -3 \\\\ -3 & 5 \\end{bmatrix}$ với $\\Delta_1 = 2 > 0$ và $\\Delta_2 = 10 - 9 = 1 > 0$. Đáp án A có $\\Delta_2 = -7 < 0$; C không đối xứng; D có $\\Delta_2 = -4 < 0$.',
        explanationEn:
          'Choice B has symmetric matrix $M = \\begin{bmatrix} 2 & -3 \\\\ -3 & 5 \\end{bmatrix}$ with $\\Delta_1 = 2 > 0$ and $\\Delta_2 = 1 > 0$. A has $\\Delta_2 = -7 < 0$; C is asymmetric; D has $\\Delta_2 = -4 < 0$.',
      },
      {
        id: 'eu-q2',
        prompt: 'Trong $\\mathbb{R}^4$ với tích vô hướng chính tắc, cho $F$ là không gian con sinh bởi $2$ véc tơ độc lập tuyến tính. Tính $\\dim(F^\\perp)$.',
        promptEn: 'In $\\mathbb{R}^4$ with standard inner product, let $F$ be spanned by $2$ linearly independent vectors. Find $\\dim(F^\\perp)$.',
        choices: [
          { key: 'A', content: '$1$.' },
          { key: 'B', content: '$2$.' },
          { key: 'C', content: '$3$.' },
          { key: 'D', content: '$4$.' },
        ],
        correctKey: 'B',
        explanation:
          'Theo định lý phân tích trực giao, $\\dim F + \\dim F^\\perp = \\dim \\mathbb{R}^4 = 4$. Vì $\\dim F = 2$ nên $\\dim F^\\perp = 4 - 2 = 2$.',
        explanationEn:
          'By orthogonal decomposition, $\\dim F + \\dim F^\\perp = 4$, so $\\dim F^\\perp = 4 - 2 = 2$.',
      },
      {
        id: 'eu-q3',
        prompt: 'Trong một không gian Euclid, biết $\\|u\\| = 3$, $\\|v\\| = 4$ và $(u, v) = -2$. Tính $\\|u + v\\|$.',
        promptEn: 'In a Euclidean space, given $\\|u\\| = 3$, $\\|v\\| = 4$, and $(u, v) = -2$, compute $\\|u + v\\|$.',
        choices: [
          { key: 'A', content: '$\\sqrt{21}$.' },
          { key: 'B', content: '$\\sqrt{29}$.' },
          { key: 'C', content: '$5$.' },
          { key: 'D', content: '$\\sqrt{17}$.' },
        ],
        correctKey: 'A',
        explanation:
          '$\\|u + v\\|^2 = \\|u\\|^2 + 2(u, v) + \\|v\\|^2 = 9 + 2(-2) + 16 = 21 \\Rightarrow \\|u + v\\| = \\sqrt{21}$.',
        explanationEn:
          '$\\|u + v\\|^2 = \\|u\\|^2 + 2(u, v) + \\|v\\|^2 = 9 - 4 + 16 = 21 \\Rightarrow \\|u + v\\| = \\sqrt{21}$.',
      },
      {
        id: 'eu-q4',
        prompt: 'Trong $P_1[x]$ với tích vô hướng $(f, g) = \\int_0^1 f(x)g(x)\\,dx$, cho $f(x) = 2x$ và $g(x) = 3$. Giá trị $(f, g)$ là:',
        promptEn: 'In $P_1[x]$ with $(f, g) = \\int_0^1 f(x)g(x)\\,dx$, let $f(x) = 2x$ and $g(x) = 3$. Find $(f, g)$.',
        choices: [
          { key: 'A', content: '$6$.' },
          { key: 'B', content: '$3$.' },
          { key: 'C', content: '$2$.' },
          { key: 'D', content: '$\\frac{3}{2}$.' },
        ],
        correctKey: 'B',
        explanation:
          '$(f, g) = \\int_0^1 6x\\,dx = \\left. 3x^2 \\right|_0^1 = 3$.',
        explanationEn:
          '$(f, g) = \\int_0^1 6x\\,dx = \\left. 3x^2 \\right|_0^1 = 3$.',
      },
      {
        id: 'eu-q5',
        prompt: 'Cho không gian con $F = \\langle u_1, u_2 \\rangle$ trong không gian Euclid $V$. Điều kiện cần và đủ để véc tơ $y \\in F^\\perp$ là:',
        promptEn: 'Let $F = \\langle u_1, u_2 \\rangle$ be a subspace of Euclidean space $V$. A necessary and sufficient condition for $y \\in F^\\perp$ is:',
        choices: [
          { key: 'A', content: '$(y, u_1) = 0$ và $(y, u_2) = 0$.', contentEn: '$(y, u_1) = 0$ and $(y, u_2) = 0$.' },
          { key: 'B', content: '$y = \\alpha u_1 + \\beta u_2$ với $\\alpha, \\beta \\neq 0$.', contentEn: '$y = \\alpha u_1 + \\beta u_2$ with $\\alpha, \\beta \\neq 0$.' },
          { key: 'C', content: '$(y, u_1) + (y, u_2) = 0$.' },
          { key: 'D', content: '$\\|y\\| = \\|u_1\\| + \\|u_2\\|$.' },
        ],
        correctKey: 'A',
        explanation:
          'Theo tính song tuyến tính, $y$ vuông góc với mọi tổ hợp tuyến tính $\\alpha u_1 + \\beta u_2 \\in F$ khi và chỉ khi $(y, u_1) = 0$ và $(y, u_2) = 0$.',
        explanationEn:
          'By linearity of the inner product, $y \\perp F$ iff $(y, u_1) = 0$ and $(y, u_2) = 0$.',
      },
      {
        id: 'eu-q6',
        prompt: 'Cho không gian con $F = \\langle u = (1, 1, 0) \\rangle$ trong $\\mathbb{R}^3$ với tích vô hướng chính tắc. Véc tơ nào sau đây thuộc $F^\\perp$?',
        promptEn: 'Let $F = \\langle (1, 1, 0) \\rangle$ in $\\mathbb{R}^3$ with the standard dot product. Which vector belongs to $F^\\perp$?',
        choices: [
          { key: 'A', content: '$(1, 1, 5)$.' },
          { key: 'B', content: '$(2, -2, 7)$.' },
          { key: 'C', content: '$(1, 0, -1)$.' },
          { key: 'D', content: '$(0, 1, 1)$.' },
        ],
        correctKey: 'B',
        explanation:
          'Thử tích vô hướng với $u = (1, 1, 0)$: $(2, -2, 7) \\cdot (1, 1, 0) = 2 - 2 + 0 = 0$. Vậy $(2, -2, 7) \\in F^\\perp$.',
        explanationEn:
          'Computing the dot product with $(1, 1, 0)$: $(2, -2, 7)\\cdot(1, 1, 0) = 2 - 2 + 0 = 0$.',
      },
      {
        id: 'eu-q7',
        prompt: 'Trong không gian Euclid $\\mathbb{R}^4$, cho không gian con $F = \\langle (1, -2, 0, 3) \\rangle$. Số chiều của phần bù vuông góc $F^\\perp$ bằng bao nhiêu?',
        promptEn: 'In the Euclidean space $\\mathbb{R}^4$, let $F = \\langle (1, -2, 0, 3) \\rangle$. What is $\\dim(F^\\perp)$?',
        choices: [
          { key: 'A', content: '$1$.' },
          { key: 'B', content: '$2$.' },
          { key: 'C', content: '$3$.' },
          { key: 'D', content: '$4$.' },
        ],
        correctKey: 'C',
        explanation:
          'Vì $F$ được sinh bởi $1$ véc tơ khác $0$ nên $\\dim(F) = 1$. Do đó $\\dim(F^\\perp) = \\dim \\mathbb{R}^4 - \\dim(F) = 4 - 1 = 3$.',
        explanationEn:
          'Since $F$ is spanned by one nonzero vector, $\\dim(F) = 1$, so $\\dim(F^\\perp) = 4 - 1 = 3$.',
      },
      {
        id: 'eu-q8',
        prompt: 'Bất đẳng thức Cauchy–Schwarz trong không gian Euclid khẳng định với mọi $u, v \\in V$:',
        promptEn: 'The Cauchy–Schwarz inequality states that for all $u, v$ in a Euclidean space:',
        choices: [
          { key: 'A', content: '$|(u, v)| \\le \\|u\\| \\cdot \\|v\\|$.' },
          { key: 'B', content: '$|(u, v)| \\ge \\|u\\| \\cdot \\|v\\|$.' },
          { key: 'C', content: '$\\|u + v\\| \\ge \\|u\\| + \\|v\\|$.' },
          { key: 'D', content: '$(u, v)^2 = \\|u\\|^2 + \\|v\\|^2$.' },
        ],
        correctKey: 'A',
        explanation:
          'Bất đẳng thức Cauchy–Schwarz: $|(u, v)| \\le \\|u\\|\\|v\\|$, đẳng thức xảy ra khi và chỉ khi $u, v$ phụ thuộc tuyến tính.',
        explanationEn:
          'Cauchy–Schwarz: $|(u, v)| \\le \\|u\\|\\|v\\|$, with equality iff $u$ and $v$ are linearly dependent.',
      },
      {
        id: 'eu-q9',
        prompt: 'Cho tập $S = \\{u_1, u_2, \\dots, u_k\\}$ gồm các véc tơ KHÁC $0$ đôi một trực giao ($u_i \\perp u_j,\\; \\forall i \\neq j$). Khẳng định nào chắc chắn đúng?',
        promptEn: 'Let $S = \\{u_1, \\dots, u_k\\}$ be pairwise orthogonal NONZERO vectors. Which statement is always true?',
        choices: [
          { key: 'A', content: '$S$ phụ thuộc tuyến tính.', contentEn: '$S$ is linearly dependent.' },
          { key: 'B', content: '$S$ độc lập tuyến tính.', contentEn: '$S$ is linearly independent.' },
          { key: 'C', content: '$S$ luôn sinh toàn bộ không gian $V$.', contentEn: '$S$ always spans $V$.' },
          { key: 'D', content: '$\\|u_1 + u_2\\| = \\|u_1\\| + \\|u_2\\|$.' },
        ],
        correctKey: 'B',
        explanation:
          'Nếu $\\sum c_i u_i = 0$, lấy tích vô hướng hai vế với $u_j$ được $c_j \\|u_j\\|^2 = 0 \\Rightarrow c_j = 0$ (vì $u_j \\neq 0$). Vậy mọi họ trực giao các véc tơ khác $0$ luôn ĐLTT.',
        explanationEn:
          'Taking the inner product of $\\sum c_i u_i = 0$ with $u_j$ yields $c_j \\|u_j\\|^2 = 0 \\Rightarrow c_j = 0$, proving linear independence.',
      },
      {
        id: 'eu-q10',
        prompt: 'Nếu $u \\perp v$ trong không gian Euclid, định lý Pythagore cho biết:',
        promptEn: 'If $u \\perp v$ in a Euclidean space, the Pythagorean theorem gives:',
        choices: [
          { key: 'A', content: '$\\|u + v\\| = \\|u\\| + \\|v\\|$.' },
          { key: 'B', content: '$\\|u + v\\|^2 = \\|u\\|^2 + \\|v\\|^2$.' },
          { key: 'C', content: '$\\|u - v\\|^2 = \\|u\\|^2 - \\|v\\|^2$.' },
          { key: 'D', content: '$(u, v) = 1$.' },
        ],
        correctKey: 'B',
        explanation:
          'Do $(u, v) = 0$ nên $\\|u \\pm v\\|^2 = \\|u\\|^2 \\pm 2(u, v) + \\|v\\|^2 = \\|u\\|^2 + \\|v\\|^2$.',
        explanationEn:
          'With $(u, v) = 0$, $\\|u + v\\|^2 = \\|u\\|^2 + 2(u, v) + \\|v\\|^2 = \\|u\\|^2 + \\|v\\|^2$.',
      },
      {
        id: 'eu-q11',
        prompt: 'Trong không gian Euclid $V$, khoảng cách $d(u, v)$ giữa hai véc tơ và góc $\\theta$ giữa hai véc tơ khác $0$ được xác định bởi:',
        promptEn: 'In a Euclidean space $V$, the distance $d(u, v)$ and angle $\\theta$ between two nonzero vectors $u, v$ are defined by:',
        choices: [
          { key: 'A', content: '$d(u, v) = |(u, v)|,\\quad \\cos\\theta = \\frac{\\|u - v\\|}{\\|u\\|\\|v\\|}$.' },
          { key: 'B', content: '$d(u, v) = \\|u - v\\|,\\quad \\cos\\theta = \\frac{(u, v)}{\\|u\\|\\|v\\|}$.' },
          { key: 'C', content: '$d(u, v) = \\|u\\| + \\|v\\|,\\quad \\cos\\theta = (u, v)$.' },
          { key: 'D', content: '$d(u, v) = \\|u + v\\|,\\quad \\cos\\theta = \\frac{(u, v)}{\\|u - v\\|}$.' },
        ],
        correctKey: 'B',
        explanation:
          'Khoảng cách giữa hai véc tơ là độ dài hiệu $\\|u - v\\| = \\sqrt{(u - v, u - v)}$, và $\\cos\\theta = \\frac{(u, v)}{\\|u\\|\\|v\\|}$ ($0 \\le \\theta \\le \\pi$).',
        explanationEn:
          'Distance is $\\|u - v\\|$ and $\\cos\\theta = \\frac{(u, v)}{\\|u\\|\\|v\\|}$ with $0 \\le \\theta \\le \\pi$.',
      },
      {
        id: 'eu-q12',
        prompt: 'Trong không gian Euclid hữu hạn chiều $V$, nếu $F$ là một không gian con thì khẳng định nào ĐÚNG?',
        promptEn: 'In a finite-dimensional Euclidean space $V$, for any subspace $F$, which identity holds?',
        choices: [
          { key: 'A', content: '$V = F \\oplus F^\\perp$ và $(F^\\perp)^\\perp = F$.', contentEn: '$V = F \\oplus F^\\perp$ and $(F^\\perp)^\\perp = F$.' },
          { key: 'B', content: '$F \\cap F^\\perp = F$.' },
          { key: 'C', content: '$\\dim F = \\dim F^\\perp$ luôn đúng.', contentEn: '$\\dim F = \\dim F^\\perp$ always holds.' },
          { key: 'D', content: '$F \\cup F^\\perp = V$.' },
        ],
        correctKey: 'A',
        explanation:
          'Mọi véc tơ $z \\in V$ phân tích duy nhất thành $\\operatorname{proj}_F(z) + (z - \\operatorname{proj}_F(z)) \\in F \\oplus F^\\perp$ (và $F \\cap F^\\perp = \\{0\\}$ vì $x \\in F \\cap F^\\perp \\Rightarrow (x, x) = 0 \\Rightarrow x = 0$).',
        explanationEn:
          'Every $z \\in V$ decomposes uniquely as $\\operatorname{proj}_F(z) + (z - \\operatorname{proj}_F(z)) \\in F \\oplus F^\\perp$, and $(F^\\perp)^\\perp = F$.',
      },
      {
        id: 'eu-q13',
        prompt: 'Trong $\\mathbb{R}^2$ với tích vô hướng chính tắc, hai véc tơ $u, v$ thỏa mãn $\\|u + v\\| = \\|u - v\\|$. Kết luận nào đúng?',
        promptEn: 'In a Euclidean space, if $\\|u + v\\| = \\|u - v\\|$, what must hold?',
        choices: [
          { key: 'A', content: '$u = v$.' },
          { key: 'B', content: '$u \\perp v$.' },
          { key: 'C', content: '$\\|u\\| = \\|v\\|$.' },
          { key: 'D', content: '$u + v = 0$.' },
        ],
        correctKey: 'B',
        explanation:
          'Bình phương hai vế: $\\|u\\|^2 + 2(u, v) + \\|v\\|^2 = \\|u\\|^2 - 2(u, v) + \\|v\\|^2 \\iff 4(u, v) = 0 \\iff u \\perp v$.',
        explanationEn:
          'Squaring both sides cancels $\\|u\\|^2 + \\|v\\|^2$ and gives $4(u, v) = 0 \\iff u \\perp v$.',
      },
      {
        id: 'eu-q14',
        prompt: 'Biểu thức $(x, y) = 2x_1 y_1 + 4x_1 y_2 + 4x_2 y_1 + 5x_2 y_2$ trên $\\mathbb{R}^2$ có phải là tích vô hướng không? Vì sao?',
        promptEn: 'Is $(x, y) = 2x_1 y_1 + 4x_1 y_2 + 4x_2 y_1 + 5x_2 y_2$ an inner product on $\\mathbb{R}^2$? Why?',
        choices: [
          { key: 'A', content: 'Có, vì $M$ đối xứng và mọi hệ số đều dương.', contentEn: 'Yes, because $M$ is symmetric with positive entries.' },
          { key: 'B', content: 'Không, vì định thức con chính $\\Delta_2 = 2\\cdot 5 - 4^2 = -6 < 0$.', contentEn: 'No, because $\\Delta_2 = 2\\cdot 5 - 4^2 = -6 < 0$.' },
          { key: 'C', content: 'Không, vì không đối xứng.', contentEn: 'No, because it is not symmetric.' },
          { key: 'D', content: 'Có, vì $\\Delta_1 = 2 > 0$.', contentEn: 'Yes, because $\\Delta_1 = 2 > 0$.' },
        ],
        correctKey: 'B',
        explanation:
          'Dù mọi hệ số đều dương và $M = \\begin{bmatrix} 2 & 4 \\\\ 4 & 5 \\end{bmatrix}$ đối xứng, định thức con chính cấp $2$ bằng $10 - 16 = -6 < 0$ (vi phạm tiêu chuẩn Sylvester). Chẳng hạn với $x = (2, -1) \\neq 0$ ta có $(x, x) = 8 - 16 + 5 = -3 < 0$.',
        explanationEn:
          'Despite positive coefficients, $\\Delta_2 = 10 - 16 = -6 < 0$, failing Sylvester’s criterion (e.g., at $x=(2,-1)$, $(x,x)=-3<0$).',
      },
      {
        id: 'eu-q15',
        prompt: 'Cho $\\triangle OAB$ trong $\\mathbb{R}^n$ với tích vô hướng $(\\cdot, \\cdot)$. Diện tích $S_{\\triangle OAB}$ được tính theo công thức nào sau đây?',
        promptEn: 'For triangle $OAB$ in a Euclidean space, its area $S_{\\triangle OAB}$ equals:',
        choices: [
          { key: 'A', content: '$\\frac{1}{2}\\sqrt{\\|OA\\|^2 \\|OB\\|^2 - (OA, OB)^2}$.' },
          { key: 'B', content: '$\\frac{1}{2}(OA, OB)$.' },
          { key: 'C', content: '$\\sqrt{\\|OA\\|^2 + \\|OB\\|^2}$.' },
          { key: 'D', content: '$\\frac{1}{2}\\|OA\\|\\|OB\\|\\cos\\widehat{AOB}$.' },
        ],
        correctKey: 'A',
        explanation:
          'Từ $S = \\frac{1}{2}\\|OA\\|\\|OB\\|\\sin\\alpha$ và $\\sin^2\\alpha = 1 - \\cos^2\\alpha = 1 - \\frac{(OA, OB)^2}{\\|OA\\|^2\\|OB\\|^2}$, suy ra $S = \\frac{1}{2}\\sqrt{\\|OA\\|^2\\|OB\\|^2 - (OA, OB)^2}$.',
        explanationEn:
          'Using $S = \\frac{1}{2}\\|OA\\|\\|OB\\|\\sin\\alpha$ and $\\sin^2\\alpha = 1 - \\cos^2\\alpha$ gives $\\frac{1}{2}\\sqrt{\\|OA\\|^2\\|OB\\|^2 - (OA, OB)^2}$.',
      },
    ],
  },
  {
    id: 'linear-map',
    slideRef: 'Chủ đề 9 · Henly Course',
    slideRefEn: 'Topic 9 · Henly Course',
    title: 'Ánh xạ tuyến tính & Phép biến đổi hình học',
    titleEn: 'Linear Transformations & Geometric Operators',
    subtitle:
      'Ma trận chính tắc, ma trận theo cơ sở $E$, đổi cơ sở đồng dạng, nhân $\\ker(f)$, ảnh $\\operatorname{Im}(f)$ và phép hợp $f \\circ g$.',
    subtitleEn:
      'Standard matrices, matrix in basis $E$, similarity transformation, kernel $\\ker(f)$, image $\\operatorname{Im}(f)$, and composition $f \\circ g$.',
    cards: [
      {
        id: 'lm-card-1',
        kind: 'concept',
        title: 'Nhận biết AXTT & Ma trận chính tắc',
        titleEn: 'Identifying Linear Maps & Standard Matrices',
        body: 'Ánh xạ $f: V \\to W$ tuyến tính khi $f(\\alpha u + \\beta v) = \\alpha f(u) + \\beta f(v)$, suy ra bắt buộc $f(0) = 0$. Với $f: \\mathbb{R}^n \\to \\mathbb{R}^m$, mỗi thành phần ảnh phải là đa thức thuần nhất bậc $1$ của $x_1, \\dots, x_n$. Ma trận chính tắc $A$ có cỡ $m \\times n$, viết bằng cách xếp hệ số từng thành phần làm HÀNG.',
        bodyEn:
          '$f: V \\to W$ is linear iff $f(\\alpha u + \\beta v) = \\alpha f(u) + \\beta f(v)$ (hence $f(0)=0$). Its $m \\times n$ standard matrix $A$ places coefficients of component $i$ in row $i$ (or $f(e_j)$ in column $j$).',
        formula:
          '$$\\text{Nếu biết ảnh trên cơ sở } E: \\quad A = f(E) E^{-1} \\quad (\\text{xếp } E \\text{ và } f(E) \\text{ thành CỘT})$$',
        formulaEn:
          '$$\\text{Given images on basis } E: \\quad A = f(E) E^{-1} \\quad (\\text{columns } E \\text{ and } f(E))$$',
      },
      {
        id: 'lm-card-2',
        kind: 'trap',
        title: 'Ma trận $A_E$ theo cơ sở $E$ — Bẫy nhân thẳng với $x$',
        titleEn: 'Matrix $A_E$ in Basis $E$ — Do NOT Multiply $A_E$ by Standard $x$',
        body: 'Ma trận của $f: V \\to V$ trong cơ sở $E$ liên hệ với ma trận chính tắc $A$ qua phép đồng dạng $A_E = E^{-1} A E$ (với $E$ là ma trận cột).',
        bodyEn:
          'The matrix $A_E$ of $f: V \\to V$ in basis $E$ satisfies $A_E = E^{-1} A E$ (with basis vectors as columns of $E$).',
        formula:
          '$$[f(x)]_E = A_E [x]_E, \\qquad A = E A_E E^{-1}, \\qquad A_{E, F} = F^{-1} A E$$',
        trapNote:
          'Khi đề cho ma trận $A_E$ trong cơ sở $E$ và hỏi $f(x)$ với $x$ ở tọa độ chính tắc, TUYỆT ĐỐI KHÔNG lấy $A_E x$! Phải thực hiện 3 bước: (1) tìm $[x]_E = E^{-1} x$; (2) tính $[f(x)]_E = A_E [x]_E$; (3) đổi về chính tắc $f(x) = E [f(x)]_E$.',
        trapNoteEn:
          'Never multiply standard coordinates $x$ directly by $A_E$! Always do: (1) $[x]_E = E^{-1} x$, (2) $[f(x)]_E = A_E [x]_E$, (3) $f(x) = E [f(x)]_E$.',
      },
      {
        id: 'lm-card-3',
        kind: 'formula',
        title: 'Hạt nhân $\\ker(f)$, Ảnh $\\operatorname{Im}(f)$ & Định lý số chiều',
        titleEn: 'Kernel $\\ker(f)$, Image $\\operatorname{Im}(f)$ & Rank–Nullity Theorem',
        body: '$\\ker(f) = \\{x \\in V \\mid f(x) = 0\\}$ chính là không gian nghiệm của hệ $Ax = 0$. $\\operatorname{Im}(f)$ là không gian sinh bởi các CỘT của ma trận $A$ (xếp cột thành hàng đưa về bậc thang để tìm cơ sở).',
        bodyEn:
          '$\\ker(f)$ is the null space of $Ax=0$, and $\\operatorname{Im}(f)$ is the column space of $A$.',
        formula:
          '$$\\dim \\ker(f) + \\dim \\operatorname{Im}(f) = \\dim V \\quad (\\text{số chiều không gian NGUỒN})$$',
        formulaEn:
          '$$\\dim \\ker(f) + \\dim \\operatorname{Im}(f) = \\dim V \\quad (\\text{dimension of DOMAIN})$$',
      },
      {
        id: 'lm-card-4',
        kind: 'formula',
        title: 'Phép biến hình trên $(Oxy)$ & Ánh xạ hợp $f \\circ g$',
        titleEn: '2D Transformations in $(Oxy)$ & Composition $f \\circ g$',
        body: 'Với phép hợp: "thực hiện $g$ trước, rồi đến $f$" ứng với $f(g(x)) = (A_f \\cdot A_g) x$ (viết từ phải sang trái). Phép chiếu hoặc đối xứng qua đường thẳng $\\Delta$ trên $(Oxy)$ tìm nhanh bằng $A = f(E)E^{-1}$ với $E$ gồm véc tơ chỉ phương $u$ ($f(u) = u$) và véc tơ pháp tuyến $n$ ($f(n) = 0$ nếu chiếu, $= -n$ nếu đối xứng).',
        bodyEn:
          'Applying $g$ then $f$ is $(f \\circ g)(x) = (A_f \\cdot A_g)x$. Projections and reflections across a 2D line are fast via $A = f(E)E^{-1}$ using a direction vector ($f(u)=u$) and normal vector ($f(n)=0$ for projection, $f(n)=-n$ for reflection).',
        formula:
          '$$R_\\alpha = \\begin{bmatrix} \\cos\\alpha & -\\sin\\alpha \\\\ \\sin\\alpha & \\cos\\alpha \\end{bmatrix}, \\qquad S_k = \\begin{bmatrix} 1 & k \\\\ 0 & 1 \\end{bmatrix}, \\qquad A_{f \\circ g} = A_f \\cdot A_g$$',
        trapNote:
          'Theo giảm tải HK261: KHÔNG thi các phép biến hình trong không gian 3 chiều $Oxyz$ và KHÔNG thi tìm cơ sở của $\\ker(f),\\; \\operatorname{Im}(f)$ (chỉ thi tìm $\\dim\\ker(f),\\; \\dim\\operatorname{Im}(f)$).',
        trapNoteEn:
          'Per HK261 reductions: 3D transformations in $Oxyz$ and finding bases of $\\ker(f)$ or $\\operatorname{Im}(f)$ are NOT tested (only dimensions $\\dim\\ker(f),\\; \\dim\\operatorname{Im}(f)$).',
      },
    ],
    quizzes: [
      {
        id: 'lm-q1',
        prompt: 'Ánh xạ $f: \\mathbb{R}^2 \\to \\mathbb{R}^2$ nào sau đây là ánh xạ tuyến tính?',
        promptEn: 'Which map $f: \\mathbb{R}^2 \\to \\mathbb{R}^2$ is a linear transformation?',
        choices: [
          { key: 'A', content: '$f(x_1, x_2) = (2x_1 + 1,\\; x_2)$.' },
          { key: 'B', content: '$f(x_1, x_2) = (x_1^2 - x_2,\\; x_1)$.' },
          { key: 'C', content: '$f(x_1, x_2) = (3x_1 - 5x_2,\\; 0)$.' },
          { key: 'D', content: '$f(x_1, x_2) = (|x_1|,\\; x_2)$.' },
        ],
        correctKey: 'C',
        explanation:
          'Đáp án C có hai thành phần đều là tổ hợp tuyến tính thuần nhất bậc $1$ của $x_1, x_2$. A có $f(0,0) = (1,0) \\neq 0$; B có $x_1^2$; D có $|x_1|$.',
        explanationEn:
          'Choice C consists solely of homogeneous degree-1 terms. A fails $f(0)=0$, B has $x_1^2$, and D has $|x_1|$.',
      },
      {
        id: 'lm-q2',
        prompt: 'Cho ánh xạ tuyến tính $f: \\mathbb{R}^4 \\to \\mathbb{R}^3$ có $\\dim \\ker(f) = 2$. Tính $\\dim \\operatorname{Im}(f)$.',
        promptEn: 'Let $f: \\mathbb{R}^4 \\to \\mathbb{R}^3$ be linear with $\\dim \\ker(f) = 2$. Find $\\dim \\operatorname{Im}(f)$.',
        choices: [
          { key: 'A', content: '$1$.' },
          { key: 'B', content: '$2$.' },
          { key: 'C', content: '$3$.' },
          { key: 'D', content: '$4$.' },
        ],
        correctKey: 'B',
        explanation:
          'Áp dụng định lý số chiều: $\\dim \\operatorname{Im}(f) = \\dim \\mathbb{R}^4 - \\dim \\ker(f) = 4 - 2 = 2$ (cẩn thận không dùng $\\dim \\mathbb{R}^3 = 3$!).',
        explanationEn:
          'By Rank–Nullity: $\\dim \\operatorname{Im}(f) = \\dim \\mathbb{R}^4 - \\dim \\ker(f) = 4 - 2 = 2$ (use the domain dimension $4$, not codomain $3$).',
      },
      {
        id: 'lm-q3',
        prompt: 'Cho $f: \\mathbb{R}^3 \\to \\mathbb{R}^2$ xác định bởi $f(x_1, x_2, x_3) = (2x_1 - x_3,\\; x_1 + 4x_2 + 5x_3)$. Ma trận chính tắc của $f$ có kích thước và nội dung là:',
        promptEn: 'For $f: \\mathbb{R}^3 \\to \\mathbb{R}^2$ defined by $f(x_1, x_2, x_3) = (2x_1 - x_3,\\; x_1 + 4x_2 + 5x_3)$, its standard matrix is:',
        choices: [
          { key: 'A', content: '$\\begin{bmatrix} 2 & 1 \\\\ 0 & 4 \\\\ -1 & 5 \\end{bmatrix}$.' },
          { key: 'B', content: '$\\begin{bmatrix} 2 & 0 & -1 \\\\ 1 & 4 & 5 \\end{bmatrix}$.' },
          { key: 'C', content: '$\\begin{bmatrix} 2 & -1 & 0 \\\\ 1 & 4 & 5 \\end{bmatrix}$.' },
          { key: 'D', content: '$\\begin{bmatrix} 2 & 0 & 1 \\\\ -1 & 4 & 5 \\end{bmatrix}$.' },
        ],
        correctKey: 'B',
        explanation:
          '$f: \\mathbb{R}^3 \\to \\mathbb{R}^2$ nên ma trận có kích thước $2 \\times 3$, hàng 1 lấy hệ số của thành phần 1 $(2, 0, -1)$, hàng 2 lấy hệ số của thành phần 2 $(1, 4, 5)$.',
        explanationEn:
          'Since $f: \\mathbb{R}^3 \\to \\mathbb{R}^2$, the matrix is $2 \\times 3$ with rows $(2, 0, -1)$ and $(1, 4, 5)$.',
      },
      {
        id: 'lm-q4',
        prompt: 'Cho $f, g: \\mathbb{R}^2 \\to \\mathbb{R}^2$ có ma trận chính tắc lần lượt là $A_f$ và $A_g$. Biến đổi thực hiện $f$ trước rồi mới thực hiện $g$ có ma trận là:',
        promptEn: 'Let $f, g: \\mathbb{R}^2 \\to \\mathbb{R}^2$ have standard matrices $A_f$ and $A_g$. Applying $f$ FIRST and $g$ SECOND has matrix:',
        choices: [
          { key: 'A', content: '$A_f \\cdot A_g$.' },
          { key: 'B', content: '$A_g \\cdot A_f$.' },
          { key: 'C', content: '$A_f + A_g$.' },
          { key: 'D', content: '$(A_f A_g)^{-1}$.' },
        ],
        correctKey: 'B',
        explanation:
          'Thực hiện $f$ trước rồi $g$ nghĩa là tính $g(f(x)) = (g \\circ f)(x)$, có ma trận chính tắc là $A_g \\cdot A_f$.',
        explanationEn:
          'Doing $f$ first then $g$ is $g(f(x)) = (g \\circ f)(x)$, whose matrix is $A_g \\cdot A_f$.',
      },
      {
        id: 'lm-q5',
        prompt: 'Cho ánh xạ tuyến tính $f: \\mathbb{R}^2 \\to \\mathbb{R}^2$ thỏa mãn $f(1, 0) = (2, -1)$ và $f(1, 1) = (5, 3)$. Tính $f(0, 1)$.',
        promptEn: 'Let $f: \\mathbb{R}^2 \\to \\mathbb{R}^2$ be linear with $f(1, 0) = (2, -1)$ and $f(1, 1) = (5, 3)$. Find $f(0, 1)$.',
        choices: [
          { key: 'A', content: '$(7, 2)$.' },
          { key: 'B', content: '$(3, 4)$.' },
          { key: 'C', content: '$(-3, -4)$.' },
          { key: 'D', content: '$(2, 3)$.' },
        ],
        correctKey: 'B',
        explanation:
          'Biểu diễn $(0, 1) = (1, 1) - (1, 0)$. Theo tính chất tuyến tính: $f(0, 1) = f(1, 1) - f(1, 0) = (5, 3) - (2, -1) = (3, 4)$.',
        explanationEn:
          'Since $(0, 1) = (1, 1) - (1, 0)$, linearity gives $f(0, 1) = (5, 3) - (2, -1) = (3, 4)$.',
      },
      {
        id: 'lm-q6',
        prompt: 'Trong $\\mathbb{R}^2$, phép đối xứng qua đường thẳng $\\Delta$ nhận véc tơ chỉ phương $u$ và véc tơ pháp tuyến $n$. Tính $f(u)$ và $f(n)$.',
        promptEn: 'In $\\mathbb{R}^2$, let $f$ be reflection across line $\\Delta$ with direction vector $u$ and normal vector $n$. Find $f(u)$ and $f(n)$.',
        choices: [
          { key: 'A', content: '$f(u) = u,\\; f(n) = 0$.' },
          { key: 'B', content: '$f(u) = u,\\; f(n) = -n$.' },
          { key: 'C', content: '$f(u) = -u,\\; f(n) = n$.' },
          { key: 'D', content: '$f(u) = 0,\\; f(n) = -n$.' },
        ],
        correctKey: 'B',
        explanation:
          'Véc tơ nằm trên trục đối xứng $\\Delta$ được giữ nguyên ($f(u) = u$), còn véc tơ vuông góc với $\\Delta$ bị đổi hướng ($f(n) = -n$). (Nếu là phép chiếu vuông góc thì $f(n) = 0$).',
        explanationEn:
          'Vectors along the mirror $\\Delta$ stay fixed ($f(u)=u$), while normal vectors reverse ($f(n)=-n$). (Projection sends $n$ to $0$).',
      },
      {
        id: 'lm-q7',
        prompt: 'Cho $A_E$ là ma trận của toán tử tuyến tính $f: \\mathbb{R}^n \\to \\mathbb{R}^n$ trong cơ sở $E$ (xếp cột thành ma trận $E$). Hệ thức liên hệ với ma trận chính tắc $A$ là:',
        promptEn: 'Let $A_E$ be the matrix of $f: \\mathbb{R}^n \\to \\mathbb{R}^n$ in basis $E$ (with basis columns in $E$). How does $A_E$ relate to standard matrix $A$?',
        choices: [
          { key: 'A', content: '$A_E = E A E^{-1}$.' },
          { key: 'B', content: '$A_E = E^{-1} A E$.' },
          { key: 'C', content: '$A = E^{-1} A_E E$.' },
          { key: 'D', content: '$A_E = A E$.' },
        ],
        correctKey: 'B',
        explanation:
          'Từ $[f(x)]_E = A_E [x]_E \\iff E^{-1} A x = A_E E^{-1} x \\iff E^{-1} A E = A_E$ (và suy ra $A = E A_E E^{-1}$).',
        explanationEn:
          'From $E^{-1}Ax = A_E E^{-1}x$ for all $x$, we get $A_E = E^{-1} A E$ (and $A = E A_E E^{-1}$).',
      },
      {
        id: 'lm-q8',
        prompt: 'Ánh xạ tuyến tính $f: V \\to W$ là một ĐƠN ÁNH khi và chỉ khi:',
        promptEn: 'A linear transformation $f: V \\to W$ is INJECTIVE (one-to-one) if and only if:',
        choices: [
          { key: 'A', content: '$\\ker(f) = \\{0\\}$.' },
          { key: 'B', content: '$\\operatorname{Im}(f) = \\{0\\}$.' },
          { key: 'C', content: '$\\dim \\ker(f) = 1$.' },
          { key: 'D', content: '$\\dim V > \\dim W$.' },
        ],
        correctKey: 'A',
        explanation:
          '$f(u) = f(v) \\iff f(u - v) = 0 \\iff u - v \\in \\ker(f)$. Vậy $f$ đơn ánh khi và chỉ khi $\\ker(f) = \\{0\\}$.',
        explanationEn:
          '$f(u)=f(v) \\iff f(u-v)=0 \\iff u-v \\in \\ker(f)$, so injectivity is equivalent to $\\ker(f) = \\{0\\}$.',
      },
      {
        id: 'lm-q9',
        prompt: 'Cho ánh xạ tuyến tính $f: \\mathbb{R}^3 \\to \\mathbb{R}^5$. Khẳng định nào sau đây ĐÚNG?',
        promptEn: 'Consider any linear map $f: \\mathbb{R}^3 \\to \\mathbb{R}^5$. Which statement MUST be true?',
        choices: [
          { key: 'A', content: '$f$ không thể là toàn ánh (onto).', contentEn: '$f$ cannot be surjective.' },
          { key: 'B', content: '$f$ luôn là đơn ánh.', contentEn: '$f$ is always injective.' },
          { key: 'C', content: '$\\dim \\operatorname{Im}(f) = 5$.' },
          { key: 'D', content: '$f$ luôn có ánh xạ ngược.', contentEn: '$f$ is always invertible.' },
        ],
        correctKey: 'A',
        explanation:
          'Vì $\\dim \\operatorname{Im}(f) \\le \\dim \\mathbb{R}^3 = 3 < 5 = \\dim \\mathbb{R}^5$, ảnh không bao giờ phủ kín được $\\mathbb{R}^5$, nên $f$ không thể toàn ánh.',
        explanationEn:
          'By Rank–Nullity, $\\dim \\operatorname{Im}(f) \\le 3 < 5$, so $f$ can never cover all of $\\mathbb{R}^5$ (not surjective).',
      },
      {
        id: 'lm-q10',
        prompt: 'Trong $\\mathbb{R}^2$, phép trượt theo phương $Ox$ với tỉ số $k$ ($g(x, y) = (x + ky, y)$) có ma trận chính tắc là:',
        promptEn: 'In $\\mathbb{R}^2$, a shear along $Ox$ with factor $k$, $g(x, y) = (x + ky, y)$, has standard matrix:',
        choices: [
          { key: 'A', content: '$\\begin{bmatrix} 1 & 0 \\\\ k & 1 \\end{bmatrix}$.' },
          { key: 'B', content: '$\\begin{bmatrix} 1 & k \\\\ 0 & 1 \\end{bmatrix}$.' },
          { key: 'C', content: '$\\begin{bmatrix} k & 1 \\\\ 0 & 1 \\end{bmatrix}$.' },
          { key: 'D', content: '$\\begin{bmatrix} 1 & k \\\\ k & 1 \\end{bmatrix}$.' },
        ],
        correctKey: 'B',
        explanation:
          'Thành phần 1 là $1\\cdot x + k\\cdot y$ (hàng 1: $[1, k]$), thành phần 2 là $0\\cdot x + 1\\cdot y$ (hàng 2: $[0, 1]$).',
        explanationEn:
          'Row 1 comes from $x + ky$ ($[1, k]$) and row 2 from $y$ ($[0, 1]$).',
      },
      {
        id: 'lm-q11',
        prompt: 'Cho $f: \\mathbb{R}^2 \\to \\mathbb{R}^2$ có ma trận chính tắc $A$. Cột thứ $j$ của $A$ chính là gì?',
        promptEn: 'For a linear map $f: \\mathbb{R}^2 \\to \\mathbb{R}^2$ with standard matrix $A$, what is the $j$-th column of $A$?',
        choices: [
          { key: 'A', content: 'Véc tơ ảnh $f(e_j)$ với $e_j$ là véc tơ cơ sở chính tắc thứ $j$.', contentEn: 'The image vector $f(e_j)$ of the $j$-th standard basis vector.' },
          { key: 'B', content: 'Một véc tơ nằm trong $\\ker(f)$.', contentEn: 'A vector in $\\ker(f)$.' },
          { key: 'C', content: 'Nghiệm của hệ $Ax = e_j$.', contentEn: 'A solution to $Ax = e_j$.' },
          { key: 'D', content: 'Véc tơ pháp tuyến của $\\operatorname{Im}(f)$.', contentEn: 'A normal vector to $\\operatorname{Im}(f)$.' },
        ],
        correctKey: 'A',
        explanation:
          'Theo định nghĩa ma trận chính tắc, $A e_j$ chính là cột $j$ của $A$, nên cột $j$ của $A$ là $f(e_j)$.',
        explanationEn:
          'Because $A e_j$ extracts the $j$-th column of $A$, the $j$-th column equals $f(e_j)$.',
      },
      {
        id: 'lm-q12',
        prompt: 'Cho $f: V \\to W$ và $g: U \\to V$ là các ánh xạ tuyến tính. Bao hàm thức nào luôn đúng?',
        promptEn: 'Let $g: U \\to V$ and $f: V \\to W$ be linear maps. Which inclusion ALWAYS holds?',
        choices: [
          { key: 'A', content: '$\\ker(g) \\subseteq \\ker(f \\circ g)$.' },
          { key: 'B', content: '$\\ker(f \\circ g) \\subseteq \\ker(g)$.' },
          { key: 'C', content: '$\\operatorname{Im}(f) \\subseteq \\operatorname{Im}(f \\circ g)$.' },
          { key: 'D', content: '$\\operatorname{Im}(f \\circ g) = \\operatorname{Im}(g)$.' },
        ],
        correctKey: 'A',
        explanation:
          'Nếu $u \\in \\ker(g)$ thì $g(u) = 0$, suy ra $(f \\circ g)(u) = f(g(u)) = f(0) = 0$, tức $u \\in \\ker(f \\circ g)$. Ngược lại $\\operatorname{Im}(f \\circ g) \\subseteq \\operatorname{Im}(f)$.',
        explanationEn:
          'If $g(u)=0$, then $f(g(u))=f(0)=0$, so $\\ker(g) \\subseteq \\ker(f \\circ g)$ (and $\\operatorname{Im}(f\\circ g) \\subseteq \\operatorname{Im}(f)$).',
      },
      {
        id: 'lm-q13',
        prompt: 'Trong $\\mathbb{R}^2$, phép chiếu vuông góc $p$ lên đường thẳng $\\Delta$ qua gốc $O$ và phép đối xứng $s$ qua $\\Delta$ có định thức ma trận chính tắc lần lượt là:',
        promptEn: 'In $\\mathbb{R}^2$, what are the determinants of an orthogonal projection $p$ onto a line $\\Delta$ and reflection $s$ across $\\Delta$?',
        choices: [
          { key: 'A', content: '$\\det(A_p) = 1,\\; \\det(A_s) = 1$.' },
          { key: 'B', content: '$\\det(A_p) = 0,\\; \\det(A_s) = -1$.' },
          { key: 'C', content: '$\\det(A_p) = 0,\\; \\det(A_s) = 1$.' },
          { key: 'D', content: '$\\det(A_p) = -1,\\; \\det(A_s) = 0$.' },
        ],
        correctKey: 'B',
        explanation:
          'Trong cơ sở $\\{u, n\\}$ ($u \\in \\Delta, n \\perp \\Delta$), $A_p$ đồng dạng với $\\operatorname{diag}(1, 0) \\Rightarrow \\det = 0$, còn $A_s$ đồng dạng với $\\operatorname{diag}(1, -1) \\Rightarrow \\det = -1$.',
        explanationEn:
          'In basis $\\{u, n\\}$, projection has matrix $\\operatorname{diag}(1, 0)$ ($\\det = 0$) and reflection has $\\operatorname{diag}(1, -1)$ ($\\det = -1$).',
      },
      {
        id: 'lm-q14',
        prompt: 'Cho ánh xạ tuyến tính $f: \\mathbb{R}^n \\to \\mathbb{R}^m$ có ma trận $A_E$ từ cơ sở $E$ (của $\\mathbb{R}^n$) sang cơ sở $F$ (của $\\mathbb{R}^m$). Biết ma trận chính tắc là $A$, ta có:',
        promptEn: 'For a linear map $f: \\mathbb{R}^n \\to \\mathbb{R}^m$ with standard matrix $A$, its matrix $A_{E, F}$ relative to bases $E$ (domain) and $F$ (codomain) is:',
        choices: [
          { key: 'A', content: '$A_{E, F} = E^{-1} A F$.' },
          { key: 'B', content: '$A_{E, F} = F^{-1} A E$.' },
          { key: 'C', content: '$A_{E, F} = F A E^{-1}$.' },
          { key: 'D', content: '$A_{E, F} = E A F^{-1}$.' },
        ],
        correctKey: 'B',
        explanation:
          'Với $[x] = E[x]_E$ và $[f(x)]_F = F^{-1}[f(x)] = F^{-1} A E [x]_E$, do đó $A_{E, F} = F^{-1} A E$.',
        explanationEn:
          'Since $[f(x)]_F = F^{-1} A x = F^{-1} A E [x]_E$, we obtain $A_{E, F} = F^{-1} A E$.',
      },
      {
        id: 'lm-q15',
        prompt: 'Cho toán tử tuyến tính $f: \\mathbb{R}^n \\to \\mathbb{R}^n$ có $\\operatorname{Im}(f) = \\mathbb{R}^n$ (toàn ánh). Khẳng định nào sau đây ĐÚNG?',
        promptEn: 'For a linear operator $f: \\mathbb{R}^n \\to \\mathbb{R}^n$, if $f$ is surjective ($\\operatorname{Im}(f) = \\mathbb{R}^n$), which holds?',
        choices: [
          { key: 'A', content: '$f$ đồng thời là đơn ánh và là song ánh ($\\det A \\neq 0$).', contentEn: '$f$ is also injective and bijective ($\\det A \\neq 0$).' },
          { key: 'B', content: '$\\dim \\ker(f) \\ge 1$.' },
          { key: 'C', content: '$f$ chưa chắc đơn ánh.', contentEn: '$f$ may not be injective.' },
          { key: 'D', content: '$A$ không khả nghịch.', contentEn: '$A$ is not invertible.' },
        ],
        correctKey: 'A',
        explanation:
          'Khi không gian nguồn và đích cùng số chiều $n < \\infty$, $\\dim \\ker(f) = n - \\dim \\operatorname{Im}(f) = n - n = 0$, nên toàn ánh $\\iff$ đơn ánh $\\iff$ song ánh ($\\det A \\neq 0$).',
        explanationEn:
          'For a linear map between equal finite dimensions $n$, $\\dim\\ker(f) = n - n = 0$, so surjective $\\iff$ injective $\\iff$ invertible.',
      },
    ],
  },
  {
    id: 'eigen-diag',
    slideRef: 'Chủ đề 10 · Henly Course',
    slideRefEn: 'Topic 10 · Henly Course',
    title: 'Trị riêng, Véc tơ riêng & Chéo hóa ma trận',
    titleEn: 'Eigenvalues, Eigenvectors & Diagonalization',
    subtitle:
      'Đa thức đặc trưng, tính nhanh theo vết $\\operatorname{tr}(A)$ và $\\det(A)$, trị riêng của $f(A)$, đồng dạng và điều kiện chéo hóa.',
    subtitleEn:
      'Characteristic polynomials, trace & determinant shortcuts, $f(A)$ eigenvalues, similarity, and diagonalizability.',
    cards: [
      {
        id: 'ed-card-1',
        kind: 'formula',
        title: 'Đa thức đặc trưng & Mẹo nhẩm nhanh Trị riêng',
        titleEn: 'Characteristic Polynomial & Trace/Determinant Shortcuts',
        body: '$\\lambda$ là trị riêng của $A$ $\\iff \\det(A - \\lambda I) = 0$. Véc tơ $x \\neq 0$ là véc tơ riêng ứng với $\\lambda$ $\\iff Ax = \\lambda x \\iff x \\in \\operatorname{Null}(A - \\lambda I) \\setminus \\{0\\}$.',
        bodyEn:
          '$\\lambda$ is an eigenvalue of $A$ iff $\\det(A - \\lambda I) = 0$; $x \\neq 0$ is an eigenvector iff $Ax = \\lambda x$.',
        formula:
          '$$\\text{Cấp 2: } \\lambda^2 - \\operatorname{tr}(A)\\lambda + \\det(A) = 0; \\qquad \\sum_{i=1}^n \\lambda_i = \\operatorname{tr}(A), \\quad \\prod_{i=1}^n \\lambda_i = \\det(A)$$',
        formulaEn:
          '$$\\text{Order 2: } \\lambda^2 - \\operatorname{tr}(A)\\lambda + \\det(A) = 0; \\qquad \\sum_{i=1}^n \\lambda_i = \\operatorname{tr}(A), \\quad \\prod_{i=1}^n \\lambda_i = \\det(A)$$',
        trapNote:
          'Ma trận tam giác trên, tam giác dưới hoặc ma trận đường chéo có trị riêng chính là các phần tử trên đường chéo chính. $A$ khả nghịch $\\iff \\lambda = 0$ KHÔNG là trị riêng.',
        trapNoteEn:
          'Eigenvalues of triangular or diagonal matrices are simply their diagonal entries. $A$ is invertible iff $0$ is NOT an eigenvalue.',
      },
      {
        id: 'ed-card-2',
        kind: 'trap',
        title: 'Bẫy Véc tơ riêng: Véc tơ $0$ và Tổ hợp $mX + nY$',
        titleEn: 'Eigenvector Traps: Zero Vector & Combinations $mX + nY$',
        body: 'Hai bẫy lý thuyết xuất hiện dày đặc trong đề Bách Khoa:',
        bodyEn: 'Two recurring conceptual traps in HCMUT exams:',
        formula:
          '$$Ax = \\lambda x \\;\\mathbf{(x \\neq 0)}; \\qquad A^k x = \\lambda^k x; \\qquad f(A) x = f(\\lambda) x; \\qquad A^{-1} x = \\frac{1}{\\lambda} x$$',
        trapNote:
          '1) Véc tơ $0$ KHÔNG BAO GIỜ là véc tơ riêng, nên $\\alpha X$ chỉ là VTR khi $\\alpha \\neq 0$. 2) Nếu $X, Y$ là hai VTR ứng với $\\lambda_1, \\lambda_2$, thì $mX + nY \\neq 0$ là VTR khi và chỉ khi $\\lambda_1 = \\lambda_2$ (hoặc $m=0$ / $n=0$).',
        trapNoteEn:
          '(1) The zero vector is NEVER an eigenvector, so $\\alpha X$ requires $\\alpha \\neq 0$. (2) $mX + nY \\neq 0$ ($m,n \\neq 0$) is an eigenvector iff $X$ and $Y$ share the SAME eigenvalue $\\lambda_1 = \\lambda_2$.',
      },
      {
        id: 'ed-card-3',
        kind: 'concept',
        title: 'Hai ma trận đồng dạng ($B = P^{-1} A P$)',
        titleEn: 'Similar Matrices ($B = P^{-1} A P$)',
        body: 'Nếu tồn tại $P$ khả nghịch sao cho $B = P^{-1} A P$, ta nói $A$ đồng dạng với $B$. Hai ma trận đồng dạng có CÙNG: định thức, vết, hạng, đa thức đặc trưng, tập trị riêng và cùng tính chất chéo hóa được.',
        bodyEn:
          'If $B = P^{-1} A P$ for invertible $P$, then $A$ and $B$ share the same determinant, trace, rank, characteristic polynomial, eigenvalues, and diagonalizability.',
        trapNote:
          'Hai ma trận đồng dạng KHÔNG nhất thiết có cùng tập véc tơ riêng! Ngược lại, hai ma trận có cùng đa thức đặc trưng cũng CHƯA CHẮC đồng dạng (ví dụ $\\begin{bmatrix} 2 & 0 \\\\ 0 & 2 \\end{bmatrix}$ và $\\begin{bmatrix} 2 & 1 \\\\ 0 & 2 \\end{bmatrix}$).',
        trapNoteEn:
          'Similar matrices do NOT necessarily share the same eigenvectors ($v \\leftrightarrow Pv$). Also, having the same characteristic polynomial does NOT guarantee similarity.',
      },
      {
        id: 'ed-card-4',
        kind: 'formula',
        title: 'Điều kiện chéo hóa: Bội hình học = Bội đại số',
        titleEn: 'Diagonalizability: Geometric = Algebraic Multiplicity',
        body: 'Ma trận vuông $A$ cấp $n$ chéo hóa được ($A = P D P^{-1}$) khi và chỉ khi có đủ $n$ véc tơ riêng độc lập tuyến tính (xếp thành các CỘT của $P$, còn $D = \\operatorname{diag}(\\lambda_1, \\dots, \\lambda_n)$ theo đúng thứ tự cột).',
        bodyEn:
          '$A \\in M_n$ is diagonalizable ($A = P D P^{-1}$) iff it has $n$ linearly independent eigenvectors (placed as columns of $P$, matching diagonal order in $D$).',
        formula:
          '$$1 \\le \\text{BHH}(\\lambda) = n - \\operatorname{rank}(A - \\lambda I) \\le \\text{BĐS}(\\lambda); \\qquad A \\text{ chéo hóa được} \\iff \\text{BHH}(\\lambda_i) = \\text{BĐS}(\\lambda_i)\\; \\forall i$$',
        formulaEn:
          '$$1 \\le \\text{Geo}(\\lambda) = n - \\operatorname{rank}(A - \\lambda I) \\le \\text{Alg}(\\lambda); \\qquad A \\text{ diagonalizable} \\iff \\text{Geo}(\\lambda_i) = \\text{Alg}(\\lambda_i)\\; \\forall i$$',
        trapNote:
          'Nếu $A$ cấp $n$ có $n$ trị riêng thực phân biệt thì chắc chắn chéo hóa được. Nếu có trị riêng bội $\\ge 2$ thì PHẢI kiểm tra $\\operatorname{rank}(A - \\lambda I) = n - \\text{BĐS}(\\lambda)$.',
        trapNoteEn:
          'Distinct real eigenvalues ($n$ of them) guarantee diagonalizability. Any repeated eigenvalue requires checking $\\operatorname{rank}(A - \\lambda I) = n - \\text{Alg}(\\lambda)$.',
      },
    ],
    quizzes: [
      {
        id: 'ed-q1',
        prompt: 'Cho ma trận $A = \\begin{bmatrix} 5 & 2 \\\\ 3 & 4 \\end{bmatrix}$. Tổng và tích các trị riêng của $A$ lần lượt là:',
        promptEn: 'Let $A = \\begin{bmatrix} 5 & 2 \\\\ 3 & 4 \\end{bmatrix}$. What are the sum and product of its eigenvalues?',
        choices: [
          { key: 'A', content: '$9$ và $14$.', contentEn: '$9$ and $14$.' },
          { key: 'B', content: '$9$ và $20$.', contentEn: '$9$ and $20$.' },
          { key: 'C', content: '$-9$ và $14$.', contentEn: '$-9$ and $14$.' },
          { key: 'D', content: '$14$ và $9$.', contentEn: '$14$ and $9$.' },
        ],
        correctKey: 'A',
        explanation:
          'Tổng các trị riêng bằng $\\operatorname{tr}(A) = 5 + 4 = 9$; tích các trị riêng bằng $\\det(A) = 5\\cdot 4 - 2\\cdot 3 = 14$.',
        explanationEn:
          'Sum equals $\\operatorname{tr}(A) = 5 + 4 = 9$; product equals $\\det(A) = 20 - 6 = 14$.',
      },
      {
        id: 'ed-q2',
        prompt: 'Cho $X$ và $Y$ là hai véc tơ riêng của ma trận $A$ lần lượt ứng với hai trị riêng phân biệt $\\lambda_1 = 2$ và $\\lambda_2 = -3$. Véc tơ nào sau đây cũng là véc tơ riêng của $A$?',
        promptEn: 'Let $X$ and $Y$ be eigenvectors of $A$ with distinct eigenvalues $\\lambda_1 = 2$ and $\\lambda_2 = -3$. Which vector is also an eigenvector of $A$?',
        choices: [
          { key: 'A', content: '$X + Y$.' },
          { key: 'B', content: '$2X - 3Y$.' },
          { key: 'C', content: '$-5X$.' },
          { key: 'D', content: '$0 \\cdot X$.' },
        ],
        correctKey: 'C',
        explanation:
          'Vì $-5 \\neq 0$ nên $A(-5X) = 2(-5X)$, là véc tơ riêng ứng với $\\lambda_1 = 2$. $X+Y$ và $2X-3Y$ là tổ hợp của 2 trị riêng khác nhau nên không là VTR; $0 \\cdot X = 0$ không phải VTR.',
        explanationEn:
          '$-5X \\neq 0$ satisfies $A(-5X) = 2(-5X)$. Combinations of eigenvectors from distinct eigenvalues are not eigenvectors, and $0$ is never an eigenvector.',
      },
      {
        id: 'ed-q3',
        prompt: 'Ma trận vuông $A$ cấp $3$ có đa thức đặc trưng $(\\lambda - 1)(\\lambda - 2)^2 = 0$. Điều kiện cần và đủ để $A$ chéo hóa được là:',
        promptEn: 'A $3 \\times 3$ matrix $A$ has characteristic equation $(\\lambda - 1)(\\lambda - 2)^2 = 0$. What is the necessary and sufficient condition for $A$ to be diagonalizable?',
        choices: [
          { key: 'A', content: '$\\operatorname{rank}(A - 2I) = 2$.' },
          { key: 'B', content: '$\\operatorname{rank}(A - 2I) = 1$.' },
          { key: 'C', content: '$\\operatorname{rank}(A - I) = 1$.' },
          { key: 'D', content: '$\\det(A) \\neq 0$.' },
        ],
        correctKey: 'B',
        explanation:
          'Trị riêng $\\lambda = 2$ có bội đại số bằng $2$. Để $A$ chéo hóa được cần bội hình học $3 - \\operatorname{rank}(A - 2I) = 2 \\iff \\operatorname{rank}(A - 2I) = 1$.',
        explanationEn:
          '$\\lambda = 2$ has algebraic multiplicity $2$, so diagonalizability requires geometric multiplicity $3 - \\operatorname{rank}(A - 2I) = 2 \\iff \\operatorname{rank}(A - 2I) = 1$.',
      },
      {
        id: 'ed-q4',
        prompt: 'Cho $A$ khả nghịch có trị riêng $\\lambda = -2$ ứng với véc tơ riêng $v$. Khẳng định nào ĐÚNG về ma trận $B = A^2 - 3A^{-1}$?',
        promptEn: 'Let invertible $A$ have eigenvalue $\\lambda = -2$ with eigenvector $v$. Which statement about $B = A^2 - 3A^{-1}$ is TRUE?',
        choices: [
          { key: 'A', content: '$B$ có trị riêng $4 + \\frac{3}{2} = \\frac{11}{2}$ ứng với VTR $v$.', contentEn: '$B$ has eigenvalue $\\frac{11}{2}$ with eigenvector $v$.' },
          { key: 'B', content: '$B$ có trị riêng $4 - 6 = -2$ ứng với VTR $v$.', contentEn: '$B$ has eigenvalue $-2$ with eigenvector $v$.' },
          { key: 'C', content: '$B$ có trị riêng $\\frac{5}{2}$ ứng với VTR $v$.', contentEn: '$B$ has eigenvalue $\\frac{5}{2}$ with eigenvector $v$.' },
          { key: 'D', content: 'Không đủ dữ kiện xác định.', contentEn: 'Insufficient information.' },
        ],
        correctKey: 'A',
        explanation:
          'Ta có $A^2 v = (-2)^2 v = 4v$ và $A^{-1} v = -\\frac{1}{2} v$, nên $(A^2 - 3A^{-1})v = \\left(4 - 3\\left(-\\frac{1}{2}\\right)\\right)v = \\frac{11}{2}v$.',
        explanationEn:
          '$A^2 v = 4v$ and $A^{-1} v = -\\frac{1}{2}v$, so $(A^2 - 3A^{-1})v = (4 + \\frac{3}{2})v = \\frac{11}{2}v$.',
      },
      {
        id: 'ed-q5',
        prompt: 'Nếu $B = P^{-1} A P$ (với $P$ khả nghịch), hai ma trận $A$ và $B$ KHÔNG nhất thiết có cùng tính chất nào sau đây?',
        promptEn: 'If $B = P^{-1} A P$ ($P$ invertible), which property do $A$ and $B$ NOT necessarily share?',
        choices: [
          { key: 'A', content: 'Đa thức đặc trưng và vết ma trận.', contentEn: 'Characteristic polynomial and trace.' },
          { key: 'B', content: 'Định thức và hạng ma trận.', contentEn: 'Determinant and rank.' },
          { key: 'C', content: 'Các véc tơ riêng ứng với cùng một trị riêng.', contentEn: 'Eigenvectors for the same eigenvalue.' },
          { key: 'D', content: 'Tính chất chéo hóa được.', contentEn: 'Diagonalizability.' },
        ],
        correctKey: 'C',
        explanation:
          'Nếu $v$ là VTR của $B$ thì $Pv$ mới là VTR của $A$. Hai ma trận đồng dạng có cùng trị riêng, đa thức đặc trưng, $\\det$, $\\operatorname{tr}$, $\\operatorname{rank}$, nhưng véc tơ riêng thay đổi theo $P$.',
        explanationEn:
          'If $v$ is an eigenvector of $B$, then $Pv$ is an eigenvector of $A$. Similar matrices preserve eigenvalues, trace, $\\det$, rank, and characteristic polynomial, not eigenvectors.',
      },
      {
        id: 'ed-q6',
        prompt: 'Cho $A = \\begin{bmatrix} 2 & 1 \\\\ 0 & 2 \\end{bmatrix}$. Khẳng định nào sau đây đúng?',
        promptEn: 'Consider $A = \\begin{bmatrix} 2 & 1 \\\\ 0 & 2 \\end{bmatrix}$. Which statement is true?',
        choices: [
          { key: 'A', content: '$A$ có 2 trị riêng phân biệt và chéo hóa được.', contentEn: '$A$ has 2 distinct eigenvalues and is diagonalizable.' },
          { key: 'B', content: '$A$ có trị riêng kép $\\lambda = 2$ và chéo hóa được.', contentEn: '$A$ has repeated eigenvalue $\\lambda = 2$ and is diagonalizable.' },
          { key: 'C', content: '$A$ có trị riêng kép $\\lambda = 2$ và không chéo hóa được.', contentEn: '$A$ has repeated eigenvalue $\\lambda = 2$ and is not diagonalizable.' },
          { key: 'D', content: '$A$ không có trị riêng thực.', contentEn: '$A$ has no real eigenvalues.' },
        ],
        correctKey: 'C',
        explanation:
          'Đa thức đặc trưng $(\\lambda - 2)^2 = 0$, nhưng $A - 2I = \\begin{bmatrix} 0 & 1 \\\\ 0 & 0 \\end{bmatrix}$ có hạng $1$, nên bội hình học $2 - 1 = 1 < 2$. Do đó $A$ không chéo hóa được.',
        explanationEn:
          '$(\\lambda - 2)^2 = 0$, yet $\\operatorname{rank}(A - 2I) = 1$, giving geometric multiplicity $1 < 2$. Hence $A$ is not diagonalizable.',
      },
      {
        id: 'ed-q7',
        prompt: 'Biết $A = P D P^{-1}$ với $D = \\operatorname{diag}(1, -2)$. Tính $A^4$.',
        promptEn: 'Given $A = P D P^{-1}$ with $D = \\operatorname{diag}(1, -2)$, compute $A^4$.',
        choices: [
          { key: 'A', content: '$P \\operatorname{diag}(1, 16) P^{-1}$.' },
          { key: 'B', content: '$P^{-1} \\operatorname{diag}(1, 16) P$.' },
          { key: 'C', content: '$P \\operatorname{diag}(1, -16) P^{-1}$.' },
          { key: 'D', content: '$\\operatorname{diag}(1, 16)$.' },
        ],
        correctKey: 'A',
        explanation:
          '$A^4 = (P D P^{-1})^4 = P D^4 P^{-1} = P \\operatorname{diag}(1^4, (-2)^4) P^{-1} = P \\operatorname{diag}(1, 16) P^{-1}$.',
        explanationEn:
          '$A^4 = P D^4 P^{-1} = P \\operatorname{diag}(1, 16) P^{-1}$.',
      },
      {
        id: 'ed-q8',
        prompt: 'Ma trận vuông $A$ không khả nghịch ($\\det(A) = 0$) khi và chỉ khi:',
        promptEn: 'A square matrix $A$ is singular ($\\det(A) = 0$) if and only if:',
        choices: [
          { key: 'A', content: '$\\lambda = 1$ là trị riêng của $A$.', contentEn: '$\\lambda = 1$ is an eigenvalue of $A$.' },
          { key: 'B', content: '$\\lambda = 0$ là một trị riêng của $A$.', contentEn: '$\\lambda = 0$ is an eigenvalue of $A$.' },
          { key: 'C', content: '$\\operatorname{tr}(A) = 0$.' },
          { key: 'D', content: '$A$ không có trị riêng thực.', contentEn: '$A$ has no real eigenvalues.' },
        ],
        correctKey: 'B',
        explanation:
          '$\\lambda = 0$ là trị riêng $\\iff \\det(A - 0\\cdot I) = \\det(A) = 0 \\iff A$ không khả nghịch.',
        explanationEn:
          '$0$ is an eigenvalue $\\iff \\det(A - 0\\cdot I) = \\det(A) = 0 \\iff A$ is singular.',
      },
      {
        id: 'ed-q9',
        prompt: 'So sánh tập trị riêng của ma trận vuông $A$ và ma trận chuyển vị $A^T$:',
        promptEn: 'Compare the eigenvalues of a square matrix $A$ and its transpose $A^T$:',
        choices: [
          { key: 'A', content: '$A$ và $A^T$ luôn có cùng đa thức đặc trưng và cùng tập trị riêng.', contentEn: '$A$ and $A^T$ always share the same characteristic polynomial and eigenvalues.' },
          { key: 'B', content: 'Trị riêng của $A^T$ bằng nghịch đảo trị riêng của $A$.', contentEn: 'Eigenvalues of $A^T$ are reciprocals of those of $A$.' },
          { key: 'C', content: '$A$ và $A^T$ luôn có cùng các véc tơ riêng.', contentEn: '$A$ and $A^T$ always share the same eigenvectors.' },
          { key: 'D', content: 'Chỉ giống nhau khi $A$ đối xứng.', contentEn: 'Only equal when $A$ is symmetric.' },
        ],
        correctKey: 'A',
        explanation:
          '$\\det(A^T - \\lambda I) = \\det((A - \\lambda I)^T) = \\det(A - \\lambda I)$, nên $A^T$ và $A$ có cùng đa thức đặc trưng và trị riêng (nhưng véc tơ riêng có thể khác nhau).',
        explanationEn:
          '$\\det(A^T - \\lambda I) = \\det((A - \\lambda I)^T) = \\det(A - \\lambda I)$, so eigenvalues coincide (though eigenvectors may differ).',
      },
      {
        id: 'ed-q10',
        prompt: 'Cho $v_1, v_2, \\dots, v_k$ là các véc tơ riêng của $A$ tương ứng với $k$ trị riêng ĐÔI MỘT PHÂN BIỆT $\\lambda_1, \\dots, \\lambda_k$. Khẳng định nào chắc chắn đúng?',
        promptEn: 'Let $v_1, \\dots, v_k$ be eigenvectors of $A$ corresponding to DISTINCT eigenvalues $\\lambda_1, \\dots, \\lambda_k$. Which statement always holds?',
        choices: [
          { key: 'A', content: '$\\{v_1, \\dots, v_k\\}$ luôn trực giao.', contentEn: '$\\{v_1, \\dots, v_k\\}$ is always orthogonal.' },
          { key: 'B', content: '$\\{v_1, \\dots, v_k\\}$ luôn độc lập tuyến tính.', contentEn: '$\\{v_1, \\dots, v_k\\}$ is always linearly independent.' },
          { key: 'C', content: '$v_1 + v_2$ cũng là véc tơ riêng.', contentEn: '$v_1 + v_2$ is also an eigenvector.' },
          { key: 'D', content: '$k = n$ bắt buộc.', contentEn: '$k = n$ is mandatory.' },
        ],
        correctKey: 'B',
        explanation:
          'Các véc tơ riêng ứng với các trị riêng đôi một phân biệt luôn độc lập tuyến tính. (Chúng chỉ chắc chắn trực giao khi $A$ đối xứng thực).',
        explanationEn:
          'Eigenvectors for distinct eigenvalues are always linearly independent (orthogonality is guaranteed only when $A$ is real symmetric).',
      },
      {
        id: 'ed-q11',
        prompt: 'Mối liên hệ tổng quát giữa bội hình học $\\text{BHH}(\\lambda)$ và bội đại số $\\text{BĐS}(\\lambda)$ của một trị riêng bất kỳ là:',
        promptEn: 'What is the universal inequality between geometric multiplicity $\\text{Geo}(\\lambda)$ and algebraic multiplicity $\\text{Alg}(\\lambda)$?',
        choices: [
          { key: 'A', content: '$\\text{BĐS}(\\lambda) \\le \\text{BHH}(\\lambda)$.' },
          { key: 'B', content: '$1 \\le \\text{BHH}(\\lambda) \\le \\text{BĐS}(\\lambda)$.' },
          { key: 'C', content: '$0 \\le \\text{BHH}(\\lambda) < \\text{BĐS}(\\lambda)$.' },
          { key: 'D', content: 'Luôn bằng nhau với mọi ma trận.', contentEn: 'Always equal for all matrices.' },
        ],
        correctKey: 'B',
        explanation:
          'Mỗi trị riêng đều có ít nhất $1$ véc tơ riêng ($\\text{BHH} \\ge 1$) và số chiều không gian riêng không thể vượt quá bội nghiệm của đa thức đặc trưng ($\\text{BHH} \\le \\text{BĐS}$).',
        explanationEn:
          'Every eigenvalue has at least one eigenvector ($\\text{Geo} \\ge 1$) and never exceeds its algebraic multiplicity ($\\text{Geo} \\le \\text{Alg}$).',
      },
      {
        id: 'ed-q12',
        prompt: 'Cho ma trận vuông $A$ có véc tơ riêng $v \\neq 0$ ứng với trị riêng $\\lambda = 3$. Tính $p(A) v$ với đa thức $p(x) = x^2 - 2x + 5$.',
        promptEn: 'Let square matrix $A$ have eigenvector $v \\neq 0$ for $\\lambda = 3$. Compute $p(A) v$ where $p(x) = x^2 - 2x + 5$.',
        choices: [
          { key: 'A', content: '$3v$.' },
          { key: 'B', content: '$5v$.' },
          { key: 'C', content: '$11v$.' },
          { key: 'D', content: '$8v$.' },
        ],
        correctKey: 'D',
        explanation:
          'Vì $Av = \\lambda v$ nên $A^2 v = \\lambda^2 v$ và $(A^2 - 2A + 5I)v = (3^2 - 2\\cdot 3 + 5)v = (9 - 6 + 5)v = 8v$.',
        explanationEn:
          'Since $Av = 3v$ and $A^2 v = 9v$, $(A^2 - 2A + 5I)v = (9 - 6 + 5)v = 8v$.',
      },
      {
        id: 'ed-q13',
        prompt: 'Nếu $A$ cấp $n$ có $A = P D P^{-1}$ với mọi trị riêng $\\lambda_i \\neq 0$, công thức đúng của $A^{-1}$ là:',
        promptEn: 'If $A = P D P^{-1}$ with all eigenvalues nonzero, which formula gives $A^{-1}$?',
        choices: [
          { key: 'A', content: '$P^{-1} D^{-1} P$.' },
          { key: 'B', content: '$P D^{-1} P^{-1}$.' },
          { key: 'C', content: '$P^{-1} D P$.' },
          { key: 'D', content: '$D^{-1}$.' },
        ],
        correctKey: 'B',
        explanation:
          'Đảo ngược thứ tự nghịch đảo của tích $3$ ma trận: $(P D P^{-1})^{-1} = (P^{-1})^{-1} D^{-1} P^{-1} = P D^{-1} P^{-1}$.',
        explanationEn:
          'Reversing the inverse order of three factors gives $(P D P^{-1})^{-1} = P D^{-1} P^{-1}$.',
      },
      {
        id: 'ed-q14',
        prompt: 'Hai ma trận $\\begin{bmatrix} 3 & 0 \\\\ 0 & 3 \\end{bmatrix}$ và $\\begin{bmatrix} 3 & 1 \\\\ 0 & 3 \\end{bmatrix}$ có đặc điểm nào sau đây?',
        promptEn: 'What is true about $\\begin{bmatrix} 3 & 0 \\\\ 0 & 3 \\end{bmatrix}$ and $\\begin{bmatrix} 3 & 1 \\\\ 0 & 3 \\end{bmatrix}$?',
        choices: [
          { key: 'A', content: 'Đồng dạng với nhau vì cùng đa thức đặc trưng.', contentEn: 'Similar because they share the same characteristic polynomial.' },
          { key: 'B', content: 'Cùng đa thức đặc trưng $(\\lambda - 3)^2$ nhưng KHÔNG đồng dạng với nhau.', contentEn: 'Share $(\\lambda - 3)^2$ but are NOT similar.' },
          { key: 'C', content: 'Cả hai đều không chéo hóa được.', contentEn: 'Neither is diagonalizable.' },
          { key: 'D', content: 'Khác định thức và khác vết.', contentEn: 'Different determinants and traces.' },
        ],
        correctKey: 'B',
        explanation:
          'Ma trận thứ nhất chéo hóa được (hạng $A - 3I = 0$), ma trận thứ hai không chéo hóa được (hạng $B - 3I = 1$). Vì tính chéo hóa được là bất biến đồng dạng nên hai ma trận này KHÔNG đồng dạng.',
        explanationEn:
          'Both have characteristic polynomial $(\\lambda - 3)^2$, yet $3I$ is diagonalizable while the second is not; hence they cannot be similar.',
      },
      {
        id: 'ed-q15',
        prompt: 'Cho $A$ vuông cấp $3$ có tổng các phần tử trên mỗi hàng đều bằng $5$. Trị riêng chắc chắn có của $A$ và véc tơ riêng tương ứng là:',
        promptEn: 'Suppose every row of a $3 \\times 3$ matrix $A$ sums to $5$. What eigenvalue and eigenvector are guaranteed?',
        choices: [
          { key: 'A', content: '$\\lambda = 5$ ứng với $v = (1, 1, 1)^T$.', contentEn: '$\\lambda = 5$ with $v = (1, 1, 1)^T$.' },
          { key: 'B', content: '$\\lambda = 15$ ứng với $v = (1, 1, 1)^T$.', contentEn: '$\\lambda = 15$ with $v = (1, 1, 1)^T$.' },
          { key: 'C', content: '$\\lambda = 5$ ứng với $v = (1, 0, -1)^T$.', contentEn: '$\\lambda = 5$ with $v = (1, 0, -1)^T$.' },
          { key: 'D', content: 'Không kết luận được.', contentEn: 'Cannot be determined.' },
        ],
        correctKey: 'A',
        explanation:
          'Khi nhân $A$ với $v = (1, 1, 1)^T$, mỗi thành phần của $Av$ bằng tổng các phần tử trên hàng tương ứng của $A$, tức $Av = (5, 5, 5)^T = 5v$.',
        explanationEn:
          'Multiplying $A$ by $(1, 1, 1)^T$ sums each row of $A$, giving $Av = (5, 5, 5)^T = 5v$.',
      },
    ],
  },
];
