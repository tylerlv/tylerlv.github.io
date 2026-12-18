/**
 * ============================================================================
 * 个人学术主页数据配置文件 / Personal Academic Homepage Configuration
 * ============================================================================
 * 修改说明（无需安装任何环境，保存后刷新浏览器即可生效）：
 * 1. 默认语言：修改下方 settings.defaultLang ("en" 或 "zh")
 * 2. 个人头像：将照片放入 assets/ 目录（如 assets/photo.jpg），然后修改 profile.avatar = "assets/photo.jpg"
 *    （留空 "" 时将自动展示极简学术分子几何徽章）
 * 3. 简历 PDF：将简历放入 assets/cv.pdf，修改 profile.cvUrl = "assets/cv.pdf" 即可显示 CV 按钮
 * 4. 新增论文：在 publications 数组最上方按格式复制一条记录即可，selected: true 表示放入「代表作」
 * 5. 作者顺位展示规则：排第一（如 "Tianxu Lv, ..." 或 "Tianxu Lv*, ..."）自动显示「第一作者 / First Author」；
 *    非排一的共同一作只需在名字后加 *（如 "Author A*, Tianxu Lv*, ..."）即自动显示「共同第一作者 / Co-First Author」；
 *    通讯作者在名字后加 †（或设置 coCorresponding: true）即自动展示共同通讯标注
 * ============================================================================
 */

window.SITE_DATA = {
  settings: {
    defaultLang: "en",          // 默认显示语言: "en" (英文) 或 "zh" (中文)
    defaultTheme: "light",      // 默认主题: "light" (暖白纸感) 或 "dark" (深色阅读)
    defaultPubView: "selected", // 论文默认视图: "selected" (代表作) 或 "all" (全部论文)
    lastUpdated: "December 2026"
  },

  profile: {
    nameEn: "Tianxu Lv",
    nameZh: "吕天旭",
    pronounsOrTitle: {
      en: "Ph.D. · Senior Researcher",
      zh: "工学博士 · 高级研究员"
    },
    role: {
      en: "Senior Researcher, AI for Life Sciences & HY Lab",
      zh: "高级研究员 · 腾讯 AI for Life Sciences Lab / HY Lab"
    },
    affiliation: {
      en: "Tencent, Shenzhen, China",
      zh: "腾讯科技（深圳）"
    },
    avatar: "", // 例如: "assets/photo.jpg"（留空则显示定制极简学术图形）
    cvUrl: "",  // 例如: "assets/Tianxu_Lv_CV.pdf"（填写后自动显示简历下载按钮）
    email: "lvtianxu1@icloud.com",
    emailNote: {
      en: "Open to academic collaboration & exchange",
      zh: "欢迎学术交流与科研合作"
    },
    location: {
      en: "Shenzhen, China",
      zh: "中国 · 深圳"
    },
    dossierItems: [
      {
        icon: "lab",
        text: {
          en: "Tencent AI Lab · AI4S Lab · HY Lab",
          zh: "腾讯 AI Lab · AI4S Lab · HY Lab"
        }
      },
      {
        icon: "spark",
        text: {
          en: "Tencent Qingyun & Rhino-Bird Elite Fellow",
          zh: "入选腾讯青云人才计划 · 犀牛鸟精英人才计划"
        }
      },
      {
        icon: "scholar",
        text: {
          en: "Ph.D. in Software Engineering",
          zh: "软件工程博士"
        }
      },
      {
        icon: "pin",
        text: {
          en: "Shenzhen, China · lvtianxu1@icloud.com",
          zh: "中国 · 深圳 · lvtianxu1@icloud.com"
        }
      }
    ],
    links: [
      {
        label: { en: "Google Scholar", zh: "Google Scholar" },
        url: "https://scholar.google.com.hk/citations?user=hMcRhygAAAAJ&hl=en",
        icon: "scholar"
      },
      {
        label: { en: "ORI Series Code", zh: "ORI系列工具开源代码" },
        url: "https://github.com/TencentAI4S/ori",
        icon: "github"
      },
      {
        label: { en: "HyBioBench", zh: "HyBioBench 基准" },
        url: "https://github.com/Tencent-Hunyuan/HyBioBench",
        icon: "github"
      }
    ],
    tagline: {
      en: "Bridging biomolecular design, virtual cells, computational pathology, computer vision, and scientific agents across biological scales.",
      zh: "致力于多肽与大分子设计、虚拟细胞、计算病理学、计算机视觉与生命科学科研智能体的跨尺度智能研究。"
    },
    bio: {
      en: [
        "I am currently a Senior Researcher at <strong>Tencent</strong>. Prior to joining full-time, I completed my integrated B.Eng.–M.S.–Ph.D. studies at <strong>Jiangnan University</strong> from 2016 to 2026, receiving my Ph.D. in Software Engineering. Since 2023, I have successively conducted frontier research across <strong>Tencent AI Lab</strong>, <strong>Tencent AI for Life Sciences Lab</strong>, and <strong>Tencent HY Lab (Hunyuan)</strong>, and was selected for both the <strong>Tencent Rhino-Bird Elite Talent Program</strong> and the <strong>Tencent Qingyun Talent Program</strong>.",
        "My research centers on <strong>AI for Science (AI4S)</strong>, <strong>therapeutic peptide discovery &amp; binder design</strong>, and <strong>scientific agents with recursive self-improvement (RSI)</strong>. Recently, I have focused on integrating generative diffusion, cross-domain knowledge transfer, and reinforcement learning with wet-lab validation to enable de novo dual-target peptide design (<strong>ORIDTP</strong>, <a href=\"https://doi.org/10.1038/s41586-026-11338-1\" target=\"_blank\" rel=\"noopener\"><em>Nature</em>, 2026</a>), joint peptide bioactivity and developability navigation (<strong>ORI-PepCompass</strong>, <em>Nature Biotechnology</em>, 2026, accepted), and TCR–antigen–HLA recognition (<strong>UpTCR</strong>, <a href=\"https://doi.org/10.1038/s41467-026-78075-x\" target=\"_blank\" rel=\"noopener\"><em>Nature Communications</em>, 2026</a>). We also collaborate closely with <strong>Tencent Hy (Hunyuan)</strong> on frontier life-science AI agents, co-releasing <a href=\"https://hy.tencent.ai/research/hybiobench\" target=\"_blank\" rel=\"noopener\"><strong>HyBioBench</strong></a> for evaluating agents on real-world end-to-end biological research.",
        "Beyond biomolecular design and scientific agents, my research broadly spans <strong>virtual cells &amp; single-cell perturbation modeling</strong> (<a href=\"https://doi.org/10.1126/sciadv.aef0286\" target=\"_blank\" rel=\"noopener\">scProtoTransformer, <em>Science Advances</em>, 2026</a>; PertMind), <strong>computational pathology &amp; spatial proteomics</strong> (<a href=\"https://doi.org/10.1038/s43018-026-01270-8\" target=\"_blank\" rel=\"noopener\">Hist2Prot, <em>Nature Cancer</em>, 2026</a>; <em>MedIA</em>, 2025; <em>IEEE TMI</em>, 2024), and <strong>computer vision, generative diffusion &amp; world models</strong> (<em>IJCAI</em>, 2025; <em>MICCAI</em>; MoP-JEPA)—aiming to unify representation learning and reasoning across molecular, cellular, and tissue scales."
      ],
      zh: [
        "我目前在<strong>腾讯（Tencent）</strong>担任高级研究员。在此之前，我于 2016 至 2026 年在<strong>江南大学</strong>完成本硕博连读，获得软件工程博士学位。自 2023 年至今，我先后在<strong>腾讯 AI Lab</strong>、<strong>腾讯 AI for Life Sciences Lab</strong> 及<strong>腾讯混元实验室（HY Lab）</strong>从事前沿研发工作，并先后入选<strong>腾讯犀牛鸟精英人才计划</strong>与<strong>腾讯青云人才计划</strong>。",
        "我的研究聚焦于<strong>科学智能（AI for Science）</strong>、<strong>治疗性多肽与蛋白质结合剂设计</strong>以及<strong>生命科学智能体与自演进科学发现（RSI）</strong>。近年来，我重点探索将条件扩散生成、跨领域知识迁移、强化学习与湿实验闭环深度融合，先后实现高活性双靶点治疗性多肽从头设计（<strong>ORIDTP</strong>, <a href=\"https://doi.org/10.1038/s41586-026-11338-1\" target=\"_blank\" rel=\"noopener\"><em>Nature</em> 2026</a>）、多肽生物活性与成药性协同预测及优化（<strong>ORI-PepCompass</strong>, <em>Nature Biotechnology</em> 2026 接收）以及 TCR–抗原–HLA 免疫识别基础模型构建（<strong>UpTCR</strong>, <a href=\"https://doi.org/10.1038/s41467-026-78075-x\" target=\"_blank\" rel=\"noopener\"><em>Nature Communications</em> 2026</a>）。同时，我们近期正与<strong>腾讯混元（Tencent Hy）</strong>深度合作推进生命科学科研智能体研发，联合发布了面向真实端到端科研任务的 <a href=\"https://hy.tencent.com/research/hybiobench\" target=\"_blank\" rel=\"noopener\"><strong>HyBioBench</strong></a> 评测基准。",
        "此外，我的研究亦广泛延伸至<strong>虚拟细胞与单细胞扰动建模</strong>（如 <a href=\"https://doi.org/10.1126/sciadv.aef0286\" target=\"_blank\" rel=\"noopener\">scProtoTransformer, <em>Science Advances</em> 2026</a>；PertMind）、<strong>计算病理学与空间蛋白质组学</strong>（如 <a href=\"https://doi.org/10.1038/s43018-026-01270-8\" target=\"_blank\" rel=\"noopener\">Hist2Prot, <em>Nature Cancer</em> 2026</a>；<em>MedIA</em> 2025；<em>IEEE TMI</em> 2024）以及<strong>计算机视觉、扩散生成与世界模型</strong>（如 <em>IJCAI</em> 2025、<em>MICCAI</em> 系列及 MoP-JEPA）等方向，致力于打通从微观分子、细胞动态到宏观组织影像的多尺度智能表征与推理。"
      ]
    },
    interests: {
      en: [
        "Protein & Peptide Binder Design",
        "Life Science AI Agents & RSI",
        "Virtual Cells & Single-Cell Modeling",
        "Computational Pathology & Spatial Omics",
        "Computer Vision & World Models",
        "Computational Immunology (TCR–pHLA)"
      ],
      zh: [
        "蛋白质与多肽智能设计",
        "生命科学智能体与自演进 (RSI)",
        "虚拟细胞与单细胞建模",
        "计算病理学与空间组学",
        "计算机视觉与世界模型",
        "计算免疫学与 TCR 识别"
      ]
    }
  },

  spotlights: [
    {
      badge: "Nature · Nov 2026",
      title: {
        en: "ORIDTP: De Novo Dual-Target Therapeutic Peptides",
        zh: "ORIDTP：高活性双靶点治疗性多肽从头设计平台"
      },
      role: {
        en: "First Author",
        zh: "第一作者"
      },
      summary: {
        en: "Integrates conditional peptide diffusion (PepDif), affinity modeling (PepDAF), and dual-target reinforcement learning (PepDRL) with wet-lab feedback—designing GLP-1R/GCGR co-agonists surpassing natural ligands and zero-shot PD-1/CTLA-4 co-inhibitors achieving 94.2% in vivo tumor suppression.",
        zh: "融合条件扩散生成、亲和力建模与双靶点强化学习及湿实验反馈闭环，从头设计超越天然配体活性的 GLP-1R/GCGR 双激动剂（显著改善肥胖与糖尿病表型且无恶心副作用），并零样本设计出体内抑瘤率达 94.2% 的 PD-1/CTLA-4 双免疫检查点抑制多肽。"
      },
      links: [
        { label: { en: "Nature Article", zh: "Nature 正文" }, url: "https://doi.org/10.1038/s41586-026-11338-1" },
        { label: { en: "GitHub", zh: "开源代码" }, url: "https://github.com/TencentAI4S/ori/tree/master/projects/oridtp" },
        { label: { en: "Zenodo Models", zh: "模型权重" }, url: "https://doi.org/10.5281/zenodo.15597537" }
      ]
    },
    {
      badge: "Nature Biotechnology · Accepted",
      title: {
        en: "ORI-PepCompass: Peptide Bioactivity & Developability Navigation",
        zh: "ORI-PepCompass：治疗性多肽生物活性与成药性协同预测平台"
      },
      role: {
        en: "First Author",
        zh: "第一作者"
      },
      summary: {
        en: "Unifies cross-domain knowledge transfer, self-distillation, and reinforcement learning for in silico bioactivity prediction, developability assessment, and sequence optimization—yielding 80–90% hit rates (up to 25×/308× potency gains) on GLP-1R/GCGR and 48–53% in vivo tumor reduction on PD-1/PD-L1.",
        zh: "融合跨领域知识迁移、自蒸馏与强化学习的多肽发现导航工具包，协同评估生物活性与成药性并优化序列：在 GLP-1R/GCGR 上实现 80%/90% 命中率及最高 25 倍/308 倍活性提升，在 PD-1/PD-L1 人源化荷瘤小鼠中实现 48%–53% 瘤重降低。"
      },
      links: [
        { label: { en: "In Press at Nat. Biotechnol.", zh: "Nat. Biotechnol. 已接收" }, url: "#publications" }
      ]
    },
    {
      badge: "Nature Communications · Sep 2026",
      title: {
        en: "UpTCR: Foundation Model for TCR–Antigen–HLA Recognition",
        zh: "UpTCR：渐进式知识迁移的 TCR–抗原–HLA 识别基础模型"
      },
      role: {
        en: "First Author",
        zh: "第一作者"
      },
      summary: {
        en: "Transfers knowledge progressively from dimeric and trimeric complexes to complete TCRαβ–peptide–HLA tetramers via soft contrastive learning, enabling residue-level contact interpretation, clinical breast cancer cohort transfer, and wet-lab discovery of immunogenic melanoma neoantigen variants.",
        zh: "提出从二元、三元到四元复合物的渐进式预训练框架与软对比学习策略，兼顾残基级结合构象可解释性与少/零样本泛化，成功迁移至乳腺癌临床队列并经细胞实验前瞻性验证发现 8 条免疫激活抗原变体。"
      },
      links: [
        { label: { en: "Nat. Commun. Article", zh: "论文链接" }, url: "https://doi.org/10.1038/s41467-026-78075-x" }
      ]
    },
    {
      badge: "Tencent Hy × AI4S Lab · Nov 2026",
      title: {
        en: "HyBioBench: Real-World Life Science Agent Benchmark",
        zh: "HyBioBench：面向真实生命科学科研的智能体评测基准"
      },
      role: {
        en: "Joint Release with Tencent Hy",
        zh: "腾讯混元 × 生命科学实验室联合发布"
      },
      summary: {
        en: "Developed jointly with Tencent Hy to benchmark frontier AI agents across 19 real laboratory tasks (13 end-to-end research projects and 6 specialized evaluations) spanning five biological domains directly from raw, noisy multimodal experimental data.",
        zh: "与腾讯混元团队联合打造的首批真实生命科学智能体评测基准，精选五大领域 19 道实验室一线科研真题（13 道端到端课题 + 6 道专项任务），在离线科学计算环境中从带噪原始数据严格检验模型端到端科研能力。"
      },
      links: [
        {
          label: { en: "Technical Blog", zh: "技术报告" },
          url: { en: "https://hy.tencent.ai/research/hybiobench", zh: "https://hy.tencent.com/research/hybiobench" }
        },
        { label: { en: "GitHub", zh: "开源仓库" }, url: "https://github.com/Tencent-Hunyuan/HyBioBench" }
      ]
    }
  ],

  researchThemes: [
    {
      id: "binder",
      index: "I",
      title: {
        en: "De Novo Peptide & Biomolecular Therapeutics Discovery",
        zh: "治疗性多肽与生物大分子智能设计"
      },
      description: {
        en: "Developing structure-informed generative diffusion models, joint bioactivity & developability navigation toolkits, and lab-in-the-loop reinforcement learning to discover potent single- and dual-target therapeutic peptides, antibodies, and TCRs.",
        zh: "构建融合三维结构先验的条件生成扩散模型、生物活性与成药性协同导航平台及“干湿闭环”强化学习算法，面向代谢疾病与肿瘤免疫治疗设计高活性单靶点/双靶点多肽、抗体与抗原特异性 TCR。"
      },
      keywords: {
        en: ["ORIDTP (Nature '26)", "ORI-PepCompass (Nat. Biotechnol. '26)", "HyBridge (ICLR '27)", "PRIME (KDD '26)", "TCRTSdesign (KDD '26)"],
        zh: ["ORIDTP (Nature '26)", "ORI-PepCompass (Nat. Biotechnol. '26)", "HyBridge (ICLR '27)", "PRIME (KDD '26)", "TCRTSdesign (KDD '26)"]
      }
    },
    {
      id: "foundation",
      index: "II",
      title: {
        en: "Scientific AI Agents, Immune Foundation Models & RSI",
        zh: "生命科学科研智能体、基础模型与自演进发现 (RSI)"
      },
      description: {
        en: "Collaborating with Tencent Hy on frontier scientific agents and real-world research benchmarks, alongside foundation models for TCR–antigen–HLA recognition, remote protein homology detection, and cross-scale drug-target modeling.",
        zh: "与腾讯混元（Tencent Hy）深入合作探索真实场景生命科学科研智能体与评测体系，同时围绕 TCR–抗原–HLA 免疫识别、蛋白质远程同源检测与三维跨尺度药物–靶标建模构建基础模型与自演进（RSI）范式。"
      },
      keywords: {
        en: ["HyBioBench (Tencent Hy '26)", "UpTCR (Nat. Commun. '26)", "ERAST (Nat. Biotechnol. '26)", "M²N (AAAI '25)"],
        zh: ["HyBioBench (腾讯混元合作 '26)", "UpTCR (Nat. Commun. '26)", "ERAST (Nat. Biotechnol. '26)", "M²N (AAAI '25)"]
      }
    },
    {
      id: "virtualcell",
      index: "III",
      title: {
        en: "Virtual Cells, Single-Cell Multi-Omics & Perturbation Reasoning",
        zh: "虚拟细胞、单细胞多组学与细胞扰动推理"
      },
      description: {
        en: "Modeling cellular states and perturbation responses across molecular, cellular, and donor resolutions via pathway-grounded Transformers and reinforcement-learned biological reasoning toward predictive virtual cell systems.",
        zh: "面向虚拟细胞构建跨分子、细胞与个体尺度的统一表征映射框架，结合通路先验分词与细胞扰动强化学习推理，刻画复杂生物系统动态响应与疾病表型。"
      },
      keywords: {
        en: ["scProtoTransformer (Sci. Adv. '26)", "PertMind (RL on Perturbation)", "Biomedical LLM Alignment"],
        zh: ["scProtoTransformer (Sci. Adv. '26)", "PertMind (细胞扰动强化学习)", "生物医学大模型对齐"]
      }
    },
    {
      id: "imaging",
      index: "IV",
      title: {
        en: "Computer Vision, Computational Pathology & Multimodal Imaging",
        zh: "计算机视觉、计算病理学与多模态医学影像"
      },
      description: {
        en: "Advancing general visual representation & stochastic JEPA world models alongside whole-slide computational pathology, virtual spatial proteomics inference, state-space segmentation, and physics-guided 4D dynamic MRI.",
        zh: "探索随机预测世界模型（JEPA）、条件扩散生成与状态空间视觉架构，打通全切片计算病理、单细胞空间蛋白质组推断与物理/动力学引导的多模态医学影像分析。"
      },
      keywords: {
        en: ["Hist2Prot (Nat. Cancer '26)", "MoP-JEPA (World Models)", "MedIA ('22, '25)", "IEEE TMI ('24)", "IJCAI ('25)", "MICCAI ('23–'25)"],
        zh: ["Hist2Prot (Nat. Cancer '26)", "MoP-JEPA (世界模型)", "MedIA ('22, '25)", "IEEE TMI ('24)", "IJCAI ('25)", "MICCAI ('23–'25)"]
      }
    }
  ],

  news: [
    {
      date: "2026.12",
      highlight: true,
      text: {
        en: "Our work <a href=\"https://openreview.net/forum?id=vHb6pIycg3\" target=\"_blank\" rel=\"noopener\"><strong>HyBridge</strong></a> on receptor-guided cyclic-peptide generation under compiled covalent constraints (with intern Peilin Xie as first author; co-first &amp; co-corresponding author) was accepted at <strong>ICLR 2027</strong>.",
        zh: "我们关于编译共价约束下受体引导环肽生成的工作 <a href=\"https://openreview.net/forum?id=vHb6pIycg3\" target=\"_blank\" rel=\"noopener\"><strong>HyBridge</strong></a>（指导实习生 Peilin Xie 为第一作者，本人为共同第一作者及共同通讯作者）被 <strong>ICLR 2027</strong> 录用。"
      }
    },
    {
      date: "2026.12",
      highlight: true,
      text: {
        en: "Our work <strong>ORI-PepCompass</strong> on AI-powered bioactivity and developability prediction for therapeutic peptide discovery was accepted at <em>Nature Biotechnology</em>.",
        zh: "我们在治疗性多肽生物活性与成药性协同预测优化方面的工作 <strong>ORI-PepCompass</strong> 刚被 <em>Nature Biotechnology</em> 正式接收。"
      }
    },
    {
      date: "2026.11",
      highlight: true,
      text: {
        en: "Jointly released <a href=\"https://hy.tencent.ai/research/hybiobench\" target=\"_blank\" rel=\"noopener\"><strong>HyBioBench</strong></a> with <strong>Tencent Hy (Hunyuan)</strong>—evaluating frontier AI agents on 19 real-world end-to-end and specialized life science research tasks (<a href=\"https://github.com/Tencent-Hunyuan/HyBioBench\" target=\"_blank\" rel=\"noopener\">GitHub</a>).",
        zh: "与<strong>腾讯混元（Tencent Hy）</strong>联合发布面向真实生命科学科研的智能体评测基准 <a href=\"https://hy.tencent.com/research/hybiobench\" target=\"_blank\" rel=\"noopener\"><strong>HyBioBench</strong></a>（<a href=\"https://github.com/Tencent-Hunyuan/HyBioBench\" target=\"_blank\" rel=\"noopener\">GitHub</a>）。"
      }
    },
    {
      date: "2026.11",
      highlight: true,
      text: {
        en: "Our flagship work <strong>ORIDTP</strong> on de novo design of high-potency dual-target therapeutic peptides (GLP-1R/GCGR &amp; PD-1/CTLA-4) was published in <a href=\"https://doi.org/10.1038/s41586-026-11338-1\" target=\"_blank\" rel=\"noopener\"><em>Nature</em></a>.",
        zh: "我们在高活性双靶点治疗性多肽从头设计方面的研究工作 <strong>ORIDTP</strong> 正式发表于 <a href=\"https://doi.org/10.1038/s41586-026-11338-1\" target=\"_blank\" rel=\"noopener\"><em>Nature</em></a> 主刊。"
      }
    },
    {
      date: "2026.11",
      highlight: false,
      text: {
        en: "Collaborative work <strong>Hist2Prot</strong> on inferring single-cell spatial proteomics directly from routine H&amp;E histology was published in <a href=\"https://doi.org/10.1038/s43018-026-01270-8\" target=\"_blank\" rel=\"noopener\"><em>Nature Cancer</em></a>.",
        zh: "合作研究 <strong>Hist2Prot</strong>（从常规 H&amp;E 病理切片推断单细胞空间蛋白质组学）发表于 <a href=\"https://doi.org/10.1038/s43018-026-01270-8\" target=\"_blank\" rel=\"noopener\"><em>Nature Cancer</em></a>。"
      }
    },
    {
      date: "2026.09",
      highlight: true,
      text: {
        en: "First-author paper <strong>UpTCR</strong>, a unified progressive knowledge-transfer foundation model for TCR–antigen–HLA binding recognition, was published in <a href=\"https://doi.org/10.1038/s41467-026-78075-x\" target=\"_blank\" rel=\"noopener\"><em>Nature Communications</em></a>.",
        zh: "第一作者论文 <strong>UpTCR</strong>（渐进式知识迁移的 TCR–抗原–HLA 结合识别基础模型）发表于 <a href=\"https://doi.org/10.1038/s41467-026-78075-x\" target=\"_blank\" rel=\"noopener\"><em>Nature Communications</em></a>。"
      }
    },
    {
      date: "2026.08",
      highlight: false,
      text: {
        en: "<strong>scProtoTransformer</strong> appeared in <a href=\"https://doi.org/10.1126/sciadv.aef0286\" target=\"_blank\" rel=\"noopener\"><em>Science Advances</em></a>, and two papers on 3D binder &amp; TCR co-design (<strong>PRIME</strong>, <strong>TCRTSdesign</strong>) were published at <strong>KDD 2026</strong>.",
        zh: "跨尺度单细胞映射工作 <strong>scProtoTransformer</strong> 发表于 <a href=\"https://doi.org/10.1126/sciadv.aef0286\" target=\"_blank\" rel=\"noopener\"><em>Science Advances</em></a>；两篇分子/TCR 生成设计论文（<strong>PRIME</strong>、<strong>TCRTSdesign</strong>）发表于 <strong>KDD 2026</strong>。"
      }
    },
    {
      date: "2026.06",
      highlight: false,
      text: {
        en: "Received my Ph.D. from Jiangnan University (honored in the President's 2026 Commencement Address) and joined <strong>Tencent</strong> full-time under the flagship <strong>Tencent Qingyun Talent Program</strong>. Collaborative work <strong>ERAST</strong> was published in <em>Nature Biotechnology</em>.",
        zh: "获江南大学软件工程博士学位（获校长在 2026 届毕业典礼讲话中点名勉励），入选<strong>腾讯青云人才计划</strong>全职加入腾讯；合作成果 <strong>ERAST</strong> 发表于 <em>Nature Biotechnology</em>。"
      }
    },
    {
      date: "2025.11",
      highlight: false,
      text: {
        en: "Awarded the <strong>China National Scholarship for Doctoral Students</strong>.",
        zh: "荣获<strong>博士研究生国家奖学金</strong>。"
      }
    },
    {
      date: "2025.04",
      highlight: false,
      text: {
        en: "First-author papers accepted at <strong>AAAI 2025</strong> (<strong>M²N</strong>), <strong>IJCAI 2025</strong> (<strong>RLBCD</strong>, awarded <strong>IJCAI Travel Grant</strong>), and <strong>ICLR 2025 GEM Workshop</strong>.",
        zh: "第一作者论文相继被 <strong>AAAI 2025</strong>（<strong>M²N</strong>）、<strong>IJCAI 2025</strong>（<strong>RLBCD</strong>，获颁 <strong>2025 IJCAI Travel Grant</strong>）及 <strong>ICLR 2025 GEM</strong> 录用。"
      }
    }
  ],

  publicationTopics: [
    { id: "all", label: { en: "All Topics", zh: "全部方向" } },
    { id: "binder", label: { en: "Protein & Peptide Design", zh: "蛋白质与多肽设计" } },
    { id: "biofm", label: { en: "Virtual Cells, BioFMs & Agents", zh: "虚拟细胞、基础模型与智能体" } },
    { id: "drug", label: { en: "Drug Discovery", zh: "药物发现与分子建模" } },
    { id: "imaging", label: { en: "CV, Computational Pathology & Imaging", zh: "计算机视觉、计算病理与影像" } }
  ],

  publications: [
    // ======================== 2027 ========================
    {
      id: "xie2027hybridge",
      title: "HyBridge: Receptor-Guided Cyclic-Peptide Generation on Compiled Covalent Support",
      authors: "Peilin Xie*, Tianxu Lv*†, Jiahui Guan, Zhihao Zhao, Bingyu Cui†, Bing He†, Jianhua Yao†",
      venue: "International Conference on Learning Representations (ICLR)",
      venueShort: "ICLR",
      venueTier: "topconf",
      year: 2027,
      topic: "binder",
      selected: true,
      isFirstAuthor: true,
      coFirst: true,
      coCorresponding: true,
      url: "https://openreview.net/forum?id=vHb6pIycg3",
      note: {
        en: "Accepted · Hybrid sampler preserving compiled covalent constraints across H2T, disulfide, lactam & bicyclic peptides (61.2% delivery)",
        zh: "已录用 · 编译共价约束下受体引导的环肽序列–结构联合生成框架，支持头尾成环、二硫键、内酰胺与双环拓扑"
      },
      abstract: "Cyclic peptides offer attractive scaffolds for protein-targeted therapeutics by coupling rich amino-acid chemistry with a constrained conformational landscape. However, existing generative methods using geometric conditioning or cyclic encodings leave ring constraints unenforced during the sampling process. These geometric inconsistencies can compromise both the physical validity and receptor compatibility of their generated designs. Here, we propose HyBridge, a hybrid sampler that preserves compiled covalent constraints throughout joint sequence–structure generation. HyBridge leverages a receptor-free reference model to capture intrinsic peptide diversity. Following geometric placement, a shared receptor potential guides backbone motion and residue substitutions, with accepted updates preserving the compiled constraints. To learn pairing preferences, we incorporate crossed peptide–receptor panels alongside chemical supervision, canceling additive single-chain scoring offsets. Evaluated on held-out receptor targets under a head-to-tail (H2T) benchmark, HyBridge achieves 61.2% structural delivery under a common closure, contact, and severe-overlap criterion. Specifically, suffix guidance improves delivery by 15.1 percentage points over execution without the learned potential and by 5.6 percentage points over terminal-only use. Experiments demonstrate receptor-responsive cyclic-peptide generation with persistent ring constraints and improved structural delivery, complemented by construction examples spanning disulfide, lactam, and bicyclic topologies."
    },

    // ======================== 2026 ========================
    {
      id: "lv2026oripepcompass",
      title: "ORI-PepCompass enables bioactivity and developability prediction for therapeutic peptide discovery",
      authors: "Tianxu Lv*, Bing He*, Lei Guan*, Chenchen Qin, Fang Wang, Yu Zhao, Fandi Wu, Yang Xiao, Shouzhi Chen, Jiale Zhou, Zhenchao Tang, Jiahui Guan, Peilin Xie, Chen Li, Jiangning Song, Yeye Guo, Nianzhou Yu, Juan Wang, Yan Liang, Lingling Ou, Youhai H. Chen, Ting Li, Jianhua Yao",
      venue: "Nature Biotechnology (Accepted)",
      venueShort: "Nat. Biotechnol.",
      venueTier: "flagship",
      year: 2026,
      topic: "binder",
      selected: true,
      isFirstAuthor: true,
      note: {
        en: "Accepted · Joint peptide bioactivity & developability navigation validated on GLP-1R/GCGR and PD-1/PD-L1",
        zh: "已接收 · 治疗性多肽生物活性与成药性协同预测及优化平台，经代谢与肿瘤免疫体内外闭环验证"
      },
      abstract: "Peptide therapeutics hold immense promise, yet their preclinical development remains resource-intensive and protracted. A critical bottleneck is the limited ability to assess their bioactivity and developability in silico. Here, we present ORI-PepCompass, an AI-powered peptide navigation toolkit that integrates cross-domain knowledge transfer, self-distillation, and reinforcement learning for peptide bioactivity prediction, developability assessment, and sequence optimization. For glucagon-like peptide-1 receptor (GLP-1R) and glucagon receptor (GCGR) targets, ORI-PepCompass identified agonist variants surpassing the cognate natural ligands with success rates of 80% and 90%, achieving up to 25-fold and 308-fold bioactivity improvements, respectively. Lead candidates prioritized by joint bioactivity and developability assessment exhibited effective antidiabetic efficacy in db/db mice. Furthermore, for programmed cell death protein 1 (PD-1) and programmed cell death ligand 1 (PD-L1) targets, ORI-PepCompass identified de novo peptide inhibitors, 70% and 80% of which yielded in vitro T-cell activation, respectively. Candidates jointly prioritized for predicted bioactivity and developability reduced tumor weight by 48–53% relative to the reference peptides in tumor-bearing humanized mice, whereas candidates favored by either criterion alone were less effective. Together, these findings establish that ORI-PepCompass provides computational prediction of peptide bioactivity and developability to prioritize candidates for experimental validation."
    },
    {
      id: "lv2026oridtp",
      title: "De novo design of high-potency dual-target therapeutic peptides with ORIDTP",
      authors: "Tianxu Lv*, Bing He*, Lei Guan*, Yao Chen, Yiru Pu, Chenchen Qin, Fang Wang, Yuran Jia, Jiale Zhou, Yang Xiao, Yeye Guo, Nianzhou Yu, Lingling Ou, Dong Wang, Le Yang, Yang Mi, Ruoxuan Gao, Jiangning Song, Youhai H. Chen, Shilin Chen, Jun Lu, Ting Li, Jianhua Yao",
      venue: "Nature",
      venueShort: "Nature",
      venueTier: "flagship",
      year: 2026,
      topic: "binder",
      selected: true,
      isFirstAuthor: true,
      url: "https://doi.org/10.1038/s41586-026-11338-1",
      code: "https://github.com/TencentAI4S/ori/tree/master/projects/oridtp",
      data: "https://doi.org/10.5281/zenodo.15597537",
      note: {
        en: "De novo GLP-1R/GCGR co-agonists & zero-shot PD-1/CTLA-4 dual checkpoint inhibitors",
        zh: "首次实现高活性双靶点治疗性多肽的通用 AI 从头设计并完成体内药效验证"
      },
      abstract: "ORIDTP integrates single-target knowledge transfer (PepDif & PepDAF) and dual-target reinforcement learning (PepDRL) with wet-lab feedback to design high-potency dual-target peptides. Six de novo GLP-1R/GCGR co-agonists surpassed the strongest natural binders of both receptors, inducing marked weight loss and glycaemic control in obese and diabetic mice without aversion. Zero-shot application to PD-1 and CTLA-4 yielded dual checkpoint inhibitors achieving up to 94.2% tumour volume suppression in vivo."
    },
    {
      id: "hybiobench2026",
      title: "HyBioBench: Evaluating AI Agents on Real-World Life Science Research",
      authors: "Tencent Hy & Tencent AI for Life Sciences Lab (Core Contributor: Tianxu Lv)",
      venue: "Joint Technical Report & Benchmark Release (Tencent Hy × Tencent AI for Life Sciences Lab)",
      venueShort: "HyBioBench",
      venueTier: "topconf",
      year: 2026,
      topic: "biofm",
      selected: true,
      isFirstAuthor: false,
      url: {
        en: "https://hy.tencent.ai/research/hybiobench",
        zh: "https://hy.tencent.com/research/hybiobench"
      },
      code: "https://github.com/Tencent-Hunyuan/HyBioBench",
      note: {
        en: "Joint release with Tencent Hy · 19 real-world end-to-end & specialized tasks across 5 biological domains",
        zh: "与腾讯混元（Tencent Hy）联合发布 · 覆盖五大生物学领域 19 道实验室真实科研课题的智能体评测基准"
      },
      abstract: "HyBioBench is an agent benchmark developed jointly by Tencent Hy and Tencent AI for Life Sciences Lab to evaluate how well frontier AI agents solve real, end-to-end life science research problems. Drawing 19 tasks (13 end-to-end research projects and 6 specialized evaluations) directly from daily laboratory workflows across microbiology & genomics, single-cell & spatial omics, protein structure & interactions, genetic variants & clinical medicine, and drug modeling, agents operate inside offline scientific computing containers directly on raw, noisy experimental data.",
      bibtex: "@misc{hybiobench2026,\n  title  = {HyBioBench: Evaluating AI Agents on Real-World Life Science Research},\n  author = {{Tencent Hy} and {Tencent AI for Life Sciences Lab}},\n  year   = {2026},\n  url    = {https://hy.tencent.ai/research/hybiobench}\n}"
    },
    {
      id: "lv2026uptcr",
      title: "UpTCR: a unified progressive knowledge transfer foundation model for robust T-cell receptor-antigen binding recognition",
      authors: "Tianxu Lv*, Yang Xiao*, Li Chen*, Bing He*, Maiyi Zhong*, Zihan Feng, Zheyu Hu, Fei Ye, Jiashu Han, Shouzhi Chen, Zhenchao Tang, Jiale Zhou, Dawei Huang, Xiaoqing Lian, Jiansong Fan, Yixuan Huang, Chenyi Lei, Dandan Meng, Yuan Liu, Lihua Li, Pengjiang Qian, Jianhua Yao, Kai Miao, Xiao Liu, Xiang Pan",
      venue: "Nature Communications, 17, 1–23",
      venueShort: "Nat. Commun.",
      venueTier: "flagship",
      year: 2026,
      topic: "biofm",
      selected: true,
      isFirstAuthor: true,
      url: "https://doi.org/10.1038/s41467-026-78075-x",
      note: {
        en: "Progressive dimer→trimer→tetramer pretraining & wet-lab neoantigen discovery",
        zh: "二元至四元渐进式知识迁移基础模型，经乳腺癌临床队列与细胞功能实验闭环验证"
      },
      abstract: "UpTCR learns from incomplete interaction data by progressively transferring knowledge from dimeric and trimeric interactions to full TCRαβ–antigen–HLA tetrameric complexes with soft contrastive learning. It predicts binding specificity, HLA affinity, and pairwise residue-level contacts, transfers effectively to Luminal and TNBC breast cancer cohorts, and prospectively identifies eight immunogenic melanoma antigen variants validated in T-cell activation assays."
    },
    {
      id: "jiang2026erast",
      title: "Scalable homology detection with ERAST",
      authors: "Yinuo Jiang, Bing He, Zihan Wu, Fang Wang, Tianxu Lv, Yuran Jia, Yu Zhao, Chenchen Qin, Huajun Chen, Qiang Zhang, Jianhua Yao",
      venue: "Nature Biotechnology, 1–9",
      venueShort: "Nat. Biotechnol.",
      venueTier: "flagship",
      year: 2026,
      topic: "biofm",
      selected: true,
      isFirstAuthor: false,
      note: {
        en: "Ultra-fast, sensitive remote homology search at scale",
        zh: "大规模高灵敏度蛋白质远程同源检测方法"
      }
    },
    {
      id: "fan2026hist2prot",
      title: "The deep learning framework Hist2Prot infers single-cell spatial proteomics from histology to predict biomarkers and clinical outcomes",
      authors: "Jiansong Fan, Sen Yang, Erqiang Hu, Jianhong An, Qiang Liu, Naijia Liu, Mingwei Ma, Michael Prystowsky, Tianxu Lv, Si Yong Yeo, Yuting Ren, Yuan Liu, Lihua Li, Yuan Li, Qi Sun, Pengjiang Qian, Le Lu, Wenjun Deng, Xiang Pan, Shanye Yin",
      venue: "Nature Cancer, 1–19",
      venueShort: "Nat. Cancer",
      venueTier: "flagship",
      year: 2026,
      topic: "imaging",
      selected: true,
      isFirstAuthor: false,
      url: "https://doi.org/10.1038/s43018-026-01270-8",
      code: "https://github.com/Jsf826/Hist2Prot",
      note: {
        en: "Trained on ~51M paired cells to generate single-cell virtual spatial proteomics across 1,774 patients",
        zh: "基于超 5100 万配对细胞训练，从常规病理图像推断单细胞空间蛋白质组并提升免疫治疗预后预测"
      }
    },
    {
      id: "tang2026scprototransformer",
      title: "scProtoTransformer: Scalable reference mapping across molecules, cells, and donors",
      authors: "Zhenchao Tang, H. He, Shouzhi Chen, Jie Zhu, Tianxu Lv, Jiale Zhou, J. Huang, Y. Li, G. Chen, L. You, et al.",
      venue: "Science Advances, 12(35), eaef0286",
      venueShort: "Sci. Adv.",
      venueTier: "flagship",
      year: 2026,
      topic: "biofm",
      selected: true,
      isFirstAuthor: false,
      url: "https://doi.org/10.1126/sciadv.aef0286",
      note: {
        en: "Pathway-prototype Transformer for unified gene-, cell-, and donor-level single-cell reference mapping",
        zh: "基于通路原型分词器的分子–细胞–个体跨尺度单细胞参考映射框架"
      }
    },
    {
      id: "xiao2026tcrtsdesign",
      title: "TCRTSdesign: End-to-End Co-Design of Antigen-Specific TCR Sequences and Structures",
      authors: "Yang Xiao, Yu Zhao, Fandi Wu, Chenchen Qin, Tianxu Lv, Bing He, Xiao Liu, Jianhua Yao",
      venue: "Proceedings of the 32nd ACM SIGKDD Conference on Knowledge Discovery and Data Mining (KDD)",
      venueShort: "KDD",
      venueTier: "topconf",
      year: 2026,
      topic: "binder",
      selected: true,
      isFirstAuthor: false,
      url: "https://doi.org/10.1145/3770855.3818991"
    },
    {
      id: "tian2026prime",
      title: "PRIME: A Pretrained Representation-Induced Model for 3D Molecules in De Novo Binder Design",
      authors: "Zhihua Tian*, Jiale Zhou*, Rubo Wang, Yidong Song, Zhenchao Tang, Tianxu Lv, Zhijian Wu, Yefeng Zheng",
      venue: "Proceedings of the 32nd ACM SIGKDD Conference on Knowledge Discovery and Data Mining (KDD)",
      venueShort: "KDD",
      venueTier: "topconf",
      year: 2026,
      topic: "binder",
      selected: true,
      isFirstAuthor: false,
      url: "https://doi.org/10.1145/3770855.3818887",
      code: "https://github.com/simplaj/PRIME"
    },
    {
      id: "wu2026mmoe",
      title: "Multimodal mixture-of-experts with retrieval augmentation for protein active site identification",
      authors: "Jiayang Wu, Jiale Zhou, Rubo Wang, Xingyi Zhang, Xun Lin, Tianxu Lv, Leong Hou U, Yefeng Zheng",
      venue: "Proceedings of the AAAI Conference on Artificial Intelligence, 40(32)",
      venueShort: "AAAI",
      venueTier: "topconf",
      year: 2026,
      topic: "biofm",
      selected: false,
      isFirstAuthor: false
    },
    {
      id: "lv2026eswa",
      title: "Pseudo kinetics-driven federated diffusion hemodynamic framework for breast tumor segmentation in pre-contrast MRI",
      authors: "Tianxu Lv, Yang Xiao, Li Liu, Chenyi Lei, Jiansong Fan, Yuan Liu, Lihua Li, Xiang Pan",
      venue: "Expert Systems with Applications, 315, 131722",
      venueShort: "ESWA",
      venueTier: "journal",
      year: 2026,
      topic: "imaging",
      selected: false,
      isFirstAuthor: true,
      url: "https://doi.org/10.1016/j.eswa.2026.131722"
    },
    {
      id: "xie2026rst2g",
      title: "RST2G: Residual-Guided Spatiotemporal Transformer Graph Fusion Enhancement for Breast Cancer Segmentation in DCE-MRI",
      authors: "S. Xie, L. Xu, C. Lei, J. Wang, J. Wang, Z. Wang, Y. Sun, D. Li, F. Li, R. Lin, Tianxu Lv, et al.",
      venue: "Cyborg and Bionic Systems, 7, 0502",
      venueShort: "Cyborg Bionic Syst.",
      venueTier: "journal",
      year: 2026,
      topic: "imaging",
      selected: false,
      isFirstAuthor: false
    },
    {
      id: "tang2026pertmind",
      title: "PertMind: Eliciting Emergent Biological Reasoning in LLM via Reinforcement Learning on Cellular Perturbation Data",
      authors: "Zhenchao Tang, X. Xu, J. Wu, J. Guan, B. Li, Tianxu Lv, Jiale Zhou, H. He, Z. Song, H. Huang, et al.",
      venue: "arXiv preprint arXiv:2608.16419",
      venueShort: "arXiv",
      venueTier: "preprint",
      year: 2026,
      topic: "biofm",
      selected: false,
      isFirstAuthor: false,
      url: "https://arxiv.org/abs/2608.16419"
    },
    {
      id: "song2026mopjepa",
      title: "MoP-JEPA: Hard-Assigned Predictor Mixtures for Stochastic JEPA World Models",
      authors: "Z. Song, X. Xing, Zhenchao Tang, Tianxu Lv, Z. Niu, H. Bing, L. Wang, Jianhua Yao",
      venue: "arXiv preprint arXiv:2607.05238",
      venueShort: "arXiv",
      venueTier: "preprint",
      year: 2026,
      topic: "imaging",
      selected: false,
      isFirstAuthor: false,
      url: "https://arxiv.org/abs/2607.05238"
    },
    {
      id: "zhu2026pradadti",
      title: "PRADA-DTI: A Prototype-Retrieval Augmented Domain-Adaptation Framework for Drug-Target Interaction Prediction",
      authors: "Jie Zhu, Tianxu Lv, Xiang Pan",
      venue: "bioRxiv, 2026.01.05.697600",
      venueShort: "bioRxiv",
      venueTier: "preprint",
      year: 2026,
      topic: "drug",
      selected: false,
      isFirstAuthor: false,
      url: "https://doi.org/10.1101/2026.01.05.697600"
    },

    // ======================== 2025 ========================
    {
      id: "lv2025m2n",
      title: "M²N: A Progressive Macro-to-Micro 3D Modeling Scheme for Unveiling Drug-Target Affinity",
      authors: "Tianxu Lv, Jie Zhu, Jinyi Liu, Shiyun Nie, Hongnian Tian, Yang Xiao, Yuan Liu, Lihua Li, Xiang Pan",
      venue: "Proceedings of the AAAI Conference on Artificial Intelligence, 39(1), 586–594",
      venueShort: "AAAI",
      venueTier: "topconf",
      year: 2025,
      topic: "drug",
      selected: true,
      isFirstAuthor: true,
      url: "https://doi.org/10.1609/aaai.v39i1.32039",
      note: {
        en: "Unified 3D cross-scale modeling from functional groups/residues to atoms",
        zh: "首个从官能团/残基宏观尺度渐进至原子微观尺度的三维药物–靶标亲和力统一建模框架"
      },
      abstract: "M²N introduces a progressive Macro-to-Micro 3D Modeling Network that encodes drugs from 3D functional-group graphs to 3D atom graphs and proteins from 3D residue graphs to 3D atom graphs via cascaded Graph Transformers, harmonizing cross-scale biochemical and geometric representations for drug-target affinity prediction."
    },
    {
      id: "lv2025rlbcd",
      title: "RLBCD: Residual-guided Latent Brownian-bridge Co-Diffusion for Anatomical-to-Metabolic Image Synthesis",
      authors: "Tianxu Lv, Hongnian Tian, Jiansong Fan, Yuan Liu, Lihua Li, Xiang Pan",
      venue: "Proceedings of the 34th International Joint Conference on Artificial Intelligence (IJCAI)",
      venueShort: "IJCAI",
      venueTier: "topconf",
      year: 2025,
      topic: "imaging",
      selected: true,
      isFirstAuthor: true,
      url: "https://doi.org/10.24963/ijcai.2025/656"
    },
    {
      id: "fan2025dipathmamba",
      title: "DIPathMamba: A domain-incremental weakly supervised state space model for pathology image segmentation",
      authors: "Jiansong Fan, Qi Sun, Y. Di, J. Bao, Tianxu Lv, Yuan Liu, X. Hu, Lihua Li, X. Cui, Xiang Pan",
      venue: "Medical Image Analysis, 103, 103563",
      venueShort: "MedIA",
      venueTier: "topconf",
      year: 2025,
      topic: "imaging",
      selected: true,
      isFirstAuthor: false
    },
    {
      id: "lian2025advsci",
      title: "Inductive-Associative Meta-learning Pipeline with Human Cognitive Patterns for Unseen Drug-Target Interaction Prediction",
      authors: "Xiaoqing Lian, Tianxu Lv, Jie Zhu, Shiyun Nie, H. Fan, G. Wu, Y. Ge, H. Xu, X. Wang, Lihua Li, X. Zeng, Xiang Pan",
      venue: "Advanced Science, e06404",
      venueShort: "Adv. Sci.",
      venueTier: "topconf",
      year: 2025,
      topic: "drug",
      selected: true,
      isFirstAuthor: false
    },
    {
      id: "fan2025commeng",
      title: "A foundation model for rock thin-section images analysis",
      authors: "Jiansong Fan, X. Yu, Y. Di, Tianxu Lv, R. Zhang, J. Bao, Yuan Liu, Lihua Li, Xiang Pan",
      venue: "Communications Engineering (Nature Portfolio), 5(1), 9",
      venueShort: "Commun. Eng.",
      venueTier: "journal",
      year: 2025,
      topic: "imaging",
      selected: false,
      isFirstAuthor: false
    },
    {
      id: "lv2025iclrgem",
      title: "Few-shot active learning for de novo dual-target peptide design with high bio-activity",
      authors: "Tianxu Lv, Bing He, Yuran Jia, Xiang Pan, Jianhua Yao",
      venue: "ICLR 2025 Workshop on Generative and Experimental Perspectives for Biomolecular Design (GEM)",
      venueShort: "ICLR GEM",
      venueTier: "workshop",
      year: 2025,
      topic: "binder",
      selected: false,
      isFirstAuthor: true,
      url: "https://mlanthology.org/iclrw/2025/lv2025iclrw-fewshot/"
    },
    {
      id: "jia2025iclrgem",
      title: "De Novo Design of Antigen-Specific Antibodies Using Structural Constraint-Based Generative Language Model",
      authors: "Yuran Jia, Bing He, Tianxu Lv, T. Zhao, Jianhua Yao",
      venue: "ICLR 2025 Workshop on Generative and Experimental Perspectives for Biomolecular Design (GEM)",
      venueShort: "ICLR GEM",
      venueTier: "workshop",
      year: 2025,
      topic: "binder",
      selected: false,
      isFirstAuthor: false
    },
    {
      id: "tian2025miccai",
      title: "Coarse-to-Fine Medical Image Translation by Incorporating Deterministic Guidance and Probabilistic Refinement",
      authors: "Hongnian Tian, Tianxu Lv, Jiansong Fan, D. Pan, Lihua Li, Xiang Pan",
      venue: "International Conference on Medical Image Computing and Computer-Assisted Intervention (MICCAI)",
      venueShort: "MICCAI",
      venueTier: "topconf",
      year: 2025,
      topic: "imaging",
      selected: false,
      isFirstAuthor: false
    },
    {
      id: "lv2025cmpb",
      title: "Semantic consistency-guided patch-wise relation graph reasoning scheme for lung cancer organoid segmentation in brightfield microscopy",
      authors: "Tianxu Lv, Jiansong Fan, Z. Chen, Yuan Liu, J. Ni, Wei Chu, Xiang Pan",
      venue: "Computer Methods and Programs in Biomedicine, 271, 108964",
      venueShort: "CMPB",
      venueTier: "journal",
      year: 2025,
      topic: "imaging",
      selected: false,
      isFirstAuthor: true
    },
    {
      id: "pan2025nca",
      title: "Spatiotemporal context feedback bidirectional attention network for breast cancer segmentation based on DCE-MRI",
      authors: "Xiang Pan, Tianxu Lv, Yuan Liu, N. Li, Lihua Li, Y. Zhang, J. Ni, C. Jiang",
      venue: "Neural Computing and Applications, 37(25), 20535–20549",
      venueShort: "NCA",
      venueTier: "journal",
      year: 2025,
      topic: "imaging",
      selected: false,
      isFirstAuthor: false
    },
    {
      id: "tang2025aligning",
      title: "Aligning LLMs with biomedical knowledge using balanced fine-tuning",
      authors: "Zhenchao Tang, Fang Wang, H. He, Jiale Zhou, Tianxu Lv, Jie Zhu, Shouzhi Chen, M. Yang, Y. Wang, et al.",
      venue: "arXiv preprint arXiv:2511.21075",
      venueShort: "arXiv",
      venueTier: "preprint",
      year: 2025,
      topic: "biofm",
      selected: false,
      isFirstAuthor: false,
      url: "https://arxiv.org/abs/2511.21075"
    },

    // ======================== 2024 ========================
    {
      id: "fan2024dcdiff",
      title: "DCDiff: Dual-granularity cooperative diffusion models for pathology image analysis",
      authors: "Jiansong Fan, Tianxu Lv, P. Wang, X. Hong, Yuan Liu, C. Jiang, J. Ni, Lihua Li, Xiang Pan",
      venue: "IEEE Transactions on Medical Imaging (IEEE TMI), 43(12), 4393–4403",
      venueShort: "IEEE TMI",
      venueTier: "topconf",
      year: 2024,
      topic: "imaging",
      selected: true,
      isFirstAuthor: false
    },
    {
      id: "fan2024pathmamba",
      title: "PathMamba: Weakly supervised state space model for multi-class segmentation of pathology images",
      authors: "Jiansong Fan, Tianxu Lv, Y. Di, Lihua Li, Xiang Pan",
      venue: "International Conference on Medical Image Computing and Computer-Assisted Intervention (MICCAI)",
      venueShort: "MICCAI",
      venueTier: "topconf",
      year: 2024,
      topic: "imaging",
      selected: true,
      isFirstAuthor: false
    },
    {
      id: "lv2024cmpb",
      title: "AI-powered interpretable imaging phenotypes noninvasively characterize tumor microenvironment associated with diverse molecular signatures and survival in breast cancer",
      authors: "Tianxu Lv, X. Hong, Yuan Liu, Kai Miao, H. Sun, Lihua Li, C. Deng, C. Jiang, Xiang Pan",
      venue: "Computer Methods and Programs in Biomedicine, 243, 107857",
      venueShort: "CMPB",
      venueTier: "journal",
      year: 2024,
      topic: "imaging",
      selected: true,
      isFirstAuthor: true
    },
    {
      id: "lian2024jbhi",
      title: "Advancing the Boundary of Pre-Trained Models for Drug Discovery: Interpretable Fine-Tuning Empowered by Molecular Physicochemical Properties",
      authors: "Xiaoqing Lian, Jie Zhu, Tianxu Lv, X. Hong, L. Ding, Wei Chu, J. Ni, Xiang Pan",
      venue: "IEEE Journal of Biomedical and Health Informatics (JBHI), 28(12), 7633–7646",
      venueShort: "IEEE JBHI",
      venueTier: "journal",
      year: 2024,
      topic: "drug",
      selected: false,
      isFirstAuthor: false
    },
    {
      id: "pan2024miccai",
      title: "Hemodynamic-Driven Multi-prototypes Learning for One-Shot Segmentation in Breast Cancer DCE-MRI",
      authors: "Xiang Pan, Shiyun Nie, Tianxu Lv, Lihua Li",
      venue: "International Conference on Medical Image Computing and Computer-Assisted Intervention (MICCAI)",
      venueShort: "MICCAI",
      venueTier: "topconf",
      year: 2024,
      topic: "imaging",
      selected: false,
      isFirstAuthor: false
    },
    {
      id: "fan2024eswa",
      title: "A local–global unified scheme driven by positionable texture and multi-level boundary for lung cancer organoids segmentation",
      authors: "Jiansong Fan, Tianxu Lv, S. Jia, Yuan Liu, R. Deng, Z. Chen, Y. Zhu, Lihua Li, C. Jiang, J. Ni, Xiang Pan",
      venue: "Expert Systems with Applications, 250, 123888",
      venueShort: "ESWA",
      venueTier: "journal",
      year: 2024,
      topic: "imaging",
      selected: false,
      isFirstAuthor: false
    },
    {
      id: "lu2024ijhci",
      title: "An emotional-aware mobile terminal accessibility-assisted recommendation system for the elderly based on haptic recognition",
      authors: "Junyi Lu, Yuan Liu, Tianxu Lv, Lei Meng",
      venue: "International Journal of Human–Computer Interaction, 40(22), 7593–7609",
      venueShort: "IJHCI",
      venueTier: "journal",
      year: 2024,
      topic: "imaging",
      selected: false,
      isFirstAuthor: false
    },
    {
      id: "lian2024bibm",
      title: "Interpretable Multi-domain Awareness Scheme for Drug-target Interaction Prediction",
      authors: "Xiaoqing Lian, Jie Zhu, Tianxu Lv, Xiang Pan",
      venue: "IEEE International Conference on Bioinformatics and Biomedicine (BIBM)",
      venueShort: "IEEE BIBM",
      venueTier: "journal",
      year: 2024,
      topic: "drug",
      selected: false,
      isFirstAuthor: false
    },

    // ======================== 2023 ========================
    {
      id: "lv2023miccai",
      title: "Diffusion kinetic model for breast cancer segmentation in incomplete DCE-MRI",
      authors: "Tianxu Lv, Yuan Liu, Kai Miao, Lihua Li, Xiang Pan",
      venue: "International Conference on Medical Image Computing and Computer-Assisted Intervention (MICCAI)",
      venueShort: "MICCAI",
      venueTier: "topconf",
      year: 2023,
      topic: "imaging",
      selected: true,
      isFirstAuthor: true
    },
    {
      id: "fan2023meai",
      title: "MEAI: an artificial intelligence platform for predicting distant and lymph node metastases directly from primary breast cancer",
      authors: "Jiansong Fan, L. Zhang, Tianxu Lv, Yuan Liu, H. Sun, Kai Miao, C. Jiang, Lihua Li, Xiang Pan",
      venue: "Journal of Cancer Research and Clinical Oncology, 149(11), 9229–9241",
      venueShort: "J. Cancer Res. Clin. Oncol.",
      venueTier: "journal",
      year: 2023,
      topic: "imaging",
      selected: false,
      isFirstAuthor: false
    },

    // ======================== 2022 ========================
    {
      id: "lv2022media",
      title: "A hybrid hemodynamic knowledge-powered and feature reconstruction-guided scheme for breast cancer segmentation based on DCE-MRI",
      authors: "Tianxu Lv, Y. Wu, Yihang Wang, Yuan Liu, Lihua Li, C. Deng, Xiang Pan",
      venue: "Medical Image Analysis, 82, 102572",
      venueShort: "MedIA",
      venueTier: "topconf",
      year: 2022,
      topic: "imaging",
      selected: true,
      isFirstAuthor: true,
      url: "https://doi.org/10.1016/j.media.2022.102572",
      note: {
        en: "Jiangnan University's inaugural paper in Medical Image Analysis",
        zh: "江南大学首篇国际医学影像顶刊 Medical Image Analysis 论文"
      }
    },
    {
      id: "wang2022jbhi",
      title: "Semantic-powered explainable model-free few-shot learning scheme of diagnosing COVID-19 on chest X-ray",
      authors: "Yihang Wang, C. Jiang, Y. Wu, Tianxu Lv, H. Sun, Yuan Liu, Lihua Li, Xiang Pan",
      venue: "IEEE Journal of Biomedical and Health Informatics (JBHI), 26(12), 5870–5882",
      venueShort: "IEEE JBHI",
      venueTier: "journal",
      year: 2022,
      topic: "imaging",
      selected: false,
      isFirstAuthor: false
    },

    // ======================== 2021 & Earlier ========================
    {
      id: "lv2021applintell",
      title: "Unsupervised medical images denoising via graph attention dual adversarial network",
      authors: "Tianxu Lv, Xiang Pan, Y. Zhu, Lihua Li",
      venue: "Applied Intelligence, 51(6), 4094–4105",
      venueShort: "Appl. Intell.",
      venueTier: "journal",
      year: 2021,
      topic: "imaging",
      selected: false,
      isFirstAuthor: true
    },
    {
      id: "lv2021bmvc",
      title: "Temporal-Spatial Graph Attention Networks for DCE-MRI Breast Tumor Segmentation",
      authors: "Tianxu Lv, Xiang Pan",
      venue: "British Machine Vision Conference (BMVC)",
      venueShort: "BMVC",
      venueTier: "journal",
      year: 2021,
      topic: "imaging",
      selected: false,
      isFirstAuthor: true
    },
    {
      id: "zhu2021desn",
      title: "DESN: An unsupervised MR image denoising network with deep image prior",
      authors: "Y. Zhu, Xiang Pan, Tianxu Lv, Yuan Liu, Lihua Li",
      venue: "Theoretical Computer Science, 880, 97–110",
      venueShort: "TCS",
      venueTier: "journal",
      year: 2021,
      topic: "imaging",
      selected: false,
      isFirstAuthor: false
    },
    {
      id: "zhang2021icwcnt",
      title: "Unsupervised MRI images denoising via decoupled expression",
      authors: "J. Zhang, Xiang Pan, Tianxu Lv",
      venue: "International Conference on Wireless Communications, Networking and Applications",
      venueShort: "WCNA",
      venueTier: "workshop",
      year: 2021,
      topic: "imaging",
      selected: false,
      isFirstAuthor: false
    },
    {
      id: "lv2020bibm",
      title: "DCE-MRI based breast intratumor heterogeneity analysis via dual attention deep clustering network and its application in molecular typing",
      authors: "Tianxu Lv, Xiang Pan, Lihua Li",
      venue: "IEEE International Conference on Bioinformatics and Biomedicine (BIBM)",
      venueShort: "IEEE BIBM",
      venueTier: "journal",
      year: 2020,
      topic: "imaging",
      selected: false,
      isFirstAuthor: true
    }
  ],

  experience: [
    {
      period: { en: "2026 – Present", zh: "2026 – 至今" },
      org: { en: "Tencent AI for Life Sciences Lab & HY Lab", zh: "腾讯 AI for Life Sciences Lab · 腾讯混元实验室 (HY Lab)" },
      role: { en: "Senior Researcher · Tencent Qingyun Talent Fellow", zh: "高级研究员 · 腾讯青云人才计划入选者" },
      location: { en: "Shenzhen, China", zh: "中国 · 深圳" },
      detail: {
        en: "Selected into Tencent's flagship Qingyun Talent Program; conducting frontier research on therapeutic peptide discovery (ORIDTP, ORI-PepCompass), biomedical foundation models (UpTCR), and real-world life-science AI agents (HyBioBench).",
        zh: "入选腾讯顶尖青年科技人才「青云计划」，从事治疗性多肽智能设计与成药性优化（ORIDTP、ORI-PepCompass）、生物医学基础模型（UpTCR）及生命科学科研智能体（HyBioBench）研发。"
      }
    },
    {
      period: { en: "2023 – 2026", zh: "2023 – 2026" },
      org: { en: "Tencent AI Lab & AI for Life Sciences Lab", zh: "腾讯 AI Lab · 腾讯 AI for Life Sciences Lab" },
      role: { en: "Research Intern · Tencent Rhino-Bird Elite Fellow", zh: "科研实习研究员 · 腾讯犀牛鸟精英人才计划" },
      location: { en: "Shenzhen, China", zh: "中国 · 深圳" },
      detail: {
        en: "Selected among 64 fellows worldwide in the Tencent Rhino-Bird Elite Talent Program (Outstanding Student Award, Top 13/64); co-developed ORIDTP and UpTCR with Dr. Bing He and Dr. Jianhua Yao.",
        zh: "入选腾讯犀牛鸟精英人才计划（全球 64 人）并斩获优秀学生奖（13/64），与何冰博士、姚建华博士合作开展双靶点治疗性多肽从头设计与 TCR 免疫识别建模。"
      }
    }
  ],

  education: [
    {
      period: { en: "2020 – 2026", zh: "2020 – 2026" },
      org: { en: "Jiangnan University", zh: "江南大学 · 人工智能与计算机学院" },
      role: {
        en: "Ph.D. in Software Engineering (Successive M.S.–Ph.D. Program)",
        zh: "工学博士 · 软件工程（硕博连读）"
      },
      location: { en: "Wuxi, China", zh: "中国 · 无锡" },
      detail: {
        en: "Research on AI for Life Sciences, drug-target interaction modeling, computational pathology, and medical image computing.",
        zh: "深耕人工智能与生命健康交叉计算、三维药物–靶标建模、计算病理学与多模态医学影像分析。"
      }
    },
    {
      period: { en: "2016 – 2020", zh: "2016 – 2020" },
      org: { en: "Jiangnan University", zh: "江南大学 · 人工智能与计算机学院" },
      role: { en: "B.Eng.", zh: "工学学士" },
      location: { en: "Wuxi, China", zh: "中国 · 无锡" },
      detail: {
        en: "Completed undergraduate studies before entering the successive M.S.–Ph.D. research program.",
        zh: "完成本科阶段培养后进入本院硕博连读培养体系。"
      }
    }
  ],

  honors: [
    {
      year: "2026",
      title: {
        en: "Tencent Qingyun Talent Program",
        zh: "入选「腾讯青云人才计划」"
      },
      detail: {
        en: "Tencent's flagship global program for top-tier young AI & technology researchers.",
        zh: "腾讯面向全球顶尖青年科技人才设立的旗舰招募与培养计划。"
      }
    },
    {
      year: "2026",
      title: {
        en: "President's Commencement Commendation, Jiangnan University",
        zh: "江南大学 2026 届毕业典礼校长讲话特别表彰"
      },
      detail: {
        en: "Recognized for dedicated interdisciplinary AI × Healthcare research and publishing the university's first paper in Medical Image Analysis.",
        zh: "作为深耕 AI 与生命健康交叉领域的青年学者代表获校长点名勉励（江南大学首篇 MedIA 第一作者）。"
      }
    },
    {
      year: "2025.11",
      title: {
        en: "China National Scholarship for Doctoral Students",
        zh: "博士研究生国家奖学金"
      },
      detail: {
        en: "Ministry of Education of P.R. China (highest national honor for doctoral students).",
        zh: "中华人民共和国教育部颁发（研究生最高国家级荣誉）。"
      }
    },
    {
      year: "2025",
      title: {
        en: "2025 IJCAI Travel Grant",
        zh: "2025 IJCAI Travel Grant"
      },
      detail: {
        en: "Awarded by the International Joint Conferences on Artificial Intelligence (IJCAI) Organization.",
        zh: "由国际人工智能联合会议组织（IJCAI Organization）颁发。"
      }
    },
    {
      year: "2024",
      title: {
        en: "Outstanding Student Award, Tencent Rhino-Bird Elite Talent Program",
        zh: "腾讯犀牛鸟精英人才计划「优秀学生奖」（13 / 64）"
      },
      detail: {
        en: "Selected as 1 of 64 Rhino-Bird Fellows globally (2023) and awarded Top 13 Outstanding Fellow.",
        zh: "2023 年入选腾讯犀牛鸟精英人才计划（全球仅 64 人），结项获评优秀学生奖（仅 13 人）。"
      }
    },
    {
      year: "2022.11",
      title: {
        en: "China National Scholarship for Graduate Students",
        zh: "硕士研究生国家奖学金"
      },
      detail: {
        en: "Ministry of Education of P.R. China.",
        zh: "中华人民共和国教育部颁发。"
      }
    },
    {
      year: { en: "Provincial", zh: "省级表彰" },
      title: {
        en: "Jiangsu Provincial Merit Student & Shandong Provincial Merit Student",
        zh: "江苏省三好学生 · 山东省三好学生"
      },
      detail: {
        en: "Provincial Merit Student honors; also awarded School \"Star of Intelligence\" (Student Convocation Representative).",
        zh: "分别由江苏省教育厅、山东省教育厅颁发；另获学院「智能之星」荣誉称号并作为在校生代表发言。"
      }
    }
  ],

  patentsAndGrants: [
    {
      year: "2020–2026",
      tag: { en: "Patents", zh: "发明专利" },
      title: {
        en: "15 Granted National Invention Patents & 12 Published Invention / PCT International Applications",
        zh: "已获授权国家发明专利 15 项，另公开在审国家发明专利及 PCT 国际专利申请 12 项"
      }
    },
    {
      year: "2023.04–2025.09",
      tag: { en: "PI · Completed", zh: "主持人 · 已结题" },
      title: {
        en: "Jiangsu Provincial Postgraduate Research & Practice Innovation Program: Deep Learning-Based Intratumor Heterogeneity Research",
        zh: "江苏省研究生科研与实践创新计划项目：基于深度学习的肿瘤内异质性研究"
      },
      meta: {
        en: "2023.04 – 2025.09 · Completed · Principal Investigator",
        zh: "2023.04 – 2025.09 · 已结题 · 主持人"
      }
    },
    {
      year: "2022.04–2023.04",
      tag: { en: "PI · Completed", zh: "主持人 · 已结题" },
      title: {
        en: "Jiangsu Provincial Postgraduate Research & Practice Innovation Program: End-to-End 4D Tumor Segmentation Model for Dynamic Contrast-Enhanced Breast MRI",
        zh: "江苏省研究生科研与实践创新计划项目：面向乳腺癌动态增强数据的端到端 4D 肿瘤分割模型研究"
      },
      meta: {
        en: "2022.04 – 2023.04 · Completed · Principal Investigator",
        zh: "2022.04 – 2023.04 · 已结题 · 主持人"
      }
    }
  ],

  academicService: [
    {
      category: { en: "Journal Reviewer", zh: "学术期刊审稿人" },
      venues: [
        { name: "Nature Machine Intelligence", flagship: true },
        { name: "Information Fusion", flagship: false },
        { name: "Artificial Intelligence in Medicine", flagship: false }
      ]
    },
    {
      category: { en: "Conference Reviewer", zh: "国际会议审稿人" },
      venues: [
        { name: "ICLR", flagship: false },
        { name: "WWW (The Web Conference)", flagship: false },
        { name: "AAAI", flagship: false },
        { name: "ACM MM", flagship: false },
        { name: "MICCAI", flagship: false }
      ]
    }
  ]
};
