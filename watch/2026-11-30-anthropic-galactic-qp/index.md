---
title: 2026.11.30 Anthropic格密码攻击; 21位密码学专家组成CIRG
tags: [后量子]
slug: anthropic-galactic-qp
---

## 一句话简介

Anthropic给出了针对格密码的量子攻击算法，其理论复杂度比以前的方法更好，但是第一：它需要大规模量子计算机，第二：它是纯理论的，目前复杂度巨大，即使量子计算机出来了也不实用，应用角度目前没有具体的格密码系统受到影响。



## 发生了什么

11月30日，Anthropic 发布了《[Galactic quasi-polynomial quantum algorithms for integral and module lattices](https://github.com/anthropics/formal-math/blob/main/lattices/papers/01-quasi-polynomial-quantum-algorithms.pdf)》。这是针对有结构格（如 MLWE、RLWE）的新型量子攻击算法。注意NIST 标准中的 ML-KEM 和ML-DSA 都基于 MLWE。该算法在渐近复杂度上优于此前已知的方法，但作者将其称为 "galactic"（银河级）：以 ML-KEM-512 为例，算法内部某些采样步骤涉及的辅助格维数超过 \(2^{10400}\)，远超过这个宇宙能处理的数据量级。因此，这是一项具有理论意义的进展，目前不构成对 NIST 标准的实际攻击威胁。

不过，这项工作确实值得理论密码学家关注：它表明，有结构格的代数结构可能被量子算法进一步利用，从而改变我们对其长期安全性的认识。相比之下，目前尚无针对一般无结构格问题的类似量子算法。事实上，Anthropic[另外几篇论文](https://github.com/anthropics/formal-math/tree/main/lattices/papers)提出了新的归约结果，加强了无结构格（LWE）密码学的理论基础。


## CIRG：21 位顶尖密码学家组成的独立评估组织

在 Anthropic 的研究成果公开之前，密码学界还出现了一个引人关注的动向：21 位来自学术界和产业界的知名密码学家共同组成了 [Cryptography Incident Review Group](https://cirg.org/)（CIRG，密码学事件评估小组）。成员包括 Stanford 的 Dan Boneh、Johns Hopkins 的 Matthew Green、MIT 的 Yael Tauman Kalai 和 Vinod Vaikuntanathan、University of Michigan 的 Chris Peikert 等密码学领域的知名学者。

CIRG 的成立与此次密码分析进展的披露密切相关。Anthropic 于 11 月 16 日向其中部分成员分享了相关数学研究成果，CIRG 随后于 11 月 30 日发布了对 Anthropic 研究的初步评估。

CIRG 的评估并没有认为 NIST 的 ML-KEM 和 ML-DSA 已经面临实际攻击威胁。相反，其结论是：目前新算法所需的计算资源仍然远超现实能力，但这一理论进展值得持续关注。CIRG 建议继续推进 PQC 迁移，同时采用不同数学基础的混合方案，并增强密码算法的可替换性。
