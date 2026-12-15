"""Verify Ch5 (35) and Ch6 (numerical Q1-30) using SymPy."""
import sympy as sp
from sympy import Matrix, Rational, symbols, solve, det, eye

m, x, y, z, t = symbols('m x y z t', real=True)

print("=== CH5: UNG DUNG ===")
# Q1: Markov M, X0=[100,250,200] -> X1[1]
M1 = Matrix([[Rational(7,10), Rational(1,10), Rational(4,10)],
             [Rational(2,10), Rational(6,10), 0],
             [Rational(1,10), Rational(3,10), Rational(6,10)]])
print("Ch5 Q1 X1:", (M1 * Matrix([100,250,200])).T) # 170 -> A

# Q2: A=200000, S=60000; 11% A->S, 14% S->A; 2021->2024 is 3 years
M2 = Matrix([[Rational(89,100), Rational(14,100)], [Rational(11,100), Rational(86,100)]])
x0_2 = Matrix([200000, 60000])
x3_2 = M2**3 * x0_2
print("Ch5 Q2 X3:", x3_2.T, "diff A:", float(x3_2[0] - 200000)) # -31450 -> A

# Q3: 2020->2026 is 2 steps of 3 years
P3 = Matrix([[Rational(60,100), Rational(20,100), Rational(5,100)],
             [Rational(20,100), Rational(70,100), Rational(15,100)],
             [Rational(20,100), Rational(10,100), Rational(80,100)]])
print("Ch5 Q3 P^2 X0:", ((P3**2 * Matrix([25, 20, 55])).T)) # 21.05% -> C

# Q4: 8% ven->tt, 7% tt->ven; total 6M, eq -> 0.08*v = 0.07*c, v+c=6 => v=2.8M, moving = 0.08*2.8 = 0.224M -> B
v4, c4 = symbols('v4 c4')
s4 = solve([Rational(8,100)*v4 - Rational(7,100)*c4, v4 + c4 - 6], [v4, c4])
print("Ch5 Q4 eq:", s4, "moving:", float(Rational(8,100)*s4[v4]))

# Q5-7: Restaurant 3 branches
M5 = Matrix([[Rational(7,10), Rational(3,10), Rational(3,10)],
             [Rational(2,10), Rational(3,10), Rational(1,10)],
             [Rational(1,10), Rational(4,10), Rational(6,10)]]) # B
print("Ch5 Q6 X3:", (M5**3 * Matrix([10000, 10000, 10000])).T) # C3=12540 -> D
a, b, c = symbols('a b c')
s7 = solve(list((M5 - eye(3))*Matrix([a, b, c])) + [a + b + c - 30000], [a, b, c])
print("Ch5 Q7 eq:", s7) # b = 5625 -> A

# Q8: M=[[0.82,0.13,0.15],[0.1,0.75,0.12],[0.08,0.12,0.73]], X0=[50000,70000,80000]
# From X and Y to Z = 0.08*50000 + 0.12*70000 = 4000 + 8400 = 12400 -> C
print("Ch5 Q8:", Rational(8,100)*50000 + Rational(12,100)*70000)

# Q9-11: Nonprofit: 40% contrib->non, 13.5% non->contrib; X0=[223, 386]
M9 = Matrix([[Rational(60,100), Rational(135,1000)], [Rational(40,100), Rational(865,1000)]]) # B
print("Ch5 Q10 X2 (year 2 vs 3):", (M9**2 * Matrix([223, 386])).T, "X3:", (M9**3 * Matrix([223, 386])).T)
s11 = solve(list((M9 - eye(2))*Matrix([a, b])) + [a + b - (223 + 386)], [a, b])
print("Ch5 Q11 eq:", {k: float(v) for k, v in s11.items()}) # (154, 455) -> B

# Q12: X,Y,Z networks
M12 = Matrix([[Rational(66,100), Rational(5,100), Rational(10,100)],
              [Rational(24,100), Rational(75,100), Rational(12,100)],
              [Rational(10,100), Rational(20,100), Rational(78,100)]])
print("Ch5 Q12 X2:", [float(v) for v in (M12**2 * Matrix([2, 1, Rational(3,2)]))]) # 1.2335 -> 1.23 (B/C)

# Q13-14: Canteen -> 44.4% (D), 3 (A)

# Q15: Leslie 3 classes (10y steps): 20y = 2 steps, X0=(100,100,100)
L15 = Matrix([[0, 3, 2], [Rational(5,10), 0, 0], [0, Rational(3,10), 0]])
print("Ch5 Q15 X2:", (L15**2 * Matrix([100, 100, 100])).T) # 210 -> A

# Q16-18: 9-month cycle sold at 9m, 3m steps -> L16 D
L16 = Matrix([[1, 6, 2], [Rational(8,10), 0, 0], [0, Rational(9,10), 0]])
X16_0 = Matrix([100, 0, 0])
steps16 = [X16_0]
for _ in range(4):
    steps16.append(L16 * steps16[-1])
print("Ch5 Q17 X4 (1y):", [float(v) for v in steps16[4]]) # III = 417.6 -> 418 -> A
print("Ch5 Q18 sum newborns X1..X4:", sum(float(steps16[i][0]) for i in range(1, 5)), "with X0:", sum(float(steps16[i][0]) for i in range(0, 5)))

# Q19: Seafood open class 3
L19 = Matrix([[Rational(1,10), Rational(5,10), Rational(4,10)],
              [Rational(6,10), 0, 0],
              [0, Rational(6,10), Rational(7,10)]])
print("Ch5 Q19 X3:", [float(v) for v in (L19**3 * Matrix([10000, 10000, 10000]))]) # type 2 = 5520 -> B

# Q20:
L20 = Matrix([[Rational(2,10), 4, 2], [Rational(6,10), 0, 0], [0, Rational(9,10), 0]])
x20_3 = L20**3 * Matrix([1000, 0, 0])
print("Ch5 Q20 X3:", [float(v) for v in x20_3], "sum:", float(sum(x20_3))) # 4160 -> C

# Q21:
L21 = Matrix([[0, 3, 2], [Rational(4,10), 0, 0], [0, Rational(3,10), 0]])
print("Ch5 Q21 X2:", (L21**2 * Matrix([100, 100, 100])).T) # 180 -> A

# Q22:
L22 = Matrix([[1, 3, Rational(9,4)], [Rational(6,10), 0, 0], [0, Rational(8,10), 0]])
print("Ch5 Q22 X3:", (L22**3 * Matrix([1000, 500, 0])).T) # 1200 -> A

# Q23: 20y steps -> 40y = 2 steps
L23 = Matrix([[Rational(45,100), Rational(84,100), Rational(995,10000)],
              [Rational(991,1000), 0, 0],
              [0, Rational(983,1000), 0]])
print("Ch5 Q23 X2:", [float(v) for v in (L23**2 * Matrix([Rational(37,10), Rational(27,10), Rational(33,10)]))]) # X2 ~ 4.22 -> D (4.2)

# Q24: Circuit 1: R1=2, R2=3, R3=1, V1=12, V2=4
# Node left (V=0), node right = V_r (or mesh equations):
# Top branch: +V1 - I1*R1? Look at screenshot:
# Left vertical branch has I1 going DOWN, middle branch has I2 going RIGHT (entering right node), bottom has I3 going DOWN/RIGHT?
# Let's test both signs of V1/V2 to match {1.35, 1.81, 1.45, 3.72}:
# Using nodal analysis between Left node (0) and Right node (u):
# Wait: Top has R1 (2 ohm) and V1 (12V, + on left, - on right => right potential after source = V_left - 12 or +12):
# If top V1 pushes current LEFT (+ on left): I_top_left = (u + 12)/2; middle = u/3; bottom (V2 + on right => pushes LEFT): (u - 4)/1? No wait:
# Try all 4 polarity combinations for (V1, V2) across 2, 3, 1 ohm to see exact match!
R1, R2, R3 = 2, 3, 1
for s1 in [1, -1]:
    for s2 in [1, -1]:
        u = symbols('u')
        # KCL at right node: (u - s1*12)/2 + u/3 + (u - s2*4)/1 = 0
        u_val = solve((u - s1*12)/R1 + u/R2 + (u - s2*4)/R3, u)[0]
        i3_val = abs(float((u_val - s2*4)/R3))
        print(f"Ch5 Q24 s1={s1}, s2={s2}: |I3|={i3_val:.4f}")

# Q25: R1=4, R2=2, R3=6, V1=10 (+ top), V2=5 (+ top)
# Top junction potential u, bottom ground=0 -> (u - 10)/4 + u/6 + (u - 5)/2 = 0
u25 = symbols('u25')
u25_val = solve((u25 - 10)/4 + u25/6 + (u25 - 5)/2, u25)[0]
print("Ch5 Q25 I3:", float(u25_val/6)) # 0.909 -> 0.91 -> C!

# Q26: R1=1, R2=2, R3=3, V1=6 (+ top), V2=4 (+ top), V3=2 (+ top)
u26 = symbols('u26')
u26_val = solve((u26 - 6)/1 + (u26 - 4)/2 + (u26 - 2)/3, u26)[0]
print("Ch5 Q26 |I2|:", abs(float((u26_val - 4)/2))) # 0.1818 -> 0.18 -> B!

# Q27: Three clockwise meshes I1, I2, I3:
# Mesh 1 (top-left): 5*I1 + 1*(I1 - I2) + 3*(I1 - I3) = 7 -> 9*I1 - I2 - 3*I3 = 7
# Mesh 2 (bot-left): 7*I2 + 1*(I2 - I1) + 4*(I2 - I3) = 15 -> -I1 + 12*I2 - 4*I3 = 15
# Mesh 3 (right): 4*I3 + 1*I3 + 8*I3 + 3*(I3 - I1) + 4*(I3 - I2) = -10 -> -3*I1 - 4*I2 + 20*I3 = -10 (or +10?)
I1, I2, I3 = symbols('I1 I2 I3')
for sign7 in [1, -1]:
    for sign15 in [1, -1]:
        for sign10 in [1, -1]:
            sol27 = solve([
                9*I1 - I2 - 3*I3 - sign7*7,
                -I1 + 12*I2 - 4*I3 - sign15*15,
                -3*I1 - 4*I2 + 20*I3 - sign10*10
            ], [I1, I2, I3])
            print(f"Ch5 Q27 s7={sign7} s15={sign15} s10={sign10}: |I1|={abs(float(sol27[I1])):.4f}, I1={float(sol27[I1]):.4f}")

# Q28: Flowers -> 10r + 20l + 16*220 = 7420 => 10r + 20l = 3900; 30r + 24l + 29*220 = 13760 => 30r + 24l = 7380
r28, l28, m28 = symbols('r28 l28 m28')
s28 = solve([10*r28 + 20*l28 + 16*220 - 7420, 30*r28 + 24*l28 + 29*220 - 13760, 20*r28 + 22*l28 + m28*220 - 10040], [r28, l28, m28])
print("Ch5 Q28:", s28) # m=20 -> B

# Q29: Chemicals
A29 = Matrix([[1.5, 3.6, 5.3], [2.5, 4.3, 2.4], [2.7, 5.5, 3.2]])
B29 = Matrix([25.07, 22.36, 28.14])
print("Ch5 Q29:", [round(float(v), 3) for v in A29.inv()*B29]) # y=3.0 -> C

# Q30: Construction materials
# Solve coefficients c1*(213, 358, 142) + c2*(497, 642, 284) = (355, 210, 142)
c1, c2 = symbols('c1 c2')
sc30 = solve([213*c1 + 497*c2 - 355, 358*c1 + 642*c2 - 210, 142*c1 + 284*c2 - 142], [c1, c2])
print("Ch5 Q30 coeffs:", sc30, "cost:", sc30[c1]*715 + sc30[c2]*1793) # 1972 -> C

# Q31: Fabric
A31 = Matrix([[5,3,4],[8,10,9],[15,22,18]])
B31 = Matrix([1440, 3110, 6260])
print("Ch5 Q31:", (A31.inv()*B31).T) # [120, 80, 150] -> C

# Q32: Stationery (5,3,2)=37, (6,2,3)=41 -> find (55,25,25) = 5*(11,5,5) = 5*((5,3,2)+(6,2,3)) = 5*(37+41) = 390 -> B
print("Ch5 Q32:", 5*(37+41))

# Q33: Menu
A33 = Matrix([[0.083, 0.34, 0.12], [0.108, 0.22, 0.22], [0.7, 0.22, 0.2]])
B33 = Matrix([95.746, 82.296, 140.6])
print("Ch5 Q33:", [round(float(v), 2) for v in A33.inv()*B33]) # X2 = 220 -> B

# Q34: Loan
s34 = solve([x + y + z - 1818, 0.08*x + 0.10*y + 0.12*z - 184.44, y - 4*z], [x, y, z])
print("Ch5 Q34:", s34) # y=1320 -> D

# Q35: Scores 8,9,10 (10 students, sum=87, n9+n10=n8) -> n8=5, n9+n10=5, 8*5 + 9*n9 + 10*n10 = 87 => 9*(5-n10)+10*n10 = 47 => n10 = 2 -> A
n8, n9, n10 = symbols('n8 n9 n10')
print("Ch5 Q35:", solve([n8 + n9 + n10 - 10, 8*n8 + 9*n9 + 10*n10 - 87, n9 + n10 - n8], [n8, n9, n10]))

print("\n=== CH6: KHONG GIAN VECTOR (Q1-Q30) ===")
print("Ch6 Q1:", solve(det(Matrix([[1,1,1],[1,2,3],[0,2,m]])), m)) # Wait: 4 vectors in R^3! Check rank of 4x3!
M6_1 = Matrix([[1,1,1],[1,2,3],[0,1,2],[0,2,m]])
for v in [4, 2, 0]:
    print("  Q1 m=", v, "rank=", M6_1.subs(m, v).rank()) # row3=(0,1,2), row2-row1=(0,1,2), row4=(0,2,m) => m!=4 -> rank 3 -> B!
M6_2 = Matrix([[1,1,1],[1,2,3],[3,4,5],[1,1,m]])
for v in [1, 2]:
    print("  Q2 m=", v, "rank=", M6_2.subs(m, v).rank()) # m=1 -> rank 2 -> B!
M6_3 = Matrix([[1,2,3],[2,4,6],[3,4,m]])
print("Ch6 Q3 det:", det(M6_3)) # 0 -> no m -> D!
M6_4 = Matrix([[1,1,-1],[2,3,5],[3,m,m+4]])
print("Ch6 Q4 det:", solve(det(M6_4), m)) # 14/3 -> m != 14/3 -> A!
M6_5 = Matrix([[1,1,1,1],[2,1,3,0],[3,2,1,1],[4,3,1,m]])
print("Ch6 Q5 det:", solve(det(M6_5), m)) # m != 2 -> A!
M6_6 = Matrix([[1,2,1],[m,1,3],[m,3,-1]])
print("Ch6 Q6 det=0:", solve(det(M6_6), m)) # 5 -> A!
M6_7 = Matrix([[1,1,1,1],[2,1,3,4],[3,2,1,m],[1,0,2,3]])
print("Ch6 Q7 det:", det(M6_7)) # check!
M6_8 = Matrix([[1,2,1,2],[1,-1,0,1],[1,3,1,m]])
print("Ch6 Q8 cols 1..3 rank:", M6_8[:,:3].rank(), "det(1,2,4):", solve(det(M6_8[:,[0,1,3]]), m)) # m=2 -> A!
# Q9:
print("Ch6 Q9:", solve(det(Matrix([[1,0,0],[1,1,1],[1,1,m]])), m)) # m = 1 -> D!
# Q10:
M6_10 = Matrix([[1,2,1,4],[1,1,2,5],[0,-1,0,-1],[0,3,1,5]])
print("Ch6 Q10 rank V:", M6_10.rank(), "m:", solve(det(M6_10[:,[0,1,2]].row_join(Matrix([3,-1,2,m]))), m)) # check rank of 4 vectors!
# Q11: V = <(1,1,0), (2,1,3), (1,0,3)> -> rank 2, basis {(3,1,6),(1,2,m)} => (1,2,m) in V
print("Ch6 Q11:", solve(det(Matrix([[1,2,1],[1,1,2],[0,3,m]])), m)) # m = -3 -> A!
print("Ch6 Q12:", solve(det(Matrix([[m,1,3],[m,-2,1],[1,-1,1]])), m)) # m != 7/5 -> B!
print("Ch6 Q13:", solve(det(Matrix([[2,3,1],[m,2,1],[1,1,1]])), m)) # m != 3/2 -> B!
# Q14: V = <(1,1,1),(2,1,0),(5,3,1)> -> rank 2 -> D!
print("Ch6 Q14 rank:", Matrix([[1,1,1],[2,1,0],[5,3,1]]).rank())
E15 = Matrix([[1,1,-1],[1,0,0],[1,1,2]])
print("Ch6 Q15 [x]_E:", (E15.inv() * Matrix([1,4,1])).T) # (4, -3, 0)^T -> C!
# Q16:
E16 = Matrix([[1,1,1],[0,1,1],[0,0,1]])
print("Ch6 Q16:", (E16.inv() * Matrix([3,1,5])).T) # (2, -4, 5)^T -> A!
# Q18:
E18 = Matrix([[1,2,1],[1,3,1],[1,1,3]])
print("Ch6 Q18:", (E18 * Matrix([3,-4,5])).T) # (0, -4, 14) -> A!
# Q19: E = {x+y+z, x+y, x} => coords of 2x - 3y + 4z:
E19 = Matrix([[1,1,1],[1,1,0],[1,0,0]])
print("Ch6 Q19:", (E19.inv() * Matrix([2,-3,4])).T) # (4, -7, 5)^T -> A!
# Q20: transition from E={x+1, 2x+3} to F={2x+1, 7x+4} -> F^-1 E in basis {x, 1}
E20 = Matrix([[1,2],[1,3]])
F20 = Matrix([[2,7],[1,4]])
print("Ch6 Q20 P_{F<-E}:", F20.inv() * E20) # [[2,-3],[1,-1]]? Check!
# Q21: {x^2+2x+1, 2x^2+x+3, -x^2-x}, p=-x^2+7x-2
E21 = Matrix([[1,2,-1],[2,1,-1],[1,3,0]])
print("Ch6 Q21:", (E21.inv() * Matrix([-1,7,-2])).T) # (5,-3,0) -> C!
# Q22:
E22 = Matrix([[0,0,0,1],[0,0,1,-1],[0,1,-2,1],[1,-3,3,-1]])
print("Ch6 Q22:", (E22.inv() * Matrix([0,3,-4,5])).T) # (0,4,2,3) -> A!
# Q23:
E23 = Matrix([[1,2,3],[1,1,1],[1,1,-1]])
print("Ch6 Q23:", (E23.inv() * Matrix([2,4,4])).T) # (5,-4,1) -> D!
# Q24: [p]_E = (1,-1,1)^T in {1, 1-x, (1-x)^2} -> find in {x^2, 2x, x+1}
E24 = Matrix([[0,0,1],[0,-1,-2],[1,1,1]]) # cols in {x^2, x, 1}
p24 = E24 * Matrix([1,-1,1])
F24 = Matrix([[1,0,0],[0,2,1],[0,0,1]])
print("Ch6 Q24:", (F24.inv() * p24).T) # (1,-1,2) -> D!
# Q25: 4 -> D (4,2,3,0)^T
# Q26: matrices as columns in {e11, e12, e21, e22}
E26 = Matrix([[1,1,2,1],[1,1,3,-1],[1,1,1,0],[1,0,4,0]])
print("Ch6 Q26:", (E26.inv() * Matrix([10,14,6,21])).T) # (5, -3, 4, 0) -> C!
# Q27:
E27 = Matrix([[1,1,1],[1,1,2],[2,1,1]])
F27 = Matrix([[1,1,1],[1,1,0],[1,0,1]])
print("Ch6 Q27 [x]_F:", (F27.inv() * E27 * Matrix([2,3,-4])).T) # (1, -2, 4) -> B!
# Q28: p(x) = 3(x^2+x+2) - 4(2x^2-3x+5) + 5(x+1)
print("Ch6 Q28:", sp.expand(3*(x**2+x+2) - 4*(2*x**2-3*x+5) + 5*(x+1))) # -5x^2 + 20x - 9 -> B!
# Q29:
E29 = Matrix([[1,2,1],[1,1,2],[1,1,1]])
F29 = Matrix([[1,1,1],[1,0,1],[0,1,1]])
print("Ch6 Q29:", (E29.inv() * F29 * Matrix([2,3,1])).T) # (1, 2, -1) -> D!
# Q30:
E30 = Matrix([[1,2,1],[1,1,2],[1,1,1]])
F30 = Matrix([[1,0,1],[0,1,1],[1,1,1]])
print("Ch6 Q30 P_{F<-E}:", F30.inv() * E30) # [[0,0,-1],[0,-1,0],[1,2,2]] -> D!
