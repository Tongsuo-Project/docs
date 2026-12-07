---
title: 2026.11.30 Anthropic 格密码量子算法论文
tags: [后量子]
slug: anthropic-galactic-qp
---

## 一句话简介

Anthropic 给出针对有结构格的拟多项式时间量子算法，但文中明确称为 galactic：界是渐近的，对 ML-KEM、ML-DSA 的实际参数并不实用。拟多项式里的隐藏常数 C 没有给出数值；使算法成为 galactic 的具体量，是高斯采样被用到秩大于 `n^(52 k^2)` 的格上——对 ML-KEM-512 即超过 `2^10400`。这不构成实际威胁。

## 发生了什么

11月30日，Anthropic 发布了《[Galactic quasi-polynomial quantum algorithms for integral and module lattices](https://github.com/anthropics/formal-math/blob/main/lattices/papers/01-quasi-polynomial-quantum-algorithms.pdf)》。这是针对有结构格密码的一种量子算法攻击。它不仅依赖量子计算机，而且只是理论结果，不构成实际威胁。PDF 署名为 Anthropic，日期写的是 November 2026；同日合入 `anthropics/formal-math` 仓库，并附有 Lean 4 形式化。

论文处理的对象是有结构格，不是一般格上的 LWE / SIS。主要包括：

- 整数格：`Z^m` 的格同构搜索（ZLIP，定理 1.1）、正交直和分解、对偶格上宽度至少 `C √m` 的离散高斯采样（推论 1.5）。
- 二次幂分圆环 `Z[x]/(x^n+1)`（n 为 2 的幂）上秩 `k ≤ log^{O(1)} n` 的模格：典型滤过（定理 A）、近似因子 `O(kn)` 的 SVP / SIVP / CVP（定理 B）。
- 同一环上的搜索 Module-LWE（短密钥，定理 9.1 与定理 C）、Module-SIS（定理 D(a)）；NTRU 格在密钥范数低于 `√q` 时，求出包含密钥的最密秩 1 子模（推论 13.8）。

渐近界方面，整数格的步数写成

`T(m, β) = m^(4 log m + 4 log log 4m) · β^(C_T)`

见公式 (1.1)（第 14 页）。指数里的 `4 log m + 4 log log 4m` 是写明的，`C_T` 只称为固定绝对常数，没有给出数值。模格方面，定理 A（第 46 页）令

`m* = ceil( (2n)^(C k^2) · 2^(C k^4) )`

量子步数至多 `2^(C log^2 m*) · β^C`（推论 9.9）。定理 9.1 对搜索 Module-LWE 给出 `2^(C (k^2 log n + k^4)^2) β^C` 步。这些式子里的 `C` 同样没有数值。Limitations（第 13 页）写明：“The constants in the exponents of m* are not made explicit”。

论文把算法称为 galactic，定义是“渐近快，但对现实规模输入过慢”（第 13 页）。使这一称呼具体化的，是下列写明的下界与数值例子，而不是某个被算出的 `C`：

- Remark 23.9（第 154 页）：对环次数 `n ≥ 2`、秩 `k` 的模格，高斯采样被应用到秩大于 `n^(52 k^2)` 的格上。推导给出 `D ≥ 288 k^2 (17 N)^88`，从而采样实例秩 `N rk L_{D,k} > (D/(2k))^(k^2) ≥ n^(52 k^2)`。指数 **52** 是文中写出的常数。
- 第 9.6 节（第 49 页）与第 12.5 节（第 78 页）：对 ML-KEM-512（`n = 256`，`d = m = 2`），需计算秩 `d+m+1 = 5` 的模格典型滤过，部分采样实例在 `Z` 上的秩大于 `n^(52 · 5^2) = 2^10400`。
- 第 8 节（第 40 页）与第 13 页 Limitations：对秩 `m = 1024`、对偶满秩集范数界 `12m`，Part 1 距离 `1/2` 的译码器一次执行约准备 `2^840` 份 class state（参数 `λ = 40`，`d = 25600`，`κ = 43`，`N ≈ 2^841`）。文中对比：已知最好的启发式经典界约 `2^(0.146 m) ≈ 2^150`；单次执行的 class state 份数要低于该启发式界，需要 `m` 超过约 8800。Part 5 距离 `1/2` 的列表译码器约准备 `2^551` 份（第 31.5 节）。

配套 Lean 形式化（`lattices/README.md`、`PaperDefs/P01/Cases.lean`）同样写明结果是渐近的、对 ML-KEM / ML-DSA 参数集不实用。其中 Module-LWE 特例把时间写成 `2^(c · rank^8 · log^2 n)`，`c` 仍是存在性常数，并非算出的数值。

## 这对我们有什么影响？应该怎么做？

这套算法依赖量子计算机，并且只是理论结果。论文自己写明：运行时间界是渐近的，对 ML-KEM、ML-DSA 的参数集并不实用（摘要；第 9.6、12.5 节）。对 ML-KEM-512，仅采样实例的秩下界已超过 `2^10400`，这不是可以对现网参数实施的攻击。

它也不构成对 ML-KEM / ML-DSA 等标准格密码的实际威胁。论文处理的是二次幂分圆环上低秩模格等问题，且定理 9.1 / 定理 C 排除了 `σ/q ≥ n^(-1/2)` 等噪声比；标准参数 `n = 256` 落在 galactic 区间。不要把“拟多项式量子算法”读成“Kyber / Dilithium 已被量子攻破”。

后量子迁移仍应按既定节奏推进。继续盘点与替换，经典–后量子混合仍然是稳妥选择。对这篇论文本身，保持克制即可：它改变的是有结构格在渐近体制下的理论图景，而不是今天的参数安全评估。
