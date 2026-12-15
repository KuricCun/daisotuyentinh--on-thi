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
    title: 'Không gian Euclid, Bù vuông góc & Bình phương cực tiểu',
    titleEn: 'Euclidean Space, Orthogonal Complement & Least Squares',
    subtitle:
      '25 bài tập Chủ đề 8: tích vô hướng tổng quát, chuẩn, khoảng cách, trực giao, cơ sở F^⊥, hình chiếu và bình phương cực tiểu.',
    subtitleEn:
      '25 exercises from Topic 8: general inner products, norms, distances, orthogonality, F^⊥ bases, projections, and least squares.',
    exercises: EUCLIDEAN_EXERCISES,
  },
  {
    id: 'linear-map',
    title: 'Ánh xạ tuyến tính & Phép biến hình',
    titleEn: 'Linear Maps & Geometric Transformations',
    subtitle:
      '35 bài tập Chủ đề 9: nhận biết ánh xạ tuyến tính, tìm ma trận A_E, Ker(f), Im(f), không gian bất biến và phép biến hình.',
    subtitleEn:
      '35 exercises from Topic 9: linearity checks, matrix representations A_E, Ker(f), Im(f), invariant subspaces, and transforms.',
    exercises: LINEAR_MAP_EXERCISES,
  },
  {
    id: 'eigen-diag',
    title: 'Trị riêng, Véc tơ riêng & Chéo hóa',
    titleEn: 'Eigenvalues, Eigenvectors & Diagonalization',
    subtitle:
      '30 bài tập Chủ đề 10: tính trị riêng, tìm tham số & VTR, chéo hóa P^{-1}AP, bội hình học, lũy thừa A^k và Markov dài hạn.',
    subtitleEn:
      '30 exercises from Topic 10: eigenvalues, parametric eigenvectors, diagonalization, geometric multiplicity, matrix powers, and Markov limits.',
    exercises: EIGEN_DIAG_EXERCISES,
  },
];
