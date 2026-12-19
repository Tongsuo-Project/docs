---
title: 2026.12.15 清华大学张凯羿公布椭圆曲线离散对数亚指数算法
tags: [后量子]
slug: zhang-ecdlp-l-half
---

## 一句话简介

清华博士后张凯羿发了一篇预印本，提出求解通用椭圆曲线离散对数的经典亚指数算法。从指数级降到亚指数级是根本性的复杂度跨越，如果证明站得住，后续优化空间比常规算法大得多，椭圆曲线将面临来自经典计算的实质性威胁。

## 发生了什么

12 月 15 日，清华大学博士后张凯羿（Kaiyi Zhang）在 Hexagon 和 GitHub 公开了预印本《[Elliptic Curve Discrete Logarithms in L[1/2] Time](https://hexagonmath.org/2612.02490v1)》（约 37 页）。论文提出了一种确定性的经典算法，可以在亚指数时间内求解任意有限域上任意椭圆曲线的离散对数问题，且不需要事先知道曲线的阶。

这项工作大量借助了 OpenAI 的 Codex。作者在仓库里明确标注，手稿主要由 AI 生成，截至当前版本还没有经过人类完整检查和理解。论文里包含两条结论：一条证明存在某个固定常数能让算法在亚指数时间内完成，配有 Lean 4 形式化证明；另一条把常数具体算到了根号 12（约 3.46），这部分主要依靠数学推导，尚未做端到端的 Lean 验证。

方法上，论文先用椭圆网构造权重，在候选对数的数位球面上求和，再归约到格上的高斯和，逐位恢复出离散对数。

这篇预印本发布后在 X 上引起了不少讨论。他的博士导师郁昱转发介绍了这项工作，次日 Eike Kiltz 等人就发了一篇后续预印本，把常数从根号 12 压到了 2。由于椭圆曲线也是比特币和 TLS 的基础，Bitcoin Magazine 等媒体很快跟进报道。

## 为什么这件事意义很大

过去几十年，椭圆曲线之所以能用 256 位短密钥达到和 3072 位 RSA 相当的安全强度，核心前提就是通用椭圆曲线离散对数一直只有指数级攻击（如 Pollard rho），没有像大整数分解和有限域离散对数那样的亚指数算法。

如果这篇论文的亚指数结论经受住同行检验，就打破了这一前提。亚指数算法相比指数级常规算法，后续的改进和优化空间要大得多。这篇预印本刚出来一天，常数就被压到了 2，就是一个信号。12 月 17 日，加拿大滑铁卢大学荣休教授、知名密码学家 Alfred Menezes 在 LinkedIn 上指出，如果忽略所有隐含常数，Kiltz 改进后的常数 2 版本在 256 位素数上渐近主项约为 2^87.5（384 位约 2^111.2），主项数值已经低于 Pollard rho 的 2^128。他认为这一攻击算不上银河级（galactic），接下来的主要开放问题是降低隐含常数。

一旦后续研究继续压低常数和开销，仍在广泛使用的 256 位椭圆曲线（如 secp256k1、P-256、国密 SM2）都将受到实质性威胁，而且这种威胁来自经典计算机，不需要等到通用量子计算机落地。这项工作针对的是椭圆曲线离散对数，和 ML-KEM、ML-DSA 这些基于格的后量子标准无关，客观上也进一步凸显了向后量子和混合密码方案迁移的必要性。

## 目前的局限

需要说明的是，这篇论文目前还没有可运行的代码实现，核心数学证明也尚未经过人类完整核验与同行评审。就当前复杂度而言，按张凯羿自己的粗估，原版在 256 位曲线上的主导项约在 2^151.5 次运算，比现有的 Pollard rho（约 2^128）慢不少；Blockstream 的 Tim Ruffing 也指出，把证明里的实际参数代回 256 位曲线后，时间和内存开销还会更大。针对常数降到 2 的改进版，虽然渐近主项降到了 2^87.5，但计入隐含常数后总开销依然远高于 Pollard rho。以太坊基金会 Antonio Sanso 团队给出的具体估计是，256 位曲线需要约 2^391 次运算和 2^53 内存，与 Pollard rho 的交叉点大约在 2104 位。Menezes 在 12 月 18 日的 LinkedIn 后续更新中也引用了这组估计，认为目前还构不成现实威胁，但算法仍有相当大的改进空间。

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
10. [Alfred Menezes 12 月 17 日 LinkedIn 更新](https://www.linkedin.com/posts/alfredmenezes_update-eike-kiltz-has-improved-kaiyi-zhangs-share-7539107438550036480-ZAOR/)；12 月 18 日后续更新见 [X 截图转载](https://x.com/kaepora/status/2133754311800979477)。
11. [Antonio Sanso（以太坊基金会）12 月 17 日在 X 上的成本估计](https://x.com/asanso/status/2133564920021020885)。
