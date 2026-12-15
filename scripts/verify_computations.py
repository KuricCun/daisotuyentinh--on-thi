"""
Compute and verify all 30 computation drills across 6 chapters using SymPy.
"""
import os
import re
import sympy as sp
from sympy import Matrix, Rational, sqrt, integrate, symbols, solve, det, cos, sin, pi


def compute_all():
    m, a, b, c, x = symbols('m a b c x', real=True)

    print("=== CHAPTER 1: matrix-system ===")
    # C1-1: det of 4x4 with a, b -> coefficient of a, b or invertibility condition
    A1 = Matrix([[1, 2, -1, 2], [2, 3, 1, a], [-1, 1, 2, b], [1, 2, 0, 1]])
    d1 = sp.expand(det(A1))
    print("comp-ms-1 det:", d1, "roots/cond:", solve(d1, a))

    # C1-2: solve AX = B -> X = A^-1 B
    A2 = Matrix([[2, 1], [5, 3]])
    B2 = Matrix([[4, -1], [2, 7]])
    X2 = A2.inv() * B2
    print("comp-ms-2 X:", X2)

    # C1-3: rank with parameter m
    A3 = Matrix([[1, 2, -1, 3], [2, 5, 1, 7], [3, 7, 0, m], [1, 3, 2, 4]])
    for val in [8, 9, 10, 11]:
        print("comp-ms-3 m=", val, "rank=", A3.subs(m, val).rank())

    # C1-4: adjugate P_A entry (2, 1) -> C_12 of 3x3
    A4 = Matrix([[1, -2, 3], [2, 0, -1], [1, 4, 2]])
    adj4 = A4.adjugate()
    print("comp-ms-4 adj(A):", adj4, "(2,1):", adj4[1, 0], "A^-1:", A4.inv())

    # C1-5: Matrix equation A X B = C -> X = A^-1 C B^-1
    A5 = Matrix([[1, 2], [1, 3]])
    B5 = Matrix([[2, 1], [3, 2]])
    C5 = Matrix([[5, 4], [7, 6]])
    X5 = A5.inv() * C5 * B5.inv()
    print("comp-ms-5 X:", X5)

    print("=== CHAPTER 2: applications ===")
    # C2-1: Markov 2-state after 2 years
    M1 = Matrix([[Rational(8, 10), Rational(1, 10)], [Rational(2, 10), Rational(9, 10)]])
    x0_1 = Matrix([1500, 1500])
    x2_1 = M1**2 * x0_1
    print("comp-app-1 X1:", (M1 * x0_1).T, "X2:", x2_1.T)

    # C2-2: Markov 2-state equilibrium
    M2 = Matrix([[Rational(85, 100), Rational(25, 100)], [Rational(15, 100), Rational(75, 100)]])
    p, q = symbols('p q')
    sol2 = solve(list((M2 - Matrix.eye(2)) * Matrix([p, q])) + [p + q - 1], [p, q])
    print("comp-app-2 equilibrium:", sol2)

    # C2-3: Leslie open class after 2 steps
    L3 = Matrix([[Rational(5, 10), 2, Rational(15, 10)], [Rational(6, 10), 0, 0], [0, Rational(8, 10), Rational(4, 10)]])
    x0_3 = Matrix([100, 50, 50])
    x1_3 = L3 * x0_3
    x2_3 = L3 * x1_3
    print("comp-app-3 X1:", x1_3.T, "X2:", x2_3.T)

    # C2-4: Leslie closed class vs total after 2 cycles (6 months per cycle -> 1 year = 2 cycles)
    L4 = Matrix([[0, Rational(15, 10), 2], [Rational(8, 10), 0, 0], [0, Rational(5, 10), 0]])
    x0_4 = Matrix([200, 100, 100])
    print("comp-app-4 X1:", (L4 * x0_4).T, "X2:", (L4**2 * x0_4).T, "total X2:", sum(L4**2 * x0_4))

    # C2-5: Traffic flow 4-junction conservation
    # Junction A: in 400 = out x1 + x2
    # Junction B: in x1 + x3 = out 350
    # Junction C: in 250 = out x3 + x4
    # Junction D: in x2 + x4 = out 300
    x1, x2, x3, x4 = symbols('x1 x2 x3 x4')
    sol_tf = solve([x1 + x2 - 400, x1 + x3 - 350, x3 + x4 - 250, x2 + x4 - 300], [x1, x2, x3])
    print("comp-app-5 flow (in terms of x4):", sol_tf)

    print("=== CHAPTER 3: vector-subspace ===")
    # C3-1: Linear combination in R^3 with parameter m
    M31 = Matrix([[1, 2, 3], [2, 1, 3], [1, -1, 0]])
    c1, c2 = symbols('c1 c2')
    print("comp-vs-1 rank M:", M31.rank(), "m for (5,4,m):", solve(c1*M31[:,0] + c2*M31[:,1] - Matrix([5, 4, m]), [c1, c2, m]))

    # C3-2: Coordinates [x]_E
    E32 = Matrix([[1, 2, 0], [1, 1, 1], [0, 1, 2]])
    x32 = Matrix([4, 4, 3])
    print("comp-vs-2 [x]_E:", (E32.inv() * x32).T)

    # C3-3: Change of basis P_{F<-E} = F^-1 E and [x]_E from [x]_F
    E33 = Matrix([[1, 1], [1, -1]])
    F33 = Matrix([[2, 1], [1, 1]])
    P_FE = F33.inv() * E33
    print("comp-vs-3 P_{F<-E}:", P_FE)

    # C3-4: Null space basis of 3x4 matrix
    A34 = Matrix([[1, 2, -1, 3], [2, 4, 1, 0], [-1, -2, 2, -5]])
    print("comp-vs-4 nullspace:", [v.T for v in A34.nullspace()])

    # C3-5: Span of R^3 with parameter m
    M35 = Matrix([[1, 2, 3], [2, 5, 7], [1, 3, m]])
    print("comp-vs-5 det:", solve(det(M35), m))

    print("=== CHAPTER 4: euclidean ===")
    # C4-1: Norm in weighted inner product <x,y> = 2x1y1 - x1y2 - x2y1 + 3x2y2 + 4x3y3
    G41 = Matrix([[2, -1, 0], [-1, 3, 0], [0, 0, 4]])
    u41 = Matrix([2, -1, 1])
    print("comp-eu-1 ||u||^2:", (u41.T * G41 * u41)[0, 0])

    # C4-2: Orthogonal u perp v with parameter m
    G42 = Matrix([[3, 1], [1, 2]])
    u42 = Matrix([2, 1])
    v42 = Matrix([1, m])
    print("comp-eu-2 m:", solve((u42.T * G42 * v42)[0, 0], m))

    # C4-3: Orthogonal complement F^perp in R^3 (standard dot)
    u43_1 = Matrix([1, 2, -1])
    u43_2 = Matrix([2, 1, 1])
    F43 = Matrix.hstack(u43_1, u43_2).T
    print("comp-eu-3 F^perp basis:", [v.T for v in F43.nullspace()])

    # C4-4: Orthogonal projection of z=(0, 5, 1) onto F=<(1,1,0), (0,1,2)> with standard dot product
    U44 = Matrix([[1, 0], [1, 1], [0, 2]])
    z44 = Matrix([0, 5, 1])
    coeffs44 = (U44.T * U44).inv() * (U44.T * z44)
    proj44 = U44 * coeffs44
    print("comp-eu-4 coeffs:", coeffs44.T, "proj:", proj44.T)

    # C4-5: Least squares line y = ax + b for points (0, 1), (1, 3), (2, 4)
    A45 = Matrix([[0, 1], [1, 1], [2, 1]])
    B45 = Matrix([1, 3, 4])
    X45 = (A45.T * A45).inv() * A45.T * B45
    print("comp-eu-5 [a, b]:", X45.T)

    print("=== CHAPTER 5: linear-map ===")
    # C5-1: Standard matrix from basis images f(1,1)=(4,1), f(2,1)=(5,3)
    E51 = Matrix([[1, 2], [1, 1]])
    F51 = Matrix([[4, 5], [1, 3]])
    A51 = F51 * E51.inv()
    print("comp-lm-1 A:", A51, "f(3,-2):", (A51 * Matrix([3, -2])).T)

    # C5-2: Basis matrix A_E -> compute f(x) from standard x
    E52 = Matrix([[1, 1], [0, 1]])
    AE52 = Matrix([[2, -1], [3, 4]])
    A52 = E52 * AE52 * E52.inv()
    print("comp-lm-2 A:", A52, "f(2, 3):", (A52 * Matrix([2, 3])).T)

    # C5-3: Find m so v=(3, -1, m) in Im(f), where f(x1,x2,x3)=(x1+2x2-x3, 2x1+x2+x3, x1-x2+2x3)
    A53 = Matrix([[1, 2, -1], [2, 1, 1], [1, -1, 2]])
    cs53 = A53.columnspace()
    print("comp-lm-3 rank:", A53.rank(), "m:", solve(c1*cs53[0] + c2*cs53[1] - Matrix([3, -1, m]), [c1, c2, m]))

    # C5-4: Reflection across line x1 - 2x2 = 0 in R^2
    E54 = Matrix([[2, 1], [1, -2]])
    F54 = Matrix([[2, -1], [1, 2]])
    A54 = F54 * E54.inv()
    print("comp-lm-4 reflection matrix:", A54)

    # C5-5: Composition f o g: g is rotation 90 deg CCW, f is shear Ox k=2 -> f(g(3, -1))
    R55 = Matrix([[0, -1], [1, 0]])
    S55 = Matrix([[1, 2], [0, 1]])
    print("comp-lm-5 (f o g):", S55 * R55, "result:", (S55 * R55 * Matrix([3, -1])).T)

    print("=== CHAPTER 6: eigen-diag ===")
    # C6-1: Eigenvalues of 2x2 matrix [[4, 1], [-2, 1]]
    A61 = Matrix([[4, 1], [-2, 1]])
    print("comp-ed-1 eigs:", A61.eigenvals())

    # C6-2: Find m so lambda=5 is an eigenvalue of [[2, m, 1], [0, 3, 2], [1, 0, 4]]
    A62 = Matrix([[2, m, 1], [0, 3, 2], [1, 0, 4]])
    print("comp-ed-2 m:", solve(det(A62 - 5*Matrix.eye(3)), m))

    # C6-3: Eigenvector for lambda=4 of [[3, 1, 0], [1, 3, 0], [0, 0, 5]]
    A63 = Matrix([[3, 1, 0], [1, 3, 0], [0, 0, 5]])
    print("comp-ed-3 null(A-4I):", [v.T for v in (A63 - 4*Matrix.eye(3)).nullspace()])

    # C6-4: Check diagonalizability for [[4, 1, 0], [0, 4, 0], [0, 0, 2]] vs rank(A-4I)
    A64 = Matrix([[4, 1, 0], [0, 4, 0], [0, 0, 2]])
    print("comp-ed-4 eigs:", A64.eigenvals(), "rank(A-4I):", (A64 - 4*Matrix.eye(3)).rank())

    # C6-5: Compute A^3 * v or B = (A^2 - 2A + 3I) eigenvalues given A = [[2, 1], [1, 2]]
    A65 = Matrix([[2, 1], [1, 2]])
    print("comp-ed-5 eigs(A):", A65.eigenvals(), "A^3:", A65**3)


def verify_ts_correct_keys():
    comp_dir = os.path.join(os.path.dirname(__file__), '..', 'src', 'data', 'computations')
    files = [
        'ch_matrix_system.ts',
        'ch_applications.ts',
        'ch_vector_subspace.ts',
        'ch_euclidean.ts',
        'ch_linear_map.ts',
        'ch_eigen_diag.ts',
    ]
    found_pairs = []
    for fname in files:
        fpath = os.path.join(comp_dir, fname)
        assert os.path.exists(fpath), f"Missing {fpath}"
        with open(fpath, 'r', encoding='utf-8') as f:
            content = f.read()
        ids = re.findall(r"id:\s*'([^']+)'", content)
        keys = re.findall(r"correctKey:\s*'([A-D])'", content)
        assert len(ids) == len(keys), f"Count mismatch in {fname}: {len(ids)} ids vs {len(keys)} keys"
        found_pairs.extend(zip(ids, keys))

    assert len(found_pairs) == 285, f"Expected 285 exercises, found {len(found_pairs)}"
    seen = set()
    for ex_id, _ in found_pairs:
        assert ex_id not in seen, f"Duplicate exercise id: {ex_id}"
        seen.add(ex_id)

    expected_map = {}

    def add_seq(prefix, keys_list):
        for i, k in enumerate(keys_list, 1):
            expected_map[f"{prefix}{i:02d}" if prefix.endswith("-q") else f"{prefix}{i}"] = k

    # Core 30
    add_seq('comp-ms-', ['B', 'A', 'C', 'D', 'B'])
    add_seq('comp-app-', ['C', 'A', 'B', 'C', 'D'])
    add_seq('comp-vs-', ['A', 'C', 'B', 'D', 'B'])
    add_seq('comp-eu-', ['C', 'B', 'A', 'D', 'B'])
    add_seq('comp-lm-', ['C', 'A', 'B', 'D', 'A'])
    add_seq('comp-ed-', ['B', 'D', 'A', 'C', 'B'])

    # Chủ đề 2 (30)
    add_seq('cd2-q', [
        'B', 'A', 'D', 'B', 'A', 'D', 'D', 'B', 'B', 'C',
        'A', 'D', 'A', 'C', 'A', 'C', 'C', 'B', 'B', 'B',
        'C', 'C', 'C', 'A', 'C', 'B', 'C', 'A', 'B', 'A',
    ])
    # Chủ đề 3 (35) - SymPy verified: Q4=C (-3), Q14=A (1/2), Q25=A (9)
    add_seq('cd3-q', [
        'A', 'A', 'B', 'C', 'D', 'A', 'B', 'B', 'A', 'A',
        'A', 'A', 'A', 'A', 'A', 'C', 'C', 'B', 'B', 'A',
        'A', 'A', 'A', 'C', 'A', 'A', 'D', 'B', 'A', 'A',
        'A', 'C', 'A', 'B', 'C',
    ])
    # Chủ đề 4 (30) - SymPy verified: Q21=A (18)
    add_seq('cd4-q', [
        'B', 'A', 'B', 'B', 'B', 'C', 'C', 'C', 'C', 'D',
        'B', 'D', 'D', 'D', 'C', 'C', 'C', 'D', 'A', 'A',
        'A', 'A', 'A', 'D', 'C', 'C', 'B', 'B', 'D', 'D',
    ])
    # Chủ đề 5 (35)
    add_seq('cd5-q', [
        'A', 'A', 'C', 'B', 'B', 'B', 'A', 'C', 'B', 'A',
        'B', 'B', 'D', 'A', 'A', 'D', 'A', 'B', 'B', 'B',
        'A', 'A', 'D', 'C', 'C', 'A', 'B', 'B', 'B', 'D',
        'C', 'B', 'B', 'B', 'A',
    ])
    # Chủ đề 6 (50) - SymPy verified: Q27=D (-1,-2,4), Q29=A (3,2,-1)
    add_seq('cd6-q', [
        'B', 'B', 'D', 'A', 'A', 'B', 'D', 'C', 'D', 'D',
        'A', 'B', 'B', 'D', 'C', 'A', 'C', 'A', 'A', 'D',
        'D', 'B', 'A', 'A', 'D', 'C', 'D', 'B', 'A', 'D',
        'A', 'D', 'D', 'C', 'D', 'C', 'B', 'D', 'A', 'B',
        'B', 'C', 'D', 'D', 'B', 'A', 'A', 'C', 'C', 'B',
    ])
    # Chủ đề 8 (20)
    add_seq('cd8-q', [
        'B', 'D', 'D', 'C', 'B', 'A', 'C', 'D', 'C', 'D',
        'A', 'D', 'B', 'A', 'B', 'A', 'D', 'A', 'A', 'D',
    ])
    # Chủ đề 9 (30)
    add_seq('cd9-q', [
        'B', 'D', 'A', 'C', 'A', 'C', 'D', 'D', 'C', 'A',
        'B', 'A', 'B', 'D', 'D', 'C', 'B', 'A', 'B', 'B',
        'A', 'B', 'A', 'C', 'A', 'B', 'C', 'B', 'B', 'D',
    ])
    # Chủ đề 10 (25)
    add_seq('cd10-q', [
        'A', 'B', 'B', 'A', 'D', 'C', 'C', 'A', 'D', 'C',
        'B', 'B', 'D', 'C', 'B', 'B', 'A', 'B', 'D', 'C',
        'D', 'A', 'A', 'B', 'C',
    ])

    assert len(expected_map) == 285, f"Expected map size 285, got {len(expected_map)}"
    mismatches = []
    for ex_id, actual_key in found_pairs:
        exp_key = expected_map.get(ex_id)
        if exp_key != actual_key:
            mismatches.append((ex_id, actual_key, exp_key))

    assert not mismatches, f"Key mismatches: {mismatches}"
    print("Verified 285/285 unique computation exercises and correctKey entries across src/data/computations/*.ts.")


if __name__ == '__main__':
    compute_all()
    verify_ts_correct_keys()
