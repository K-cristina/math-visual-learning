# Northstar Explanation Examples v0.1 — Five Quadratic-Function Items

- **Status**: Draft — author review complete; independent teacher review pending
- **Task**: EXPL-002
- **Date**: 2026-12-11
- **Source item bank**: [Quadratic Function Test Set v0.2](./quadratic-function-test-set-v0.2-zh.md)
- **Specification**: [Northstar Explanation Specification v0.1](../specifications/explanation-specification-v0.1.md)

## 0. How to read this document

Each item includes:
1. A conventional worked solution (baseline).
2. A Northstar explanation (structure, strategic motivation, reasoning).
3. A likely error branch. Since no individual student's working is attached, these are **potential item-related pitfalls**, not diagnoses of a real learner.
4. A learner-generation prompt with staged reveal.
5. Feedback guidance.
6. An independent follow-up task.

The five examples are authored drafts. They have not yet been reviewed by an independent high-school mathematics teacher or tested with students. Do not treat them as approved golden examples.

---

## Q03 — Compare the effect of parameter a

### Item

Compare:
\[
f(x)=0.5(x-2)^2+1,\qquad g(x)=-2(x-2)^2+1.
\]
Describe their similarities and differences.

### Correct mathematical result

- Both have vertex \((2,1)\) and axis of symmetry \(x=2\).
- \(f\) opens upward because its coefficient \(a=0.5>0\).
- \(g\) opens downward because its coefficient \(a=-2<0\).
- Since \(|-2|>|0.5|\), \(g\) is narrower/steeper than \(f\).
- The two graphs share the vertex but are not the same shape or orientation.

### A. Conventional worked solution

Both functions are in vertex form \(y=a(x-h)^2+k\). Their \(h=2\) and \(k=1\), so both vertices are \((2,1)\), and both axes are \(x=2\). The coefficient of \(f\) is positive, so it opens upward. The coefficient of \(g\) is negative, so it opens downward. Also, \(|-2|>|0.5|\), so \(g\) is narrower than \(f\).

### B. Northstar explanation

**1. 先看结构，不急着比较图形**

两式都已经是顶点式 \(y=a(x-h)^2+k\)。先把参数角色拆开：
- \(h\) 决定顶点的横坐标；
- \(k\) 决定顶点的纵坐标；
- \(a\) 决定开口方向和相对宽窄。

**为什么先比较 h、k？** 因为题目问相同点和不同点。先找不变量，能避免把位置变化和形状变化混在一起。

两式的 \(h=2,k=1\)，所以顶点和对称轴相同。接下来只需比较 \(a\)。

**2. 为什么看 a 的符号和绝对值？**

- 符号回答“向上还是向下”：正数向上，负数向下。
- 绝对值回答“相对宽窄”：在顶点相同的情况下，\(|a|\) 越大，离开顶点时函数值变化越快，抛物线越窄。

因此，\(f\) 向上开口，\(g\) 向下开口；\(g\) 的绝对值系数更大，所以更窄。

**3. 用一个同样的横向偏移检查宽窄**

取离对称轴同样远的点，例如 \(x=3\)：
\[
f(3)=0.5(1)^2+1=1.5,\qquad
g(3)=-2(1)^2+1=-1.
\]
两者相对顶点的纵向变化量分别为 \(0.5\) 和 \(-2\)，变化量的绝对值为 \(0.5\) 和 \(2\)。这也说明 \(g\) 更陡。这里的数值检查用于帮助理解，不替代对参数作用的解释。

### C. 易错分支

**可能错误：** “\(a=-2\) 比 \(a=0.5\) 小，所以 \(g\) 的开口更宽。”

- **为什么容易这样想：** 把数值大小和绝对值大小混为一谈。
- **问题在哪里：** 开口宽窄比较的是 \(|a|\)，不是直接比较带符号的 \(a\)。
- **反例检查：** \(|-2|=2\)，而 \(|0.5|=0.5\)。在相同的横向距离 1 处，纵向变化量的绝对值分别为 2 和 0.5。
- **修正：** 先用符号判断方向，再用绝对值判断相对宽窄。

### D. 轮到你推理

先不要看下一段：

1. 如果把 \(f\) 的系数从 \(0.5\) 改成 \(-0.5\)，哪些性质改变，哪些保持不变？
2. 如果系数从 \(0.5\) 改成 \(3\)，顶点、开口方向和宽窄分别怎样变化？说明你使用的是系数的哪个特征。

**参考反馈（教师/系统使用，不先展示）：**
- 第 1 题：开口方向改变；顶点、对称轴和宽窄不变。
- 第 2 题：顶点不变；仍向上；因绝对值增大，开口变窄。

### E. 独立迁移

已知 \(p(x)=3(x+1)^2-2\)，\(q(x)=-0.25(x+1)^2-2\)。不画图，比较两图像的顶点、对称轴、开口方向和宽窄，并说明判断依据。

### F. 质量与正确性检查

- [x] 顶点、对称轴和开口方向计算正确。
- [x] 宽窄判断基于 \(|a|\)，且比较时顶点相同。
- [x] 没有强制使用动态图；数值检查服务于解释。
- [ ] 教师审核。
- [ ] 学生可理解性试测。

---

## Q07 — Predict the effect of changing |a|

### Item

Compare:
\[
y_1=0.5(x+2)^2-3,\qquad y_2=2(x+2)^2-3.
\]
Which parabola is narrower? Do the vertex and opening direction change?

### Correct mathematical result

- Both vertices are \((-2,-3)\); both axes are \(x=-2\).
- Both open upward.
- \(|2|>|0.5|\), so the second parabola is narrower/steeper.

### A. Conventional worked solution

Both expressions are in vertex form. Their vertices are \((-2,-3)\), and both open upward. Since the absolute value of the second coefficient is larger, the second parabola is narrower.

### B. Northstar explanation

**1. 先找发生变化的参数**

两式中的 \((x+2)^2\) 和常数项 \(-3\) 完全相同，只有二次项系数从 \(0.5\) 变成 \(2\)。

这提示我们：顶点位置和对称轴可能保持不变，真正需要检查的是开口方向和宽窄。

**2. 为什么系数变大不等于图像整体上移？**

顶点式 \(y=a(x-h)^2+k\) 中，\(k\) 决定顶点的纵坐标，\(h\) 决定横坐标。这里 \(h=-2,k=-3\) 没变，所以顶点没有移动。两个系数都为正，所以开口方向也没有改变。

变化的是 \(|a|\)。当横向距离顶点相同，\((x-h)^2\) 相同，纵向偏移量会随 \(|a|\) 增大而增大。因此第二条曲线更陡、更窄。

### C. 易错分支

**可能错误：** “系数从 0.5 变成 2，图像向上移动了。”

- **错误来源：** 把“函数值变化更快”误认为“整条图像平移”。
- **反例检查：** 两式在 \(x=-2\) 时都等于 \(-3\)，顶点重合。若是整体上下平移，顶点纵坐标也应改变。
- **修正：** 平移要检查 \(h,k\)；开口宽窄要检查 \(|a|\)。

### D. 轮到你推理

若第二个函数改为 \(y_3=-2(x+2)^2-3\)：

1. 顶点会不会移动？
2. 开口方向会不会改变？
3. 与 \(y_1\) 相比，宽窄如何？

**参考反馈：** 顶点不变；因系数变负而向下开口；\(|-2|>|0.5|\)，所以更窄。

### E. 独立迁移

比较 \(r(x)=-0.25(x-4)^2+6\) 和 \(s(x)=-1.5(x-4)^2+6\)。在不画图的情况下，写出相同性质、不同性质，并解释判断依据。

### F. 质量与正确性检查

- [x] 顶点与对称轴符号正确。
- [x] 两函数均向上开口，第二条更窄。
- [x] 错误分支区分了平移与形状变化。
- [ ] 教师审核。
- [ ] 学生可理解性试测。

---

## Q11 — Convert general form to vertex form

### Item A

将 \(y=x^2-6x+5\) 化为顶点式，并写出顶点坐标和最小值。

### Item B

将 \(y=2x^2+8x+1\) 化为顶点式，并写出顶点坐标和最小值。

### Correct mathematical results

- A: \(y=(x-3)^2-4\), vertex \((3,-4)\), minimum \(-4\).
- B: \(y=2(x+2)^2-7\), vertex \((-2,-7)\), minimum \(-7\).

### A. Conventional worked solution

**A 卷：**
\[
y=x^2-6x+5=(x^2-6x+9)-9+5=(x-3)^2-4.
\]
顶点为 \((3,-4)\)，因为二次项系数为正，最小值为 \(-4\)。

**B 卷：**
\[
\begin{aligned}
y&=2(x^2+4x)+1\\
&=2[(x+2)^2-4]+1\\
&=2(x+2)^2-7.
\end{aligned}
\]
顶点为 \((-2,-7)\)，因为二次项系数为正，最小值为 \(-7\)。

### B. Northstar explanation

**1. 为什么想到配方？**

题目给的是一般式，但要求顶点和最小值。一般式不直接显示顶点；顶点式 \(a(x-h)^2+k\) 则直接显示顶点 \((h,k)\)。

因此，我们的目标不是“为了变形而变形”，而是把表达式改写成能直接暴露顶点结构的形式。配方法正好能把关于 \(x\) 的二次式整理成一个完全平方。

**2. A 卷：把二次部分补成平方**

\[
x^2-6x=(x-3)^2-9.
\]
为什么加 9 又减 9？因为 \((x-3)^2=x^2-6x+9\)。加 9 是为了形成完全平方，减 9 是为了保持原式数值不变。

于是：
\[
y=(x-3)^2-4.
\]
现在顶点一眼可读为 \((3,-4)\)。由于平方项前系数为正，平方项最小为 0，所以函数最小值是 \(-4\)。

**3. B 卷：先处理二次项系数**

\[
y=2x^2+8x+1=2(x^2+4x)+1.
\]
先把 2 提出来，再在括号内配方：
\[
x^2+4x=(x+2)^2-4.
\]
代回时，括号内的 \(-4\) 也要乘以外面的 2：
\[
y=2(x+2)^2-8+1=2(x+2)^2-7.
\]
顶点为 \((-2,-7)\)，最小值为 \(-7\)。

### C. 易错分支

**可能错误 1：** A 卷把 \(x^2-6x\) 写成 \((x-3)^2\)，直接丢掉补上的 9。

- **为什么错：** \((x-3)^2=x^2-6x+9\)，并不等于原来的 \(x^2-6x\)。
- **修正：** 加 9 后必须减 9，保证等式值不变。

**可能错误 2：** B 卷写成 \(2(x+2)^2-4+1\)。

- **为什么错：** 括号内的 \(-4\) 仍在外部系数 2 的作用范围内，应该变成 \(-8\)。
- **检查：** 展开 \(2(x+2)^2-7\) 可还原为 \(2x^2+8x+1\)。

### D. 轮到你推理

不先展开完整答案：

1. 对 A 卷，\(x^2-6x\) 应补上多少才能成为完全平方？为什么？
2. 对 B 卷，为什么要先把 2 提出来？如果配方后忘记让外面的 2 乘回常数项，会出现什么错误？

**参考反馈：** 分别为 9；B 卷提取 2 后，括号内配方产生的常数 -4 仍要乘以 2。

### E. 独立迁移

将 \(y=3x^2-12x+7\) 化为顶点式，并说明你为什么先提取二次项系数。求顶点和最小值。

**参考结果：**
\[
y=3(x-2)^2-5,
\]
顶点 \((2,-5)\)，最小值 \(-5\)。

### F. 质量与正确性检查

- [x] A、B 两卷配方等式正确。
- [x] B 卷外部系数正确分配到常数项。
- [x] 最小值判断使用平方非负及正系数条件。
- [ ] 教师审核。
- [ ] 学生可理解性试测。

---

## Q12 — Solve a quadratic inequality using roots and sign

### Item A

解不等式：
\[
(x-1)^2-4>0
\]
并说明两个临界值如何将数轴分成不同区间。

### Item B

解不等式：
\[
-(x+2)^2+9\geq 0
\]
写出临界值并解释解集所在区间。

### Correct mathematical results

- A: roots \(-1,3\); solution \(x<-1\) or \(x>3\).
- B: roots \(-5,1\); solution \(-5\leq x\leq 1\).

### A. Conventional worked solution

**A 卷：**
\[
(x-1)^2-4=(x-3)(x+1).
\]
乘积大于 0 时，两因式同号，因此 \(x<-1\) 或 \(x>3\)。

**B 卷：**
\[
-(x+2)^2+9\geq0
\iff (x+2)^2\leq9
\iff -3\leq x+2\leq3.
\]
所以 \(-5\leq x\leq1\)。

### B. Northstar explanation

**1. 为什么先找临界值？**

不等式表达的是函数值与 0 的大小关系。函数只有在经过零点时，才可能从正变负或从负变正。因此先求函数值为 0 的位置，把数轴分成区间，再判断每个区间的符号。

这里的临界值是边界候选点，不代表所有临界值都一定属于解集。是否包含端点，要回到原不等号判断。

**2. A 卷：利用根和开口方向**

\[
(x-1)^2-4=0
\Rightarrow x=-1\text{ 或 }x=3.
\]
原式对应开口向上的抛物线。两根之间函数值为负，两根外侧为正。题目要求严格大于 0，因此取两根外侧，且不包含根：
\[
x<-1\quad\text{或}\quad x>3.
\]

**3. B 卷：先隔离平方项，再考虑区间**

\[
-(x+2)^2+9\geq0
\Rightarrow (x+2)^2\leq9.
\]
因为把负平方项移到另一边后得到平方不超过 9，所以：
\[
-3\leq x+2\leq3
\Rightarrow -5\leq x\leq1.
\]
这里两个端点都包含，因为原题是不小于 0，函数在两个根处恰好等于 0。

### C. 易错分支

**可能错误 1：** A 卷把两根之间当作解集。

- **为什么容易错：** 只记住“两个根之间”，没有检查抛物线开口方向和函数值符号。
- **反例检查：** 取 \(x=0\)，原式为 \(1-4=-3\)，并不大于 0；取 \(x=4\)，原式为 \(9-4=5\)，满足不等式。
- **修正：** 用开口方向或区间测试点确认符号。

**可能错误 2：** B 卷写成 \(-5<x<1\)。

- **为什么错：** 忘记原题包含等号。
- **检查：** 代入 \(x=-5\) 或 \(x=1\)，原式都等于 0，满足 \(\geq0\)。
- **修正：** 严格不等号不含根，非严格不等号在根处等号成立时包含根。

### D. 轮到你推理

1. A 卷如果改成 \((x-1)^2-4\geq0\)，解集只在哪个地方发生变化？
2. B 卷如果改成 \(-(x+2)^2+9>0\)，端点是否保留？为什么？
3. 你会选哪个测试点检查 A 卷的区间判断？为什么不能只测试一个根？

**参考反馈：** A 卷改为非严格不等号后包含 -1 和 3；B 卷改为严格大于后不包含 -5 和 1。测试点应选在所判断区间内部，根本身只能确认边界处函数值为 0。

### E. 独立迁移

解不等式 \(2(x-1)(x+3)\leq0\)，写出临界值、区间符号判断和最终解集，并解释为什么两个端点被包含。

**参考结果：** 临界值为 -3、1；乘积在两根之间为非正，解集为 \([-3,1]\)。

### F. 质量与正确性检查

- [x] A 卷因式分解、根、严格不等号处理正确。
- [x] B 卷平方不等式变形、区间端点处理正确。
- [x] 使用测试点说明符号判断，不依赖图形作为唯一证据。
- [ ] 教师审核。
- [ ] 学生可理解性试测。

---

## Q13 — Build a quadratic model for a rectangle with fixed perimeter

### Item A

一个矩形的周长为 20 个单位。设其中一条边长为 \(x\)，写出矩形面积关于 \(x\) 的函数关系，确定 \(x\) 的实际取值范围，并求面积的最大值。

### Item B

一个矩形的周长为 28 个单位。设其中一条边长为 \(x\)，完成相同任务。

### Correct mathematical results

- A: other side \(10-x\); \(A(x)=x(10-x)=-(x-5)^2+25\); domain \(0<x<10\); maximum 25 at \(x=5\).
- B: other side \(14-x\); \(A(x)=x(14-x)=-(x-7)^2+49\); domain \(0<x<14\); maximum 49 at \(x=7\).

### A. Conventional worked solution

**A 卷：** 设另一边为 \(y\)。由周长得 \(2x+2y=20\)，所以 \(y=10-x\)。面积为
\[
A(x)=x(10-x)=-x^2+10x=-(x-5)^2+25.
\]
矩形两边都必须为正，因此 \(0<x<10\)。函数在 \(x=5\) 时取得最大值 25。

**B 卷：** 同理，\(2x+2y=28\)，所以 \(y=14-x\)，
\[
A(x)=x(14-x)=-(x-7)^2+49.
\]
定义域为 \(0<x<14\)，最大面积为 49，在 \(x=7\) 时取得。

### B. Northstar explanation

**1. 为什么先建立边长关系，而不是直接写面积？**

面积公式是“长 × 宽”，但题目只给了周长和一条边。我们还不知道另一条边，因此必须先用周长条件把未知边表示成 \(x\) 的函数。

矩形周长不是两条边之和，而是：
\[
2x+2y=P.
\]
这一步把几何约束转化成代数关系。

**2. A 卷：从约束得到函数模型**

周长为 20：
\[
2x+2y=20\Rightarrow x+y=10\Rightarrow y=10-x.
\]
所以面积：
\[
A(x)=xy=x(10-x).
\]
为什么定义域不是所有实数？因为 \(x\) 和 \(10-x\) 都是矩形边长，必须严格大于 0：
\[
x>0,\quad10-x>0\Rightarrow0<x<10.
\]

**3. 为什么想到配方或顶点？**

现在面积已经变成关于一个变量的二次函数：
\[
A(x)=-x^2+10x=-(x-5)^2+25.
\]
平方项总是非负，前面有负号，因此面积不会超过 25；当平方项为 0，即 \(x=5\) 时达到最大值。此时另一边也是 5，矩形是正方形。

这解释了最大值的数学原因，也解释了为什么最优形状是正方形，而不是只报出一个计算结果。

### C. 易错分支

**可能错误 1：** 把另一边写成 \(20-x\)。

- **为什么容易错：** 把周长总量误当作两条相邻边的和。
- **问题在哪里：** 周长包含两条长和两条宽，即 \(2x+2y=20\)。
- **检查：** 若 \(x=4\)，按正确关系另一边为 6，周长为 \(2(4)+2(6)=20\)；若写成 16，周长会变成 40。
- **修正：** 先写完整周长方程，再解出另一边。

**可能错误 2：** 忽略定义域，直接用抛物线顶点求最大值。

- **为什么需要检查：** 代数函数的顶点只有在允许的实际取值范围内才代表可实现的矩形。
- **本题检查：** \(x=5\) 确实满足 \(0<x<10\)，所以顶点对应真实矩形。
- **修正：** 建模题必须把数学定义域和现实约束一起保留。

### D. 轮到你推理

1. 如果周长变成 24，另一边应如何表示？面积函数是什么？
2. 在周长为 20 时，为什么 \(x=0\) 和 \(x=10\) 不允许？它们对应的几何对象是什么？
3. 你能否不用求导，只用平方非负说明面积不超过 25？

**参考反馈：**
- 周长 24 时，另一边为 \(12-x\)，面积为 \(x(12-x)=-(x-6)^2+36\)。
- 两端点会使其中一条边为 0，不再是非退化矩形。
- 因为 \((x-5)^2\geq0\)，故 \(25-(x-5)^2\leq25\)。

### E. 独立迁移

一个矩形的周长为 32 个单位。设一边长为 \(x\)，建立面积函数、写出实际定义域，并求最大面积。解释为什么最大面积在正方形处取得。

**参考结果：** 另一边为 \(16-x\)，定义域 \(0<x<16\)，面积
\[
A(x)=x(16-x)=-(x-8)^2+64.
\]
最大面积为 64，在 \(x=8\) 时取得。

### F. 质量与正确性检查

- [x] 周长关系正确使用两条长和两条宽。
- [x] 实际定义域为开区间，排除退化矩形。
- [x] 顶点在实际定义域内，最大值可实现。
- [x] 结论与正方形情境一致。
- [ ] 教师审核。
- [ ] 学生可理解性试测。

---

## 6. Cross-example review summary

| Item | Main reasoning move | Error branch focus | Learner action | Visual role |
|---|---|---|---|---|
| Q03 | Separate parameter roles; compare sign and absolute value | Signed value vs absolute value | Predict parameter changes | Optional static graph or same-offset numeric check |
| Q07 | Identify invariant parameters before predicting shape | Shape change confused with translation | Predict what changes and remains invariant | Optional graph after prediction |
| Q11 | Transform representation to expose vertex | Completing square without preserving equality; coefficient distribution | Generate the completing-square constant | Not required |
| Q12 | Use roots to partition sign intervals | Wrong interval; endpoint inclusion | Choose test points and justify endpoints | Number line may help; graph not required |
| Q13 | Translate geometric constraint into a one-variable model | Perimeter equation error; ignored domain | Build model and justify domain | Rectangle sketch optional |

## 7. Teacher review rubric

Review each example independently. Record comments and do not mark the example approved merely because the final answer is correct.

| Review dimension | Questions |
|---|---|
| Mathematical correctness | Are all expressions, transformations, conclusions, domains, and equality cases correct? |
| Curriculum fit | Are prerequisites appropriate for the intended grade and teaching sequence? |
| Strategic explanation | Does the example explain why the key method is considered, using cues from the problem? |
| Error branch | Is the proposed error plausible and mathematically explained without claiming it occurred in a specific student? |
| Learner prompt | Does the prompt require genuine prediction, choice, justification, or construction? |
| Feedback | Can the suggested feedback distinguish partial understanding from a misconception? |
| Transfer task | Does the follow-up preserve a meaningful structure while changing enough to test application rather than copying? |
| Language | Is the Chinese mathematical language natural, precise, and age-appropriate? |

### Review record

| Example | Mathematical review | Instructional review | Required revisions | Status |
|---|---|---|---|---|
| Q03 | Pending | Pending | — | Draft |
| Q07 | Pending | Pending | — | Draft |
| Q11 | Pending | Pending | — | Draft |
| Q12 | Pending | Pending | — | Draft |
| Q13 | Pending | Pending | — | Draft |

Reviewer name, affiliation, review date, and any conflicts of interest should be recorded by the project owner when a review is actually conducted.

## 8. Author-side checks and limitations

- The displayed calculations and answer keys have been checked for internal algebraic consistency by the authoring pass; this is not independent mathematical review.
- The candidate misconceptions are plausible instructional risks, not observations about an actual student's thinking.
- The follow-up questions are draft transfer prompts, not equated assessment items.
- Q13 includes a modeling prerequisite: translating perimeter into a side-length constraint. Failure may reflect that prerequisite rather than a quadratic-function concept gap.
- No claim is made that these explanations improve grades, retention, or general transfer.
- The original 30-item test set remains a draft and requires a teacher review before use in a formal study.

## 9. Exit criteria for EXPL-002

- [x] Five candidate item explanations drafted.
- [x] Conventional worked solution included for each item.
- [x] Strategic motivation included for each item.
- [x] Relevant potential error branch included for each item.
- [x] Learner-generation prompt and reference feedback included.
- [x] Independent follow-up task included.
- [x] Initial author-side mathematical consistency check completed.
- [ ] Independent high-school mathematics teacher review completed.
- [ ] Student formative test completed.
- [ ] Revisions based on external review completed.

**EXPL-002 status: Draft deliverable produced; independent review and validation remain open.**
