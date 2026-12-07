---
sidebar_position: 3
title: 后量子与AI冲击下的密码形势跟踪
sidebar_label: 密码形势跟踪
slug: /features/pqc-comment
---
# 后量子与AI冲击下的密码形势跟踪

## 一、发生了什么

12月2日前后，老美连着公开了三份东西：国家安全局（NSA）的新闻稿： 《[NSA Advises Immediate Transition to Post-Quantum Cryptography to Protect National Security Systems](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/)》、操作建议：《[Immediate Actions to Push Toward Post-Quantum](https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF)》，以及和国家网络主任办公室、网络安全与基础设施安全局的联合声明：《[Joint Statement on Recent Advances in Cryptographic and Cybersecurity Capabilities](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities)》。标题内容都很急，都在说现在的密码技术体系受到影响，建议马上行动，加速迁到后量子密码。亚马逊、微软、谷歌、苹果、OpenAI、Anthropic等巨头也联合发声支持，在安全领域掀起轩然大波。

关于这些声明，国际国内已经有不少专家大拿给出对应的解读了。这次我们来点不一样的，尝试来挖掘文件里没明说、但又最值得注意的几处。

- 第一，NSA 新闻稿把这次的威胁和原来的量子计算风险并排写，当成另一重威胁。原文是：*This threat, alongside the existing concerns about quantum computing*。据此可以判断：这是一种新的经典攻击，并不依赖量子计算机。
- 第二，操作建议里要求检查密钥建立、签名和证书。这表明只针对公钥算法，对称加密不受影响。
- 第三，操作建议检查是否使用了 未经CNSA 2.0 或 CNSA 1.0 允许的算法。我们注意到，CNSA 1.0 允许 P-384 椭圆曲线，以及 3072 比特的 DH 和 RSA。换句话说，目前常用的 RSA-2048、P-256、Curve25519 这些算法，不在被允许的名单里，更可能落在这次关注的范围内。
- 第四，联合声明同时又说，这件事目前还不是“立刻、大范围”的威胁。

文件没有点名是哪种算法，也没有说安全强度降了多少。但把这四条放在一起看，我们完全可以做一个合理的推测。

在进行推测之前，先科普一下安全比特数。我们目前常用的--包括你现在正在看的微信公众号--密钥协商使用的是P-256 ，X25519等椭圆曲线，（在12月2日之前）一般认为安全性是 128 比特，意思是破解大约需要 2^128 次计算。按现在普通计算机的时钟周期来粗算，跑 2^128 个周期，大约要花掉全球一年发电量的数百亿倍。我们可以把 128 比特安全性称为“恒星级”：得动用恒星尺度的能源才有望破解。类似的，攻击 100 比特安全性大约要花掉全球一年发电量的数百倍，我们称为“行星级”：集全球之力才有望破解；攻击 80 比特安全性大约相当于全球两小时的发电量，电费大约三四十亿元人民币，我们称为“企业级”：大型机构如果不惜成本、全力投入有望破解。（这只是粗略估计，考虑各种工程算法优化，上下浮动 10 比特都属于正常范围）

假设这次攻击只是从 128 比特降到 120 +比特，那几乎只是一项理论贡献（例如Curve25519 自诞生以来本身就只有大约 125 比特安全性），很难解释为什么这时要突然跳出来发公告。反过来，如果已经降到大约 80 到 100 比特，那就已经贴近“企业级”门槛，写成“不是立刻、大范围的威胁”是不严谨的。RSA-2048 本来就只有 112 比特安全性，如果再被削掉一截，同样也不适合这么写。所以我们大胆拍一把：这次是 AI 辅助提出了新的经典算法，把 P-256 这类椭圆曲线的强度从128bit“恒星级”往下拉到 100 到 120 比特之间：靠近“行星级”，但还没有跨进“企业级”。

<strong>编者按：</strong>我刚要点击发送，就收到新闻说谷歌宣布2027年3月15日起不再信任P-256签名的网站证书~说明我们的推测具有相当的准确性！

## 二、这对我们有什么影响？应该怎么做？

- 第一，涉及关键机密数据传输的系统应该立刻升级。
  尽管目前还没有人能够当场大规模解密，但攻击算法始终在不断改进。在算法大幅改进的前提下，“现在先把密文存下来，等将来技术改进了再解密”的窗口正在被大大拉近。过去我们可能觉得，量子计算机十年也未必能造出来，十年后我的秘密早就不算秘密了，所以晚一点升级加密算法也没关系；但现在的情况是经典算法在不断改进，完全可能不出几年，这个“行星级”的难度就被降低到“企业级”。NSA新闻稿中明确提到，“对手已经在采集加密数据，等能力具备后再解密”。因此，在涉及关键机密数据传输、绝对不能被他人解密（即使几年后也不能）的情况下，必须立刻升级。这正是NSA发布这些内容的根本原因。

升级应该兼顾新算法的鲁棒性，因此行业共识是不能直接升级到单一新算法，而应该使用多种算法混合的模式。在这方面，我们通过铜锁提出了 [SM2-MLKEM](https://datatracker.ietf.org/doc/html/draft-yang-tls-hybrid-sm2-mlkem-03) 混合密钥协商：同时使用 SM2 和 ML-KEM 做密钥协商，只要其中一种算法是安全的，通信就是安全的。该方案已获得 IANA（互联网号码分配局）分配的 [TLS 编号4590](https://www.iana.org/assignments/tls-parameters/tls-parameters.xhtml#tls-parameters-8)，并被 [OpenSSL](https://www.openssl.org/) 官方采纳。使用官方 [OpenSSL 4.0](https://docs.openssl.org/4.0/) 及以上版本，或直接使用铜锁，即可使用。

- 第二，加密和签名的紧迫感并不一样。对加密通信来说，“先采集、以后再解密”的威胁是实打实的：我今天一天不更新加密算法，网上流动、被攻击者截获的密文就多一份；而且有些秘密的价值无法用金钱衡量：比如“D-Day 我要在诺曼底登陆”。但签名是和明确的业务目的关联的，我可以等攻击快接近“企业级”再更新，更新之后宣布旧签名作废，攻击者即使伪造一个已经作废的旧签名，也占不到什么便宜。

当然，这绝不意味着签名可以不管。换证书、 CA系统、改一整套 PKI，比换一组加密算法麻烦得多，很多签名还写死在硬件里，改起来往往更难。所以相关技术准备应当现在就加紧，并启动应用灰度测试，而不是等到非换不可的那一天。

在这方面，我们也提出了 Chinith 签名算法。其常用参数的安全性只依赖 SM4 和 SM3 等对称密码，不依赖数论困难问题，安全性假设非常保守。

## 三、11月30日的“密码学大新闻”和这个不是同一件事

11月30日，Anthropic 发布了《[Galactic quasi-polynomial quantum algorithms for integral and module lattices](https://github.com/anthropics/formal-math/blob/main/lattices/papers/01-quasi-polynomial-quantum-algorithms.pdf)》，这和上面12月2日说的是两件完全不同的事儿（但是相信很多安全同仁们需要在本周的会上给老板解释这两件事.... ）。这是针对有结构格密码的一种量子算法攻击。它不仅依赖量子计算机，而且只是理论结果，不构成实际威胁。

我们将会时刻在主页上对最新动态保持跟进，点击“查看原文”可以看到我们的最新跟进动态。

最后：NSA 联合声明的第一句话居然不是直奔主题说事儿，而是说 *“The United States has long led the world in the development and deployment of advanced technologies”*（美国长期以来在先进技术的研发与部署方面引领世界），可真够傲慢的。我们一定要继续加油奋斗，超过他们！！
