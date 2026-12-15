import type { ComputationChapter } from '../../types/theory';
import { MATRIX_SYSTEM_EXERCISES } from './ch_matrix_system';
import { APPLICATIONS_EXERCISES } from './ch_applications';
import { VECTOR_SUBSPACE_EXERCISES } from './ch_vector_subspace';
import { EUCLIDEAN_EXERCISES } from './ch_euclidean';
import { LINEAR_MAP_EXERCISES } from './ch_linear_map';
import { EIGEN_DIAG_EXERCISES } from './ch_eigen_diag';

export const COMPUTATION_CHAPTERS: ComputationChapter[] = [
  {
    id: 'matrix-system',
    title: 'Ma trận, Định thức & Hệ phương trình tuyến tính',
    titleEn: 'Matrices, Determinants & Linear Systems',
    subtitle:
      '100 bài tập từ Chủ đề 2–4: phép toán & hạng ma trận, định thức tham số, ma trận khả nghịch & phụ hợp, giải hệ PTTT.',
    subtitleEn:
      '100 exercises from Topics 2–4: matrix operations & rank, parametric determinants, inverses & adjugates, and linear systems.',
    exercises: MATRIX_SYSTEM_EXERCISES,
  },
  {
    id: 'applications',
    title: 'Ứng dụng: Markov, Leslie, Mạch điện & Hệ PTTT',
    titleEn: 'Applications: Markov, Leslie, Circuits & Systems',
    subtitle:
      '40 bài toán thực tế Chủ đề 5: xích Markov nhiều bước & cân bằng, mô hình quần thể Leslie, mạch Kirchhoff và mô hình tuyến tính.',
    subtitleEn:
      '40 real-world problems from Topic 5: multi-step & steady-state Markov chains, Leslie models, Kirchhoff circuits, and linear models.',
    exercises: APPLICATIONS_EXERCISES,
  },
  {
    id: 'vector-subspace',
    title: 'Không gian véc tơ, Tọa độ & Không gian nghiệm',
    titleEn: 'Vector Spaces, Coordinates & Null Space',
    subtitle:
      '55 bài tập Chủ đề 6: tập sinh, độc lập tuyến tính, số chiều, tọa độ trong cơ sở E, chuyển cơ sở và lý thuyết không gian vector.',
    subtitleEn:
      '55 exercises from Topic 6: spanning sets, independence, dimension, basis coordinates, change of basis, and vector space theory.',
    exercises: VECTOR_SUBSPACE_EXERCISES,
  },
  {
    id: 'euclidean',
    title: 'Không gian Euclid & Phần bù vuông góc',
    titleEn: 'Euclidean Space & Orthogonal Complement',
    subtitle:
      '23 bài tập Chủ đề 8 chuẩn HK261: tích vô hướng tổng quát, chuẩn, khoảng cách, trực giao và bù vuông góc $F^\\perp$.',
    subtitleEn:
      '23 exercises from Topic 8 (HK261): general inner products, norms, distances, orthogonality, and orthogonal complements $F^\\perp$.',
    exercises: EUCLIDEAN_EXERCISES,
  },
  {
    id: 'linear-map',
    title: 'Ánh xạ tuyến tính & Phép biến hình 2D',
    titleEn: 'Linear Maps & 2D Transformations',
    subtitle:
      '28 bài tập Chủ đề 9 chuẩn HK261: nhận biết ánh xạ tuyến tính, tìm ảnh $f(x)$, ma trận $A_E$, số chiều $\\ker(f)$ & $\\operatorname{Im}(f)$ và phép biến hình $(Oxy)$.',
    subtitleEn:
      '28 exercises from Topic 9 (HK261): linearity checks, $f(x)$, matrix $A_E$, $\\dim\\ker(f)$ & $\\dim\\operatorname{Im}(f)$, and 2D transforms.',
    exercises: LINEAR_MAP_EXERCISES,
  },
  {
    id: 'eigen-diag',
    title: 'Trị riêng, Véc tơ riêng & Chéo hóa',
    titleEn: 'Eigenvalues, Eigenvectors & Diagonalization',
    subtitle:
      '23 bài tập Chủ đề 10 chuẩn HK261: trị riêng – VTR của ma trận vuông, chéo hóa $P^{-1} A P$, lũy thừa $A^k$, $A^{-1}$ và Markov dài hạn.',
    subtitleEn:
      '23 exercises from Topic 10 (HK261): matrix eigenvalues & eigenvectors, diagonalization $P^{-1} A P$, $A^k$, $A^{-1}$, and steady-state Markov.',
    exercises: EIGEN_DIAG_EXERCISES,
  },
];
