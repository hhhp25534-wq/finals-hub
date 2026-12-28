window.NCU_DATA = window.NCU_DATA || {};
window.NCU_DATA.intercultural = {
  id: "intercultural",
  name: "跨文化国际传播",
  shortName: "跨文化传播",
  icon: "🌍",
  accent: "#ec4899",
  defaultExamDate: "2027-01-12",
  summary: "融合《传播中国》各单元主题与中西方视角对比、霍尔/霍夫斯泰德/文化休克等跨文化传播核心理论、以及大学英语 Language in Use 高频词法语法与汉英翻译模板。",
  cheatSheets: [
    {
      id: "ic-1",
      title: "爱德华·霍尔理论：高低语境文化与时间/空间观",
      tag: "核心理论",
      points: [
        {
          k: "高语境文化（High-context Culture）",
          v: "由人类学家爱德华·霍尔（Edward T. Hall）在《超越文化》（Beyond Culture, 1976）中提出。高语境文化中，大部分信息蕴含在物理情境、人际关系或内化于个体心中，言语编码部分较少。沟通风格偏含蓄委婉、重视“面子”（face-saving）与和谐，强调“听话听音”（read between the lines）。典型代表：中国、日本、韩国及阿拉伯国家。",
          tip: "考点口诀：“高语境 = 话在言外、重关系、先铺垫后入题、靠默契领会”。"
        },
        {
          k: "低语境文化（Low-context Culture）",
          v: "绝大部分信息通过明确、清晰、直接的言语代码（explicit verbal code）传达，不依赖潜台词。沟通讲求逻辑严密、开门见山、就事论事、重视书面契约与法律条文，公开表达异议通常不被视为伤面子。典型代表：德国、瑞士、美国、北欧国家。",
          tip: "易混区分：低语境不是“文化水平低”，而是“对情境依赖低、对字面直白度要求高”。"
        },
        {
          k: "单向时间观（Monochronic Time / M-Time）",
          v: "出自霍尔《生命的舞蹈》（The Dance of Life）。将时间视为线性、可切割、有限的资源（Time is money），习惯同一时段只专注做一件事，严格遵守日程表与预约，重视准时（punctuality），任务与计划往往优先于人际寒暄。典型代表：德国、美国、瑞士、北欧。",
          tip: "速记：M-Time = Mono（单一）= 线性排期、一次一事、日程大于关系。"
        },
        {
          k: "多向时间观（Polychronic Time / P-Time）",
          v: "将时间视为循环、弹性的流动过程，习惯同时处理多项事务（multitasking），日程表可随时调整，高度重视人际关系与互动质量，为了照顾到访者或维持关系可以打断原定计划。典型代表：拉丁美洲、中东、地中海及部分亚洲文化。",
          tip: "高频对比：M-Time 文化的人在 P-Time 环境中常因“被插队/不守时”感到受挫，而 P-Time 的人常觉得 M-Time 过于冷漠机械。"
        },
        {
          k: "空间距离学四区（Proxemics，霍尔《隐蔽的维度》）",
          v: "霍尔在《隐蔽的维度》（The Hidden Dimension, 1966）中以北美中产阶级为基准划分四大空间距离：亲密距离（Intimate, 0–0.45m，仅限亲人伴侣）、个人距离（Personal, 0.45–1.2m，朋友日常交谈）、社交距离（Social, 1.2–3.6m，商务谈判/陌生人往来）、公共距离（Public, >3.6m，演讲/授课）。",
          tip: "记忆锚点：0.45m / 1.2m / 3.6m 三个界点！不同文化对“个人气泡”（personal bubble）大小容忍度不同，高接触文化（拉美、中东）距离更近。"
        }
      ],
      code: "霍尔三大核心维度速查对照表:\n┌────────────┬──────────────────────────┬──────────────────────────┐\n│ 维度       │ 高语境 / P-Time          │ 低语境 / M-Time          │\n├────────────┼──────────────────────────┼──────────────────────────┤\n│ 信息载体   │ 情境、关系、非言语线索   │ 明确字面语言、书面契约   │\n│ 沟通风格   │ 含蓄委婉、维护面子、螺旋 │ 直截了当、就事论事、线性 │\n│ 时间观念   │ 多任务并行、关系大于日程 │ 一次一事、严守准时与排期 │\n│ 典型代表   │ 中国、日本、阿拉伯、拉美 │ 德国、瑞士、美国、北欧   │\n└────────────┴──────────────────────────┴──────────────────────────┘\nProxemics 空间四区: Intimate(<0.45m) | Personal(0.45-1.2m) | Social(1.2-3.6m) | Public(>3.6m)"
    },
    {
      id: "ic-2",
      title: "霍夫斯泰德六大文化维度理论（Hofstede's 6-D Model）",
      tag: "必考",
      points: [
        {
          k: "权力距离（PDI: Power Distance Index）",
          v: "衡量社会中权力较弱的成员对“权力分配不平等”的预期与接受程度。高 PDI 文化（如中国、马来西亚）重视等级秩序、尊师重道、服从权威与集中决策；低 PDI 文化（如瑞典、德国、美国）强调平等协商、扁平管理、下属可直接质疑上司或直呼其名。",
          tip: "课堂案例：中国学生习惯称呼“李老师/Professor Li”并等老师提问；美国学生常直呼教授名字并随时打断发问。"
        },
        {
          k: "个人主义 vs 集体主义（IDV: Individualism vs Collectivism）",
          v: "衡量个体融入群体的紧密程度。高 IDV（如美国、英国、澳大利亚）强调“我”（I-identity）、个人独立、隐私与自我实现；低 IDV 即集体主义（如中国、韩国）强调“我们”（We-identity）、群体归属、忠诚互助与团队和谐。",
          tip: "必考区分：个人主义强调个人成就与责任；集体主义强调群体利益与长期关系网络（如中国“关系”）。"
        },
        {
          k: "男性气质 vs 女性气质（MAS: Masculinity vs Femininity）",
          v: "衡量社会对竞争成就与关怀协作的价值偏好。高 MAS（男性化，如日本、中国、美国、德国）崇尚竞争、成功、物质回报、英雄主义与“为工作而活”；低 MAS（女性化，如瑞典、挪威、荷兰）重视生活品质、合作共赢、照料弱者、性别角色融合与“为生活而工作”。",
          tip: "极值速记：经典量表中日本男性化指数全球居首（95），瑞典最低（5），最常入题对比！"
        },
        {
          k: "不确定性规避（UAI: Uncertainty Avoidance Index）",
          v: "衡量社会成员面对未知、模糊情境时感受到的威胁程度，以及通过严格规则、制度或仪式加以规避的倾向。高 UAI（如日本、德国、法国）偏好详尽规章、厌恶风险与突发变动；低 UAI（如中国、瑞典、新加坡）对模糊性容忍度高，行事务实灵活（如“摸着石头过河”）。",
          tip: "高频反直觉陷阱：中国 UAI 偏低（30），并不代表无序，而是体现中华文化务实应变、容忍灵活性的特质；日本 UAI 极高（92）！"
        },
        {
          k: "长期导向 vs 短期导向（LTO: Long-Term vs Short-Term Orientation）",
          v: "最初源于彭迈克（Michael Bond）与霍夫斯泰德合作提出的“儒家动力”（Confucian Dynamism）。高 LTO（如日本、中国、德国）着眼长远，重视节俭、毅力、教育投资与顺应变化；低 LTO（如美国）注重传统规范与眼前/季度快速回报。",
          tip: "记忆关联：LTO 与儒家文化渊源最深，中、日、韩均高分，美国显著偏低（重短期财报）。"
        },
        {
          k: "纵容 vs 克制（IVR: Indulgence vs Restraint）",
          v: "霍夫斯泰德第六维度。高 IVR（纵容型，如瑞典、美国、墨西哥）鼓励享受生活、及时行乐与自由表达情感；低 IVR（克制型，如中国、东欧）强调通过社会规范约束欲望、克己复礼、注重自律与责任感。",
          tip: "六维总口诀：“权、个、男、不、长、纵”（PDI / IDV / MAS / UAI / LTO / IVR）。"
        }
      ],
      code: "霍夫斯泰德经典参考分值速查（0–100，教材通用标尺）:\n国家/维度   PDI(权距)  IDV(个人)  MAS(男性)  UAI(规避)  LTO(长期)  IVR(纵容)\n中国 CN        80(高)     20(集体)   66(较高)   30(低)     87(极高)   24(克制)\n美国 US        40(低)     91(极高)   62(较高)   46(中低)   26(短期)   68(纵容)\n日本 JP        54(中)     46(中)     95(极高)   92(极高)   88(极高)   42(中低)\n德国 DE        35(低)     67(高)     66(较高)   65(较高)   83(高)     40(中低)\n瑞典 SE        31(低)     71(高)      5(极女)   29(低)     53(中)     78(纵容)"
    },
    {
      id: "ic-3",
      title: "语言相对论、文化休克与跨文化适应障碍",
      tag: "高频考点",
      points: [
        {
          k: "萨丕尔-沃尔夫假说（Sapir-Whorf Hypothesis）",
          v: "探讨语言与思维关系的经典假说，包含两个版本：①强版本——语言决定论（Linguistic Determinism），认为语言完全决定思维与世界观（现代语言学普遍认为过于绝对）；②弱版本——语言相对论（Linguistic Relativity），认为不同语言的结构和词汇会习惯性地引导并影响使用者的认知分类与思维方式（获广泛认可）。",
          tip: "例证：汉语精细区分“伯/叔/舅/姑/姨”，而英语统称 uncle/aunt，体现语言编码对亲属关系认知的折射。"
        },
        {
          k: "文化休克与四阶段（Oberg, 1960）",
          v: "人类学家奥伯格（Kalervo Oberg）提出，指个体进入陌生文化环境后，因熟悉的行为符号与参照系突然丧失而产生的焦虑、迷茫与心理失调。四阶段依次为：①蜜月期（Honeymoon，新奇兴奋）；②危机/挫折期（Crisis/Frustration，文化冲突与焦虑暴发）；③恢复/调整期（Recovery/Adjustment，开始理解并习得新规则）；④适应期（Adaptation，融入并具备双文化能力）。",
          tip: "曲线区分：U型曲线（Lysgaard）描绘出国适应过程；W型曲线（Gullahorn）在U型后接上回国后的“逆向文化休克”（Reverse Culture Shock）。"
        },
        {
          k: "约翰·贝里文化适应四策略（John Berry's Acculturation）",
          v: "依据“是否保留母文化认同”与“是否积极融入东道国社会”两个维度，划分为四种策略：①整合（Integration，双高：既保母文化又融新社会，心理压力最小、效果最佳）；②同化（Assimilation，弃母文化+融新社会）；③分离（Separation，保母文化+拒新社会）；④边缘化（Marginalization，双低：既失母文化又拒新社会，心理压力最大）。",
          tip: "必考矩阵：整合(++/最佳)、同化(-+)、分离(+-)、边缘化(--/最差)。"
        },
        {
          k: "民族中心主义 vs 文化相对主义（Ethnocentrism vs Cultural Relativism）",
          v: "民族中心主义指以自身文化为唯一标尺去评判、贬低他者文化，认为“我族最优”（we-are-superior），是跨文化传播的最大障碍；文化相对主义主张在特定文化的历史与社会语境中理解其习俗与价值观，反对用单一文化标准粗暴贴标签。",
          tip: "思辨提醒：提倡文化相对主义并非放弃是非底线，而是要求在评判前先做到“共情理解、去偏见”。"
        },
        {
          k: "刻板印象、偏见与歧视（Stereotype, Prejudice & Discrimination）",
          v: "三者呈递进关系：刻板印象（认知层面）是对某群体的过度简化与固化标签（分正向与负向）；偏见（情感态度层面）是缺乏事实依据的负面好恶与敌意；歧视（行为层面）是将偏见付诸实际的不公正排斥行为。",
          tip: "层次口诀：刻板印象在“脑”（认知）→ 偏见在“心”（态度）→ 歧视在“手”（行动）。"
        }
      ],
      code: "Berry 文化适应四策略二维矩阵 & Oberg 曲线:\n                    积极融入东道国文化?\n                   是 (Yes)        否 (No)\n  保留母文化  ┌──────────────┬──────────────┐\n   是 (Yes)   │ 整合(最优)   │ 分离         │\n              │ Integration  │ Separation   │\n              ├──────────────┼──────────────┤\n   否 (No)    │ 同化         │ 边缘化(最差) │\n              │ Assimilation │ Marginaliz.  │\n              └──────────────┴──────────────┘\nU型曲线: 蜜月(高) → 危机(谷底) → 恢复(回升) → 适应(稳态)\nW型曲线: U型曲线 + 回国逆向休克(再下探) → 再适应(回升)"
    },
    {
      id: "ic-4",
      title: "非言语交际与全球媒体传播格局",
      tag: "核心理论",
      points: [
        {
          k: "非言语交际核心分支（Nonverbal Communication）",
          v: "在面对面沟通中，非言语线索承担了大量情感与态度信息。核心分支包括：①动体学（Kinesics，手势、身姿、面部表情、眼神 Oculesics）；②副语言（Paralanguage/Vocalics，语调、音量、语速、停顿、沉默）；③空间学（Proxemics）；④触觉学（Haptics，握手/拥抱/拍肩等接触规则）；⑤时间学（Chronemics）。",
          tip: "典型跨文化雷区：OK 手势在英美表“好”，在日本表“钱”，在巴西/土耳其却是冒犯手势；点头在保加利亚和希腊部分语境下表“否定”。"
        },
        {
          k: "眼神交流与沉默的文化差异（Eye Contact & Silence）",
          v: "欧美低语境文化将直视对方眼睛视为自信、诚实与专注，回避眼神易被误解为心虚；东亚高语境文化中，晚辈或下属长时间直视长辈/上级可能被视作冒犯，适度避让反而是尊重。同样，西方谈判中沉默常引发尴尬，而中日文化中沉默可表达深思、礼貌或委婉拒绝。",
          tip: "案例分析万能切入点：把眼神与沉默差异联系回“高/低语境”与“权力距离”！"
        },
        {
          k: "地球村与文化帝国主义（Global Village & Cultural Imperialism）",
          v: "麦克卢汉（Marshall McLuhan）提出“地球村”（Global Village）与“媒介即讯息”（The medium is the message），预言电子媒介将时空压缩、拉近人类距离。赫伯特·席勒（Herbert Schiller）则警示“文化帝国主义”（Cultural Imperialism），指西方发达国家依托资本与媒介霸权单向输出影视、新闻和价值观，侵蚀发展中国家本土文化主权。",
          tip: "辩证看待：全球化带来互联互通（地球村），也伴随着国际话语权“西强我弱”的不平衡格局。"
        },
        {
          k: "文化折扣与全球本土化（Cultural Discount & Glocalization）",
          v: "文化折扣（Cultural Discount，霍斯金斯与米鲁斯 Hoskins & Mirus 提出）指根植于特定文化的影视或文本产品出口到他国时，因受众缺乏相应历史背景、语言梗与价值共鸣而发生吸引力折损。破解之道是“全球本土化”（Glocalization，罗伯逊 Roland Robertson 提出）——即全球化视野与本土化表达融合（Think globally, act locally）。",
          tip: "案例：《流浪地球》《黑神话：悟空》和李子柒短视频通过人类共通情感+视觉美学大幅降低文化折扣，是讲好中国故事的典范。"
        },
        {
          k: "议程设置与西方媒体框架（Agenda-Setting & Western Media Framing）",
          v: "麦库姆斯与肖（McCombs & Shaw）提出议程设置：媒体未必能决定人们“怎么想”，却极善决定人们“想什么”。框架理论（Framing）进一步指出，媒体通过选择性报道与突出特定角度塑造受众认知。《传播中国》每单元特设 Western Media Perspective 板块，旨在培养学生批判性阅读（Critical Reading）能力，识别西方媒体报道中国时的意识形态滤镜、双重标准与预设框架。",
          tip: "答题加分项：结合《传播中国》单元结构，指出应对 Western Media Perspective 既要摆事实讲数据，也要善用国际受众听得懂的“个人叙事（Real China Stories）”。"
        }
      ],
      code: "全球媒体传播五大高频术语速记:\n  Global Village        (McLuhan)          → 电子媒介压缩时空，世界成村\n  Cultural Imperialism  (Schiller)         → 西方媒介与文化单向霸权输出\n  Cultural Discount     (Hoskins & Mirus)  → 跨文化语境隔阂导致文化产品价值折损\n  Glocalization         (Robertson)        → 全球化 + 本土化（全球视野，本土表达）\n  Agenda-Setting/Frame  (McCombs/Entman)   → 媒体议题筛选与框架建构（批判性拆解西媒叙事）"
    },
    {
      id: "ic-5",
      title: "《传播中国》核心单元主题与中英高频权威热词",
      tag: "教材必背",
      points: [
        {
          k: "Unit 1 The Chinese Dream（中国梦）",
          v: "聚焦中华民族伟大复兴的中国梦（the Chinese Dream of national rejuvenation），内涵为国家富强、民族振兴、人民幸福（national prosperity, national rejuvenation, and people's well-being）。中西方视角对比：美国梦侧重个人奋斗与物质成功（individual success），中国梦强调个人梦想与国家民族命运紧密相连、共建共享与和平发展。",
          tip: "高频对比考点：American Dream（个体主义导向）vs Chinese Dream（家国情怀与集体共赢，且与世界人民梦想相通）。"
        },
        {
          k: "Unit 2 Innovative China（创新中国）",
          v: "展现中国从“中国制造”（Made in China）向“中国智造/中国创造”（Created/Innovated in China）的跃迁，涵盖高铁、移动支付、新能源汽车、人工智能与航天成就，以及创新驱动发展战略（innovation-driven development strategy）。回应西方媒体关于“模仿/山寨”的刻板叙事，以原创研发投入与数字生态实证中国创新活力。",
          tip: "常用英文表达：indigenous innovation（自主创新）、digital economy（数字经济）、breakthrough technologies（关键核心技术突破）。"
        },
        {
          k: "Unit 3 Beautiful China（美丽中国）",
          v: "核心理念是“绿水青山就是金山银山”（Lucid waters and lush mountains are invaluable assets）与生态文明建设（ecological conservation / ecological civilization）。涵盖塞罕坝造林奇迹、新能源转型、碳达峰碳中和（carbon peaking and carbon neutrality）及人与自然和谐共生（harmony between humanity and nature）。",
          tip: "必背金句：Lucid waters and lush mountains are invaluable assets.（注意 lucid / lush / invaluable 三个关键词拼写！）"
        },
        {
          k: "Unit 5 Science, Technology & Education（科教兴国）",
          v: "围绕科教兴国战略（the strategy of invigorating China through science and education）、人才强国战略（workforce development strategy）与高水平科技自立自强（greater self-reliance and strength in science and technology）。强调教育公平、基础研究与青年科研人才培养对中国式现代化的基础性、战略性支撑。",
          tip: "固定动词搭配：invigorate China through science and education（“兴国”用 invigorate，不用 excite 或 wake）。"
        },
        {
          k: "Unit 6 The Rule of Law（依法治国）",
          v: "聚焦全面依法治国（advancing law-based governance in all areas / comprehensive law-based governance），阐释良法善治、法律面前人人平等（all are equal before the law）、司法公正（judicial fairness）以及中国特色社会主义法治体系（the system of socialist rule of law with Chinese characteristics），回应西媒对法治模式的单一化解读。",
          tip: "精准区分：rule of law（法治，法律至上）≠ rule by law（法制/以法而治，工具化倾向），外宣务必用 rule of law！"
        },
        {
          k: "高频外宣核心词库（Real China Stories 必备）",
          v: "构建人类命运共同体（building a community with a shared future for mankind）、全过程人民民主（whole-process people's democracy）、高质量发展（high-quality development）、中国式现代化（Chinese modernization）、文化自信（cultural confidence）、和而不同（harmony without uniformity / harmony in diversity）、一带一路（the Belt and Road Initiative）。",
          tip: "翻译铁律：政治与文化专有名词须严格采用官方权威译法，不可自造 Chiglish 直译！"
        }
      ],
      code: "《传播中国》高频权威汉英对照速查表:\n  中华民族伟大复兴  → the great rejuvenation of the Chinese nation\n  绿水青山就是金山银山 → Lucid waters and lush mountains are invaluable assets.\n  构建人类命运共同体 → building a community with a shared future for mankind\n  科教兴国战略      → the strategy of invigorating China through science and education\n  创新驱动发展战略  → innovation-driven development strategy\n  高水平科技自立自强 → greater self-reliance and strength in science and technology\n  全面依法治国      → advancing law-based governance in all areas\n  全过程人民民主    → whole-process people's democracy\n  高质量发展        → high-quality development\n  和而不同 / 文化自信 → harmony without uniformity / cultural confidence"
    },
    {
      id: "ic-6",
      title: "大学英语 Language in Use 高频词汇辨析与易错语法",
      tag: "英语必考",
      points: [
        {
          k: "形近高频词四组必杀辨析",
          v: "① adapt（适应 adapt to / 改编）vs adopt（采纳/收养）vs adept（熟练的 be adept at）；② rise（不及物，上升，rose-risen）vs arise（不及物，出现/产生 arise from，arose-arisen）vs raise（及物，举起/筹集/抚养）vs arouse（及物，唤起兴趣/情绪）；③ affect（动词，影响）vs effect（常用名词，影响 have an effect on；作动词表“使实现”）；④ attribute A to B（把A归因于B）vs contribute to（有助于/导致）vs distribute（分发/分配）。",
          tip: "速记：ad-a-pt 含 a = adjust(适应)；ad-o-pt 含 o = option(选择/采纳)；ad-e-pt 含 e = expert(熟练的)。"
        },
        {
          k: "非谓语动词与独立主格（Participles & Absolute Construction）",
          v: "分词作状语时，其逻辑主语必须与主句主语一致：主语发出的动作（主动/进行）用 V-ing（Seeing...），主语承受的动作（被动/完成）用 V-ed（Viewed from... / Faced with...），表目的或出乎意料结果用 to do。若逻辑主语与主句主语不同，则须保留各自逻辑主语构成独立主格：Weather permitting, ... / With the barrier removed, ...。",
          tip: "做题三步：①找主句主语；②判主被动关系；③看时间先后（先于谓语发生用 having done / having been done）。"
        },
        {
          k: "定语从句易错点（which / that / as / 介词+which）",
          v: "非限制性定语从句（逗号隔开）绝不能用 that，指代整个主句时可用 which（仅置句中/句尾）或 as（可置句首/句中/句尾，意为“正如”，如 As is known to all / As is often noted）。介词后指物只用 which，指人只用 whom（不可用 that/who）。",
          tip: "秒杀口诀：“逗号后面无 that；句首‘正如’只选 As；介词后面物 which 人 whom”。"
        },
        {
          k: "虚拟语气三大常考结构（Subjunctive Mood）",
          v: "①建议/命令/要求类动词及名词（suggest, insist, recommend, demand, proposal 等）后的从句用 (should) + 动词原形（注意：insist 表“坚持说事实”、suggest 表“暗示”时不用虚拟）；② if 条件句倒装省略：Were it not for... / Had I known... / Should it rain...；③ It is (high) time that + 过去式 / should do（should 不可省）。",
          tip: "高频陷阱：recommend/require/propose 后的 that 从句即便主语是第三人称单数，动词也用原形（如 that every student study...）。"
        },
        {
          k: "部分倒装与强调句（Inversion & Emphatic Structure）",
          v: "①否定副词或短语置句首引起部分倒装（助动词/情态动词/be 提至主语前）：Never, Seldom, Hardly...when, No sooner...than, Not only...but also, Not until..., Little；②“Only + 状语”置句首也须部分倒装（如 Only by doing so can we...），但“Only + 主语”不倒装；③强调句型：It is/was + 被强调部分 + that/who + 其余部分（去掉 It is...that 句子仍完整）。",
          tip: "黄金组合：Not until... 置句首主句倒装（Not until then did I realize...）；放入强调句不倒装（It was not until then that I realized...）。"
        }
      ],
      code: "Language in Use 必杀辨析速查:\n  [形近词]  adapt(适应) / adopt(采纳) / adept(熟练)\n            rise(vi.上升) / arise(vi.出现) / raise(vt.提高抚养) / arouse(vt.唤起)\n            affect(vt.影响) / effect(n.影响, have an effect on)\n            attribute A to B(归因于) / contribute to(促成,贡献) / distribute(分配)\n  [非谓语]  Viewed from a global angle, China's growth... (主语被看 → V-ed)\n  [定语从句] As is widely acknowledged, ... (句首“正如”只能用 As)\n  [虚拟语气] recommend / insist / demand that sb. (should) + V原形\n  [倒装强调] Only by respecting diversity can we bridge the gap. (Only+状语→倒装)\n            It was not until she went abroad that she felt culture shock. (强调句)"
    },
    {
      id: "ic-7",
      title: "英语阅读、听力与“讲好中国故事”写作翻译套路",
      tag: "应试模板",
      points: [
        {
          k: "《新发展阅读》三大题型速破技巧",
          v: "①长篇匹配（Information Matching）：先画题干定位词（人名/地名/数字/核心名词），再扫读段落首尾句与转折句，重点抓“同义替换”（paraphrasing，如 hinder → impede, vital → indispensable）；②主旨与态度题：紧盯文章首段末句、各段主题句及末段结论，警惕以偏概全或过度推断选项；③词义猜测题：靠上下文定义、同位语、并列（and/or）或转折（however/whereas）反推。",
          tip: "排除法四原则：绝对化词（only/never/all）多为错；照抄原文但偷换逻辑关系多为错；温和客观、同义转述的选项多为正确答案。"
        },
        {
          k: "《新发展听力》预判与信号词捕捉",
          v: "听前速扫选项圈出差异词（动词、形容词、态度词），预判设问方向。听中紧抓五大出题锚点：①转折词后（but, however, actually, in fact, while）；②因果与强调处（because, therefore, the key point is）；③建议句型（Why not / You'd better / What about）；④数字时间与加减换算；⑤说话者重读与语气停顿。",
          tip: "黄金法则：“转折后面出答案，首尾句里藏主旨，视听一致要小心（长对话/短文常考同义替换）”。"
        },
        {
          k: "汉译英“切分—定主干—添修饰”三步法",
          v: "中文多意合（parataxis）、流水句、无主句；英文重形合（hypotaxis）、主谓骨架清晰。翻译三步：①断句切分逻辑层次；②先确定主句主谓宾（遇到中文无主句或泛指主语，灵活采用被动语态、it 形式主语或 we/people）；③将次要信息降格为分词短语、介词短语、定语从句或同位语，切忌逐字硬译。",
          tip: "加分转换：中文“四字格”常合并译为精炼英语短语（如“与时俱进”→ keep pace with the times，“互利共赢”→ mutual benefit and win-win results）。"
        },
        {
          k: "Real China Stories 英文写作三段论模板",
          v: "①引入段（Hook & Thesis）：点出跨文化背景或西方常见刻板印象，提出鲜明中心论点（While some Western narratives view..., a closer look at... reveals...）；②主体段（Story + Evidence）：用具体中国故事（人物、科技、生态或法治实例）配数据/现象展开，善用衔接词（Moreover, By contrast, Take ... as a compelling example）；③升华段（Bridge & Vision）：回到跨文化对话与人类共同价值，呼吁打破偏见、互学互鉴。",
          tip: "高分秘诀：“宏大主题，微观切口”——用一个小而具体的中国故事承载大主题，比空喊口号更契合跨文化传播规律！"
        },
        {
          k: "考场避坑清单（写作与翻译保底分）",
          v: "①主谓一致与单复数（especially third-person singular & uncountable nouns like information/progress/equipment）；②避免中式逗号连接两个完整句（comma splice，须加连词或改用分词/从句）；③时态统一（客观事实与普遍理念用一般现在时，历史成就用一般过去时或现在完成时）；④准确拼写核心术语与官方译名。",
          tip: "交卷前必查 30 秒：主谓一致、时态、拼写、标点连写错误，直接稳住语言档次分！"
        }
      ],
      code: "Real China Stories 英文论述万能高分句型:\n[引入破题] In an increasingly interconnected world, telling China's stories well is\n          vital to bridging cultural divides and fostering mutual understanding.\n[对比西媒] While Western media occasionally frame China through an outdated lens,\n          firsthand evidence paints a far more dynamic and nuanced picture.\n[举例实证] A compelling case in point is ..., which vividly illustrates how China\n          balances rapid modernization with ecological preservation.\n[结尾升华] Embracing the spirit of \"harmony without uniformity\", China stands ready\n          to work with all nations to build a community with a shared future for mankind."
    },
    {
      id: "ic-8",
      title: "跨文化经典进阶理论：克拉克洪、特龙佩纳斯、面子协商与 DMIS",
      tag: "进阶必考",
      points: [
        {
          k: "克拉克洪与斯特罗特贝克五大价值取向（Kluckhohn & Strodtbeck）",
          v: "基于人类共同面临的五大基本问题归纳文化价值差异：①人性观（Human Nature：善 / 恶 / 善恶混合）；②人与自然关系（Man-Nature：顺从自然 Subjugation / 天人和谐 Harmony / 征服主宰 Mastery）；③时间取向（Time：重过去传统 / 重当下体验 / 重未来规划）；④活动取向（Activity：重存在 Being / 重内在修养 Being-in-becoming / 重外在行动成就 Doing）；⑤人际关系（Relational：直系等级 Lineal / 旁系群体 Collateral / 个体独立 Individualistic）。",
          tip: "中西经典对比：中华传统重“天人合一”（Harmony）、过去与长远兼顾；现代欧美主流偏“改造自然”（Mastery）、未来导向与行动导向（Doing）。"
        },
        {
          k: "特龙佩纳斯七大文化维度：普遍主义 vs 特殊主义（Trompenaars）",
          v: "特龙佩纳斯与汉普登-特纳（Trompenaars & Hampden-Turner）提出七大维度：普遍主义 vs 特殊主义、个人主义 vs 社群主义、中性 vs 情绪化、具体 vs 弥散、成就 vs 归属、序列时间 vs 同步时间、内控 vs 外控。其中最常考“普遍主义 vs 特殊主义”（Universalism vs Particularism）：普遍主义（美、德、瑞士）强调“规则高于一切”，法律合同对所有人一视同仁；特殊主义（中、韩、拉美）注重具体情境与人际关系，认为情理与关系可适度优先于僵化条文。",
          tip: "经典测试题：“好友超速撞人，你作为唯一目击者会作伪证吗？”普遍主义者坚持依法如实作证，特殊主义者更容易优先护友。"
        },
        {
          k: "丁允珠面子协商理论（Ting-Toomey's Face-Negotiation Theory）",
          v: "由学者丁允珠（Stella Ting-Toomey）提出，认为“面子”（Face）是所有文化共有的社会自我形象需求，但不同文化对“面子”的关注重心与冲突处理策略截然不同。集体主义/高语境文化偏重维护他人面子（Other-face）和相互面子（Mutual-face），冲突时多采用回避（Avoiding）、顺应（Obliging）或第三方斡旋；个人主义/低语境文化偏重维护自我面子（Self-face），冲突时倾向直接表达、辩论甚至支配竞争（Dominating）。",
          tip: "高频考点：不是“只有东方人爱面子”，而是“东西方面子关注对象不同”——西方重 Self-face，东方重 Other-face / Mutual-face。"
        },
        {
          k: "贝内特跨文化敏感度发展模型（Bennett's DMIS 六阶段）",
          v: "米尔顿·贝内特（Milton Bennett）提出跨文化敏感度发展模型（Developmental Model of Intercultural Sensitivity），描述个体从排斥差异到驾驭差异的六个递进阶段：前三个属民族中心主义阶段（Ethnocentric）——①否认（Denial，无视文化差异）、②防御（Defense，贬低异文化或我族至上）、③最小化（Minimization，强调“人类本质都一样”而淡化深层差异）；后三个属民族相对主义阶段（Ethnorelative）——④接受（Acceptance，承认并尊重差异）、⑤适应（Adaptation，能换位共情并切换行为）、⑥整合（Integration，融会多元文化身份）。",
          tip: "分界线必背：Minimization（最小化）仍属民族中心主义！Acceptance（接受）才是跨入民族相对主义的第一阶段。"
        },
        {
          k: "文化身份与身份协商理论（Cultural Identity & Identity Negotiation）",
          v: "文化身份（Cultural Identity）并非静态标签，而是在社交互动中动态建构的归属感，具有多重性、语境凸显性与可协商性。学界常区分“自认身份”（Avowed Identity，个体自我宣称的身份）与“归属身份”（Ascribed Identity，他人赋予或贴上的标签）。身份协商理论指出，当双方期望的自我身份获得对方尊重、理解与正向确认时，跨文化沟通才最具安全感与信任度。",
          tip: "实践原则：避免用刻板归属身份（Ascribed）强行定义他人，主动倾听并尊重对方的自认身份（Avowed）。"
        }
      ],
      code: "跨文化进阶四大理论速查表:\n┌──────────────────┬─────────────────────────────┬───────────────────────────────┐\n│ 理论/学者        │ 核心概念/维度               │ 典型高频考点                  │\n├──────────────────┼─────────────────────────────┼───────────────────────────────┤\n│ Kluckhohn (5维)  │ 人性/人-自然/时间/活动/关系 │ 中华“天人合一”= Harmony       │\n│ Trompenaars(7维) │ 普遍主义 vs 特殊主义        │ 规则至上 vs 关系/情境优先     │\n│ Ting-Toomey      │ 面子协商理论 (Self/Other)   │ 东方回避顺应 vs 西方直接竞争  │\n│ Bennett DMIS(6段)│ 否认→防御→最小化│接受→适应→整合│ 民族中心(1-3) vs 民族相对(4-6)│\n└──────────────────┴─────────────────────────────┴───────────────────────────────┘"
    },
    {
      id: "ic-9",
      title: "大学英语核心语法精讲：虚拟、倒装、强调、主谓一致与情态推测",
      tag: "语法高分",
      points: [
        {
          k: "if 非真实条件虚拟与含蓄虚拟（Subjunctive Conditionals）",
          v: "三大时间轴：①与现在相反：if + did/were, 主句 would/could/should/might + do；②与过去相反：if + had done, 主句 would/could/should/might + have done；③与将来相反：if + did / were to do / should do, 主句 would + do。含蓄虚拟不出现 if，而用 `without`, `but for`（要不是）, `otherwise`, `or` 替代条件（如 But for your help, we would have failed yesterday.）。",
          tip: "错综时间虚拟（Mixed Conditional）：看时间状语分别定从句与主句时态，如 `If I had taken your advice then, I would be much happier now.`"
        },
        {
          k: "建议/命令/要求类从句虚拟（Mandative Subjunctive）",
          v: "凡表“建议、命令、要求、坚持”的动词及其派生名词/形容词（口诀：一坚持 insist，二命令 order/command，三建议 suggest/advise/propose/recommend，四要求 demand/require/request/desire，以及 urgent/vital/essential 等），其后 that 从句谓语一律用 `(should) + 动词原形`。重要例外：当 `insist` 表“坚持说某事实”、`suggest` 表“暗示/表明”时，从句不用虚拟而用正常陈述语气！",
          tip: "辨析秒杀：His pale face suggested that he was ill.（表明→陈述）；She suggested that he (should) see a doctor.（建议→虚拟）。"
        },
        {
          k: "部分倒装四大高频触发结构（Partial Inversion）",
          v: "将助动词/情态动词/be 提至主语前：①否定词或否定短语置句首：`Never, Seldom, Rarely, Little, Not only...but also, Not until..., In no way, By no means, At no time`；②`Hardly / Scarcely had + S + V-ed ... when + S + V-ed` 与 `No sooner had + S + V-ed ... than + S + V-ed`（一……就……，前倒后不倒）；③`Only + 状语` 置句首（Only + 主语不倒装）；④`So + adj./adv.` 或 `Such + n.` 置句首。",
          tip: "固定搭档铁律：Hardly/Scarcely 配 when，No sooner 配 than；主句过去完成时（had done），从句一般过去时（did）！"
        },
        {
          k: "It is/was ... that/who ... 强调句型（Emphatic Sentence）",
          v: "结构为 `It is/was + 被强调部分（主/宾/状）+ that/who + 句子其余部分`。判定铁律：去掉 `It is/was` 与 `that/who` 后，剩余成分无需增删词即可还原成完整通顺的句子，即为强调句；否则为主语从句或定语从句。特别高频：`It was not until + 时间 + that + 陈述语序`（注意此时不再倒装！）。",
          tip: "避坑陷阱：被强调部分哪怕是时间或地点状语，连词也必须用 `that` 而不能用 `when` 或 `where`！"
        },
        {
          k: "主谓一致三大原则（Subject-Verb Agreement）",
          v: "①语法一致：`a number of + 复数` 谓语用复数（许多），`the number of + 复数` 谓语用单数（……的数量）；`more than one + 单数` 与 `many a + 单数` 谓语均用单数；动名词/从句作主语一般用单数；②就近原则：`not only...but also`, `either...or`, `neither...nor`, `there be`；③就远原则：主语后跟 `as well as`, `along with`, `together with`, `rather than`, `besides`, `except`, `including` 时，谓语只与最前面的真正主语保持一致。",
          tip: "常考陷阱：`The professor, together with his graduate students, IS attending the conference.`（看 professor 用单数！）"
        },
        {
          k: "情态动词表对过去的推测与责备（Modal + have done）",
          v: "①肯定推测：`must have done`（过去一定做过，只用于肯定句）；②否定/疑问推测：`can't / couldn't have done`（过去不可能做过，绝不能用 mustn't have done！）；③不确定推测：`may / might / could have done`（可能做过）；④虚拟责备与遗憾：`should / ought to have done`（本该做却没做）、`shouldn't have done`（本不该做却做了）、`needn't have done`（本不必做却做了）。",
          tip: "一眼辨真假：看到 `mustn't have done` 直接排除，英语中不存在此推测结构！"
        }
      ],
      code: "大学英语高频语法公式速查表:\n  [含蓄虚拟] But for / Without + N., S + would/could (not) + do / have done\n  [从句虚拟] suggest / insist / demand / recommend that S + (should) + V原形\n  [部分倒装] Hardly had S + done ... when S + did  |  No sooner had S + done ... than S + did\n            Not only + 助动词 + S + V..., but also + 正常语序\n  [强调句型] It was not until + 时间 + that + S + V (用 that，不倒装！)\n  [主谓一致] A + as well as / together with + B + 动词(看 A)  |  Neither A nor B + 动词(看 B)\n  [情态推测] 一定做过: must have done  |  不可能做过: can't/couldn't have done  |  本该做: should have done"
    },
    {
      id: "ic-10",
      title: "《传播中国》与四六级高频话题双语写作/翻译万能语料库",
      tag: "语料必背",
      points: [
        {
          k: "专题一：传统文化与非遗保护（Traditional Culture & ICH）",
          v: "核心术语：非物质文化遗产（intangible cultural heritage, ICH）、创造性转化和创新性发展（creative transformation and innovative development）、文化根脉（cultural roots）、工匠精神（craftsmanship spirit）、国潮（China-chic / guochao）。高分表达：Digital technology has breathed new life into traditional craftsmanship, enabling intangible cultural heritage to resonate with younger generations worldwide.",
          tip: "闪光动词：`breathe new life into`（为……注入新生机）、`pass down from generation to generation`（代代相传）。"
        },
        {
          k: "专题二：科技创新与数字经济（Sci-Tech Innovation & Digital Economy）",
          v: "核心术语：数字经济（digital economy）、新质生产力（new quality productive forces）、科技赋能（technological empowerment）、人工智能（artificial intelligence）、关键核心技术（core technologies in key fields）。高分表达：Driven by continuous breakthroughs in AI and clean energy, China's digital economy has not only reshaped everyday life but also provided fresh impetus for global growth.",
          tip: "闪光短语：`provide fresh impetus for`（为……提供新动力）、`bridge the digital divide`（弥合数字鸿沟）。"
        },
        {
          k: "专题三：乡村振兴与脱贫攻坚（Rural Revitalization & Poverty Alleviation）",
          v: "核心术语：乡村振兴战略（rural revitalization strategy）、脱贫攻坚战（battle against poverty）、精准扶贫（targeted poverty alleviation）、共同富裕（common prosperity）、城乡融合发展（integrated urban-rural development）。高分表达：Having won the historic battle against absolute poverty, China is now advancing rural revitalization by integrating modern agriculture, eco-tourism, and e-commerce.",
          tip: "易错区分：脱贫攻坚战是 `battle against poverty`（非 war with poverty）；乡村振兴是 `rural revitalization`。"
        },
        {
          k: "专题四：生态文明与“双碳”目标（Ecological Civilization & Dual Carbon）",
          v: "核心术语：生态文明（ecological civilization）、碳达峰与碳中和（carbon peaking and carbon neutrality）、可再生能源（renewable energy）、循环经济（circular economy）、生物多样性保护（biodiversity conservation）。高分表达：Committed to peaking carbon emissions before 2030 and achieving carbon neutrality before 2060, China is accelerating its transition toward a green, low-carbon, and sustainable economy.",
          tip: "高分开头：`Committed to ...`（致力于……）作状语直接引出主句，比 `China is committed to ... and ...` 紧凑高级。"
        },
        {
          k: "专题五：国际合作与文明互鉴（International Cooperation & Mutual Learning）",
          v: "核心术语：文明交流互鉴（exchanges and mutual learning among civilizations）、互利共赢（mutual benefit and win-win cooperation）、多边主义（multilateralism）、民心相通（people-to-people connectivity）、全球文明倡议（Global Civilization Initiative）。高分表达：Upholding the principle of mutual respect, China champions exchanges and mutual learning among civilizations rather than ideological confrontation, striving to build an open and inclusive world.",
          tip: "万能升华词：`transcend cultural barriers`（跨越文化壁垒）、`foster lasting mutual trust`（培育持久互信）。"
        }
      ],
      code: "五大专题汉英高频词块与写作万能模版:\n1. 非遗文化: intangible cultural heritage | creative transformation & innovative development\n   → \"Integrating digital media with heritage breathes new life into ancient traditions.\"\n2. 科技创新: digital economy | new quality productive forces | core technologies\n   → \"Technological innovation serves as the primary engine driving high-quality growth.\"\n3. 乡村振兴: rural revitalization strategy | battle against poverty | common prosperity\n   → \"Rural revitalization narrows the urban-rural gap and lifts living standards.\"\n4. 生态双碳: carbon peaking & carbon neutrality | renewable energy | circular economy\n   → \"Economic growth and ecological preservation are not rivals, but mutually reinforcing.\"\n5. 文明互鉴: exchanges and mutual learning among civilizations | win-win cooperation\n   → \"Only through open dialogue and mutual learning can civilizations flourish together.\""
    }
  ],
  questions: [
    {
      id: "icq-1",
      chapter: "跨文化理论",
      difficulty: "基础",
      stem: "根据爱德华·霍尔（Edward T. Hall）的语境理论，下列哪一项最符合“高语境文化”（High-context Culture）的典型沟通特征？",
      code: "",
      options: [
        "A. 沟通力求字面绝对精确，尽量不依赖隐含背景信息",
        "B. 大量意义蕴含在情境、人际关系与非言语线索中，表达偏含蓄委婉并重视维护面子",
        "C. 公开直接反驳上司或长辈被视为诚实和高效的表现",
        "D. 德国、瑞士和美国是全球最典型的高语境文化代表"
      ],
      answer: 1,
      explanation: "霍尔指出，高语境文化（如中国、日本、韩国、阿拉伯国家）大部分信息潜藏于情境和共享背景中，语言含蓄委婉、重“面子”与关系；A、C、D 描述的都是低语境文化（Low-context Culture）的特征。"
    },
    {
      id: "icq-2",
      chapter: "跨文化理论",
      difficulty: "中等",
      stem: "在跨国商务合作中，某位德国工程师严格按既定议程推进会议，对中方伙伴中途因接待重要老客户而临时调整日程感到困惑。用霍尔的时间观理论解释，这种冲突主要源于（ ）。",
      code: "",
      options: [
        "A. 个人距离与公共距离的划分差异",
        "B. 语言决定论与语言相对论的分歧",
        "C. 纵容型文化与克制型文化的对立",
        "D. 单向时间观（M-Time）与多向时间观（P-Time）的冲突"
      ],
      answer: 3,
      explanation: "德国属于典型的单向时间观（M-Time），强调线性排期、一次一事、严守日程；而在重视人际关系与弹性协调的 P-Time 语境下，维护重要关系常优先于僵化日程表。二者碰撞便引发误解。"
    },
    {
      id: "icq-3",
      chapter: "跨文化理论",
      difficulty: "基础",
      stem: "爱德华·霍尔在空间距离学（Proxemics）中将人际空间划分为四个区域。在北美文化基准下，商务谈判或初次见面的职场交谈通常处于哪一距离区间？",
      code: "",
      options: [
        "A. 社交距离（Social distance，约 1.2–3.6 米）",
        "B. 亲密距离（Intimate distance，约 0–0.45 米）",
        "C. 公共距离（Public distance，大于 3.6 米）",
        "D. 个人距离（Personal distance，约 0.45–1.2 米）"
      ],
      answer: 0,
      explanation: "霍尔空间四区：亲密距离（0–0.45m，亲人伴侣）、个人距离（0.45–1.2m，朋友熟人）、社交距离（1.2–3.6m，商务与非亲密社交）、公共距离（>3.6m，演讲授课）。商务谈判对应社交距离。"
    },
    {
      id: "icq-4",
      chapter: "跨文化理论",
      difficulty: "中等",
      stem: "在霍夫斯泰德（Geert Hofstede）文化维度模型中，与美国相比，中国文化在“权力距离（PDI）”和“个人主义（IDV）”两个维度上的经典特征分别是（ ）。",
      code: "",
      options: [
        "A. 低权力距离、高个人主义",
        "B. 低权力距离、低个人主义",
        "C. 高权力距离、低个人主义（强集体主义）",
        "D. 高权力距离、高个人主义"
      ],
      answer: 2,
      explanation: "经典霍夫斯泰德数据显示：中国 PDI 较高（80，尊重等级与权威）、IDV 较低（20，强集体主义）；美国 PDI 较低（40，崇尚平等）、IDV 极高（91，强个人主义）。"
    },
    {
      id: "icq-5",
      chapter: "跨文化理论",
      difficulty: "难题",
      stem: "在霍夫斯泰德六大维度中，哪个维度最初由学者基于“儒家动力”（Confucian Dynamism）研究拓展而来，用以衡量社会重视长远规划、节俭与毅力还是看重短期回报？",
      code: "",
      options: [
        "A. 不确定性规避（UAI）",
        "B. 权力距离（PDI）",
        "C. 纵容与克制（IVR）",
        "D. 长期导向与短期导向（LTO）"
      ],
      answer: 3,
      explanation: "第五维度“长期导向与短期导向”（LTO）源于彭迈克（Michael Bond）在东亚开展的“儒家动力”调查，中、日、韩等儒家文化圈国家在此维度得分普遍极高，而美国明显偏短期导向。"
    },
    {
      id: "icq-6",
      chapter: "跨文化理论",
      difficulty: "中等",
      stem: "在霍夫斯泰德文化维度经典对比中，瑞典在“男性气质/女性气质（MAS）”维度得分极低（仅 5 分），这主要反映瑞典社会崇尚（ ）。",
      code: "",
      options: [
        "A. 协作共赢、生活与工作平衡、照料弱者以及柔性协商",
        "B. 激烈竞争、英雄主义、物质成就至上与“为工作而活”",
        "C. 严格的等级制度与绝对服从权威",
        "D. 通过繁复的规章制度极力规避一切不确定性"
      ],
      answer: 0,
      explanation: "低 MAS 即“女性化文化”（Feminine Culture），以瑞典、挪威、荷兰为代表，强调合作、平等、生活质量与社会福利关怀；B 项是高 MAS（如日本、美国）特征，C 对应高 PDI，D 对应高 UAI。"
    },
    {
      id: "icq-7",
      chapter: "跨文化理论",
      difficulty: "中等",
      stem: "关于萨丕尔-沃尔夫假说（Sapir-Whorf Hypothesis），当代跨文化传播学界普遍接受其“弱版本”，即（ ）。",
      code: "",
      options: [
        "A. 语言完全绝对地决定人类思维，不同语言使用者无法相互理解",
        "B. 语言只是纯粹中性的代码工具，与文化思维毫无关联",
        "C. 语言相对论（Linguistic Relativity）：语言结构会习惯性地影响和引导使用者的认知与分类方式",
        "D. 只有英语等拼音文字才能表达抽象逻辑概念"
      ],
      answer: 2,
      explanation: "萨丕尔-沃尔夫假说分强弱两版：强版本“语言决定论”（A）因过于绝对已被摒弃；弱版本“语言相对论”（C）认为语言会塑造并影响思维习惯，是目前学界主流共识。"
    },
    {
      id: "icq-8",
      chapter: "跨文化理论",
      difficulty: "基础",
      stem: "按照奥伯格（Kalervo Oberg）的文化休克模型及 W 型曲线理论，留学生结束多年海外生活回到祖国后，再次感到陌生、失落与不适应，这一现象被称为（ ）。",
      code: "",
      options: [
        "A. 蜜月期效应（Honeymoon Effect）",
        "B. 逆向文化休克（Reverse Culture Shock）",
        "C. 文化帝国主义（Cultural Imperialism）",
        "D. 语境依赖效应（Context Dependency）"
      ],
      answer: 1,
      explanation: "W 型曲线（Gullahorn & Gullahorn）将 U 型曲线延伸到归国阶段，指出旅居者在返回母文化时同样可能经历预期落差与心理调适期，称为逆向文化休克（Reverse Culture Shock / Re-entry Shock）。"
    },
    {
      id: "icq-9",
      chapter: "跨文化理论",
      difficulty: "中等",
      stem: "根据约翰·贝里（John Berry）的文化适应四策略模型，如果一位海外华人既珍视并传承中华传统文化，又积极融入当地社区参与公共生活，这属于哪种策略？",
      code: "",
      options: [
        "A. 整合（Integration）",
        "B. 同化（Assimilation）",
        "C. 分离（Separation）",
        "D. 边缘化（Marginalization）"
      ],
      answer: 0,
      explanation: "贝里四策略中，“保留母文化 + 融入东道国文化”双高即为整合（Integration），也是心理适应压力最小、跨文化效能最高的策略。同化是弃母融新，分离是保母拒新，边缘化是双低。"
    },
    {
      id: "icq-10",
      chapter: "跨文化理论",
      difficulty: "基础",
      stem: "在跨文化交往中，习惯以自己所属民族的价值观和生活标准去衡量一切他者文化，并认为异文化“落后”或“不正常”，这种心理倾向被称为（ ）。",
      code: "",
      options: [
        "A. 文化相对主义（Cultural Relativism）",
        "B. 文化共情（Cultural Empathy）",
        "C. 全球本土化（Glocalization）",
        "D. 民族中心主义（Ethnocentrism）"
      ],
      answer: 3,
      explanation: "民族中心主义（Ethnocentrism）是以我族为中心评判他者的狭隘倾向，是跨文化传播最主要的认知障碍；与之相对的是倡导设身处地理解他者文化语境的文化相对主义（Cultural Relativism）。"
    },
    {
      id: "icq-11",
      chapter: "跨文化理论",
      difficulty: "中等",
      stem: "在非言语交际（Nonverbal Communication）研究中，说话时的语调高低、语速快慢、音量强弱以及对话中的停顿与沉默，属于下列哪一研究范畴？",
      code: "",
      options: [
        "A. 动体学（Kinesics）",
        "B. 副语言（Paralanguage / Vocalics）",
        "C. 空间学（Proxemics）",
        "D. 触觉学（Haptics）"
      ],
      answer: 1,
      explanation: "副语言（Paralanguage）指伴随有声语言但独立于字面词义的声音特征，包括音高、音量、语速、重音、叹息、停顿与沉默等。动体学研究手势与体态，空间学研究距离，触觉学研究身体接触。"
    },
    {
      id: "icq-12",
      chapter: "全球传播与西媒视角",
      difficulty: "难题",
      stem: "中国优秀影视作品或文化故事出海时，常因海外受众不熟悉背后的历史典故与文化符号而导致传播吸引力下降。学者霍斯金斯和米鲁斯（Hoskins & Mirus）将这一现象称为（ ）。",
      code: "",
      options: [
        "A. 议程设置（Agenda-Setting）",
        "B. 沉默的螺旋（Spiral of Silence）",
        "C. 文化折扣（Cultural Discount）",
        "D. 信息茧房（Information Cocoon）"
      ],
      answer: 2,
      explanation: "“文化折扣”（Cultural Discount）专门指文化产品跨国流通时，由于目标受众缺乏相应的语言、历史、价值观和审美背景，导致产品认同感与市场价值折损的现象。破解文化折扣常采用全球本土化（Glocalization）策略。"
    },
    {
      id: "icq-13",
      chapter: "Language in Use",
      difficulty: "基础",
      stem: "To thrive in a multicultural workplace, young professionals must learn to ____ quickly to unfamiliar communication norms.",
      code: "",
      options: [
        "A. adopt",
        "B. adept",
        "C. adapt",
        "D. adore"
      ],
      answer: 2,
      explanation: "考查高频形近词辨析：`adapt to` 意为“适应……”，符合句意“快速适应陌生的沟通规范”。`adopt` 意为“采纳、收养”（及物动词不接 to）；`adept` 是形容词“熟练的”（be adept at）；`adore` 意为“热爱、崇拜”。"
    },
    {
      id: "icq-14",
      chapter: "Language in Use",
      difficulty: "中等",
      stem: "Many scholars ____ the rapid global popularity of Chinese short videos to their authentic storytelling and vivid visual aesthetics.",
      code: "",
      options: [
        "A. attribute",
        "B. contribute",
        "C. distribute",
        "D. substitute"
      ],
      answer: 0,
      explanation: "考查固定搭配 `attribute A to B`（把 A 归因于 B）。句意：“许多学者将中国短视频在全球的迅速走红归因于其真实叙事与生动视觉美学。”`contribute to` 意为“有助于/投稿给”，`distribute` 意为“分配”，`substitute A for B` 意为“用 A 替代 B”。"
    },
    {
      id: "icq-15",
      chapter: "Language in Use",
      difficulty: "中等",
      stem: "Cross-cultural misunderstandings frequently ____ when communicators assume that their own unspoken etiquette is universally shared.",
      code: "",
      options: [
        "A. raise",
        "B. arouse",
        "C. rise up",
        "D. arise"
      ],
      answer: 3,
      explanation: "考查易混动词：`arise`（不及物动词）意为“（问题、误解、冲突等）出现、产生”，完全契合主语 Cross-cultural misunderstandings。`raise`（举起/提出）和 `arouse`（唤起情绪/兴趣）均为及物动词，后面必须接宾语；`rise up` 多指“起义、升起”，不与“误解产生”搭配。"
    },
    {
      id: "icq-16",
      chapter: "Language in Use",
      difficulty: "中等",
      stem: "____ from a cross-cultural perspective, brief silence during Asian business negotiations often signals thoughtful respect rather than hostility.",
      code: "",
      options: [
        "A. Viewing",
        "B. Viewed",
        "C. To view",
        "D. Having viewed"
      ],
      answer: 1,
      explanation: "考查非谓语动词作状语。主句主语是 `brief silence`（短暂的沉默），它与动词 `view` 构成被动关系（沉默是“被从跨文化视角看待”），故必须用过去分词 `Viewed`。"
    },
    {
      id: "icq-17",
      chapter: "Language in Use",
      difficulty: "难题",
      stem: "____ is widely documented in intercultural studies, nonverbal cues carry a remarkably high proportion of emotional meaning in face-to-face talks.",
      code: "",
      options: [
        "A. As",
        "B. Which",
        "C. That",
        "D. What"
      ],
      answer: 0,
      explanation: "考查非限制性定语从句引导词。句首引导非限制性定语从句、指代整个主句且译为“正如……”时，只能用 `As`（构成固定表达 `As is widely documented`）。`Which` 不可置于句首；`That` 不能引导非限制性定语从句；`What` 不能引导定语从句（若用 What 须去掉逗号并构成主语从句 `What is... is that...`）。"
    },
    {
      id: "icq-18",
      chapter: "Language in Use",
      difficulty: "中等",
      stem: "Before the exchange program began, the advisor strongly recommended that every student ____ the host country's cultural taboos thoroughly.",
      code: "",
      options: [
        "A. studies",
        "B. studied",
        "C. study",
        "D. would study"
      ],
      answer: 2,
      explanation: "考查虚拟语气。动词 `recommend`（建议）后接 that 宾语从句时，谓语须用 `(should) + 动词原形`。尽管从句主语 `every student` 是第三人称单数，且主句为过去时，从句仍须填动词原形 `study`。"
    },
    {
      id: "icq-19",
      chapter: "Language in Use",
      difficulty: "中等",
      stem: "Only by approaching unfamiliar traditions with humility and curiosity ____ genuine mutual trust across cultural boundaries.",
      code: "",
      options: [
        "A. we can build",
        "B. can we build",
        "C. we built",
        "D. did we built"
      ],
      answer: 1,
      explanation: "考查部分倒装。“Only + 方式状语（by approaching...）”置于句首时，主句必须采用部分倒装，将情态动词 `can` 提前至主语 `we` 之前，即 `can we build`。D 项助动词 `did` 后不能接过去式 `built`。"
    },
    {
      id: "icq-20",
      chapter: "Language in Use",
      difficulty: "难题",
      stem: "It was not until she spent a full semester studying in Nanchang ____ she realized how different real China was from stereotypical media reports.",
      code: "",
      options: [
        "A. when",
        "B. which",
        "C. where",
        "D. that"
      ],
      answer: 3,
      explanation: "考查 `not until` 的强调句型：`It is/was not until + 时间状语/从句 + that + 主句剩余部分`。强调时间状语时连词必须用 `that`，切不可受前面时间名词干扰而误选 `when`。"
    },
    {
      id: "icq-21",
      chapter: "Language in Use",
      difficulty: "基础",
      stem: "The Belt and Road cultural exchange initiative has had a profound and lasting ____ on people-to-people connectivity among participating countries.",
      code: "",
      options: [
        "A. effect",
        "B. affect",
        "C. effort",
        "D. affection"
      ],
      answer: 0,
      explanation: "考查固定搭配 `have an effect on...`（对……产生影响）。此处被形容词 `profound and lasting` 修饰，需填名词 `effect`；`affect` 常作动词“影响”，`effort` 意为“努力”，`affection` 意为“喜爱、感情”。"
    },
    {
      id: "icq-22",
      chapter: "阅读与批判思维",
      difficulty: "中等",
      stem: "Read the excerpt from a cross-cultural review and identify the author's main point:\n\"While some Western commentators dismiss China's green transition as mere rhetoric, recent international energy reports show that China now leads the world in installed solar and wind capacity. Ignoring such tangible progress only widens the perception gap.\"",
      code: "",
      options: [
        "A. Western media reports on China's renewable energy are completely objective and accurate.",
        "B. China's solar and wind capacity still lags far behind most Western economies.",
        "C. Concrete achievements in China's green transition contradict dismissive Western stereotypes and should not be overlooked.",
        "D. Renewable energy investment has no relevance to international communication."
      ],
      answer: 2,
      explanation: "阅读题紧抓转折结构 `While ... (让步/反面观点), ... show that ... (作者核心论据)`。作者指出尽管部分西方评论人士轻视中国绿色转型，但国际能源报告证实中国风光装机领先全球，忽视这一实绩只会扩大认知鸿沟，与 C 项完全同义转述。"
    },
    {
      id: "icq-23",
      chapter: "《传播中国》双语表达",
      difficulty: "基础",
      stem: "在《传播中国》Unit 3 Beautiful China 中，“绿水青山就是金山银山”这一生态文明核心理念的标准官方英文译法是（ ）。",
      code: "",
      options: [
        "A. Green rivers and blue hills equal real gold and silver mountains.",
        "B. Lucid waters and lush mountains are invaluable assets.",
        "C. Clean water and high mountains can bring us endless money.",
        "D. Clear lakes and green trees are better than gold mines."
      ],
      answer: 1,
      explanation: "“绿水青山就是金山银山”的权威外宣英译为 `Lucid waters and lush mountains are invaluable assets.`，巧妙以 `lucid`（清澈）、`lush`（茂盛）保留意象，用 `invaluable assets`（无价资产）传达“金山银山”的深层经济与生态价值，避免字面直译带来的中式僵硬感。"
    },
    {
      id: "icq-24",
      chapter: "《传播中国》双语表达",
      difficulty: "基础",
      stem: "在国际传播与外交话语中，“构建人类命运共同体”最权威、规范的英文表述是（ ）。",
      code: "",
      options: [
        "A. creating a world fate club for all countries",
        "B. making a common destiny group for humans",
        "C. forming a single global government for mankind",
        "D. building a community with a shared future for mankind"
      ],
      answer: 3,
      explanation: "“构建人类命运共同体”官方规范英译为 `building a community with a shared future for mankind`（亦可用 `for humanity`）。注意用 `shared future` 传递“命运与共”而非宿命论色彩的 `fate`。"
    },
    {
      id: "icq-25",
      chapter: "《传播中国》双语表达",
      difficulty: "中等",
      stem: "在《传播中国》Unit 5 Science, Technology & Education 中，“科教兴国战略”的准确官方英文表达是（ ）。",
      code: "",
      options: [
        "A. the strategy of invigorating China through science and education",
        "B. the policy of exciting China by technology and schools",
        "C. the plan of waking up the nation with science and books",
        "D. the strategy of replacing industry with science and education"
      ],
      answer: 0,
      explanation: "“科教兴国战略”权威译法为 `the strategy of invigorating China through science and education`。关键词 `invigorate` 精准传达“振兴、使充满活力”的含义，是大学英语翻译与四六级高频固定表达。"
    },
    {
      id: "icq-26",
      chapter: "《传播中国》双语表达",
      difficulty: "中等",
      stem: "在《传播中国》Unit 6 The Rule of Law 中，关于“全面依法治国”的精准英文翻译，下列哪一项最符合官方外宣规范？",
      code: "",
      options: [
        "A. ruling the country solely by strict punishment",
        "B. advancing law-based governance in all areas",
        "C. managing society by law without any public participation",
        "D. copying Western judicial systems in all regions"
      ],
      answer: 1,
      explanation: "党的二十大报告及官方外宣将“全面依法治国”规范译为 `advancing law-based governance in all areas`（或 `comprehensive law-based governance`）。注意区别 `rule of law`（法治）与带工具化色彩的 `rule by law`。"
    },
    {
      id: "icq-27",
      chapter: "《传播中国》双语表达",
      difficulty: "难题",
      stem: "在《传播中国》Unit 2 Innovative China 中，“实施创新驱动发展战略，加快实现高水平科技自立自强”中“高水平科技自立自强”的权威英译是（ ）。",
      code: "",
      options: [
        "A. isolating Chinese technology from global cooperation",
        "B. high-level science separation and self-defense",
        "C. total technological independence without foreign trade",
        "D. greater self-reliance and strength in science and technology"
      ],
      answer: 3,
      explanation: "“高水平科技自立自强”的官方标准英译为 `greater self-reliance and strength in science and technology`，强调自主创新能力与科技实力提升，而非封闭孤立（A、C 曲解原意，属于典型西媒误读陷阱）。"
    },
    {
      id: "icq-28",
      chapter: "《传播中国》双语表达",
      difficulty: "中等",
      stem: "中华文化强调跨文化对话应秉持“和而不同”的理念并坚定“文化自信”。这两个概念最地道、规范的英文译法组合是（ ）。",
      code: "",
      options: [
        "A. peace with total sameness / cultural pride",
        "B. unity without diversity / cultural superiority",
        "C. harmony without uniformity / cultural confidence",
        "D. silence without disagreement / cultural arrogance"
      ],
      answer: 2,
      explanation: "“和而不同”规范译为 `harmony without uniformity`（或 `harmony in diversity`），体现尊重文明多样性基础上的和谐共生；“文化自信”译为 `cultural confidence`（切勿误译为带有贬义的 `superiority` 或 `arrogance`）。"
    },
    {
      id: "icq-29",
      chapter: "跨文化理论",
      difficulty: "中等",
      stem: "根据克拉克洪与斯特罗特贝克（Kluckhohn & Strodtbeck）的五大价值取向理论，中华传统文化中“天人合一、顺应自然规律以实现共生”的理念，在“人与自然关系”维度上最典型地对应（ ）。",
      code: "",
      options: [
        "A. 与自然和谐共处（Harmony with nature）",
        "B. 征服与主宰自然（Mastery over nature）",
        "C. 绝对屈从于自然宿命（Subjugation to nature）",
        "D. 彻底脱离自然环境（Separation from nature）"
      ],
      answer: 0,
      explanation: "克拉克洪与斯特罗特贝克在“人与自然关系”维度中划分三种取向：顺从自然（Subjugation）、与自然和谐共处（Harmony）、征服主宰自然（Mastery）。中华传统“天人合一”强调人与自然平衡共生，对应 Harmony with nature。"
    },
    {
      id: "icq-30",
      chapter: "跨文化理论",
      difficulty: "中等",
      stem: "在特龙佩纳斯（Fons Trompenaars）的七大文化维度中，“普遍主义（Universalism）”与“特殊主义（Particularism）”的核心分歧在于（ ）。",
      code: "",
      options: [
        "A. 公众场合是否允许自由表达个人情绪",
        "B. 社会地位主要取决于个人业绩还是出身资历",
        "C. 行为决策时优先遵循统一抽象的规则法律，还是优先考虑具体情境与人际关系",
        "D. 习惯按线性顺序处理事务还是同时并行处理多项任务"
      ],
      answer: 2,
      explanation: "特龙佩纳斯指出，普遍主义文化强调规则、契约与法律放之四海而皆准（规则大于关系）；特殊主义文化强调依据具体情境与人际情谊灵活变通（关系与情境优先）。A 为中性/情绪化，B 为成就/归属，D 为序列/同步时间。"
    },
    {
      id: "icq-31",
      chapter: "跨文化理论",
      difficulty: "难题",
      stem: "根据丁允珠（Stella Ting-Toomey）的面子协商理论（Face-Negotiation Theory），在跨文化冲突情境下，高语境、集体主义文化的成员通常表现出哪种特征？",
      code: "",
      options: [
        "A. 极度强调维护自我面子（Self-face），习惯直接当面反驳以分清对错",
        "B. 高度重视维护他人面子（Other-face）与相互面子（Mutual-face），倾向采用回避、顺应或第三方斡旋化解冲突",
        "C. 完全不在意任何“面子”问题，只关心书面条款本身",
        "D. 认为冲突越公开激烈越能增进团队长期情感信任"
      ],
      answer: 1,
      explanation: "面子协商理论指出，“面子”是跨文化共有的普遍现象，但集体主义/高语境文化更关注他人面子与相互面子，冲突中偏爱回避（avoiding）、顺应（obliging）和间接调解；个人主义/低语境文化则更关注自我面子，偏好直接沟通与竞争（dominating）。"
    },
    {
      id: "icq-32",
      chapter: "跨文化理论",
      difficulty: "难题",
      stem: "在米尔顿·贝内特（Milton Bennett）的跨文化敏感度发展模型（DMIS）六阶段中，个体从“民族中心主义（Ethnocentric）”真正跨入“民族相对主义（Ethnorelative）”的第一个阶段是（ ）。",
      code: "",
      options: [
        "A. 否认（Denial）",
        "B. 防御（Defense）",
        "C. 最小化（Minimization）",
        "D. 接受（Acceptance）"
      ],
      answer: 3,
      explanation: "贝内特 DMIS 六阶段依次为：否认（Denial）→ 防御（Defense）→ 最小化（Minimization）→ 接受（Acceptance）→ 适应（Adaptation）→ 整合（Integration）。前三个均属民族中心主义阶段（注意“最小化”仍以自身文化为普世标准），从第 4 阶段“接受”（Acceptance）起才进入民族相对主义。"
    },
    {
      id: "icq-33",
      chapter: "跨文化理论",
      difficulty: "基础",
      stem: "按照爱德华·霍尔的空间距离学（Proxemics）北美基准划分，约 0.45 米至 1.2 米之间、通常用于熟人或朋友日常轻松交谈的空间区域被称为（ ）。",
      code: "",
      options: [
        "A. 亲密距离（Intimate distance）",
        "B. 个人距离（Personal distance）",
        "C. 社交距离（Social distance）",
        "D. 公共距离（Public distance）"
      ],
      answer: 1,
      explanation: "霍尔空间距离四区精确界点：亲密距离（0–0.45m，亲人伴侣）、个人距离（0.45–1.2m，朋友熟人日常交谈）、社交距离（1.2–3.6m，商务与非亲密往来）、公共距离（>3.6m，公开演讲）。故 0.45–1.2m 对应个人距离。"
    },
    {
      id: "icq-34",
      chapter: "跨文化理论",
      difficulty: "中等",
      stem: "在一家中美合资项目组中，美籍主管在周会上直接点名指出某位中方工程师的方案缺陷，导致该工程师倍感羞辱并在此后会议中保持沉默。该冲突最贴切地体现了（ ）。",
      code: "",
      options: [
        "A. 低语境“对事不对人”的直接批评风格与高语境“重面子、宜私下委婉沟通”习惯的碰撞",
        "B. 萨丕尔-沃尔夫假说中强语言决定论的必然结果",
        "C. 文化帝国主义对跨国企业财务制度的直接控制",
        "D. 逆向文化休克引发的归国焦虑反应"
      ],
      answer: 0,
      explanation: "美籍主管遵循低语境、重就事论事的沟通习惯，认为公开指错是高效负责；而高语境背景下的中方成员将当众点名批评视为严重“丢面子”（face-threatening act），进而以沉默回避应对。"
    },
    {
      id: "icq-35",
      chapter: "跨文化理论",
      difficulty: "中等",
      stem: "许多在海外求学或工作多年的人士表示，回国后的“逆向文化休克”（Reverse Culture Shock）有时比初次出国时的文化休克更令人难以调适，其最主要原因是（ ）。",
      code: "",
      options: [
        "A. 归国者完全忘记了母语的基本语法结构",
        "B. 母国社会不允许留学生保留任何海外学习经历",
        "C. 逆向文化休克只发生在没有经历过蜜月期的人身上",
        "D. 归国者主观以为“回家”无需适应而缺乏心理准备，却忽视了自身观念与母国环境均已发生变化"
      ],
      answer: 3,
      explanation: "逆向文化休克之所以往往更出人意料，是因为出国前人们普遍对文化差异有心理预期，而归国时往往假定一切如故、毫无防备，结果发现自己的价值观已悄然变化且国内社会也在飞速演进，从而产生显著心理落差。"
    },
    {
      id: "icq-36",
      chapter: "全球传播与西媒视角",
      difficulty: "基础",
      stem: "国际连锁餐饮品牌（如肯德基、麦当劳）进入中国市场后，在保持全球统一品牌标识与标准化管理的同时，专门推出豆浆、油条、粥品及中式风味汉堡。这一经营与传播策略在跨文化研究中被称为（ ）。",
      code: "",
      options: [
        "A. 文化同化（Cultural Assimilation）",
        "B. 民族中心主义（Ethnocentrism）",
        "C. 全球本土化（Glocalization）",
        "D. 边缘化策略（Marginalization）"
      ],
      answer: 2,
      explanation: "罗伯逊（Roland Robertson）提出的“全球本土化”（Glocalization，由 Globalization 与 Localization 合成）强调全球标准与本土文化需求有机结合（Think globally, act locally），跨国品牌本土化菜单正是其经典案例。"
    },
    {
      id: "icq-37",
      chapter: "Language in Use",
      difficulty: "中等",
      stem: "Hardly ____ the keynote speech when the international audience erupted into warm applause.",
      code: "",
      options: [
        "A. the speaker had finished",
        "B. had the speaker finished",
        "C. did the speaker finish",
        "D. has the speaker finished"
      ],
      answer: 1,
      explanation: "考查部分倒装与固定句型 `Hardly had + 主语 + 过去分词 ... when + 主语 + 过去式`（一……就……）。否定副词 `Hardly` 置于句首时主句必须部分倒装，且主句使用过去完成时与从句一般过去时 `erupted` 呼应，故 B 正确。"
    },
    {
      id: "icq-38",
      chapter: "Language in Use",
      difficulty: "难题",
      stem: "But for the swift intervention of the bilingual mediator, the cross-cultural negotiation ____ into a complete deadlock yesterday.",
      code: "",
      options: [
        "A. would collapse",
        "B. had collapsed",
        "C. will have collapsed",
        "D. would have collapsed"
      ],
      answer: 3,
      explanation: "考查含蓄虚拟语气。`But for...` 意为“要不是……”，相当于非真实条件句；句末时间状语 `yesterday` 明确指向与过去事实相反的假设，因此主句谓语必须用 `would/could/should/might + have done`，即 `would have collapsed`。"
    },
    {
      id: "icq-39",
      chapter: "Language in Use",
      difficulty: "中等",
      stem: "____ extensive fieldwork in three Asian countries, the anthropologist published a groundbreaking book on nonverbal etiquette.",
      code: "",
      options: [
        "A. Having conducted",
        "B. Conducted",
        "C. Being conducted",
        "D. To conduct"
      ],
      answer: 0,
      explanation: "考查非谓语动词作状语。主句主语 `the anthropologist` 与 `conduct` 为主动关系，且“开展实地调研”明确先于主句谓语 `published`（出版专著）完成，故采用现在分词的完成式 `Having conducted`。"
    },
    {
      id: "icq-40",
      chapter: "Language in Use",
      difficulty: "中等",
      stem: "The intercultural workshop created an inclusive environment ____ participants from diverse backgrounds could voice their perspectives freely.",
      code: "",
      options: [
        "A. that",
        "B. which",
        "C. in which",
        "D. what"
      ],
      answer: 2,
      explanation: "考查“介词 + 关系代词”引导的定语从句。先行词为抽象地点 `an inclusive environment`，定语从句主谓宾完整（`participants ... could voice their perspectives freely`），缺少地点状语 `in the environment`，故应填 `in which`（等价于 `where`）。"
    },
    {
      id: "icq-41",
      chapter: "Language in Use",
      difficulty: "中等",
      stem: "The exhibition's interactive digital displays perfectly ____ the ancient porcelain artifacts, making the museum visit both vivid and educational.",
      code: "",
      options: [
        "A. compliment",
        "B. complement",
        "C. comply",
        "D. compel"
      ],
      answer: 1,
      explanation: "考查高频形近易混词：`complement` 作动词意为“补充、与……相得益彰”，符合“数字互动展陈与古代瓷器相辅相成”的语境。`compliment` 意为“赞美、恭维”；`comply` 为不及物动词，表“遵从（comply with）”；`compel` 意为“强迫”。"
    },
    {
      id: "icq-42",
      chapter: "Language in Use",
      difficulty: "基础",
      stem: "Mutual respect and equality remain the fundamental ____ guiding China's cultural exchanges with countries around the globe.",
      code: "",
      options: [
        "A. principals",
        "B. particles",
        "C. principles",
        "D. particulars"
      ],
      answer: 2,
      explanation: "考查高频易混词 `principle` 与 `principal`：`principle` 是名词，意为“原则、准则”（fundamental principles 基本原则）；`principal` 作名词指“校长、本金”，作形容词指“主要的”。`particles` 为“微粒”，`particulars` 为“细节”。"
    },
    {
      id: "icq-43",
      chapter: "Language in Use",
      difficulty: "基础",
      stem: "Compared with flying short distances, taking China's high-speed train is widely regarded as a more ____ and environmentally friendly travel option.",
      code: "",
      options: [
        "A. economical",
        "B. economic",
        "C. economy",
        "D. economics"
      ],
      answer: 0,
      explanation: "考查易混形容词：`economical` 意为“省钱的、节俭的、划算的”，与 `environmentally friendly` 并列修饰出行方式最为贴切；`economic` 意为“经济上的、经济学的”（如 economic growth）；`economy`（经济体）与 `economics`（经济学）均为名词。"
    },
    {
      id: "icq-44",
      chapter: "Language in Use",
      difficulty: "中等",
      stem: "Local artisans and digital designers are working together to ____ ancient porcelain-making techniques so that future generations can appreciate this heritage.",
      code: "",
      options: [
        "A. reserve",
        "B. preserve",
        "C. deserve",
        "D. reverse"
      ],
      answer: 1,
      explanation: "考查 `-serve` 高频形近词：`preserve` 意为“保护、保存（文化遗产、传统技艺或食物使之免遭破坏或失传）”。对比记忆：`reserve` 意为“预订、保留（座位/权利/意见）”；`conserve` 侧重“节约、保护（水电能源与自然资源）”；`deserve` 意为“值得”；`reverse` 意为“逆转”。"
    },
    {
      id: "icq-45",
      chapter: "Language in Use",
      difficulty: "中等",
      stem: "After the opening ceremony of the international forum, the delegates returned to their ____ seminar rooms to discuss regional cooperation.",
      code: "",
      options: [
        "A. respectful",
        "B. respectable",
        "C. retrospective",
        "D. respective"
      ],
      answer: 3,
      explanation: "考查 `respect-` 同源高频辨析：`respective` 意为“各自的、分别的”（their respective seminar rooms 各自的研讨室）；`respectful` 意为“恭敬的、有礼貌的”；`respectable` 意为“值得尊敬的、体面的”；`retrospective` 意为“回顾的、追溯的”。"
    },
    {
      id: "icq-46",
      chapter: "Language in Use",
      difficulty: "基础",
      stem: "Many misunderstandings in cross-cultural teamwork ____ unexamined assumptions about politeness, punctuality, and hierarchy.",
      code: "",
      options: [
        "A. stem from",
        "B. turn down",
        "C. put off",
        "D. carry out"
      ],
      answer: 0,
      explanation: "考查大学英语高频动词短语：`stem from` 意为“源于、起因于”，与 `arise from / originate from` 同义，契合“许多误解源于未经审视的预设”。`turn down` 意为“拒绝/调低”，`put off` 意为“推迟”，`carry out` 意为“实施、执行”。"
    },
    {
      id: "icq-47",
      chapter: "《传播中国》双语表达",
      difficulty: "基础",
      stem: "在对外传播中国式现代化实践时，“乡村振兴战略”与“脱贫攻坚战”最规范、权威的官方英文表达组合是（ ）。",
      code: "",
      options: [
        "A. village rebuilding plan / war of killing poverty",
        "B. countryside recovery policy / fight with poorness",
        "C. rural revitalization strategy / battle against poverty",
        "D. agricultural upgrade scheme / conflict over poverty"
      ],
      answer: 2,
      explanation: "“乡村振兴战略”官方规范译法为 `rural revitalization strategy`，“脱贫攻坚战”官方规范译法为 `battle against poverty`（或 `fight against poverty`）。其余选项均属中式直译或用词不当。"
    },
    {
      id: "icq-48",
      chapter: "《传播中国》双语表达",
      difficulty: "基础",
      stem: "在向海外受众介绍京剧、传统制茶技艺、端午习俗等中华文化瑰宝时，“非物质文化遗产”的国际通用规范英文表述是（ ）。",
      code: "",
      options: [
        "A. non-material historical treasure",
        "B. intangible cultural heritage",
        "C. invisible traditional legacy",
        "D. spiritual folk property"
      ],
      answer: 1,
      explanation: "联合国教科文组织（UNESCO）与中国官方外宣对“非物质文化遗产”的统一标准译法为 `intangible cultural heritage`（简称 ICH）。其中 `intangible` 精准对应“无形的、非物质的”。"
    },
    {
      id: "icq-49",
      chapter: "《传播中国》双语表达",
      difficulty: "中等",
      stem: "中国在国际传播中倡导以“文明交流互鉴”超越文明隔阂与文明冲突。其中“文明交流互鉴”最权威地道的英文译法是（ ）。",
      code: "",
      options: [
        "A. cultural replacement and assimilation among nations",
        "B. civilization debate and competition across borders",
        "C. single-way export of traditional civilizations",
        "D. exchanges and mutual learning among civilizations"
      ],
      answer: 3,
      explanation: "“文明交流互鉴”的官方标准英文表述为 `exchanges and mutual learning among civilizations`，准确传递平等对话与双向互学的核心内涵。"
    },
    {
      id: "icq-50",
      chapter: "阅读与批判思维",
      difficulty: "中等",
      stem: "Read the passage below and identify what critical reading strategy it primarily illustrates:\n\"When covering China's overseas infrastructure projects, some Western outlets repeatedly highlight isolated debt controversies while omitting local employment data, power-grid upgrades, and host-country officials' positive assessments. Recognizing what is left unsaid is just as crucial as examining what is headline news.\"",
      code: "",
      options: [
        "A. Identifying selective framing and omission bias in media reporting",
        "B. Accepting headlines as complete and neutral reflections of reality",
        "C. Translating political terminology literally word for word",
        "D. Avoiding all international news sources during cross-cultural research"
      ],
      answer: 0,
      explanation: "文段指出部分西方媒体反复放大孤立争议却刻意略去当地就业、基础设施改善及东道国正面评价，提醒读者“识别未言明的信息（what is left unsaid）与审视头条同等重要”，这正是批判性阅读中识别媒体“选择性框架与省略偏见（selective framing and omission bias）”的核心能力。"
    }
  ],
  essays: [
    {
      id: "ice-1",
      type: "名词解释",
      chapter: "跨文化理论",
      title: "高语境文化与低语境文化（High-context vs Low-context Culture）",
      prompt: "请简述爱德华·霍尔提出的高语境文化与低语境文化的概念、核心沟通特征，并各举代表性国家说明其在日常或商务交际中的差异。",
      keywords: [
        "爱德华·霍尔",
        "高语境/含蓄/面子",
        "低语境/直白/契约",
        "中德美日对比"
      ],
      answer: "1. 概念来源：由美国人类学家爱德华·霍尔（Edward T. Hall）在《超越文化》（1976）中提出，依据信息在沟通中依赖“语境背景”还是“明确言语代码”的程度划分文化类型。\n2. 高语境文化（High-context Culture）：大部分信息隐藏在物理情境、人际关系与共同背景中，字面编码较少。特征是表达含蓄委婉、重视“听话听音”、强调维护面子（face-saving）与团队和谐、先建立信任关系再谈具体事务。代表国家：中国、日本、韩国及阿拉伯国家。\n3. 低语境文化（Low-context Culture）：绝大部分信息通过清晰、直接、显性的语言文字传达。特征是开门见山、就事论事、逻辑线性、高度依赖书面合同与明确规则，直接表达分歧通常不伤私人感情。代表国家：德国、瑞士、美国、北欧国家。\n4. 交际启示：跨文化谈判中，高语境一方应适当提高关键条款的明确度，低语境一方则应学会察言观色、避免因过于生硬而损害对方“面子”。",
      tip: "名词解释标准四步：提出者与著作 → 核心定义对比 → 典型国家举例 → 一句话跨文化实践启示，条理清晰必拿满分。"
    },
    {
      id: "ice-2",
      type: "名词解释",
      chapter: "跨文化理论",
      title: "文化休克与贝里文化适应四策略（Culture Shock & Acculturation Strategies）",
      prompt: "解释“文化休克”（Culture Shock）的含义及其 U 型/W 型曲线演变阶段，并说明约翰·贝里（John Berry）提出的四种文化适应策略。",
      keywords: [
        "奥伯格四阶段",
        "U型/W型曲线",
        "逆向文化休克",
        "整合/同化/分离/边缘化"
      ],
      answer: "1. 文化休克（Culture Shock）：由奥伯格（Kalervo Oberg, 1960）提出，指个体移居或短期进入陌生文化环境后，因熟悉的社交符号、生活常规与心理参照系突然丧失而产生的困惑、焦虑与失调状态。\n2. 四阶段与 U/W 型曲线：文化适应通常呈 U 型曲线，依次经历①蜜月期（新奇兴奋）、②危机/挫折期（文化摩擦与焦虑暴发）、③恢复/调整期（习得规则、心态回升）、④适应期（形成双文化能力）。若个体返回母国时再度遭遇“逆向文化休克”（Reverse Culture Shock）并重新调适，则构成 W 型曲线。\n3. 约翰·贝里（John Berry）文化适应四策略：依据“是否保持母文化认同”与“是否融入东道国社会”两维度，分为：\n   - 整合（Integration，双高）：既保留母文化又积极融入新社会，适应压力最小、效果最佳；\n   - 同化（Assimilation，弃母融新）：放弃母文化认同，全面接受东道国文化；\n   - 分离（Separation，保母拒新）：固守母文化，回避与主流社会互动；\n   - 边缘化（Marginalization，双低）：既失去母文化归属又被新社会排斥，心理压力最大。",
      tip: "答贝里四策略时务必先点明“两个判定维度”，再逐一列出四种组合，并标出“整合最优、边缘化最差”这两个高频得分点！"
    },
    {
      id: "ice-3",
      type: "简答论述",
      chapter: "跨文化理论应用",
      title: "运用霍尔与霍夫斯泰德理论分析中美商务与日常沟通差异",
      prompt: "请综合运用霍尔的高低语境/时间观理论以及霍夫斯泰德的文化维度理论（至少选取三个维度），分析中美在商务合作或校园日常沟通中的典型差异，并提出应对建议。",
      keywords: [
        "高低语境",
        "权力距离 PDI",
        "个人/集体主义 IDV",
        "长期/短期导向 LTO",
        "双向调适建议"
      ],
      answer: "【理论分析框架】\n1. 语境与沟通方式（霍尔）：中国属高语境文化，谈判或日常拒绝往往委婉含蓄（如“我们再研究一下”），先叙情谊再谈细节；美国属低语境文化，推崇开门见山、直抒己见（Yes means yes, No means no），高度依赖详尽的书面协议。\n2. 权力距离（PDI）与课堂/职场层级（霍夫斯泰德）：中国 PDI 较高（80），尊师重道、尊重领导权威，决策多呈自上而下；美国 PDI 较低（40），师生与上下级关系扁平，直呼其名、公开辩论是常态。\n3. 个人主义 vs 集体主义（IDV）：美国 IDV 极高（91），强调个人独立、隐私与自我展示；中国偏集体主义（20），重视团队协作、集体荣誉与长期人际网络。\n4. 时间观与长短期导向（M-Time / LTO）：美国属 M-Time 且 LTO 较低（26），重视严守议程与短期财务绩效；中国 LTO 极高（87），着眼长远战略合作，愿意为稳固长期关系投入前期时间成本。\n\n【跨文化调适建议】\n1. 中方与美方沟通时，在关键截止期、权责分工与合作底线上应更明确直接、善用书面备忘录；\n2. 美方与中方合作时，应理解“面子”与关系建构的价值，避免在公开场合令对方难堪，给予充分协商缓冲空间；\n3. 双方均需培养文化共情与元沟通意识（当察觉误解时，主动澄清各自表达习惯）。",
      tip: "论述题切忌堆砌纯理论！每个维度遵循“理论定义 + 中美具体场景对比 + 落地建议”三段式展开，逻辑分和案例分双丰收。"
    },
    {
      id: "ice-4",
      type: "简答论述",
      chapter: "跨文化传播能力",
      title: "克服民族中心主义与刻板印象，提升跨文化传播能力（ICC）",
      prompt: "民族中心主义（Ethnocentrism）和刻板印象（Stereotypes）如何阻碍跨文化交流？结合自身学习生活，论述当代大学生应如何提升跨文化传播能力（Intercultural Communication Competence, ICC）。",
      keywords: [
        "民族中心主义",
        "刻板印象与偏见",
        "文化相对主义",
        "ICC 三要素（认知/情感/行为）",
        "批判性思维"
      ],
      answer: "【障碍机制分析】\n1. 民族中心主义的危害：以自身文化为唯一优等标尺评判他者，导致傲慢排外与防御心理，使交流双方陷入“我族中心”的误解循环，难以建立平等对话基础。\n2. 刻板印象的危害：将某一群体的局部特征过度泛化为固定标签（忽视个体差异），容易在接收信息时触发“证实偏差”，进而滑向情感上的偏见（Prejudice）与行动上的歧视（Discrimination）。\n\n【提升跨文化传播能力（ICC）的路径——认知、情感、行为三维度】\n1. 认知层面（Knowledge & Mindfulness）：系统学习跨文化传播理论与世界历史文化，同时夯实中华优秀传统文化底蕴；养成批判性阅读（Critical Reading）习惯，警惕媒体单一叙事，把刻板印象转化为可随新证据修正的“开放假设”。\n2. 情感层面（Attitude & Empathy）：摒弃民族中心主义，树立文化相对主义与“和而不同”（harmony without uniformity）理念；提升对文化模糊性的容忍度（tolerance for ambiguity），遇冲突时先暂停评判、尝试换位共情。\n3. 行为层面（Skills & Practice）：锤炼双语表达与非言语敏锐度（如尊重空间距离、眼神与称谓差异）；积极参与国际交流项目、志愿服务或跨文化小组协作，在真实互动中检验并迭代沟通策略。",
      tip: "记住 ICC 经典三维度（认知 Knowledge / 情感 Attitude / 行为 Skills），任何“如何提升跨文化能力”的论述题套用此框架都无懈可击。"
    },
    {
      id: "ice-5",
      type: "简答论述",
      chapter: "全球传播与《传播中国》",
      title: "回应西方媒体框架，突破“文化折扣”讲好 Real China Stories",
      prompt: "结合《传播中国》教材中 Western Media Perspective 与 Real China Stories 的对比设计，运用“议程设置/框架理论”“文化折扣”与“全球本土化”理论，论述新时代中国青年应如何有效对外讲好中国故事。",
      keywords: [
        "西方媒体框架",
        "文化折扣 Cultural Discount",
        "全球本土化 Glocalization",
        "微观个体叙事",
        "人类共同价值"
      ],
      answer: "【传播困境诊断】\n1. 西方媒体框架制约：受“议程设置”与意识形态框架（Framing）影响，部分西方媒体在报道中国创新、生态或法治时常采取选择性聚焦或贴标签手法，造成海外受众对中国的认知滞后与偏见。\n2. 文化折扣效应：若对外传播仅停留在自说自话的宏大口号或直译政治概念，海外受众因缺乏共同语境极易产生理解障碍，导致“文化折扣”（Cultural Discount）居高不下。\n\n【突破路径与青年实践】\n1. 推进“全球本土化”（Glocalization）转译：坚持“中国内核，国际表达”，将“绿水青山”“中国梦”“科教兴国”等中国理念与气候变化、公平发展、技术创新等人类共同关切（shared human values）精准对接，降低文化折扣。\n2. 善用微观个体叙事（Real China Stories）：正如《传播中国》所倡导，以鲜活的人物故事、真实生活细节与权威数据回应西方媒体抽象偏见（如以科研青年、塞罕坝护林人、普通创业者故事呈现立体的创新中国与美丽中国）。\n3. 创新多模态与社交媒介传播：发挥 Z 世代优势，依托短视频、播客、视觉纪实与国际校园互动，用客观、坦诚、具共情力的对话姿态（而非对抗式说教）打破信息茧房，在文明互鉴中让世界听懂中国声音。",
      tip: "这是跨文化国际传播课程最核心的压轴综合题方向：把“理论术语（框架/文化折扣/全球本土化）”与“教材主题（《传播中国》各单元）”自然融合，格局瞬间拉满！"
    },
    {
      id: "ice-6",
      type: "中英翻译",
      chapter: "《传播中国》Unit 1",
      title: "汉译英实战：中国梦与中华民族伟大复兴",
      prompt: "请将下列段落翻译成地道、规范的英文：\n“实现中华民族伟大复兴是近代以来中华民族最伟大的梦想。与强调个人成功的‘美国梦’不同，‘中国梦’把国家富强、民族振兴与人民幸福紧密联系在一起。它不仅是属于中国人民的梦想，也与世界各国人民追求和平与发展的梦想息息相通。”",
      keywords: [
        "the great rejuvenation of the Chinese nation",
        "in contrast to / unlike",
        "national prosperity",
        "closely linked with",
        "peace and development"
      ],
      answer: "【高分参考译文】\nRealizing the great rejuvenation of the Chinese nation is the greatest dream of the Chinese people in modern times. Unlike the \"American Dream\", which focuses largely on individual success, the \"Chinese Dream\" closely integrates national prosperity, national rejuvenation, and the people's well-being. It is not only a dream belonging to the Chinese people, but also one that is closely connected with the aspirations of people around the world for peace and development.\n\n【核心得分短语拆解】\n- 实现中华民族伟大复兴：realize the great rejuvenation of the Chinese nation\n- 近代以来：in modern times\n- 与……不同：Unlike... / In contrast to...\n- 国家富强、民族振兴、人民幸福：national prosperity, national rejuvenation, and the people's well-being\n- 息息相通：be closely connected with / resonate deeply with",
      tip: "第二句巧用非限制性定语从句 `Unlike the \"American Dream\", which focuses largely on...` 处理中文前置长定语，句子立刻高级地道！"
    },
    {
      id: "ice-7",
      type: "中英翻译",
      chapter: "《传播中国》Unit 2 & Unit 5",
      title: "汉译英实战：创新驱动发展与科教兴国",
      prompt: "请将下列段落翻译成地道、规范的英文：\n“近年来，中国深入实施科教兴国战略和创新驱动发展战略，加快实现高水平科技自立自强。从高速铁路、新能源汽车到人工智能，中国正加速从‘中国制造’向‘中国创造’转型，为全球科技创新注入强劲动力。”",
      keywords: [
        "invigorating China through science and education",
        "innovation-driven development strategy",
        "greater self-reliance and strength in science and technology",
        "transform from ... to ...",
        "inject strong momentum into"
      ],
      answer: "【高分参考译文】\nIn recent years, China has vigorously implemented the strategy of invigorating China through science and education as well as the innovation-driven development strategy, accelerating efforts to achieve greater self-reliance and strength in science and technology. From high-speed railways and new energy vehicles to artificial intelligence, China is rapidly transforming from \"Made in China\" to \"Created in China\", injecting strong momentum into global scientific and technological innovation.\n\n【核心得分短语拆解】\n- 科教兴国战略：the strategy of invigorating China through science and education\n- 创新驱动发展战略：the innovation-driven development strategy\n- 高水平科技自立自强：greater self-reliance and strength in science and technology\n- 从“中国制造”向“中国创造”转型：transform from \"Made in China\" to \"Created in China\"\n- 注入强劲动力：inject strong momentum into...",
      tip: "句末两个中文并列动作（“加快实现……”“为全球……注入动力”）降格为现在分词短语 `accelerating...` 和 `injecting...` 作伴随/结果状语，避免中式流水句！"
    },
    {
      id: "ice-8",
      type: "中英翻译",
      chapter: "《传播中国》Unit 3 & Unit 6",
      title: "汉译英实战：生态文明建设与法治保障",
      prompt: "请将下列段落翻译成地道、规范的英文：\n“在‘绿水青山就是金山银山’理念的指引下，中国坚持人与自然和谐共生，坚定走绿色低碳的高质量发展之路。同时，中国不断推进全面依法治国，以严格的法律制度守护生态环境，为建设美丽中国提供坚实保障。”",
      keywords: [
        "Lucid waters and lush mountains are invaluable assets",
        "harmony between humanity and nature",
        "green, low-carbon, and high-quality development",
        "advancing law-based governance in all areas",
        "provide a solid guarantee for"
      ],
      answer: "【高分参考译文】\nGuided by the philosophy that \"lucid waters and lush mountains are invaluable assets\", China upholds harmony between humanity and nature and stays firmly committed to a path of green, low-carbon, and high-quality development. Meanwhile, China continues to advance law-based governance in all areas, safeguarding the ecological environment through rigorous legal institutions and providing a solid guarantee for building a Beautiful China.\n\n【核心得分短语拆解】\n- 在……理念的指引下：Guided by the philosophy/concept that...\n- 绿水青山就是金山银山：Lucid waters and lush mountains are invaluable assets.\n- 人与自然和谐共生：harmony between humanity and nature\n- 绿色低碳的高质量发展：green, low-carbon, and high-quality development\n- 全面依法治国：advancing law-based governance in all areas\n- 提供坚实保障：provide a solid guarantee for...",
      tip: "开头用过去分词短语 `Guided by the philosophy that...` 极其经典，既避免了 `Under the guidance of...` 的冗余介词堆砌，又精准引出同位语从句！"
    },
    {
      id: "ice-9",
      type: "名词解释",
      chapter: "全球传播与媒体理论",
      title: "文化折扣（Cultural Discount）与全球本土化（Glocalization）",
      prompt: "请简述“文化折扣”（Cultural Discount）与“全球本土化”（Glocalization）的概念内涵、代表学者及二者之间的逻辑关联，并结合中国文化产品出海实例加以说明。",
      keywords: [
        "霍斯金斯与米鲁斯",
        "语境隔阂/价值折损",
        "罗伯逊 Glocalization",
        "Think globally, act locally",
        "文化出海实例"
      ],
      answer: "1. 文化折扣（Cultural Discount）：由学者霍斯金斯和米鲁斯（Colin Hoskins & Rolf Mirus, 1988）提出，指根植于某一特定文化的影视剧、文学或视听内容在跨国流通时，由于目标市场受众缺乏相应的语言能力、历史典故、幽默感与价值参照，导致产品吸引力与市场价值发生折损的现象。\n2. 全球本土化（Glocalization）：由社会学家罗兰·罗伯逊（Roland Robertson）推广，将全球化（Globalization）与本土化（Localization）有机融合，主张“全球视野，本土表达”（Think globally, act locally）——既保留核心文化精髓与国际制作标准，又根据当地受众审美与媒介习惯进行适配转译。\n3. 二者关联与实例：“文化折扣”揭示了跨文化传播的客观障碍，而“全球本土化”则是化解文化折扣的核心策略。例如，中国国产游戏《黑神话：悟空》、科幻片《流浪地球》及非遗短视频创作者通过顶尖视听语言与亲情、勇气、匠心等人类共通情感包装中华文化内核，并辅以多语种在地化译制，显著降低了文化折扣，实现了高质量跨文化“破圈”。",
      tip: "把两个成对术语放在一起答时，一定要单独写出第 3 点“二者的因果/对策逻辑关联”，阅卷老师一眼就能看到你的理论整合能力！"
    },
    {
      id: "ice-10",
      type: "简答论述",
      chapter: "跨文化理论应用",
      title: "结合面子协商理论与时间观分析跨文化团队冲突及化解策略",
      prompt: "请综合运用丁允珠的面子协商理论（Face-Negotiation Theory）与爱德华·霍尔的单/多向时间观（M-Time vs P-Time），分析跨国项目团队在协作中常见的两类典型冲突，并提出具有操作性的化解策略。",
      keywords: [
        "丁允珠面子协商",
        "Self-face vs Other/Mutual-face",
        "M-Time vs P-Time",
        "冲突风格差异",
        "团队制度与元沟通"
      ],
      answer: "【常见冲突机制剖析】\n1. “面子”与冲突风格碰撞（丁允珠面子协商理论）：\n   - 来自个人主义、低语境文化的成员（如欧美团队成员）更关注自我面子（Self-face），主张坦率直白、当面质疑与高效辩论（Dominating/Direct style）；\n   - 来自集体主义、高语境文化的成员（如东亚成员）更注重维护他人面子（Other-face）与相互面子（Mutual-face），倾向回避正面交锋（Avoiding/Obliging style）。\n   - 典型冲突：低语境成员在公开评审会上直接否定方案，导致高语境成员倍感受辱并退出积极讨论；反之，高语境成员的委婉保留易被低语境同事误判为“默认同意”或“缺乏主见”。\n2. 日程排期与关系优先的冲突（霍尔 M-Time vs P-Time）：\n   - 单向时间观（M-Time）成员将截止日期、会议准时和单一议程视为契约底线；\n   - 多向时间观（P-Time）成员习惯多线程协作，并认为临时响应重要客户或维系人际信任比机械守时更重要。\n   - 典型冲突：M-Time 成员指责 P-Time 同事“缺乏职业纪律、频繁打断进度”，而 P-Time 成员认为 M-Time 同事“刻板冷漠、不通人情”。\n\n【跨文化团队化解策略】\n1. 建立“团队沟通宪章”（Team Charter）：项目启动前共同明确会议纪律、截止日期刚性程度（区分硬性 Deadline 与弹性缓冲期）以及反馈方式（如“公开赞扬、私下提建设性意见”或采用匿名书面评审）。\n2. 推行“元沟通”（Metacommunication）与共识确认：当意见含蓄或分歧显现时，善用温和澄清话术（如“为了确保我们理解一致，我复述一下关键要点……”），把高语境潜台词安全转化为可执行纪要。\n3. 培养文化共情与角色轮值：开展跨文化敏感度培训，引导成员识别自身行为背后的文化默认设置，善用兼具双文化背景的协调人（Cultural Bridge）居中斡旋。",
      tip: "案例论述高分秘诀：先用“理论维度 → 双方心理预期 → 典型误解场景”剖析病因，再用“制度设计 + 话术技巧 + 文化桥梁”开出落地药方！"
    },
    {
      id: "ice-11",
      type: "中英翻译",
      chapter: "《传播中国》Unit 5 & Unit 6",
      title: "汉译英实战：法治中国建设与科教兴国战略协同推进",
      prompt: "请将下列段落翻译成地道、规范的英文：\n“建设社会主义现代化国家，既离不开科教兴国战略的强劲支撑，也离不开全面依法治国的坚实保障。一方面，中国持续加大基础研究投入，着力培养高素质创新人才；另一方面，中国不断完善中国特色社会主义法治体系，维护司法公正，为科技创新与社会高质量发展营造公平透明的法治环境。”",
      keywords: [
        "invigorating China through science and education",
        "advancing law-based governance in all areas",
        "basic research",
        "judicial fairness",
        "fair and transparent legal environment"
      ],
      answer: "【高分参考译文】\nBuilding a modern socialist country relies both on the strong support of the strategy of invigorating China through science and education and on the solid guarantee of advancing law-based governance in all areas. On the one hand, China has continuously increased investment in basic research and striven to cultivate high-caliber innovative talent. On the other hand, China keeps refining the system of socialist rule of law with Chinese characteristics and upholding judicial fairness, creating a fair and transparent legal environment for scientific and technological innovation as well as high-quality social development.\n\n【核心得分短语拆解】\n- 建设社会主义现代化国家：building a modern socialist country\n- 既离不开……也离不开……：rely both on ... and on ...（将双重否定转为流畅肯定结构）\n- 科教兴国战略：the strategy of invigorating China through science and education\n- 全面依法治国：advancing law-based governance in all areas\n- 加大基础研究投入：increase investment in basic research\n- 培养高素质创新人才：cultivate high-caliber innovative talent（注意 talent 表人才统称常用不可数）\n- 中国特色社会主义法治体系：the system of socialist rule of law with Chinese characteristics\n- 维护司法公正：uphold judicial fairness\n- 营造公平透明的法治环境：create/foster a fair and transparent legal environment",
      tip: "汉语“既离不开A，也离不开B”千万别直译成 `cannot leave A and cannot leave B`！转译为 `relies both on A and on B` 或 `requires both A and B` 立刻地道专业！"
    },
    {
      id: "ice-12",
      type: "中英翻译",
      chapter: "传统文化与文明互鉴",
      title: "汉译英实战：中国传统文化出海、非遗数字化与文明互鉴",
      prompt: "请将下列段落翻译成地道、规范的英文：\n“秉持‘和而不同’的理念，中国积极推动文明交流互鉴。近年来，借助短视频、虚拟现实等数字技术，越来越多中国非物质文化遗产走向世界，大幅降低了跨文化传播中的‘文化折扣’。当代青年应当在坚定文化自信的同时，用国际受众听得懂的语言讲好中国故事。”",
      keywords: [
        "harmony without uniformity",
        "exchanges and mutual learning among civilizations",
        "intangible cultural heritage",
        "cultural discount",
        "cultural confidence / tell China's stories well"
      ],
      answer: "【高分参考译文】\nUpholding the philosophy of \"harmony without uniformity\", China actively promotes exchanges and mutual learning among civilizations. In recent years, empowered by digital technologies such as short videos and virtual reality, a growing number of Chinese intangible cultural heritage items have reached global audiences, significantly reducing the \"cultural discount\" in cross-cultural communication. While strengthening cultural confidence, contemporary youth should tell China's stories well in a language that international audiences can easily understand and resonate with.\n\n【核心得分短语拆解】\n- 秉持“和而不同”的理念：Upholding the philosophy of \"harmony without uniformity\"\n- 推动文明交流互鉴：promote exchanges and mutual learning among civilizations\n- 借助数字技术：empowered by / leveraging digital technologies\n- 非物质文化遗产：intangible cultural heritage\n- 降低“文化折扣”：reduce the \"cultural discount\"\n- 坚定文化自信：strengthen / stay firm in cultural confidence\n- 用国际受众听得懂的语言讲好中国故事：tell China's stories well in a language that international audiences can easily understand and resonate with",
      tip: "句中两处分词短语 `Upholding...`、`empowered by...` 和结果状语 `significantly reducing...` 极大提升了句子层次感；结尾加上 `and resonate with`（产生共鸣）是外宣写作与翻译的高分点睛之笔！"
    }
  ]
};
