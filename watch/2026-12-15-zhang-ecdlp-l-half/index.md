---
title: 2026.12.15 张凯羿椭圆曲线离散对数亚指数算法预印本
tags: [后量子]
slug: zhang-ecdlp-l-half
---

## 一句话简介

清华博士后张凯羿发了一篇预印本，提出求解通用椭圆曲线离散对数的经典亚指数算法。按作者和社区的估算，在 256 位常用曲线上它比现有的 Pollard rho 还慢，而且目前没有代码实现，对现网加密暂时没有威胁。

## 发生了什么

12 月 15 日，清华大学博士后张凯羿（Kaiyi Zhang）在 Hexagon 和 GitHub 公开了预印本《[Elliptic Curve Discrete Logarithms in L[1/2] Time](https://hexagonmath.org/2612.02490v1)》（约 37 页）。论文提出了一种确定性的经典算法，可以在亚指数时间内求解任意有限域上任意椭圆曲线的离散对数问题，且不需要事先知道曲线的阶。

这项工作大量借助了 OpenAI 的 Codex。作者在仓库里明确标注，手稿主要由 AI 生成，截至当前版本还没有经过人类完整检查和理解。论文里包含两条结论：一条证明存在某个固定常数能让算法在亚指数时间内完成，配有 Lean 4 形式化证明；另一条把常数具体算到了根号 12（约 3.46），这部分主要依靠数学推导，尚未做端到端的 Lean 验证。

方法上，论文先用椭圆网构造权重，在候选对数的数位球面上求和，再归约到格上的高斯和，逐位恢复出离散对数。

这篇预印本发布后在 X 上引起了不少讨论。他的博士导师郁昱转发介绍了这项工作，次日 Eike Kiltz 等人又发了一篇后续预印本，把常数从根号 12 进一步压到了 2。由于椭圆曲线也是比特币和 TLS 的基础，Bitcoin Magazine 等媒体很快跟进报道。

## 对实际安全的影响

这篇论文目前还停留在纯理论阶段，没有可运行的代码实现，论文证明本身也还在等待同行审阅。在复杂度上，按作者自己的粗估，对常用的 256 位曲线（如 secp256k1、P-256、SM2），新算法的主导项约在 2^151 次运算，比现有的通用攻击 Pollard rho（约 2^128）慢不少。Blockstream 的 Tim Ruffing 也指出，把证明里的实际参数代回 256 位曲线后，时间和内存开销会更大；Eike Kiltz 等人在把常数降到 2 的后续预印本里同样写明，常数依然巨大，没有实际影响。

另外，这项工作针对的是椭圆曲线离散对数，和 ML-KEM、ML-DSA 这些基于格的后量子标准无关。对仍在使用椭圆曲线的系统来说，短期内不需要恐慌，长期按计划向后量子或混合方案迁移即可。

## 参考资料

1. Kaiyi Zhang. [Elliptic Curve Discrete Logarithms in L[1/2] Time](https://hexagonmath.org/2612.02490v1). Hexagon 2612.02490v1，2026-12-15。
2. 仓库与发布包：[GitHub kzoacn/math · ec-dlog-sqrt12-v1](https://github.com/kzoacn/math/releases/tag/ec-dlog-sqrt12-v1)、[PDF](https://github.com/kzoacn/math/releases/download/ec-dlog-sqrt12-v1/ec-dlog-sqrt12.pdf)、[中文导读](https://github.com/kzoacn/math/blob/main/preprints/Elliptic-Curve-Discrete-Logarithms-in-L-half-Time-December-16-2026/GUIDE.zh.md)。
3. Kaiyi Zhang. [Some Progress on the Discrete Logarithm Problem](https://www.kaiyizhang.com/articles/discrete-logarithms.html)。
4. [Kaiyi Zhang 个人主页](https://www.kaiyizhang.com/)。
5. Micah Zimmerman. [AI-Built Paper Claims New Method for Bitcoin’s Elliptic Curve Keys, Author Sees No Practical Threat](https://bitcoinmagazine.com/news/ai-built-paper-claims-new-method-bitcoin). Bitcoin Magazine，2026-12-16。
6. [Tim Ruffing（@real_or_random）在 X 上的分析](https://x.com/real_or_random/status/2133116620079788205)。
7. [Olaoluwa Osuntokun（@roasbeef）在 X 上的评论](https://x.com/roasbeef/status/2132959113546268945)。
8. Eike Kiltz 等后续预印本：[Elliptic Curve Discrete Logarithms in L[1/2, 2] Time](https://hexagonmath.org/2612.03048v1) 及 [X 介绍帖](https://x.com/crypto_theory/status/2133297832375541942)。
9. [郁昱（@yuyuathk）在 X 上的转发介绍](https://x.com/yuyuathk/status/2132974060690952697)。
