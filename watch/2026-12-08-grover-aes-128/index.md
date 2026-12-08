---
title: 'Grover 没你想的那么可怕：AES-128 不是“只剩 64 位安全性”'
tags: [后量子]
slug: grover-aes-128
---

理论上，Grover 量子算法可以把穷举密钥的搜索轮数从 $N$ 降到 $\sqrt{N}$。因此常有人说，128 位对称加密到了后量子时代就只剩 64 位安全性，应该切换到 256 位密钥。但是真的是这样吗？我们来用AES-128为例，认真算一笔账看看。

## 一句话简介

- “128 → 64”说的是**理想数学模型**，不能和传统意义下的64位安全性划等号。Grover算法对并行计算不友好，即使作最乐观的假设，通用量子计算机已经实用化，使用Grover破解AES-128需要的资源也远远超过了全球可调动的资源总和。

## 一、理想情况：为什么 Grover 能把 $N$ 变成 $\sqrt{N}$

AES-128 的密钥有 128 位，共 $N=2^{128}$ 个候选。经典计算机的穷举搜索很直接：逐个试候选密钥，直到找到匹配的那个，所需尝试次数为 $N$。

Grover 算法使用**振幅放大**的量子机制，搜到正确结果的概率随迭代增加，因此只需要约 $\sqrt{N}$ 轮就能获得很高的成功概率。对 AES-128，这就是 $2^{64}$ 量级的搜索轮数，也是“安全性减半”这个说法的由来。[1][8]

## 二、并行惩罚：Grover的阿基里斯之踵

经典计算机下，我们认为64 位安全性是不够安全的，这是因为我们可以很方便的进行并行计算：堆$100$倍的硬件就可以取得$100$倍的加速。现在一张高端GPU就拥有成千上万个线程，因此足够多的硬件，可以将$2^{64}$次计算变成一个可以接受的时间。

但是Grover算法的情况则不同：堆$100$倍的机器，每台机器的工作量是原来的$1/100$，但是因为Grover算法复杂度与工作量成根号关系，所以只能取得$1/10$倍的加速。换句话说，想快$N$倍，需要 $N^2$倍的机器。这就是Grover的“并行惩罚”。[8] 因此，Grover算法的$2^{64}$复杂度，并不是经典计算机堆机器就能简单解决的。下面我们就来仔细推算一下。

## 三、不考虑任何量子计算机的工程难题，仅仅考虑数学角度，Grover已经因为并行惩罚而不可行。

假设人类克服了通用量子计算机的纠错、制冷、控制等各种工程难题，量子计算已经普及。我们的目标是在一年（$2^{55}$纳秒）内完成AES-128的破解。一个AES电路深度是$2^{10}$左右 [4]，我们假设非常理想的情况，量子计算机计算1个电路深度耗时仅需1纳秒。那么一年可以完成$2^{45}$次AES搜索，可以搜索$2^{90}$的任务空间。整个$2^{128}$的任务空间约需要$2^{38}$，数千亿台量子计算机。即使一台量子计算机耗电仅需1千瓦，这些机器一年的耗电也是全世界年发电量的数十倍！[7] 如果想要更快破解，由于 Grover 的并行惩罚，需要的资源会平方级增加。

## 四、量子计算工程现实，会导致这笔账继续加码

事实上，上节所述的量子计算机（每层电路仅需纳秒级、功耗仅 1 千瓦）已经远远超出了人类目前的技术水平。要达到这样的水平，还存在大量开放问题需要解决。下面我们来逐一说道一下：

### 1、量子计算会出错，且无法存档，导致单个任务规模有上限

我们上面假设了一台量子计算机可以稳定运行长达一年的计算任务。但是实际上，Grover 依赖计算过程中持续维护的量子状态，如果发生量子状态丢失（宇宙射线，量子退相干，各种故障），受影响的任务需要重新开始。这里量子状态是无法“存档”的，不像经典计算机，可以随时保存存档，出现错误后读取存档继续执行。所以量子计算任务的运行时间是有上限的。目前领先的量子计算机之一 ，美国 Quantinuum 公司的[Helios](https://journals.aps.org/prx/pdf/10.1103/gnq3-c2df) 可以保持12逻辑比特运行2.6秒钟。[9] 这离1年的目标已经至少有7个数量级的差别。

而且考虑到AES电路需要数千个逻辑比特。[4] 比特越多，不出错概率就越小，能维持运行的难度就越大。维持计算1年更是难上加难。

### 2、1 纳秒1层逻辑电路，远超目前的计算水平

上一节假设每层逻辑电路仅需 1 纳秒。实际上量子计算机的水平离这还很遥远。例如Google的 [Willow量子计算机](https://www.nature.com/articles/s41586-024-08449-y) 公布的纠错周期为 1.1 微秒，即 1100 纳秒。[10] 而一次逻辑计算需要数十个纠错周期，这离1纳秒至少有4个数量级的差别。这一差异会被 Grover 的并行惩罚放大：在破解期限不变的情况下，单次计算耗时增加4个数量级，需要的资源数量就增加8个数量级。

### 3、上述几个指标分别是不同的量子计算机技术路线达到的。

当前实现量子计算机有多条技术路线，不同量子计算路线具有不同优势和约束。例如Helios是离子阱路线，纠错成本低，维持计算时间相对较长，但是计算速度慢。Google Willow 是超导路线，计算速度快，但是纠错成本高，维持长时间计算难。这部分的技术路线鸿沟难以用数量级来衡量。

### 4、SHOR等算法这个问题相对较轻：论文[11][12]估计，数千个逻辑比特连续工作数天-数周即可破解RSA-2048或secp256k1等椭圆曲线。

综合上述结论，不难看出，量子计算机对AES-128并不构成实际的威胁。事实上NIST 的后量子密码 FAQ 给出的分析也是这样：AES-128 有望继续安全使用数十年。当前应用可以继续使用 AES-128。[5]

## 六、结论

## 参考资料

1. M. Grassl, B. Langenberg, M. Roetteler, R. Steinwandt. [Applying Grover’s Algorithm to AES: Quantum Resource Estimates](https://arxiv.org/abs/1512.04965). PQCrypto 2016.

2. H. Liao, Q. Luo. [Quantum Circuit Synthesis for AES with Low DW-cost](https://eprint.iacr.org/2025/1494). IACR ePrint 2025/1494.

3. NIST. [Submission Requirements and Evaluation Criteria for the Post-Quantum Cryptography Standardization Process](https://csrc.nist.gov/csrc/media/projects/post-quantum-cryptography/documents/call-for-proposals-final-dec-2016.pdf). 2016，§4.A.5.

4. Sarah D., Peter C. [On the Practical Cost of Grover for AES Key Recovery](https://csrc.nist.gov/csrc/media/Events/2024/fifth-pqc-standardization-conference/documents/papers/on-practical-cost-of-grover.pdf). 第五届 NIST PQC 标准化会议，2024.

5. NIST. [Post-Quantum Cryptography FAQs](https://csrc.nist.gov/projects/post-quantum-cryptography/faqs).

6. D. Zhu, T. Jaako, Q. He, P. Rabl. [Quantum Computing with Superconducting Circuits in the Picosecond Regime](https://arxiv.org/abs/2101.05810). Physical Review Applied 16, 014024, 2021.

7. Ember. [Global Electricity Review 2026](https://ember-energy.org/app/uploads/2026/04/Global-Electricity-Review-2026.pdf#page=51). 2026.

8. C. Zalka. [Grover’s Quantum Searching Algorithm Is Optimal](https://arxiv.org/abs/quant-ph/9711070). Physical Review A 60, 2746–2751, 1999.

9. M. A. Perlin et al. [Fault-Tolerant Execution of Error-Corrected Quantum Algorithms](https://journals.aps.org/prx/pdf/10.1103/gnq3-c2df). Physical Review X 16, 041048, 2026.

10. Google Quantum AI and Collaborators. [Quantum Error Correction Below the Surface Code Threshold](https://www.nature.com/articles/s41586-024-08449-y). Nature 638, 920–926, 2025.

11. C. Gidney. [How to Factor 2048 Bit RSA Integers with Less Than a Million Noisy Qubits](https://arxiv.org/abs/2505.15917). arXiv:2505.15917, 2025.

12. T. Häner et al. [Computing 256-bit Elliptic Curve Discrete Logarithms in 26 Days on a Fault-Tolerant Trapped-Ion Quantum Computer with 20,000 Qubits](https://arxiv.org/abs/2609.05625). arXiv:2609.05625, 2026.
