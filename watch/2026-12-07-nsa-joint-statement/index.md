---
title: 2026.12.2 NSA 联合声明“立刻迁移到抗量子密码”
tags: [后量子]
slug: nsa-joint-statement
---

## 一句话简介

P-256等 128 及以下安全强度的椭圆曲线密码的安全保障可能已经大幅降低。短时间止血建议是更新到 RSA-4096 或者 P-384、P-521 等高于 128 安全强度的算法；稳妥建议是更新到经典-后量子混合机制，铜锁已提供了相关实现。

## 发生了什么

12月2日前后，美国连续发布了三份与后量子密码迁移有关的重要文件：

1. NSA 新闻稿：[NSA Advises Immediate Transition to Post-Quantum Cryptography to Protect National Security Systems](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/)

2. 操作建议：[Immediate Actions to Push Toward Post-Quantum](https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF)

3. NSA、CISA 和国家网络主任办公室联合声明：[Joint Statement on Recent Advances in Cryptographic and Cybersecurity Capabilities](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities)

这些文件均强调加速向后量子密码迁移，要求尽快盘点现有密码依赖、评估风险并制定迁移计划。NSA 特别强调国家安全系统、固件签名和硬件信任根的迁移紧迫性。

与此同时，产业界也迅速响应。Amazon、Anthropic、Apple、Cloudflare、Google、Meta、Microsoft、OpenAI 和 Oracle 九家科技公司联合发表声明，支持美国政府推动采用 NIST 后量子密码标准，并加速互联网基础设施的迁移。

- [OpenAI：Joint Statement on Transition to Post-Quantum Cryptography](https://openai.com/index/joint-statement-post-quantum-cryptography/)

随后，Google 进一步宣布，计划从 2027 年 3 月 15 日起，停止在 Chrome 中默认信任使用 ECDSA P-256（secp256r1）密钥的 CA 证书链。

- [Google Security Blog: Keeping HTTPS Connections Safe in Chrome](https://blog.google/security/keeping-https-connections-safe-in-chrome/)

12月6日，Ethereum Foundation 又发布 BN254 安全警告，认为该曲线已经不再安全，包括面对经典计算机攻击者，并建议 Tornado Cash 用户有序提取资金。需要指出的是，Ethereum L1 和普通钱包中的 ETH、代币并不受此次警告影响。

- [Ethereum Foundation: A Security Warning About the BN254 Curve](https://blog.ethereum.org/2026/12/06/bn254-security-warning)



## 这对我们有什么影响？应该怎么做？

### 第一，传统椭圆曲线公钥密码的安全余量可能正在快速缩小，关键机密数据应优先迁移。

目前最值得警惕的是，**P-256 等传统意义上具有 128-bit 安全性的椭圆曲线**，其安全余量可能正在受到新的攻击进展的挑战。虽然这还不意味着攻击者已经能够以低成本大规模破解这些算法，但我们不能再简单地按照过去的时间表评估风险。

攻击算法始终在不断改进。 HNDL（Harvest Now, Decrypt Later，攻击者今天采集密文，等待未来计算能力或攻击技术取得突破后再进行解密）攻击的窗口在急剧缩小。过去我们可能认为，量子计算机十年内未必能够实现，即使十年后能够破解，今天的秘密也早已失去价值，因此算法迁移可以不着急。但现在，我们需要重新评估这一判断：如果攻击能力持续提升，原本需要国家级资源才能实施的攻击，未来可能逐渐降低到企业级甚至更低的门槛。

NSA 的新闻稿也明确强调，对手已经在采集加密数据，等待未来具备解密能力。因此，**对于涉及国家安全、核心商业秘密等长期保密数据的通信，尤其是即使几年后也绝不能泄露的数据，应当立即启动抗量子迁移，而不能等待量子计算机真正出现。**

在迁移策略上，应当区分短期和中长期：

- **短期止血方案：** 升级到 RSA-4096、 P-384、P-521等未收到本次消息影响的算法。
- **中长期：** 考虑到新算法仍然需要时间接受充分的密码分析和工程验证，行业的共识是优先考虑混合使用多种算法混合的模式，而不是贸然完全替换现有算法。混合方案同时使用经典算法和后量子算法，只要其中一种算法仍然安全，就可以为密钥协商提供安全保障。

在这方面，我们通过铜锁提出了 [SM2-MLKEM](https://datatracker.ietf.org/doc/html/draft-yang-tls-hybrid-sm2-mlkem-03) 混合密钥协商方案，同时使用 SM2 和 ML-KEM 进行密钥协商。该方案已获得 IANA 分配的 [TLS 编号 4590](https://www.iana.org/assignments/tls-parameters/tls-parameters.xhtml#tls-parameters-8)，并被 [OpenSSL](https://www.openssl.org/) 官方采纳。使用官方 [OpenSSL 4.0](https://docs.openssl.org/4.0/) 及以上版本，或直接使用铜锁，即可使用该方案。

### 第二，加密和签名的迁移紧迫性并不相同。

对于加密通信，HNDL 是一个已经可以发生的现实威胁：今天每延迟一天升级，就可能多留下一份未来可以被解密的历史密文。而且，有些秘密的价值无法用金钱衡量，例如军事行动计划、国家战略情报和长期商业机密。

但签名的情况有所不同。签名主要与具体的业务认证和授权场景相关，其安全风险通常可以通过证书更新、算法切换和撤销旧签名机制来管理。 例如，在敌手攻击能力真正接近可利用水平之前，我们可以提前完成新签名算法的部署；待迁移条件成熟后，宣布旧签名算法和证书体系退出使用。只要切换机制设计合理，攻击者即使能够伪造已经失效的旧签名，也未必能够获得实际收益。

当然，这绝不意味着签名可以不管。实际上，**签名体系的迁移往往比密钥协商更加复杂**：不仅涉及证书和 CA 系统，还涉及整个 PKI 生态、客户端兼容性、硬件安全模块以及大量已经固化在设备中的信任根。很多签名还写死在硬件里，改起来往往更难。

因此，相关技术准备应当现在就加紧，并启动应用灰度测试，而不是等到非换不可的那一天。

在这方面，我们也提出了 [**Chinith 签名算法**](https://github.com/AntCPLab/Chinith/)。其常用参数的安全性只依赖 SM4 和 SM3 ，不依赖数论困难问题，采用了相对保守的安全假设。


