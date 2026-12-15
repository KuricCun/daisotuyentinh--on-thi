"""Verify Ch2 (30), Ch3 (35), Ch4 (30) answers using SymPy."""
import sympy as sp
from sympy import Matrix, Rational, sqrt, symbols, solve, det, eye

m, x, y, z, t, a, b, c, k = symbols('m x y z t a b c k', real=True)

print("=== CH2: MA TRAN ===")
# Q1: echelon of [[1,2,1],[3,1,0],[2,1,2]]
A = Matrix([[1,2,1],[3,1,0],[2,1,2]])
r2 = A[1,:] - 3*A[0,:] # [0,-5,-3]
r3 = A[2,:] - 2*A[0,:] # [0,-3,0]
r3_final = r3 - Rational(3,5)*r2 # [0, 0, 9/5 = 1.8]
print("Ch2 Q1 row3:", r3_final) # B

# Q2-4: A=[[2,3],[0,3]], B=[[1,1],[5,2]]
A = Matrix([[2,3],[0,3]])
B = Matrix([[1,1],[5,2]])
print("Ch2 Q2 AB:", A*B) # A: [[17,8],[15,6]]
print("Ch2 Q3 2A+3B:", 2*A+3*B) # D: [[7,9],[15,12]]
print("Ch2 Q4 tr(A^3 - 5AB + I):", (A**3 - 5*A*B + eye(2)).trace()) # C: -69 (note 8+27=35, -5*(17+6)=-115, +2 => -78!! Wait check!)
print("Ch2 Q4 check without *2 (+1 only?):", (A**3 - 5*A*B).trace(), "plus I(2):", (A**3 - 5*A*B + eye(2)).trace())

# Q5: tr(AB)
A5 = Matrix([[2,1],[3,m]])
B5 = Matrix([[1,2],[2,-1]])
print("Ch2 Q5 tr(AB):", sp.simplify((A5*B5).trace())) # 10 - m -> A

# Q6: A (2x3), B (3x3)
A6 = Matrix([[1,2,3],[2,0,4]])
B6 = Matrix([[1,1,0],[2,0,0],[3,4,0]])
print("Ch2 Q6 AB:", A6*B6) # D: [[14,13,0],[14,18,0]]

# Q7: Frobenius norm sqrt(tr(A^T A))
A7 = Matrix([[1,2,-1],[2,3,5],[4,1,6]])
print("Ch2 Q7 Frob:", sqrt((A7.T*A7).trace())) # sqrt(97) -> D

# Q8: tr(AB)
A8 = Matrix([[1,3,2],[4,2,4],[3,2,2]])
B8 = Matrix([[5,-2,4],[1,3,7],[6,4,5]])
print("Ch2 Q8 tr(AB):", (A8*B8).trace()) # 62 -> A

# Q9: 5[[x,3],[2,y]] = [[8,10],[1,x+y]] + [[x,5],[9,x]] -> 5x = 8+x => x=2, 5y = x+y+x => 4y=4 => y=1 -> B
print("Ch2 Q9:", solve([5*x - (8+x), 5*y - (2*x+y)], [x, y]))

# Q10: f(x)=3x^2-2x, A=[[1,2],[3,-1]]
A10 = Matrix([[1,2],[3,-1]])
print("Ch2 Q10 f(A):", 3*A10**2 - 2*A10) # [[19,-4],[-6,23]] -> C

# Q11: rank=2
A11 = Matrix([[1,2,-1],[2,5,-3],[3,7,m]])
print("Ch2 Q11 det:", solve(det(A11), m)) # -4 -> A

# Q12: rank 1 -> rows proportional -> 3!=1*2? Wait check minors!
# [[1,2,1],[3,1,3],[2,3,m]] -> minor(1:2, 1:2) = 1-6 = -5 != 0 -> rank >= 2 always -> none! -> D
print("Ch2 Q12 rank for m=1,2:", Matrix([[1,2,1],[3,1,3],[2,3,1]]).rank(), Matrix([[1,2,1],[3,1,3],[2,3,2]]).rank())

# Q13: r(A)=2
A13 = Matrix([[1,1,-1],[2,1,m],[m+4,2,0]])
print("Ch2 Q13 det=0:", solve(det(A13), m))
for v in [0, -3]:
    print("  m=", v, "rank=", A13.subs(m, v).rank()) # both rank 2 -> A

# Q14: rank=3 for [[1,2,k,1],[2,3,1,k],[3,5,2k,k]]
A14 = Matrix([[1,2,k,1],[2,3,1,k],[3,5,2*k,k]])
for v in [1, 0, 2, -1]:
    print("Ch2 Q14 k=", v, "rank=", A14.subs(k, v).rank()) # k!=1 -> B (note if k=1 row1+row2=row3! Check: 1+2=3, 2+3=5, 1+1=2=2k, 1+1=2!=1? Wait! Let's check!)
print("Ch2 Q14 det cols 1,2,4:", det(A14[:, [0,1,3]])) # k - 1 != 0 => k != 1 (and col1,2,3: 2k - 1 - k = k - 1 -> same!)

# Q15: r(A)=4
A15 = Matrix([[2,1,3,-1],[3,2,0,1],[1,3,-1,2],[4,6,3,m]])
print("Ch2 Q15 det=0:", solve(det(A15), m)) # m != 2 -> D

# Q16: rank != 3
A16 = Matrix([[1,1,-1],[1,m,2],[1,0,0]])
print("Ch2 Q16 det=0:", solve(det(A16), m)) # m = -2 -> C

# Q17: max rank of 4x4
A17 = Matrix([[1,4,-1,m],[0,2,1,1],[0,0,1,1],[m,2,2,2]])
print("Ch2 Q17 det=0:", solve(det(A17), m)) # 0, -1 -> C (m!=0 and m!=-1)

# Q18: rank of 4x4
A18 = Matrix([[1,1,2,-1],[2,3,5,3],[4,7,2,6],[10,17,9,15]])
print("Ch2 Q18 rank:", A18.rank()) # 3 -> B

# Q19: X [[2,5],[1,3]] = [[4,2],[5,6],[-1,7]]
P19 = Matrix([[2,5],[1,3]])
Q19 = Matrix([[4,2],[5,6],[-1,7]])
print("Ch2 Q19 X:", Q19 * P19.inv()) # [[10,-16],[9,-13],[-10,19]] -> B

# Q20: AB=BA for [[x,2],[3,y]], [[-1,2],[3,2]]
A20 = Matrix([[x,2],[3,y]])
B20 = Matrix([[-1,2],[3,2]])
print("Ch2 Q20 AB-BA:", solve(list(A20*B20 - B20*A20), [x, y])) # x = y - 3 => x - y = -3 -> B

# Q21: A=[[1,y],[x,4]], B=[[-1,2],[3,2]]
A21 = Matrix([[1,y],[x,4]])
print("Ch2 Q21 AB-BA:", solve(list(A21*B20 - B20*A21), [x, y])) # x=3, y=2 -> C

# Q22: A=[[1,0],[2,5]], f(x)=x^2-6x+a, f(A)=0
A22 = Matrix([[1,0],[2,5]])
print("Ch2 Q22 a:", solve(list(A22**2 - 6*A22 + a*eye(2)), a)) # 5 -> C

# Q23: A (3x3), B (3x2), r(AB)
A23 = Matrix([[m**2,0,1],[-1,0,2],[1,2,-3]])
B23 = Matrix([[1,-2],[3,4],[5,6]])
print("Ch2 Q23 det(A):", det(A23), "rank(B):", B23.rank()) # det(A)= -2*(2m^2+1) != 0 -> A invertible => r(AB)=r(B)=2 -> C

# Q24: XA - B = 3X + 2I => X(A - 3I) = B + 2I => X = (B + 2I)(A - 3I)^-1
A24 = Matrix([[1,-1],[3,4]])
B24 = Matrix([[2,1],[6,-1]])
print("Ch2 Q24 X:", (B24 + 2*eye(2)) * (A24 - 3*eye(2)).inv()) # [[1,2],[3,4]] -> A

# Q25: A (5x2), B = A^T A, entry (2,1)
A25 = Matrix([[1,2],[1,-1],[3,-2],[4,5],[-1,0]])
print("Ch2 Q25 B[1,0]:", (A25.T*A25)[1,0]) # 15 -> C

# Q26-27: A in M_{2x3}, B in M_{5x4}, X = A Y B -> Y in M_{3x5} (B), X in M_{2x4} (C)
# Q28: A in M_{3x5}, B in M_{5x3} -> A^2 + 3B^T invalid (A)
# Q29: min rank of [[1,1,2,1],[2,-1,1,2],[1,4,5,m]]
A29 = Matrix([[1,1,2,1],[2,-1,1,2],[1,4,5,m]])
for v in [0, 1, 2]:
    print("Ch2 Q29 m=", v, "rank=", A29.subs(m, v).rank()) # m=1 -> rank 2 -> B

# Q30: A=[[1,0,2],[2,1,0]], B=[[0,-1],[1,2],[2,0]]
A30 = Matrix([[1,0,2],[2,1,0]])
B30 = Matrix([[0,-1],[1,2],[2,0]])
print("Ch2 Q30 det(AB):", det(A30*B30)) # 4 != 0 -> B(AB)^-1 valid -> A

print("\n=== CH3: DINH THUC ===")
print("Ch3 Q1:", sp.expand(det(Matrix([[1,2,3],[2,3,7],[3,5,m]])))) # 10 - m -> A
print("Ch3 Q2:", sp.expand(det(Matrix([[1,2,3],[2,m,7],[5,-1,1]])))) # 64 - 17m -> C
print("Ch3 Q3:", sp.simplify(det(Matrix([[1,1,1],[a,b,c],[b+c,c+a,a+b]])))) # 0 -> B
print("Ch3 Q4:", solve(det(Matrix([[1,1,1,-1],[2,3,1,0],[4,3,-2,1],[5,5,4,m]])) + 7, m)) # 3 -> D
print("Ch3 Q5 det:", sp.expand(det(Matrix([[1,2,-1,1],[2,-3,-1,3],[-2,-4,2,-2],[2,1,m,4]])))) # 0 -> D (no m)
print("Ch3 Q6:", solve(det(Matrix([[1,0,2],[2,3,x],[3,4,2]])), x)) # 2 -> B
print("Ch3 Q7:", solve(det(Matrix([[1,2,1],[0,2,-1],[0,2,x]])), x)) # -1 -> B
sol8 = solve(det(Matrix([[x,-1,x**2],[x,1,0],[2,0,-1]])), x)
print("Ch3 Q8 roots:", sol8, "count real:", len([r for r in sol8 if r.is_real])) # x=0,-1 -> 2 -> B
X9 = Matrix([[-2,10,-6,4,1,1],[10,3,-10,1,1,0],[5,9,7,1,0,0],[2,1,-1,0,0,0],[-7,1,0,0,0,0],[1,0,0,0,0,0]])
print("Ch3 Q9 det(2X^3):", det(2*X9**3)) # -64 -> B
print("Ch3 Q10:", solve(det(Matrix([[1,1,-1],[0,2,-1],[3,7,m]])), m)) # m != -5 -> A
print("Ch3 Q11 det:", sp.expand(det(Matrix([[1,2,1],[3,5,m],[2,4,2]])))) # 0 -> A (no m)
print("Ch3 Q12:", solve(det(Matrix([[1,0,0],[1,1,-1],[2,m,1]])), m)) # m = -1 -> A
A13_3 = Matrix([[1,0,-1],[2,m,0],[-3,0,2]]) * Matrix([[2,1,-1],[1,3,2],[1,5,-2]])
print("Ch3 Q13:", solve(det(A13_3), m)) # m != 0 -> A
A14_3 = Matrix([[1,2,4],[2,-1,m],[0,2,3]]) * Matrix([[1,2,-2],[1,1,2],[3,-2,5]])
print("Ch3 Q14:", solve(det(A14_3), m)) # m != -1/2 -> C
A15_3 = Matrix([[1,0,-1],[2,m,0],[-3,0,2]]) * Matrix([[2,1,-1],[1,3,2],[1,0,1]])
print("Ch3 Q15:", solve(det(A15_3), m)) # det(factor1) = -m, det(factor2)=0!! Check!
print("Ch3 Q15 factor2 det:", det(Matrix([[2,1,-1],[1,3,2],[1,0,1]]))) # 2(3)+1(1)+(-1)(-3) = 10 != 0! Wait check!
print("Ch3 Q15 det(A):", sp.expand(det(A15_3))) # -10m != 0 => m != 0 -> A
A16_3 = Matrix([[1,1,1],[2,3,2],[3,3,5]])
B16_3 = Matrix([[3,2,1],[4,1,0],[1,0,0]])
print("Ch3 Q16 det(A), det(B):", det(A16_3), det(B16_3), "res:", 2**3 * Rational(1, det(A16_3)) * det(B16_3)**2019) # 2, -1 -> 8/2*(-1) = -4 -> C
# Q17: det(2A^-1) for n=3, det(A)=-3 => 8 / (-3) = -8/3 -> C
A18_3 = A16_3
B18_3 = Matrix([[1,1,1],[2,1,0],[1,0,0]])
print("Ch3 Q18:", Rational(1, det(A18_3)) * det(B18_3)**2019) # -1/2 -> B
A19_3 = Matrix([[1,0,2],[1,-1,-2],[2,-1,1]])
B19_3 = Matrix([[2,3,2],[3,1,0],[1,0,0]])
print("Ch3 Q19 det(A), det(B):", det(A19_3), det(B19_3), "res:", 2**3 * det(A19_3)**2019 * Rational(1, det(B19_3))) # det(A)=-1, det(B)=-1 -> 8*(-1)*(-1)?? Wait check!
# Q20: 3^3 * 2 * 3 = 162 -> A
A21_3 = Matrix([[1,-1],[2,3]])
B21_3 = Matrix([[2,5],[-1,-4]])
# (2A + B)X = A^T - B => X = (2A + B)^-1 (A^T - B)
X21_3 = (2*A21_3 + B21_3).inv() * (A21_3.T - B21_3)
print("Ch3 Q21 det(X):", det(X21_3)) # 0 -> B (wait check A^T - B)
print("Ch3 Q22 det(X):", sp.simplify(det(Matrix([[1,2],[5,m]]) * Matrix([[1,5],[2,0]]).inv()))) # (10-m)/10 -> A
# Q23: det(f(A)) = det(f([[1,0],[-1,m]])) = f(1)*f(m) = (3-4+5-2)*(3m^3-4m^2+5m-2) = 2*(3m^3-4m^2+5m-2) = 6m^3-8m^2+10m-4 -> A
A23_3 = Matrix([[1,0],[-1,m]])
fA23 = 3*A23_3**3 - 4*A23_3**2 + 5*A23_3 - 2*eye(2)
print("Ch3 Q23:", sp.expand(det(fA23)))
# Q24: deg(f(x))
f24 = det(Matrix([[1,3,-1,2],[5,2,0,4],[x,2,x**3,x**2+5],[4,-1,7,2]]))
print("Ch3 Q24 f(x):", sp.expand(f24), "deg:", sp.degree(f24, x)) # deg 3 -> B
A25_3 = Matrix([[1,0,1],[-2,-1,0],[0,1,-2]])
print("Ch3 Q25 det(f(A)):", det(A25_3**2 + 5*A25_3 - eye(3))) # -9 -> C
# Q26: A in M_3, det(A)=2, det(2 P_A^2) = 2^3 * (det(A)^2)^2 = 8 * 16 = 128 = 2^7 -> A
# Q27: A in M_2, det(-A^T)=3 => (-1)^2 det(A)=3 => det(2A^-1)=2^2/3 = 4/3 -> D
# Q28: A in M_3, det(A^-1)=2 => det((2A)^-1) = 1/8 * 2 = 1/4 -> B
# Q29: A in M_3, det(-A^T)=a => -det(A)=a => det(A)=-a => det(11A^-1) = -11^3/a -> A
# Q30: A in M_2, det(-A^T)=a => det(A)=a => 2*det(3A^-1) = 2*9/a = 18/a -> A
# Q31: det(3 A^5 B^T) for 2x2: 3^2 * (2a-1)^5 * (2b+3) = 9(2a-1)^5(2b+3) -> A
A32_3 = Matrix([[1,1,2],[1,-1,0],[2,3,1]])
print("Ch3 Q32 det(2A^-1):", 2**3 / det(A32_3)) # 2 -> D
A33_3 = Matrix([[2,1,3],[-1,5,1],[0,2,1]])
print("Ch3 Q33 det(P_A):", det(A33_3)**2) # 9 -> C
# Q34: 2 * (-1) * (1/2) * 3 = -3 -> B
A35_3 = Matrix([[1,2,-3,1],[2,1,-1,3],[3,1,-4,-2],[x,x**2,x**3,x**4]])
print("Ch3 Q35 coeff x^3:", sp.Poly(sp.expand(det(A35_3)), x).coeff_monomial(x**3)) # -36 -> D

print("\n=== CH4: HE PHUONG TRINH ===")
# Q3:
M4_3 = Matrix([[1,1,1,1,1],[2,3,4,-1,3],[3,1,2,5,2],[4,6,3,m,1]])
print("Ch4 Q3 det(A)=0:", solve(det(M4_3[:,:4]), m)) # 14/3 -> B
for v in [Rational(15,6), Rational(14,3), Rational(19,3), Rational(21,5)]:
    print("  m=", v, "rA=", M4_3[:,:4].subs(m,v).rank(), "rAB=", M4_3.subs(m,v).rank())
# Q4:
A4_4 = Matrix([[1,2,-2,2],[1,7,-2,5],[2,5,1,3],[1,3,3,1]])
print("Ch4 Q4 sol:", sp.linsolve(A4_4, x, y, z)) # (-20, 9, 1) -> D
# Q5:
M4_5 = Matrix([[1,1,-2,1],[2,3,-3,5],[3,m,-7,4]])
print("Ch4 Q5:", [ (v, M4_5[:,:3].subs(m,v).rank(), M4_5.subs(m,v).rank()) for v in [2,4] ]) # m=4 -> C? Wait check det(M4_5[:,:3])
print("Ch4 Q5 det:", solve(det(M4_5[:,:3]), m)) # 4 -> D! Wait check rA, rAB at m=4!
# Q6:
M4_6 = Matrix([[1,2,2,0],[1,3,2,2],[1,2,1,2],[1,1,1,m]])
print("Ch4 Q6 det=0:", solve(det(M4_6), m)) # 0 -> C
# Q7:
M4_7 = Matrix([[1,1,1,1,0],[2,1,3,4,0],[3,4,2,5,0],[2,1,1,-3,4]])
print("Ch4 Q7 sol:", sp.linsolve(M4_7, x, y, z, t)) # (3, -4, 2, 0) -> B
# Q8: 2x - 4y + 6z = 0 -> x = 2a - 3b -> C
# Q9:
print("Ch4 Q9 Cramer:", solve(det(Matrix([[2,3,m],[3,2,-1],[1,2,-3]])), m)) # m != -2 -> A
# Q10:
print("Ch4 Q10 trivial:", solve(det(Matrix([[1,-1,-2],[1,2,-1],[2,-2,-m]])), m)) # m != 4 -> D
# Q11:
M4_11 = Matrix([[3,2,1,-2,0],[2,1,2,-3,-1],[3,6,-1,5,-2],[1,2,-5,6,4]])
print("Ch4 Q11 rA, rAB:", M4_11[:,:4].rank(), M4_11.rank()) # 3, 3 -> 1 free param -> B
# Q12: same as Q6 -> m=0 -> D
# Q13:
M4_13 = Matrix([[1,1,-1,1,2],[2,3,-5,6,7],[5,6,-6,7,13],[7,9,-11,13,16]])
print("Ch4 Q13 linsolve:", sp.linsolve(M4_13, x, y, z, t)) # check A, B, C!
# Q14: 3x4 homogeneous -> always -> D
# Q15:
M4_15 = Matrix([[1,-1,-2,3],[1,-2,4,1],[2,-1,-m,2]])
print("Ch4 Q15 det=0:", solve(det(M4_15[:,:3]), m)) # m=10 -> check rA, rAB at m=10!
print("  m=10 rA, rAB:", M4_15[:,:3].subs(m,10).rank(), M4_15.subs(m,10).rank()) # 2, 3 -> inconsistent at 10 => consistent iff m != 10 -> C!
# Q16:
print("Ch4 Q16:", solve(det(Matrix([[1,-1,1],[1,m,-1],[2,1,-1]])), m)) # m != -1 -> D
# Q17:
M4_17 = Matrix([[1,2,-2,1],[2,3,-5,2],[1,-1,-m,3]])
print("Ch4 Q17 det=0:", solve(det(M4_17[:,:3]), m)) # m = -1 -> D
# Q18:
print("Ch4 Q18:", solve(det(Matrix([[1,1,-1,1],[3,4,-5,6],[5,6,-6,7],[7,9,-11,m]])), m)) # m = 13 -> D
# Q19:
M4_19 = Matrix([[1,1,3,2],[1,2,3,-m],[3,5,2*m+1,m-2]])
print("Ch4 Q19: 3 eqs 4 unknowns => always infinite! -> A")
# Q20:
print("Ch4 Q20:", solve(det(Matrix([[1,2,1],[2,1,3],[3,3,m]])), m)) # m = 4 -> A
# Q21:
print("Ch4 Q21:", solve(det(Matrix([[2,-3,-1],[1,-2,1],[3,1,-m]])), m)) # m != -18 -> D
# Q22:
print("Ch4 Q22:", solve(det(Matrix([[1,1,1,-1],[2,3,3,-2],[3,2,2,m],[4,5,3,m]])), m)) # m != -3 -> A
# Q23:
M4_23 = Matrix([[1,1,2,1],[2,2,4,2],[3,2,m,5]])
for v in [1, 2, 0]:
    print("Ch4 Q23 m=", v, "rA,rAB:", M4_23[:,:3].subs(m,v).rank(), M4_23.subs(m,v).rank()) # rank always 2 for both -> no m -> A!
# Q24:
M4_24 = Matrix([[1,2,-1,1],[2,5,-5,0],[5,11,-m,m+3]])
for v in [-1, 5, 3, 8]:
    print("Ch4 Q24 m=", v, "rA,rAB:", M4_24[:,:3].subs(m,v).rank(), M4_24.subs(m,v).rank())
print("Ch4 Q24 det=0:", solve(det(M4_24[:,:3]), m)) # 8 -> D
# Q25:
M4_25 = Matrix([[1,1,1,1,1],[2,3,4,-1,3],[3,1,2,5,2],[4,6,3,m,1]])
print("Ch4 Q25 det=0:", solve(det(M4_25[:,:4]), m)) # 14/3 -> C
# Q26:
M4_26 = Matrix([[1,1,-2,1],[2,3,-3,5],[3,m,-7,4]])
print("Ch4 Q26 det=0:", solve(det(M4_26[:,:3]), m), "rA,rAB at 4:", M4_26[:,:3].subs(m,4).rank(), M4_26.subs(m,4).rank()) # m=4 -> wait! Choices are {m!=2, forall m, no m, m=2}!!
# Check Q26 at m=2: det=2 !=0 -> unique sol! At m=4 -> rA=2, rAB=3 (inconsistent)! So NO m gives infinite solutions -> C!
# Q27:
M4_27 = Matrix([[1,2,1,1],[1,5,3,5],[3,7,m**2,5]])
print("Ch4 Q27 det=0:", solve(det(M4_27[:,:3]), m))
for v in [2, -2]:
    print("  m=", v, "rA,rAB:", M4_27[:,:3].subs(m,v).rank(), M4_27.subs(m,v).rank()) # m = +-2 -> D!
# Q28:
I28 = Matrix([[1,2,2],[3,4,6],[2,5,m]])
II28 = Matrix([[1,1,2],[2,3,4],[5,7,10]])
print("Ch4 Q28 null(II):", [v.T for v in II28.nullspace()])
# Plug null(II) vector into row 3 of I28 (since I28 has m=4? Let's check!)
print("Ch4 Q28 det(I):", solve(det(I28), m), "null(I) at m=4:", [v.T for v in I28.subs(m, 4).nullspace()])
# Q29-30:
M4_29 = Matrix([[1,2,-1,1],[2,5,-3,4],[5,4,-m,m]])
print("Ch4 Q29 det=0:", solve(det(M4_29[:,:3]), m)) # m = -1
print("Ch4 Q30 at m=-1: rA, rAB:", M4_29[:,:3].subs(m,-1).rank(), M4_29.subs(m,-1).rank()) # 2 vs 3 => no m -> D!
