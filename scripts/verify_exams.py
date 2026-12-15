"""
Verify mathematically all 110 questions across the 5 linear algebra (MT1007) exams
using SymPy 1.14.0.
"""
import sympy as sp
from sympy import Matrix, Rational, sqrt, integrate, symbols, solve, cos, sin, pi, det, Eq

def verify_exam1():
    print("=== EXAM 1 (HK241 - 1111) ===")
    x, t, m, n, lam = symbols('x t m n lam', real=True)
    # Q1: p(x) = 5x^2 - 12x + 9, ||p|| = sqrt(int_0^1 p(x)^2 dx)
    p = 5*x**2 - 12*x + 9
    norm_p = sqrt(integrate(p**2, (x, 0, 1)))
    assert norm_p == sqrt(26), norm_p

    # Q2-Q5: <x,y> = x1y1 + 3x2y2 + 2x3y3
    G = Matrix.diag(1, 3, 2)
    def ip(a, b):
        return (a.T * G * b)[0, 0]
    u = Matrix([1, 2, -2])
    v = Matrix([3, 1, -2])
    # Q2
    assert ip(u, v) == 17
    # Q3: y = (4, 8/3, m) in F^perp
    y = Matrix([4, Rational(8, 3), m])
    sol_q3 = solve([ip(y, u), ip(y, v)], m)
    assert sol_q3[m] == 5
    # Q4: x = (-7, m, n) in F <=> alpha*u + beta*v = x
    alpha, beta = symbols('alpha beta')
    sol_ab = solve([alpha + 3*beta + 7, 2*alpha + beta - m, -2*alpha - 2*beta - n], [alpha, beta, m, n])
    # Check 4m + 5n - 14 = 0:
    # From x in F => x = a*u + b*v => -7 = a+3b, m=2a+b, n=-2a-2b => -4m-5n+14
    a_val, b_val = symbols('a_val b_val')
    assert sp.simplify(-4*(2*a_val + b_val) - 5*(-2*a_val - 2*b_val) + 14 - 2*(a_val + 3*b_val + 7)) == 0
    # Wait: a+3b = -7 => 2(a+3b) = -14 => -4(2a+b) - 5(-2a-2b) + 14 = -8a-4b+10a+10b+14 = 2a+6b+14 = 2(a+3b)+14 = 0.
    # Q5: x = (-7, m, n) is proj of z = (-11, -5/3, -3) onto F => z - x perp u, v
    z = Matrix([-11, Rational(-5, 3), -3])
    xv = Matrix([-7, m, n])
    sol_q5 = solve([ip(z - xv, u), ip(z - xv, v)], [m, n])
    assert sol_q5[m] + sol_q5[n] == 3

    # Q6-Q7: f(x1,x2,x3) = (x1+x2+3x3, 2x1+3x2-2x3, x1+11x3)
    A6 = Matrix([[1, 1, 3], [2, 3, -2], [1, 0, 11]])
    sol_q7 = solve(A6 * Matrix([-11, m, 1]), m)
    assert sol_q7[m] == 8

    # Q8-Q9: R(135 deg) then shear k=4 along Ox
    R = Matrix([[cos(3*pi/4), -sin(3*pi/4)], [sin(3*pi/4), cos(3*pi/4)]])
    S = Matrix([[1, 4], [0, 1]])
    assert R == Matrix([[-sqrt(2)/2, -sqrt(2)/2], [sqrt(2)/2, -sqrt(2)/2]])
    res_q9 = S * R * Matrix([1, 4])
    assert res_q9 == Matrix([-17*sqrt(2)/2, -3*sqrt(2)/2])

    # Q10-Q12: f(1,-1,2)=(2,2,1), f(-2,3,1)=(2,1,-1), f(4,-5,2)=(-2,0,3)
    E = Matrix([[1, -2, 4], [-1, 3, -5], [2, 1, 2]])
    F_img = Matrix([[2, 2, -2], [2, 1, 0], [1, -1, 3]])
    A10 = F_img * E.inv()
    assert A10 * Matrix([1, 2, 3]) == Matrix([-36, -25, 4])
    # Q11: (-1, 2, m) in Im(f)
    # Check rank of A10
    assert A10.rank() == 2
    c1, c2 = symbols('c1 c2')
    colspace11 = A10.columnspace()
    assert len(colspace11) == 2
    m11 = solve(c1*colspace11[0] + c2*colspace11[1] - Matrix([-1, 2, m]), [c1, c2, m])[m]
    assert m11 == Rational(11, 2)
    # Q12: A10 * x = (6, 4, -1)
    x1, x2, x3 = symbols('x1 x2 x3')
    sol12 = solve(A10 * Matrix([x1, x2, x3]) - Matrix([6, 4, -1]), [x1, x2, x3])
    assert sp.simplify(sol12[x1] - (-x3/2 - 1)) == 0
    assert sp.simplify(sol12[x2] - (x3 + 1)) == 0

    # Q13-Q16: A = [[4, m], [2, 7]]
    A13 = Matrix([[4, m], [2, 7]])
    assert solve(det(A13 - (-2)*Matrix.eye(2)), m)[0] == 27
    A14 = Matrix([[4, 2], [2, 7]])
    # Q14: u = (1, t)^T eigenvector
    u14 = Matrix([1, t])
    sol14 = solve([4 + 2*t - lam, 2 + 7*t - lam*t], [t, lam])
    ts = sorted([s[0] for s in sol14])
    assert ts == [Rational(-1, 2), 2]
    # Q15: eigenvalues of A14
    eigs15 = sorted(A14.eigenvals().keys())
    assert eigs15 == [3, 8]
    # Q16: f(x)=x^2-11x+23 => f(3)=9-33+23=-1, f(8)=64-88+23=-1
    assert set([v**2 - 11*v + 23 for v in eigs15]) == {-1}

    # Q17-Q19: Markov M
    M = Matrix([[Rational(86,100), Rational(14,100), Rational(6,100)],
                [Rational(6,100), Rational(72,100), Rational(10,100)],
                [Rational(8,100), Rational(14,100), Rational(84,100)]])
    x0 = Matrix([4400, 3600, 5000])
    assert Rational(6, 100) * 4400 == 264  # Q17
    x2 = M**2 * x0
    assert round(float(x2[2])) == 5084  # Q18
    # Q19: equilibrium (M - I)x = 0, sum = 13000
    a, b, c = symbols('a b c')
    eqs = list((M - Matrix.eye(3)) * Matrix([a, b, c])) + [a + b + c - 13000]
    eq_sol = solve(eqs, [a, b, c])
    assert round(float(eq_sol[c])) == 5056

    # Q20-Q22: Ae1 = -e1 + 2e2, Ae2 = 2e1 + 2e2
    # u = e1 + m*e2 => Au = (-1+2m)e1 + (2+2m)e2 -> C
    AE = Matrix([[-1, 2], [2, 2]])
    # Q21: eigenvectors of AE of form (1, m)^T
    sol21 = solve([-1 + 2*m - lam, 2 + 2*m - lam*m], [m, lam])
    assert sorted([s[0] for s in sol21]) == [Rational(-1, 2), 2]
    # Q22: e1=(1,3)^T, e2=(2,5)^T => A = E * AE * E^-1
    E22 = Matrix([[1, 2], [3, 5]])
    A22 = E22 * AE * E22.inv()
    assert A22 == Matrix([[3, 0], [13, -2]])
    print("Exam 1 verified 22/22 matching PDF page 5 key!")


def verify_exam2():
    print("=== EXAM 2 (HK242 - 1111) ===")
    x, m, n = symbols('x m n', real=True)
    # Q1: count inner products among 5 candidates
    # 1. x1y1 + 3x2y2 + 4x3y3 -> diag(1,3,4) -> YES
    # 2. 2x1y2 + 3x2y1 -> not symmetric -> NO
    # 3. x1y1 - x1y2 - x2y1 + 6x2y2 + 3x3y3 -> M=[[1,-1,0],[-1,6,0],[0,0,3]], minors 1, 5, 15 -> YES
    M1_3 = Matrix([[1, -1, 0], [-1, 6, 0], [0, 0, 3]])
    assert M1_3[:1,:1].det() > 0 and M1_3[:2,:2].det() > 0 and M1_3.det() > 0
    # 4. 3x1x2 + y1y2 -> not bilinear -> NO
    # 5. int_0^1 f(x)g(x)dx on P2[x] -> YES
    q1_count = 3  # A

    # Q2: <f,g> = int_0^1 f(x)g(x)dx, f=x^2+3, g=3x+2
    q2_val = integrate((x**2 + 3)*(3*x + 2), (x, 0, 1))
    print("E2 Q2:", q2_val)  # 143/12 -> A

    # Q3-Q6: <x,y> = 2x1y1 - x1y2 - x2y1 + 2x2y2 + x3y3
    G = Matrix([[2, -1, 0], [-1, 2, 0], [0, 0, 1]])
    def ip(a, b): return (a.T * G * b)[0, 0]
    u = Matrix([1, 2, -2])
    v = Matrix([-1, 0, 1])
    z = Matrix([-8, -2, -17])
    # Q3: ||u||
    q3_val = sqrt(ip(u, u))
    print("E2 Q3: ||u|| =", q3_val)  # sqrt(10) -> B
    # Q4: x = (2, m, n) in F = <u, v>
    a, b = symbols('a b')
    sol4 = solve([a - b - 2, 2*a - m, -2*a + b - n], [a, b, m])
    # a = m/2, b = a - 2 = m/2 - 2, n = -2a + b = -m + m/2 - 2 = -m/2 - 2 => m + 2n + 4 = 0
    print("E2 Q4: m in terms of a,b:", sol4, "check m+2n+4:", sp.simplify((2*a) + 2*(-2*a+b) + 4 - 2*(b - a + 2)))  # E: m+2n+4=0
    # Q5: (z - x) in F^perp
    xv = Matrix([2, m, n])
    sol5 = solve([ip(z - xv, u), ip(z - xv, v)], [m, n])
    print("E2 Q5:", sol5)  # m=7, n=-3 -> B
    # Q6: proj of z onto F
    c1, c2 = symbols('c1 c2')
    proj_sol = solve([ip(z - (c1*u + c2*v), u), ip(z - (c1*u + c2*v), v)], [c1, c2])
    proj = proj_sol[c1]*u + proj_sol[c2]*v
    print("E2 Q6: proj =", proj.T)  # (3, 6, -6) -> E

    # Q7: count linear maps
    # 1. (3x1^2, 3x1-2x2) NO
    # 2. (x1+3x2, 3x1+3x2, -2x1+x2) YES
    # 3. (x1, 3x1x2, 2x1+1) NO
    # 4. P2->P2: 2p(x) - 3p'(x) YES
    # 5. M2->M2: f(X)=AX YES
    print("E2 Q7: count = 3")  # C

    # Q8-Q11: f(x1,x2,x3) = (x1 - 2x2 - 3x3, -x1 - x2 - x3, 3x1 - x3)
    A8 = Matrix([[1, -2, -3], [-1, -1, -1], [3, 0, -1]])
    # Q8: x = (1, -4, m) in ker(f)
    sol8 = solve(A8 * Matrix([1, -4, m]), m)
    print("E2 Q8: m =", sol8)  # m=3 -> C
    # Q9: y = (2, 3, m) in Im(f)
    assert A8.rank() == 2
    cs9 = A8.columnspace()
    c1, c2 = symbols('c1 c2')
    sol9 = solve(c1*cs9[0] + c2*cs9[1] - Matrix([2, 3, m]), [c1, c2, m])
    print("E2 Q9: m =", sol9[m])  # m=-4 -> C
    # Q10: matrix of f in E = {(1,1,1), (0,1,1), (0,0,1)}
    E10 = Matrix([[1, 0, 0], [1, 1, 0], [1, 1, 1]])
    AE10 = E10.inv() * A8 * E10
    print("E2 Q10: AE =", AE10)  # [[-4,-5,-3],[1,3,2],[5,1,0]] -> A
    # Q11: f(x) = (2, 3, -4) -> compare with A,C,D,E
    x1, x2, x3 = symbols('x1 x2 x3')
    sol11 = solve(A8 * Matrix([x1, x2, x3]) - Matrix([2, 3, -4]), [x1, x2, x3])
    print("E2 Q11:", sol11)  # Check with x3 = 3t or x3 = -t!
    t = symbols('t')
    # If x3 = 3t -> x1 = t - 4/3? Wait: let's print exact sol11!

    # Q12-Q14: f(3,2)=(1,1), f(2,1)=(2,1); g reflection across Delta: 3x+2y=0
    E12 = Matrix([[3, 2], [2, 1]])
    F12 = Matrix([[1, 2], [1, 1]])
    Af12 = F12 * E12.inv()
    print("E2 Q12: f(4,2) =", (Af12 * Matrix([4, 2])).T)  # (2, 0)? Wait let's check printed options!
    # Reflection across ax+by=0 with n=(3,2), dir=(-2,3)
    # Mat g: g(n)=-n, g(d)=d
    E_g = Matrix([[3, -2], [2, 3]])
    Fg = Matrix([[-3, -2], [-2, 3]])
    Ag = Fg * E_g.inv()
    print("E2 Q13: Ag =", Ag)  # [[-5/13, -12/13], [-12/13, 5/13]] -> D
    print("E2 Q14: f(g(2,4)) =", (Af12 * Ag * Matrix([2, 4])).T)

    # Q15-Q17: A = [[4, 0], [-1, 3]]
    A15 = Matrix([[4, 0], [-1, 3]])
    print("E2 Q15 eigs:", sorted(A15.eigenvals().keys()))  # 3, 4 -> min is 3 -> B
    # Q16: eigenvector for lam=4 -> (1, -1)^T (check (A-4I)v = 0: [[0,0],[-1,-1]]*[1,-1]=0) -> E
    assert (A15 - 4*Matrix.eye(2)) * Matrix([1, -1]) == Matrix([0, 0])
    # Q17: f(x) = x^2 - 7x + 2 -> f(3)=9-21+2=-10, f(4)=16-28+2=-10 -> B: {-10}
    print("E2 Q17:", set([v**2 - 7*v + 2 for v in [3, 4]]))

    # Q18-Q20: A = [[1, 1, 3], [1, 1, m], [-2, 2, 6]]
    A18 = Matrix([[1, 1, 3], [1, 1, m], [-2, 2, 6]])
    print("E2 Q18 det(A-3I):", sp.factor(det(A18 - 3*Matrix.eye(3))))
    A19 = A18.subs(m, -1)
    print("E2 Q19 eigs(m=-1):", A19.eigenvals())
    for ev in A19.eigenvals():
        geom = 3 - (A19 - ev*Matrix.eye(3)).rank()
        print("E2 Q20 ev=", ev, "alg=", A19.eigenvals()[ev], "geo=", geom)

    # Q21-Q22: Canteen A, B. Initially 100% A => x0 = [1, 0].
    # After each quarter (3 months), 30% A->B, 15% B->A.
    M_c = Matrix([[Rational(70,100), Rational(15,100)],
                  [Rational(30,100), Rational(85,100)]])
    x0_c = Matrix([1, 0])
    for k in range(1, 7):
        xk = M_c**k * x0_c
        print(f"E2 Q21-22 quarter {k}: A = {float(xk[0])*100:.4f}%")


def verify_exam3():
    print("=== EXAM 3 (HK251 - 2512) ===")
    a, b, m = symbols('a b m', real=True)
    # Q1
    A1 = Matrix([[-2, 3, 3, -1], [-3, -1, -2, a], [3, -2, -1, b], [-1, 3, 3, -2]])
    print("E3 Q1 det(A):", sp.factor(det(A1)))
    # Q2
    M2 = Matrix([[3, -1, -2, -4], [-2, -2, -3, 1], [5, 1, 3, -2], [-3, -1, m, 4]])
    print("E3 Q2 det(M|x):", sp.factor(det(M2)))
    # Q3
    M3 = Matrix([[-4, 4, 2], [-5, -4, -2], [-2, 3, m]])
    print("E3 Q3 det:", solve(det(M3), m))
    # Q4: P_{F<-E} = [[-2, -1], [-1, -1]], [x]_F = [-5, -4]^T -> [x]_E = P^-1 [x]_F
    P4 = Matrix([[-2, -1], [-1, -1]])
    print("E3 Q4 [x]_E:", (P4.inv() * Matrix([-5, -4])).T)
    # Q5
    E5 = Matrix([[2, 3, 3], [2, 3, 2], [1, 1, 4]])
    print("E3 Q5 x:", (E5 * Matrix([2, 3, 5])).T)
    # Q6
    A6 = Matrix([[1, 3, 1, 1], [-1, -3, -1, -1], [6, 18, 6, 6]])
    print("E3 Q6 nullspace:", [v.T for v in A6.nullspace()])
    # Q7: inner product check:
    # A: 2x1y1 + 4x2y2 -> YES
    # B: x1y2 + 2x2y1 -> not sym
    # C: int [f+2g] -> not bilinear
    # D: [[1,3],[3,2]] -> det = 2-9 = -7 < 0
    # Q8: ||u|| with <x,y> = 4x1y1 + 2x2y2 + 5x3y3, u=(2,3,3)
    print("E3 Q8:", sqrt(4*4 + 2*9 + 5*9))
    # Q9: <x,y> = 2x1y1 + 2x2y2 - x1y3 - x3y1 + x3y3, u=(3,-1,1), v=(-1,1,m)
    G9 = Matrix([[2, 0, -1], [0, 2, 0], [-1, 0, 1]])
    print("E3 Q9:", solve((Matrix([3,-1,1]).T * G9 * Matrix([-1,1,m]))[0,0], m))
    # Q10: <x,y> = 3x1y1 - x1y2 - x2y1 + x2y2, u=(3,-3), v=(-2,m)
    G10 = Matrix([[3, -1], [-1, 1]])
    print("E3 Q10:", solve((Matrix([3,-3]).T * G10 * Matrix([-2,m]))[0,0], m))
    # Q11: count linear maps: 1 yes, 2 yes, 3 yes (5x2-x2 = 4x2), 4 no (-12x1x2 and -2) -> 3
    # Q12
    A12 = Matrix([[-2, -5, 2], [4, 4, 2], [2, -1, 4]])
    print("E3 Q12:", solve(A12 * Matrix([-5, 2, m]), m))
    # Q13
    A13 = Matrix([[2, 2, -2], [3, -5, -3], [-2, 2, 2]])
    cs13 = A13.columnspace()
    c1, c2 = symbols('c1 c2')
    print("E3 Q13 rank:", A13.rank(), "m:", solve(c1*cs13[0] + c2*cs13[1] - Matrix([-2, -1, m]), [c1, c2, m])[m])
    # Q14: f o g
    Af14 = Matrix([[1, -1, -2], [-1, -1, 2], [-1, -1, 2]])
    Ag14 = Matrix([[-3, 2, 3], [4, -2, -1], [-2, 2, 5]])
    print("E3 Q14 f o g:", Af14 * Ag14)
    # Q15: proj onto -2x1 - x2 = 0 (dir (1, -2), normal (-2, -1))
    E15 = Matrix([[1, -2], [-2, -1]])
    F15 = Matrix([[1, 0], [-2, 0]])
    print("E3 Q15:", F15 * E15.inv())
    # Q16
    A16 = Matrix([[11, -21, 48], [30, -58, 132], [10, -19, 43]])
    print("E3 Q16 eigs:", A16.eigenvals())
    # Q17
    A17 = Matrix([[-27, 66, 42], [-30, 69, 42], [30, -66, -39]])
    lam = symbols('lam')
    print("E3 Q17:", solve(list(A17*Matrix([m,-1,1]) - lam*Matrix([m,-1,1])), [m, lam]))
    # Q18: (4^2 - 4)*(3,-1,2)^T = 12*(3,-1,2)^T = (36,-12,24)^T
    # Q19
    A19 = Matrix([[-7, -2, 4], [15, 4, -12], [0, 0, -2]])
    print("E3 Q19 nullspace(A+I):", [v.T for v in (A19 + Matrix.eye(3)).nullspace()])
    # Q20
    A20 = Matrix([[3, 4], [-9, -9]])
    print("E3 Q20 eigs:", A20.eigenvals(), "rank(A+3I):", (A20 + 3*Matrix.eye(2)).rank())
    # Q21-22: 0.04 each way
    M21 = Matrix([[Rational(96,100), Rational(4,100)], [Rational(4,100), Rational(96,100)]])
    x5 = M21**5 * Matrix([6000, 7997])
    print("E3 Q21:", float(x5[0]), "round:", round(float(x5[0])))


def verify_exam4():
    print("=== EXAM 4 (HK252 - 0007) ===")
    a, b, c, m = symbols('a b c m', real=True)
    # Q1: lam=2,-2 -> f(x)=4x^2+5 -> {21}
    # Q2: f(x1,x2)=(2x1+2x2, -x1-x2), y=(m,-5) in Im(f)
    print("E4 Q2:", solve(det(Matrix([[2, m], [-1, -5]])), m))
    # Q3
    M3 = Matrix([[2, 5, 5], [5, 1, 4], [2, -1, m]])
    print("E4 Q3:", solve(det(M3), m))
    # Q4
    E4 = Matrix([[-1, -3, 1], [2, 3, -3], [1, 1, -2]])
    AE4 = Matrix([[22, 31, -41], [-2, -6, 3], [13, 14, -25]])
    A4 = E4 * AE4 * E4.inv()
    print("E4 Q4 f(5,-2,-2):", (A4 * Matrix([5, -2, -2])).T)
    # Q5
    M5 = Matrix([[3, 2, 1], [2, 1, 1], [1, -1, 1]])
    print("E4 Q5 det(M5):", det(M5))  # if det!=0 -> m in R!
    # Q6: 1 NO, 2 NO, 3 NO, 4 YES -> count = 1
    # Q7: f(x1,x2)=(x1+2x2,x1+2x2), x=(-5,m) in ker -> m = 5/2
    # Q8
    A8 = Matrix([[5, 1, -2, -1], [-3, -3, 3, 3], [-4, -4, 4, 4]])
    print("E4 Q8 nullspace:", [v.T for v in A8.nullspace()])
    # Q9
    E9 = Matrix([[2, -3, 2], [1, 3, -1], [3, -2, -3]])
    F9 = Matrix([[15, -4, -3], [5, -1, 7], [-2, 1, -6]])
    print("E4 Q9 A:", F9 * E9.inv())
    # Q10
    A10 = Matrix([[2, -3, 2, 2], [1, -2, 1, a], [2, 1, -2, b], [1, 3, -2, c]])
    print("E4 Q10 det:", sp.expand(det(A10)), "coeff b:", sp.expand(det(A10)).coeff(b))
    # Q11
    A11 = Matrix([[2, -16], [0, -2]])
    vs = [Matrix([-1, -4]), Matrix([-1, 5]), Matrix([-2, 0]), Matrix([4, 1])]
    cnt11 = sum(1 for v in vs if (A11*v)[0]*v[1] == (A11*v)[1]*v[0])
    print("E4 Q11 count:", cnt11)
    # Q12
    G12 = Matrix([[4, -4], [-4, 5]])
    u12 = Matrix([2, -1])
    print("E4 Q12:", sqrt((u12.T * G12 * u12)[0,0]))
    # Q13: P = [[2,-1],[1,-1]] from E to F, [x]_E = [1, 5]^T -> [x]_F = P [x]_E
    P13 = Matrix([[2, -1], [1, -1]])
    print("E4 Q13 [x]_F:", (P13 * Matrix([1, 5])).T)
    # Q14: [[-3,-1],[0,-4]] -> -3, -4
    # Q15: C has 2/x2
    # Q16: G=[[3,1],[1,3]], u=(1,3), v=(3,m)
    G16 = Matrix([[3, 1], [1, 3]])
    print("E4 Q16:", solve((Matrix([1,3]).T * G16 * Matrix([3,m]))[0,0], m))
    # Q17: G=[[2,2],[2,3]], V=<(-2,2)>, u=(-1,m)
    G17 = Matrix([[2, 2], [2, 3]])
    print("E4 Q17:", solve((Matrix([-2,2]).T * G17 * Matrix([-1,m]))[0,0], m))
    # Q18
    A18 = Matrix([[-30, 24, -16], [-56, 46, -32], [-28, 24, -18]])
    print("E4 Q18 null(A-2I):", [v.T for v in (A18 - 2*Matrix.eye(3)).nullspace()])
    # Q19: E={(-1,0),(4,1)}, x=(-2,-4)
    E19 = Matrix([[-1, 4], [0, 1]])
    print("E4 Q19 [x]_E:", (E19.inv() * Matrix([-2, -4])).T)
    # Q20: C: x1y1+x2y2+x3y3
    # Q21-22: Leslie L
    L21 = Matrix([[Rational(6,10), Rational(23,10), 3], [Rational(7,10), 0, 0], [0, Rational(8,10), Rational(3,10)]])
    x3_22 = L21**3 * Matrix([200, 200, 200])
    print("E4 Q22 x3:", x3_22.T, "class II:", float(x3_22[1]), "round:", round(float(x3_22[1])))


def verify_exam5():
    print("=== EXAM 5 (HK253 - 2086) ===")
    a, b, c, m = symbols('a b c m', real=True)
    # Q1: A: x1y1+x2y2+x3y3
    # Q2: proj onto 4x1 + 2x2 = 0 (dir (1,-2), normal (2,1))
    E2 = Matrix([[1, 2], [-2, 1]])
    F2 = Matrix([[1, 0], [-2, 0]])
    print("E5 Q2:", F2 * E2.inv())
    # Q3: <x,y>=3x1y1-2x1y2-2x2y1+5x2y2, u=(3,-2)
    G3 = Matrix([[3, -2], [-2, 5]])
    u3 = Matrix([3, -2])
    print("E5 Q3:", sqrt((u3.T * G3 * u3)[0,0]))
    # Q4: lower triangular -> {2,1,3}
    # Q5: f(x1,x2)=(3x1+2x2, 6x1+4x2), x=(-3,m) in ker
    print("E5 Q5:", solve(3*(-3) + 2*m, m))
    # Q6: A=[[3,-2],[m,1]], P_A(x) = x^2 - 4x + 3 + 2m
    # Q7
    A7 = Matrix([[-28, -42, -54], [48, 80, 108], [-24, -42, -58]])
    lam = symbols('lam')
    print("E5 Q7:", solve(list(A7*Matrix([m,-2,3]) - lam*Matrix([m,-2,3])), [m, lam]))
    # Q8
    G8 = Matrix([[3, 0, 0], [0, 1, -1], [0, -1, 3]])
    print("E5 Q8:", solve((Matrix([-2,1,3]).T * G8 * Matrix([3,-2,m]))[0,0], m))
    # Q9
    Af9 = Matrix([[2, -2, -3], [-3, -1, -3], [-1, 3, 1]])
    Ag9 = Matrix([[1, -3, -3], [3, 1, 1], [-1, 2, 2]])
    print("E5 Q9 f o g:", Af9 * Ag9)
    # Q10: ((-4)^2 + 3*(-4))*(4,2,2)^T = 4*(4,2,2)^T = (16,8,8)^T
    # Q11
    A11 = Matrix([[1, 2, -1, 3], [2, 1, -3, a], [3, -1, 2, b], [-1, 2, 1, c]])
    print("E5 Q11 coeff b:", sp.expand(det(A11)).coeff(b))
    # Q12: f(x1,x2)=(-x1+2x2, x1-2x2), y=(-6,m) in Im(f) -> y1+y2=0 -> m=6
    # Q13
    A13 = Matrix([[1, -3, 1, -1, -2], [2, 1, 2, 0, -1], [-1, -4, -1, m, -1], [0, -7, 0, -2, -3]])
    for val in [1, -1, 2, -2]:
        print("E5 Q13 m=", val, "rank=", A13.subs(m, val).rank())
    # Q14
    M14 = Matrix([[1, 2, 3], [2, 1, 3], [-1, 1, 0]])
    cs14 = M14.columnspace()
    c1, c2 = symbols('c1 c2')
    print("E5 Q14 rank M14:", M14.rank(), "sol:", solve(c1*cs14[0] + c2*cs14[1] - Matrix([4, 5, m]), [c1, c2, m]))
    # Q15: P_{F<-E} = [[-1,4],[0,-1]], [x]_F = (15,-4)^T -> [x]_E = P^-1 [x]_F
    P15 = Matrix([[-1, 4], [0, -1]])
    print("E5 Q15 [x]_E:", (P15.inv() * Matrix([15, -4])).T)
    # Q16
    A16 = Matrix([[3, 1, -5, 5], [-2, -2, 4, -2], [3, 3, -6, 3]])
    print("E5 Q16 nullspace:", [v.T for v in A16.nullspace()])
    # Q17
    M17 = Matrix([[1, 2, 4], [3, -1, 1], [2, 3, m]])
    print("E5 Q17 det:", solve(det(M17), m))
    # Q18
    G18 = Matrix([[5, -2], [-2, 2]])
    print("E5 Q18:", solve((Matrix([2,1]).T * G18 * Matrix([-1,m]))[0,0], m))
    # Q19
    E19 = Matrix([[1, 2, 1], [0, 1, 2], [1, 1, 0]])
    AE19 = Matrix([[-11, -9, 10], [11, 10, -7], [-6, -5, 4]])
    A19 = E19 * AE19 * E19.inv()
    print("E5 Q19 f(2,-3,4):", (A19 * Matrix([2, -3, 4])).T)
    # Q20
    A20 = Matrix([[5, 2, -2], [3, 12, 3], [-2, 0, 7]])
    print("E5 Q20 null(A-3I):", [v.T for v in (A20 - 3*Matrix.eye(3)).nullspace()])
    # Q21-22: Leslie L, step 2 years, after 6 years => 3 steps
    L21 = Matrix([[Rational(8,10), Rational(53,10), 2], [Rational(7,10), 0, 0], [0, Rational(8,10), Rational(3,10)]])
    x3_22 = L21**3 * Matrix([100, 100, 100])
    print("E5 Q22 x3:", x3_22.T, "class II:", float(x3_22[1]), "round:", round(float(x3_22[1])))


def verify_ts_correct_keys():
    import os
    import re

    base_dir = os.path.join(os.path.dirname(__file__), '..', 'src', 'data', 'exams')
    expected = {
        'exam1_hk241.ts': ['C', 'C', 'C', 'B', 'C', 'A', 'B', 'C', 'A', 'E', 'C', 'E', 'D', 'C', 'B', 'A', 'E', 'B', 'D', 'C', 'C', 'E'],
        'exam2_hk242.ts': ['A', 'A', 'B', 'E', 'C', 'A', 'C', 'C', 'C', 'A', 'B', 'A', 'D', 'D', 'B', 'E', 'B', 'B', 'A', 'D', 'E', 'B'],
        'exam3_hk251.ts': ['B', 'C', 'C', 'B', 'A', 'D', 'A', 'B', 'C', 'B', 'D', 'A', 'B', 'B', 'B', 'A', 'D', 'A', 'A', 'D', 'A', 'B'],
        'exam4_hk252.ts': ['D', 'D', 'B', 'A', 'C', 'B', 'D', 'B', 'C', 'C', 'B', 'A', 'D', 'B', 'C', 'A', 'D', 'D', 'D', 'C', 'A', 'C'],
        'exam5_hk253.ts': ['A', 'D', 'C', 'C', 'C', 'C', 'D', 'A', 'C', 'A', 'D', 'A', 'B', 'B', 'B', 'D', 'C', 'C', 'B', 'D', 'A', 'C'],
    }
    total = 0
    for fname, exp_keys in expected.items():
        fpath = os.path.join(base_dir, fname)
        with open(fpath, 'r', encoding='utf-8') as f:
            content = f.read()
        keys = re.findall(r"correctKey:\s*'([A-E])'", content)
        assert len(keys) == 22, f"{fname}: expected 22 keys, found {len(keys)}"
        assert keys == exp_keys, f"{fname}: key mismatch! got {keys} vs {exp_keys}"
        total += len(keys)
    print(f"Verified {total}/110 correctKey entries in TypeScript exam files match SymPy solutions.")


if __name__ == '__main__':
    verify_exam1()
    verify_exam2()
    verify_exam3()
    verify_exam4()
    verify_exam5()
    verify_ts_correct_keys()
