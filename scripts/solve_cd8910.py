"""Re-verify Ch6 Q15-30 (column-correct) and verify Ch8 (20), Ch9 (30), Ch10 (25) with SymPy."""
import sympy as sp
from sympy import Matrix, Rational, sqrt, integrate, symbols, solve, det, eye, cos, sin, pi

m, n, x, y, z, t, a, b, c = symbols('m n x y z t a b c', real=True)

print("=== CH6 Q15-Q30 (COLUMN-VERIFIED) ===")
E15 = Matrix.hstack(Matrix([1,1,1]), Matrix([1,0,1]), Matrix([-1,0,2]))
print("Ch6 Q15 [x]_E:", (E15.inv() * Matrix([1,4,1])).T) # C: (4, -3, 0)

E16 = Matrix.hstack(Matrix([1,0,0]), Matrix([1,1,0]), Matrix([1,1,1]))
print("Ch6 Q16:", (E16.inv() * Matrix([3,1,5])).T) # A: (2, -4, 5)

# Q17: 3e3 - 4e1 + 2e2 -> (-4, 2, 3)^T -> C

E18 = Matrix.hstack(Matrix([1,1,1]), Matrix([2,3,1]), Matrix([1,1,3]))
print("Ch6 Q18:", (E18 * Matrix([3,-4,5])).T) # (0, -4, 14) -> A

E19 = Matrix.hstack(Matrix([1,1,1]), Matrix([1,1,0]), Matrix([1,0,0]))
print("Ch6 Q19:", (E19.inv() * Matrix([2,-3,4])).T) # (4, -7, 5) -> A

# Q20: transition from E={x+1, 2x+3} to F={2x+1, 7x+4} -> P_{F<-E} = F^-1 E
E20 = Matrix.hstack(Matrix([1,1]), Matrix([2,3]))
F20 = Matrix.hstack(Matrix([2,1]), Matrix([7,4]))
print("Ch6 Q20 P_{F<-E}:", F20.inv() * E20, "E^-1 F:", E20.inv() * F20)

# Q21: E = {x^2+2x+1, 2x^2+x+3, -x^2-x}, p=-x^2+7x-2 (in {x^2,x,1})
E21 = Matrix.hstack(Matrix([1,2,1]), Matrix([2,1,3]), Matrix([-1,-1,0]))
print("Ch6 Q21:", (E21.inv() * Matrix([-1,7,-2])).T) # (5.5, -2.5, 1.5) -> D

# Q22:
E22 = Matrix.hstack(Matrix([0,0,0,1]), Matrix([0,0,1,-1]), Matrix([0,1,-2,1]), Matrix([1,-3,3,-1]))
print("Ch6 Q22:", (E22.inv() * Matrix([0,3,-4,5])).T) # (4, 2, 3, 0) -> B

# Q23:
E23 = Matrix.hstack(Matrix([1,1,1]), Matrix([2,1,1]), Matrix([3,1,-1]))
print("Ch6 Q23:", (E23.inv() * Matrix([2,4,4])).T) # (6, -2, 0) -> A

# Q24: [p]_E = (1,-1,1) in E={1, 1-x, (1-x)^2}, find in F={x^2, 2x, x+1}
E24 = Matrix.hstack(Matrix([0,0,1]), Matrix([0,-1,1]), Matrix([1,-2,1])) # in {x^2, x, 1}
F24 = Matrix.hstack(Matrix([1,0,0]), Matrix([0,2,0]), Matrix([0,1,1]))
print("Ch6 Q24:", (F24.inv() * E24 * Matrix([1,-1,1])).T) # (1, -1, 1) -> A

# Q25: 3x^2 - 4x + 5 in {1, x-1, (x-1)^2, (x-1)^3}
E25 = Matrix([[1,-1,1,-1],[0,1,-2,3],[0,0,1,-3],[0,0,0,1]]) # in {1, x, x^2, x^3}
print("Ch6 Q25:", (E25.inv() * Matrix([5,-4,3,0])).T) # (4, 2, 3, 0) -> D

# Q26:
E26 = Matrix.hstack(Matrix([1,1,1,1]), Matrix([1,1,1,0]), Matrix([2,3,1,4]), Matrix([1,-1,0,0]))
print("Ch6 Q26:", (E26.inv() * Matrix([10,14,6,21])).T) # (5, -3, 4, 0) -> C

# Q27:
E27 = Matrix.hstack(Matrix([1,1,2]), Matrix([1,1,1]), Matrix([1,2,1]))
F27 = Matrix.hstack(Matrix([1,1,1]), Matrix([1,1,0]), Matrix([1,0,1]))
print("Ch6 Q27 [x]_F:", (F27.inv() * E27 * Matrix([2,3,-4])).T) # (-1, 2, 4) -> C

# Q29:
E29 = Matrix.hstack(Matrix([1,1,1]), Matrix([2,1,1]), Matrix([1,2,1]))
F29 = Matrix.hstack(Matrix([1,1,0]), Matrix([1,0,1]), Matrix([1,1,1]))
print("Ch6 Q29:", (E29.inv() * F29 * Matrix([2,3,1])).T) # (3, -1, -2) -> A

# Q30:
E30 = Matrix.hstack(Matrix([1,1,1]), Matrix([2,1,1]), Matrix([1,2,1]))
F30 = Matrix.hstack(Matrix([1,0,1]), Matrix([0,1,1]), Matrix([1,1,1]))
print("Ch6 Q30 P_{F<-E}:", F30.inv() * E30, "E^-1 F:", E30.inv() * F30)

print("\n=== CH8: KHONG GIAN EUCLIDE (20 Qs) ===")
# Q1:
# A: [[2,0],[0,1]] -> asymmetric (x1y2 vs x2y1 have opp signs -1, +1) -> NO
# B: 2x1y1 + x2y2 -> diag(2,1) -> YES (B)
# C: 2x1y2 + 6x2y1 -> asym -> NO
# D: 5x2y1 - x2y1 = 4x2y1 -> asym -> NO
# Q2:
# A: +1 x1y2 - 1 x2y1 -> asym -> NO
# B: [[1,-1],[-1,1]] -> det=0 -> NO
# C: asym -> NO
# D: [[1,-2],[-2,6]] -> det=6-4=2>0 -> YES (D)
print("Ch8 Q2 D det:", Matrix([[1,-2],[-2,6]]).det())
# Q3:
# A: diag(3,4) YES
# B: [[1,-1],[-1,5]] det=4>0 YES
# C: [[6,3],[3,4]] det=24-9=15>0 YES
# D: 2x1y1 + x1y2 - x2y1 + 3x2y2 -> asym -> NO (D)
# Q4: [[1,1],[1,m]] -> det=m-1 > 0 => m > 1 -> C
# Q5: B not inner product -> B
# Q6: A (< instead of =) -> A
# Q7: (x-y) = (-1, 3, -1), G = [[1,2,0],[2,1,0],[0,0,6]]? Wait:
# Check 2x1y2 + 2x2y1 -> G=[[1,2,0],[2,1,0],[0,0,6]] (actually det=-3<0, wait question says it IS inner product): compute (d)^T G d:
G7 = Matrix([[1,2,0],[2,1,0],[0,0,6]])
d7 = Matrix([-1,3,-1])
print("Ch8 Q7 d^2:", (d7.T * G7 * d7)[0,0]) # 1 - 12 + 9 + 6 = 4 -> sqrt(4) = 2 -> C!
# Q8:
G8 = Matrix([[1,-1],[-1,3]])
v8 = Matrix([-1,3])
print("Ch8 Q8 ||v||:", sqrt((v8.T * G8 * v8)[0,0])) # sqrt(34) -> D!
# Q9: tr((M-N)^T (M-N)) = sum of squares of entries of M-N
D9 = Matrix([[1,2,-1],[2,1,0]]) - Matrix([[2,3,0],[1,-1,1]])
print("Ch8 Q9 d:", sqrt((D9.T * D9).trace())) # sqrt(1+1+1+1+4+1) = sqrt(9) = 3 -> C!
# Q10: ||u+v||^2 + ||u-v||^2 = 2(||u||^2 + ||v||^2) => 256 + ||u-v||^2 = 2(36+100)=272 => ||u-v||^2=16 => 4 -> D!
# Q11: sqrt(37) -> A
# Q12: int_0^1 (3x+1)^2 dx
print("Ch8 Q12:", sqrt(integrate((3*x+1)**2, (x, 0, 1)))) # sqrt(7) -> D!
# Q13: p(x) = x^2 - x + 2: p(-1)=4, p(0)=2, p(1)=2 -> ||f|| = sqrt(16+4+4) = sqrt(24) = 2 sqrt(6) -> B!
# Q14: -9/5 -> A
# Q15: int_0^1 (x-1)(-2x + m^2/3) dx = 0
print("Ch8 Q15:", solve(integrate((x - 1)*(-2*x + m**2/3), (x, 0, 1)), m)) # +- sqrt(2) -> B!
# Q16: int_0^1 (x+1)(-x + m) dx = 0
print("Ch8 Q16:", solve(integrate((x + 1)*(-x + m), (x, 0, 1)), m)) # 5/9 -> A!
# Q17: F = {x1+3x2-mx3=0} always has dim 2 in R^3 => dim(F^perp) = 1 always => no m -> D!
# Q18: u=(1,1,1) in F, G=diag(2,1,4), x=(1,-1,m) -> 2(1) + 1(-1) + 4(m) = 0 => 4m + 1 = 0 => m = -1/4 -> A!
# Q19: F cap F^perp = empty -> FALSE (it's {0}) -> A!
# Q20:
M20 = Matrix([[1,1],[-1,1]])
N20 = Matrix([[2,1],[0,-1]])
ip20 = (N20.T * M20).trace()
nM20 = sqrt((M20.T * M20).trace())
nN20 = sqrt((N20.T * N20).trace())
print("Ch8 Q20 cos:", ip20 / (nM20 * nN20)) # sqrt(6)/6 -> D!

print("\n=== CH9: ANH XA TUYEN TINH (30 Qs) ===")
# Q1: B; Q2: D; Q3: A; Q4: C (m=0); Q5: A (det nonlinear)
# Q6: basis E = {x^2, x, 1} -> cols: f(x^2)=x^2+2x+1, f(x)=2x^2+x-1, f(1)=-x^2-3x-2 -> [[1,2,-1],[2,1,-3],[1,-1,-2]] -> C!
# Q7: f(A)=A^T is bijection on M2 => ker={0} (m=0), Im=M2 (n=4) -> D!
# Q8: trace: M2 -> R (image dim 1, ker dim 3) -> m=3, n=1 -> D!
# Q9: Reflection across P: x+2y-z=0 is invertible! So ker = {0} -> NO basis (C)!
# Q10: Rotation in R^3 is invertible => Im = R^3 => basis {(1,0,0),(0,1,0),(0,0,1)} -> A!
# Q11: ker(d/dx) = constants => basis {1} -> B!
# Q12: ker(d^2/dx^2) = span{1, x} = span{2x+1, x+1} -> A!
# Q13: f(ax^2+bx+c)=cx+a -> b arbitrary => dim ker = 1 -> B!
# Q14: Reflection across x-2y=0: u=(2,1), n=(1,-2) -> 1/5 [[3,4],[4,-3]] -> D!
# Q15: dim(ker f) + dim(Im f) = n (not m!) -> D!
# Q16:
A16_9 = Matrix([[2,1,-1],[1,2,1],[3,-1,1]])
E16_9 = Matrix.hstack(Matrix([1,2,1]), Matrix([1,1,2]), Matrix([1,1,1]))
print("Ch9 Q16 A_E:", E16_9.inv() * A16_9 * E16_9) # D!
# Q17:
E17_9 = Matrix.hstack(Matrix([1,2,-1]), Matrix([2,5,-3]), Matrix([3,7,-5]))
F17_9 = Matrix.hstack(Matrix([3,1,2]), Matrix([-1,1,2]), Matrix([4,-2,1]))
print("Ch9 Q17 f(-5,1,3):", (F17_9 * E17_9.inv() * Matrix([-5,1,3])).T) # (-70, 10, -95) -> D!
# Q18:
E18_9 = Matrix.hstack(Matrix([1,1,1]), Matrix([2,1,1]), Matrix([1,2,1]))
AE18_9 = Matrix([[-1,0,2],[3,1,4],[-2,4,5]])
print("Ch9 Q18 f(0,1,-1):", (E18_9 * AE18_9 * E18_9.inv() * Matrix([0,1,-1])).T) # (-19, 5, 8) -> C!
# Q19: U = null([[1,2,-1],[2,3,-1]])
U19 = Matrix([[1,2,-1],[2,3,-1]]).nullspace()[0]
A19_9 = Matrix([[1,1,1],[2,1,-1],[3,-1,2]])
print("Ch9 Q19 U basis:", U19.T, "f(U):", (A19_9 * U19).T) # (2, 0, 1) -> C!
# Q20: reflection across Oxy sends (x,y,z)->(x,y,-z). Any plane/subspace spanning Oxy or containing z-axis stays invariant! Wait: check all A, C, D:
# A: <(1,2,0), (0,0,1)> -> invariant; C: <(1,1,0),(2,1,0)>=Oxy -> invariant; D: <(1,-1,0),(3,1,0)>=Oxy -> invariant! So B: All others false!
# Q21: A_A det != 0 -> check A, B, C, D dets:
print("Ch9 Q21 det A:", Matrix([[1,1,1],[0,2,1],[0,3,2]]).det()) # 1 != 0 -> A! (B, C, D singular!)
print("Ch9 Q21 det D:", Matrix([[1,-1,3],[2,-2,5],[-3,3,-5]]).det()) # 0
# Q22: d/dx (P2) = P1 => x^2 not in Im(f) -> B!
# Q23: ker=<(1,2)>, Im=<(1,-1)> => f(x1,x2) = (2x1-x2, -2x1+x2) -> A!
# Q24: f=0 => ker = R^3 => basis C: {(1,1,1),(0,1,1),(0,0,1)} (check det != 0)!
# Q25: f=id => A_E = I_3 -> A!
# Q26: f(a,b,c) = (a+2b-c)x + (2a+3b-3c), E={(1,1,1),(0,1,1),(1,1,0)}, F={x, 1}
# In basis F={x,1}: matrix of f relative to std->F is [[1,2,-1],[2,3,-3]], times E_cols:
E26_9 = Matrix.hstack(Matrix([1,1,1]), Matrix([0,1,1]), Matrix([1,1,0]))
print("Ch9 Q26 A_{E,F}:", Matrix([[1,2,-1],[2,3,-3]]) * E26_9) # [[2,1,3],[2,0,5]] -> B!
# Q27: ker(int_0^1 p dx) in P2[x]: check C: int_0^1 (3x^2-1)dx = 0, int_0^1 (2x-1)dx = 0 -> C!
# Q28: v1=(1,1,0), v2=(1,2,1) -> B: x1(1,1,0) + x2(1,2,1) = (x1+x2, x1+2x2, x2) -> B!
# Q29:
E29_9 = Matrix.hstack(Matrix([1,0,1]), Matrix([0,1,0]), Matrix([0,2,1]))
F29_9 = Matrix.hstack(Matrix([m,1,0]), Matrix([0,m,1]), Matrix([m,m+1,m+2]))
print("Ch9 Q29 det(F):", solve(det(F29_9), m)) # 0, -1 -> m!=0 and m!=-1 -> B!
# Q30:
E30_9 = Matrix.hstack(Matrix([1,-1]), Matrix([3,-2]))
F30_9 = Matrix.hstack(Matrix([4,1]), Matrix([3,2]))
print("Ch9 Q30 f(3,5):", (F30_9 * E30_9.inv() * Matrix([3,5])).T) # (-60, -5) -> D!

print("\n=== CH10: TRI RIENG & VECTOR RIENG (25 Qs) ===")
# Q1: 2D rotation has real eigenvector iff phi=0 or pi -> A (pi)!
# Q2: reflection across plane P: x+2y-z=0 => eigenvalues {1, -1} -> B!
# Q3: rotation Oz by pi/3 fixes z-axis => eigenvector x=(1,2,m) impossible (1,2 != 0) => no m -> B!
# Q4: A (X1 is NOT necessarily eigenvector of B)!
# Q5: D (r(A) = n*r(B) false; r(A)=r(B))!
# Q6: A=[[4,-1],[2,1]] -> char poly lam^2-5lam+6=0 -> lam=2,3: for lam=3 (1,-1;2,-2) -> (1,1); for lam=2 (2,-1;2,-1) -> (1,2) -> (2,1)? No!
A6_10 = Matrix([[4,-1],[2,1]])
print("Ch10 Q6 eigs/vecs:", A6_10.eigenvects()) # (1,2)->NO, (2,2)->lam=3, (1,1)->lam=3? Wait check (2,2)!! A*(2,2) = (6,6) = 3*(2,2) -> C!
# Q7: C (X+Y not always eigenvector); Q8: A (X eigenvector of A^100)
# Q9: d/dx on P2[x] is nilpotent => only eigenvalue {0} -> D!
# Q10:
print("Ch10 Q10:", solve(det(Matrix([[1,2,3],[3,0,4],[6,m,5]]) + 2*eye(3)), m)) # m = -5 -> B!
# Q11:
A11_10 = Matrix([[4,1,-1],[2,5,-2],[3,3,0]])
X11_10 = Matrix([1,-1,m])
lam11 = symbols('lam11')
print("Ch10 Q11:", solve(list(A11_10*X11_10 - lam11*X11_10), [m, lam11])) # m=0, m=1? Wait check!
# Q12: all-1s nxn matrix has rank 1 => diag with eigs 0 (geo n-1) and n -> B is FALSE!
# Q13: f(1,2,1)=(0,0,0), f(2,3,5)=2*(2,3,5), f(3,5,7)=-1*(3,5,7) -> eigs {0, 2, -1} -> D!
# Q14: A=[[-4,6],[-3,5]] -> eigs: lam^2-lam-2=0 => 2, -1 => A^10 eigs: {1, 1024} -> C!
# Q15: A=[[0,4],[-2,6]] -> eigs 2, 4 => A^-1 eigs {1/2, 1/4} -> B!
# Q16:
A16_10 = Matrix([[5,2,-1],[2,8,-2],[3,6,1]])
print("Ch10 Q16 eigs:", A16_10.eigenvals()) # {4: 2, 6: 1} => tr(A^10) = 2*4^10 + 6^10 -> B!
# Q17:
P17_10 = Matrix.hstack(Matrix([1,1,1]), Matrix([2,1,1]), Matrix([1,2,1]))
D17_10 = Matrix.diag(2, 1, 0)
print("Ch10 Q17 A:", P17_10 * D17_10 * P17_10.inv()) # [[0,-2,4],[-1,-2,5],[-1,-2,5]] -> A!
# Q18:
A18_10 = Matrix([[2,0,0],[-1,3,0],[-2,2,2]])
print("Ch10 Q18 eigs/vecs:", A18_10.eigenvects())
# Check which P in A,B,C,D satisfies AP = PD (cols of P are eigenvectors!)
P18_B = Matrix([[1,0,0],[1,1,0],[-1,2,1]])
P18_D = Matrix([[1,0,0],[-2,1,0],[1,2,1]])
print("Ch10 Q18 B^-1 A B:", P18_B.inv()*A18_10*P18_B, "D^-1 A D:", P18_D.inv()*A18_10*P18_D)
# Q19: left multiplication by [[2,0],[-1,1]] => same eigenvalues {1, 2} -> D!
# Q20: A=[[-4,3],[-6,5]] -> eigs 2, -1 -> f(2)=25, f(-1)=-2 -> C!
# Q21: 3-state Markov: 13% A->B, 20% A->N => stay A = 67%; 20% B->A, 20% B->N => stay B = 60%; 10% N->A, 20% N->B => stay N = 70%
M21_10 = Matrix([[Rational(67,100), Rational(20,100), Rational(10,100)],
                 [Rational(13,100), Rational(60,100), Rational(20,100)],
                 [Rational(20,100), Rational(20,100), Rational(70,100)]])
s21_10 = solve(list((M21_10 - eye(3))*Matrix([a,b,c])) + [a+b+c-1000], [a,b,c])
print("Ch10 Q21 steady:", {k: float(v) for k, v in s21_10.items()}) # A ~ 301.8 -> 302 -> D!
# Q22: f: P1->P1, f(x+1)=3x+3, f(2x+1)=11x+13 -> matrix in {x,1}:
E22_10 = Matrix.hstack(Matrix([1,1]), Matrix([2,1]))
F22_10 = Matrix.hstack(Matrix([3,3]), Matrix([11,13]))
A22_10 = F22_10 * E22_10.inv()
print("Ch10 Q22 eigs:", A22_10.eigenvals()) # {3: 1, -2: 1} -> A!
# Q23-25: A=[[1,1,3],[1,1,m],[-2,2,6]] -> A (m=-3/2), B ({2,4}), C (not diag)
