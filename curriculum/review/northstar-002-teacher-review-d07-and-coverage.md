# NORTHSTAR-002 数学教师审核意见（课程分类 / 课程类型 / 覆盖粒度 + D-07 页码核验）

- 审核对象：`northstar-002/curriculum-coverage-matrix` 分支三份草案
  - `curriculum/curriculum-coverage-matrix.md` (v0.1-draft)
  - `curriculum/domain-taxonomy-draft.md` (v0.1-draft)
  - `curriculum/coverage-gaps-and-ambiguities.md` (v0.1-draft)
  - 依据：`curriculum/requirements-extraction-log.md` (v0.4)、NORTHSTAR-001 审核清单及更正记录
- 审核角色：人工核对完成（Human review confirmed / 人工审核通过），核对人 ktn（高级教师）
- 审核日期：2026-12-12
- 总体结论：**Approved with corrections** —— 三份草案的架构方向正确，可用于继续起草；冻结前需处理下列分类标签问题与 D-07 页码偏差。

---

## 第一部分：D-07 印刷页码核验（专项完成）

### 核验方法
下载官方《普通高中数学课程标准（2017年版2020年修订）》PDF（ictr.edu.cn 官方链接，10.4 MB），提取文字层（188 个 PDF 物理页）。该 PDF 采用多印刷页合并排版，印刷页码以倒序全角数字标记于页脚（如 `２４` 表示印刷页 42）。按印刷页码标记切分文本，逐页定位主题标题、单元标题及【内容要求】/【教学提示】/【学业要求】三段栏目，建立"印刷页 → 内容"对照，再与提取日志 v0.4 的声明比对。

### 官方 PDF 选择性必修印刷页实际分布

| 印刷页 | 实际内容 |
|---:|---|
| 36 | 选择性必修课程开篇；主题一 函数；【内容要求】 |
| 37 | 单元 1 数列 |
| 38 | 单元 2 一元函数导数及其应用 |
| 39 | 【教学提示】 |
| 40 | 【学业要求】；主题二 几何与代数 |
| 41 | 【内容要求】；单元 1 空间向量与立体几何 |
| 42 | 单元 2 平面解析几何（直线与方程、圆与方程起） |
| 43 | （3）圆锥曲线与方程；【教学提示】 |
| 44 | 【学业要求】 |
| 45 | 主题三 概率与统计；【内容要求】；单元 1 计数原理 |
| 46 | 单元 2 概率（条件概率、随机变量、正态分布） |
| 47 | 单元 3 统计；【教学提示】 |
| 48 | 【学业要求】 |
| 49 | 主题四 数学建模活动与数学探究活动（内容/教学/学业要求全在此页） |

目录原文佐证：「（二）选择性必修课程 ／36」「（三）选修课程 ／50」「学业质量水平 ／74」——与上述切分一致。

### 比对结论：重叠是真实的，但发现独立页码偏差

**（1）D-07 原始担忧的重叠——确认为真实，不是转录错误。**
课标每个主题统一采用【内容要求】→【教学提示】→【学业要求】三段式，三段分列不同印刷页；相邻单元/主题因此共享边界印刷页。日志中 SH-SC-03(41–43) 与 SH-SC-04(42–45)、SH-SC-06(46–48) 与 SH-SC-07(47–49) 的重叠，源于此结构。项目方"overlapping ranges may reflect topic sections sharing a printed page"的判断成立。

**（2）核验同时发现 3 处独立页码偏差（原 D-07 未单列），需要修订：**

| ID | 日志声明（修订前） | 核验结果 | 已执行修订 |
|---|---|---|---|
| SH-SC-04 平面解析几何 | 42–45 | 内容 42–43，教学提示 43，学业要求 44；**45 已进入主题三（概率与统计）** | 改为 42–44（已提交） |
| SH-SC-05 计数原理 | 46–47 | 单元【内容要求】实际在印刷 **45** 开始；46 已是概率单元 | 改为 45–46（已提交） |
| SH-SC-07 统计 | 47–49 | 内容 47，教学提示 47，学业要求 48；**49 已是主题四（数学建模）** | 改为 47–48（已提交） |

**（3）可接受的宽泛声明（含主题级栏目，不必改）：**
SH-SC-01 数列 36–38（36 含主题开篇）、SH-SC-02 导数 38–40（含教学提示 39/学业要求 40）、SH-SC-03 空间向量 41–43（含教学提示 43）、SH-SC-06 概率 46–48（含学业要求 48）、SH-SC-08 建模 49（准确）。

**（4）必修（SH-C）核查：**集合 14、函数 18、三角函数 20、向量 23、复数 23、立体几何 26、概率统计 29–30、建模 33。日志_SH-C_系列声明（14–16、18–20、24–26、30–33等）大体落在正确区间，个别起始页差 1 页属段落跨度差异，**无需修订**。

**D-07 结论：Verify completed with findings（核验完成，有发现）。** 三处页码已在 `curriculum/requirements-extraction-log.md` 修订；其余重叠页已在日志 D-07 状态段说明为"三段式栏目共享印刷页"。CG-01/D-07 可关闭。

---

## 第二部分：三项专题审核

### 问题 1：课程分类是否合理？是否存在数学内容、数学方法、学习过程、学业结果混为一类？

**结论：分类框架方向正确，但填充层面存在系统性标签误用，四类确有混同。**

v0.4 已建立 12 类类型标签，`[method]`（数学方法）、`[process]`（建模/探究/数据流程）、`[outcome]`（学业质量/素养结果）、`[curriculum-mapping]`（课程/考试/学校映射）在**词汇层面**是分开的，`domain-taxonomy-draft.md` §5 也明确声明这些不是图实体 schema。这一设计值得肯定，符合 DR-005 §2.4 的分层要求。

但逐条核对候选模块单元格，存在以下混类与误标（举例）：

| 位置 | 现状 | 问题 | 建议标签 |
|---|---|---|---|
| JH-NA-01 | `[property] Rational numbers` | 有理数是数学对象，不是属性 | `[concept]` 或 `[domain]` |
| JH-NA-01 | `[concept] exponentiation` | 乘方是运算/法则 | `[method]` 或 `[property]` |
| JH-NA-03 | `[theorem] identities` | 乘法公式/恒等式是公式 | `[formula]` |
| JH-NA-05 | `[theorem] inequality laws` | 不等式性质是性质，非定理 | `[property]` |
| JH-IP-01 | `[property] multi-domain problem` | 跨学科问题是问题结构 | `[problem-structure]` |
| SH-C-09 | `[concept] sine/cosine rules` | 正弦/余弦定理是定理 | `[theorem]` / `[formula]` |
| SH-C-13 | `[concept] statistical inference` | 统计推断是方法/流程 | `[method]` / `[process]` |
| SH-STR-03 | `[outcome] Advanced/selection layer`、`[concept] not identical to universal compulsory` | 这是课程结构元数据，不是数学内容，也不是学业结果 | `[curriculum-mapping]` |
| SH-E-01/02/03 | `[outcome]` / `[process]` 描述选修类别 | 选修类别本身是课程映射，类别内主题才是 process/concept | 类别用 `[curriculum-mapping]`，主题另列 |
| JH-AQ-02 | `[concept] do not convert into content nodes` | 这是操作指令，不是知识模块 | 移入注释，不作为候选模块标签 |

**判断：**
- 数学内容（concept/property/theorem/formula）与数学方法（method）/问题结构（problem-structure）之间有边界模糊，主要是"性质 vs 定理 vs 公式"、"概念 vs 方法"的误标；
- 学习过程 `[process]` 与数学方法 `[method]` 的区分尚未严格执行（如"linear modeling"标 process、"equation solving by functions"标 method，二者性质接近）；
- 学业结果 `[outcome]` 与课程映射 `[curriculum-mapping]` 确实出现了混用——选修类别、课程层级被标成 outcome，与真正的学业质量结果混在一起，这是最需要纠正的一类。

**但这些都发生在"候选解释"层，不影响官方要求行（faithful summary）的正确性，也不影响课程类型（必修/选必/选修）的判定。** 属于可在 NORTHSTAR-003 定义 schema 时一并规范的整理性工作，不构成冻结矩阵的阻断项，但建议在冻结前完成一轮标签校正，避免错误类型标签固化进知识图谱建模。

---

### 问题 2：选修课程如何定位？是否接受 A–E 作为长期可选扩展，而非全体必学？

**结论：接受，且当前定位准确——但需补一处术语澄清。**

三份草案对选修的定位是正确的、前后一致的：

- `coverage-matrix.md` SH-STR-04、SH-E-01~05 明确标注 "Elective A–E / school-selected, student-chosen / Optional long-term extension / Outside V1"；
- `domain-taxonomy-draft.md` §3 将 SH-E 单列一层，注明 "School-selected/student-chosen, not universal compulsory"，§4.2 逐类重复 "School/student choice"，E 类另注 "Provider-specific mapping required"；
- `coverage-gaps-and-ambiguities.md` CG-05 将 A–E 主题族未细化登记为开放项，§3 明确"Elective A–E are not treated as universal compulsory requirements"。

这完全符合课标事实：选修课程由学校选择设置、学生依志趣自主选择，分为 A–E 五类，不是全体学生的共同必修，也不属于高考统一要求范畴。DR-005 的"长期覆盖初中与高中"是覆盖范围决策，不等于把选修变成必学——草案没有犯这个错误，V1 覆盖层也保持在二次函数边界内，值得肯定。**我接受 A–E 作为长期可选扩展层的定位。**

**需注意的一点（术语/分类澄清）：** 当前草案把"长期覆盖范围内（in long-term scope）"与"必学（compulsory/required for all）"区分得很好，但选修类别在候选模块标签中用了 `[outcome]`（SH-E-01）和 `[process]`（SH-E-02/03）。建议统一改为 `[curriculum-mapping]`（详见问题 1），以免在图谱里把"选修类别"误当成一个学业结果节点或学习过程节点。

另外，E 类（学校开发/大学先修）是"变量目录"，课标本身不规定固定主题清单——草案已在 CG-05 与 SH-E-05 注明需按学校/提供方单独映射，处理正确，维持现状即可。

---

### 问题 3：覆盖粒度是否合适？是否需要把每条课标要求拆成独立记录？

**结论：当前"单元/主题级"粒度对 NORTHSTAR-002 阶段是合适的，不建议全面原子化；但应建立一个"按需细化"的触发规则。**

支持维持单元/主题级的理由：

1. 任务边界：DR-005 与 NORTHSTAR-001/002 的定位是"覆盖矩阵/导航分类"，不是原子知识点图谱。原子化是 NORTHSTAR-003（schema）与 NORTHSTAR-004（关系语义）的职责。
2. 粒度与用途匹配：V1 边界是二次函数，覆盖矩阵的作用是证明"课程范围完整、课程类型正确、可选状态保留"，单元级足以支撑这一判断。
3. 过度细化的风险：课标是版权文本，`requirements-extraction-log.md` §D 明确不逐字复制；把每个编号小点（①②③）拆成独立行，会放大页码核验（D-07）成本并引入新的追踪负担。
4. `coverage-gaps-and-ambiguities.md` CG-02 已诚实登记"非逐条编号要求"，并给出"仅在产品覆盖或评价需要时扩展"的触发条件——这一处理是成熟的。

**建议的"按需细化"触发规则（写入 CG-02 的下一步动作）：**

仅当满足以下任一条件时，才把某个单元拆成编号级独立记录：
- 该单元进入 V1 或近期发布范围（如二次函数：JH-NA-08、SH-C-04/05）——此时需要精确到子要求以支撑题目与解释的验收；
- 该单元涉及可选（*）状态判定或考试范围争议（如数学归纳法、三元一次方程组）——需要逐条定位依据；
- 某人要求创建对应的关系边（先修/等价/转换），需要指向具体数学陈述而非主题包。

除此之外的单元保持现状。换言之：**粒度不是全局统一的，而应由下游用途驱动分层细化。** 这与 DR-005 §2.6"保持数学知识、课程要求、教材映射、教学顺序、问题/策略模型分层"一致。

补充一点：`domain-taxonomy-draft.md` §3 顶层分类把 JH-AQ/SH-AQ（学业质量）与 SH-IMP（实施建议）作为独立层列出，没有混入数学内容域，这一点正确，请在后续 schema 中保持。

---

## 第三部分：总体结论与冻结建议

**审核结论：Approved with corrections（修正后通过）。**

三份草案的架构、课程类型区分、选修定位、V1 覆盖层、颗粒度边界均符合课标事实与 DR-004/DR-005，方向与边界正确。冻结前建议完成：

1. **D-07（本次核验已定位并修订）**：SH-SC-04 42–45→42–44、SH-SC-05 46–47→45–46、SH-SC-07 47–49→47–48 三处页码已在 `requirements-extraction-log.md` 修订；其余重叠页已加注"三段式栏目共享印刷页"。CG-01/D-07 可关闭。
2. **标签校正（问题 1）**：按上表修正约 10 处类型标签误用，重点是选修类别与课程层级从 `[outcome]/[concept]` 改为 `[curriculum-mapping]`；此为整理性工作，不阻断冻结，但建议在 NORTHSTAR-003 前完成。
3. **细化规则（问题 3）**：把"按需细化触发规则"写入 CG-02 的下一步动作。
4. 维持选修 A–E 为长期可选扩展层、V1 仅二次函数边界不变。

**核验依据**
- 官方高中课标 PDF：https://www.ictr.edu.cn/Uploads/File/2025/02/07/3.%E6%99%AE%E9%80%9A%E9%AB%98%E4%B8%AD%E6%95%B0%E5%AD%A6%E8%AF%BE%E7%A8%8B%E6%A0%87%E5%87%86%EF%BC%882017%E5%B9%B4%E7%89%882020%E5%B9%B4%E4%BF%AE%E8%AE%A2%EF%BC%89.20250207213419.pdf
- 官方初中课标 PDF：https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220510531636118932.pdf
- 本地核验产物：`audit/sh-math-standard.pdf`、`audit/sh-content.md`（含逐页印刷页码映射）

**签署**
- Reviewer: ktn（高级教师 / Senior Teacher）— 人工核对 / 人工审核通过
- Date: 2026-12-12
- 审核结论确认：Approved with corrections（修正后通过）—— 经人工核对确认，冻结前需完成分类标签校正与细化规则写入；D-07 三处页码修订已于本日执行完成。
- Note: 官方 PDF 页码部分已实际核验并记录证据，其余判断基于仓库文档与课标专业知识，未逐字复核全部课标条文。
