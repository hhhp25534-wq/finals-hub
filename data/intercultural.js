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
    /* ================= Unit 1: Culture & Communication (8) ================= */
    {
      id: "icq-1",
      chapter: "Unit 1: Culture & Communication",
      difficulty: "基础",
      stem: "According to Edward T. Hall's Cultural Iceberg Model, which of the following elements belongs to the large, hidden 'deep culture' beneath the waterline rather than visible surface culture?",
      code: "",
      options: [
        "A. Traditional festival costumes, regional cuisines, and folk dances",
        "B. Core value systems, concepts of justice, and unspoken norms of modesty",
        "C. Architectural landmarks, musical instruments, and holiday decorations",
        "D. National flags, popular pop songs, and greeting vocabulary"
      ],
      answer: 1,
      explanation: "爱德华·霍尔（Edward T. Hall）的文化冰山模型（Cultural Iceberg Model）指出：水面之上可见的表层文化（surface culture）仅占很小一部分，包括服饰、饮食、节庆与建筑（A/C/D）；水面之下庞大且隐蔽的深层文化（deep culture）涵盖核心价值观、公平观、谦逊规范与时空观（B），才是引发跨文化误解的根源。"
    },
    {
      id: "icq-2",
      chapter: "Unit 1: Culture & Communication",
      difficulty: "基础",
      stem: "Which of the following statements accurately reflects a fundamental characteristic of culture in intercultural communication studies?",
      code: "",
      options: [
        "A. Culture is biologically inherited through human genes at birth.",
        "B. Culture remains permanently fixed once a nation's history is established.",
        "C. Culture is purely an individual habit rather than a collectively shared pattern.",
        "D. Culture is learned through socialization and interaction rather than genetically innate."
      ],
      answer: 3,
      explanation: "文化的五大基本特征包括习得性（learned）、共享性（shared）、符号性（symbolic）、动态性（dynamic）与系统整合性（integrated）。文化并非由基因遗传（A错），也不是僵化不变（B错）或纯粹个人习惯（C错），而是通过社会化与互动后天习得的（D正确）。"
    },
    {
      id: "icq-3",
      chapter: "Unit 1: Culture & Communication",
      difficulty: "基础",
      stem: "In the basic communication process model, what term refers to the sender's activity of translating internal thoughts and intentions into verbal or nonverbal symbols?",
      code: "",
      options: [
        "A. Encoding",
        "B. Decoding",
        "C. Channeling",
        "D. Feedback"
      ],
      answer: 0,
      explanation: "在传播过程基本要素（Elements of Communication）中，编码（Encoding）指发送者将内在想法与意图转化为言语或非言语符号的过程（A）；解码（Decoding）是接收者理解符号的过程（B）；渠道（Channel）是信息媒介（C）；反馈（Feedback）是接收者的回应（D）。"
    },
    {
      id: "icq-4",
      chapter: "Unit 1: Culture & Communication",
      difficulty: "中等",
      stem: "During a quiet video conference with clear audio, an overseas client misunderstands a speaker's local idiom and reacts defensively. Which type of communication noise best accounts for this breakdown?",
      code: "",
      options: [
        "A. Physical noise caused by environmental interference",
        "B. Physiological noise resulting from hearing fatigue",
        "C. Semantic and cultural noise stemming from differing symbolic meanings",
        "D. Mechanical noise produced by network bandwidth limits"
      ],
      answer: 2,
      explanation: "视频音频清晰且环境安静，排除了物理噪音（Physical noise）、机械故障（Mechanical）和生理疲劳（Physiological）。因方言习语或文化内涵理解错位导致的沟通受阻属于语义/文化噪音（Semantic and cultural noise）。"
    },
    {
      id: "icq-5",
      chapter: "Unit 1: Culture & Communication",
      difficulty: "中等",
      stem: "The rapid adoption of digital red envelopes during Lunar New Year alongside traditional family reunions best illustrates which characteristic of culture?",
      code: "",
      options: [
        "A. Culture is biologically predetermined and resistant to external influence.",
        "B. Culture is dynamic and continuously evolves through innovation and social change.",
        "C. Culture is strictly confined to ancient rituals that cannot coexist with technology.",
        "D. Culture is completely uniform across every generation within a society."
      ],
      answer: 1,
      explanation: "春节发电子红包与传统团圆饭并存，生动体现了文化的动态性（Dynamic nature of culture）——文化并非静止的博物馆标本，而是在技术创新与社会变迁中不断吸纳新形式、演变发展的活态系统。"
    },
    {
      id: "icq-6",
      chapter: "Unit 1: Culture & Communication",
      difficulty: "中等",
      stem: "Why do communication scholars describe culture as fundamentally 'symbolic'?",
      code: "",
      options: [
        "A. Communities attach shared, arbitrary meanings to words, gestures, and rituals to store and transmit culture.",
        "B. Every gesture and word naturally carries the exact same universal meaning in all societies.",
        "C. Symbols exist exclusively in written literature rather than in everyday speech or dress.",
        "D. Cultural symbols can never be learned by outsiders through intercultural education."
      ],
      answer: 0,
      explanation: "文化的符号性（Symbolic）指人类群体赋予语言、手势、礼仪等符号约定俗成（arbitrary）的共享意义，从而实现文化经验的跨代传承与群体交流。正因符号意义具有约定俗成性，同一手势或颜色在不同文化中含义可能迥异（B错）。"
    },
    {
      id: "icq-7",
      chapter: "Unit 1: Culture & Communication",
      difficulty: "难题",
      stem: "How does the inclusion of 'feedback' fundamentally transform a model of intercultural communication?",
      code: "",
      options: [
        "A. It eliminates all cultural differences between the sender and the receiver.",
        "B. It guarantees that the receiver will always agree with the sender's viewpoint.",
        "C. It restricts communication strictly to formal written documents and contracts.",
        "D. It turns communication from a one-way linear transmission into a reciprocal process of meaning negotiation."
      ],
      answer: 3,
      explanation: "反馈（Feedback）是双向互动/交易传播模型（Interactive / Transactional Model）的核心：它使传播从单向线性灌输（linear transmission）转变为发送者与接收者持续校准、协商意义（meaning negotiation）的双向循环过程，但不能保证完全消除差异或必然达成一致。"
    },
    {
      id: "icq-8",
      chapter: "Unit 1: Culture & Communication",
      difficulty: "难题",
      stem: "How do intercultural scholars distinguish between 'enculturation' and 'acculturation'?",
      code: "",
      options: [
        "A. Enculturation applies only to business leaders, whereas acculturation applies only to tourists.",
        "B. Enculturation involves rejecting one's mother tongue, whereas acculturation preserves it.",
        "C. Enculturation is the process of learning one's native culture from childhood, whereas acculturation is adapting to a new culture through sustained contact.",
        "D. Enculturation and acculturation are exact synonyms referring to classroom foreign language testing."
      ],
      answer: 2,
      explanation: "濡化/文化习得（Enculturation）指个体从小习得并内化本民族母文化（native culture）的过程；而涵化/文化适应（Acculturation）指个体在持续跨文化接触中学习并适应第二文化/东道国文化（host culture）的过程。"
    },

    /* ================= Unit 2: Hall's Context & Time (8) ================= */
    {
      id: "icq-9",
      chapter: "Unit 2: Hall's Context & Time",
      difficulty: "基础",
      stem: "In Edward T. Hall's framework from 'Beyond Culture' (1976), which communication pattern best characterizes a high-context culture?",
      code: "",
      options: [
        "A. Most meaning resides in shared relationships, physical context, and subtle nonverbal cues, favoring indirect expression and face-saving.",
        "B. Virtually all information is spelled out explicitly in literal verbal statements with minimal reliance on background knowledge.",
        "C. Openly contradicting a senior colleague in a public meeting is routinely praised as efficient honesty.",
        "D. Germany, Switzerland, and Scandinavian countries represent the world's most prototypical high-context societies."
      ],
      answer: 0,
      explanation: "爱德华·霍尔在《超越文化》（Beyond Culture）中提出：高语境文化（High-context Culture，如中国、日本、韩国、阿拉伯国家）大部分信息潜藏于语境、人际关系与非言语线索中，风格含蓄委婉并重视维护面子（A正确）；B、C、D 均描述低语境文化特征。"
    },
    {
      id: "icq-10",
      chapter: "Unit 2: Hall's Context & Time",
      difficulty: "基础",
      stem: "Which group of countries is classically placed near the low-context end of Edward T. Hall's context continuum?",
      code: "",
      options: [
        "A. Japan, South Korea, and China",
        "B. Saudi Arabia, Egypt, and Thailand",
        "C. Germany, Switzerland, and the United States",
        "D. Mexico, Brazil, and Vietnam"
      ],
      answer: 2,
      explanation: "霍尔高低语境连续谱（Context Continuum）的典型定位：德国、瑞士、北欧与美国居低语境端（重字面明确、书面契约与线性逻辑）；中、日、韩及阿拉伯国家居高语境端。"
    },
    {
      id: "icq-11",
      chapter: "Unit 2: Hall's Context & Time",
      difficulty: "基础",
      stem: "In 'The Dance of Life', how does Edward T. Hall describe a monochronic (M-time) orientation?",
      code: "",
      options: [
        "A. Viewing time as circular and infinitely flexible, prioritizing personal visitors over fixed deadlines",
        "B. Handling multiple conversations and unrelated errands simultaneously as a sign of warmth",
        "C. Treating schedules merely as rough suggestions that should yield whenever relationships require attention",
        "D. Treating time as linear and compartmentalized, focusing on one scheduled task at a time and valuing strict punctuality"
      ],
      answer: 3,
      explanation: "单向时间观（Monochronic Time / M-time）将时间视作线性、可切割的稀缺资源（Time is money），强调一次只做一件事、严守预约与准时（punctuality），日程优先于临时寒暄。A、B、C 均属多向时间观（P-time）。"
    },
    {
      id: "icq-12",
      chapter: "Unit 2: Hall's Context & Time",
      difficulty: "中等",
      stem: "In a polychronic (P-time) business setting, why might a manager pause an ongoing appointment to greet an unexpected long-term client?",
      code: "",
      options: [
        "A. Because polychronic cultures reject all forms of commercial contracts and planning",
        "B. Because maintaining interpersonal relationships and human connection takes precedence over rigid schedule adherence",
        "C. Because polychronic cultures deliberately attempt to insult foreign visitors",
        "D. Because polychronic managers are incapable of reading clocks or calendars"
      ],
      answer: 1,
      explanation: "多向时间观（Polychronic Time / P-time）常见于拉美、中东、地中海及部分亚洲文化，认为时间是弹性流动的，多任务并行很自然，且维系人际关系（interpersonal relationships）高于机械遵守时刻表。"
    },
    {
      id: "icq-13",
      chapter: "Unit 2: Hall's Context & Time",
      difficulty: "中等",
      stem: "A Swiss project director insists on sticking strictly to a minute-by-minute agenda, whereas a Latin American partner repeatedly takes phone calls and extends coffee breaks to build rapport. Which theoretical tension best explains their mutual frustration?",
      code: "",
      options: [
        "A. Linguistic determinism versus linguistic relativity",
        "B. Intimate space versus public space in proxemics",
        "C. Monochronic (M-time) versus polychronic (P-time) orientations",
        "D. Reverse culture shock versus cultural assimilation"
      ],
      answer: 2,
      explanation: "瑞士属典型单向时间观（M-time，重线性议程与准时），拉美偏向多向时间观（P-time，重多任务并行与关系建立）。双方因时间观差异产生摩擦，正是 M-time 与 P-time 的经典冲突案例。"
    },
    {
      id: "icq-14",
      chapter: "Unit 2: Hall's Context & Time",
      difficulty: "中等",
      stem: "According to Hall's proxemics zones in 'The Hidden Dimension' (based on North American norms), which spatial zone is typically maintained during formal business negotiations or conversations with unfamiliar acquaintances?",
      code: "",
      options: [
        "A. Social distance (approximately 1.2 to 3.6 meters)",
        "B. Intimate distance (approximately 0 to 0.45 meters)",
        "C. Personal distance (approximately 0.45 to 1.2 meters)",
        "D. Public distance (more than 3.6 meters)"
      ],
      answer: 0,
      explanation: "霍尔在《隐蔽的维度》（The Hidden Dimension）中划分的北美空间距离学（Proxemics）四区：亲密距离（Intimate, 0–0.45m）、个人距离（Personal, 0.45–1.2m，朋友熟人）、社交距离（Social, 1.2–3.6m，商务谈判与陌生人往来）、公共距离（Public, >3.6m，公开演讲）。"
    },
    {
      id: "icq-15",
      chapter: "Unit 2: Hall's Context & Time",
      difficulty: "难题",
      stem: "At an international reception, a diplomat from a high-contact culture steps closer to reach a comfortable personal distance, while a North American colleague repeatedly steps backward to preserve a wider 'personal bubble'. What phenomenon does this illustrate?",
      code: "",
      options: [
        "A. Universal biological uniformity in spatial boundaries across all human societies",
        "B. Cross-cultural variation in proxemic norms, often called the 'conversational tango'",
        "C. Deliberate spatial hostility intended to end diplomatic relations",
        "D. The complete irrelevance of nonverbal space in professional encounters"
      ],
      answer: 1,
      explanation: "不同文化对“个人气泡”（personal bubble / 个人距离 0.45–1.2m）的舒适阈值差异明显。高接触文化（如拉美、中东）交谈距离更近，低接触文化（如北美、北欧）需要更大空间，双方一进一退形成经典的跨文化“对话探戈”（conversational tango）。"
    },
    {
      id: "icq-16",
      chapter: "Unit 2: Hall's Context & Time",
      difficulty: "难题",
      stem: "When a high-context partner replies 'We will need to study your proposal very carefully' instead of saying 'No', why does a low-context negotiator often misinterpret this remark?",
      code: "",
      options: [
        "A. Low-context speakers never use polite modal verbs in business English.",
        "B. High-context speakers always mean 'yes' whenever they use future tense.",
        "C. Low-context negotiators rely exclusively on silence rather than spoken words.",
        "D. Low-context communicators take literal verbal statements at face value and miss the indirect, face-saving refusal implied by context."
      ],
      answer: 3,
      explanation: "高语境沟通为照顾面子与和谐，常以“需要再仔细研究”委婉拒绝（indirect refusal）；而低语境沟通者习惯按字面意思（face value）解读话语，极易误判为对方正在积极推进合作。"
    },

    /* ================= Unit 3: Hofstede's 6 Dimensions (8) ================= */
    {
      id: "icq-17",
      chapter: "Unit 3: Hofstede's 6 Dimensions",
      difficulty: "基础",
      stem: "In Geert Hofstede's cultural dimensions model, what does the Power Distance Index (PDI) specifically measure?",
      code: "",
      options: [
        "A. The total economic output and technological capacity of a country",
        "B. The physical distance individuals prefer to maintain during casual chats",
        "C. The extent to which less powerful members of a society expect and accept that power is distributed unequally",
        "D. The percentage of citizens who prefer working independently rather than in teams"
      ],
      answer: 2,
      explanation: "霍夫斯泰德权力距离指数（PDI: Power Distance Index）衡量的正是社会中权力较弱的成员对“权力分配不平等”的预期与接受程度。高 PDI（如中国 80）重视层级与权威，低 PDI（如瑞典 31、美国 40）倡导扁平平等。"
    },
    {
      id: "icq-18",
      chapter: "Unit 3: Hofstede's 6 Dimensions",
      difficulty: "基础",
      stem: "Compared with the United States in Hofstede's classic country scores, how is Chinese culture typically positioned on Power Distance (PDI) and Individualism (IDV)?",
      code: "",
      options: [
        "A. Higher Power Distance and lower Individualism (stronger collectivism)",
        "B. Lower Power Distance and higher Individualism",
        "C. Lower Power Distance and lower Individualism",
        "D. Higher Power Distance and higher Individualism"
      ],
      answer: 0,
      explanation: "霍夫斯泰德经典数据对照：中国 PDI=80（高权力距离）、IDV=20（低个人主义/强集体主义）；美国 PDI=40（低权力距离）、IDV=91（极高个人主义）。"
    },
    {
      id: "icq-19",
      chapter: "Unit 3: Hofstede's 6 Dimensions",
      difficulty: "基础",
      stem: "In Hofstede's classic dataset, Sweden scores remarkably low (5) on the Masculinity vs. Femininity (MAS) dimension, whereas Japan scores extremely high (95). What core values define a low-MAS ('feminine') society like Sweden?",
      code: "",
      options: [
        "A. Intense workplace rivalry, heroic individual achievement, and 'living to work'",
        "B. Consensus-building, work-life balance, modesty, and caring for the quality of life of all members",
        "C. Strict centralized hierarchy and unquestioning obedience to senior leaders",
        "D. Heavy reliance on short-term quarterly profits over environmental welfare"
      ],
      answer: 1,
      explanation: "低 MAS 即女性化文化（Feminine Culture，代表：瑞典、挪威、荷兰），崇尚协作共识、生活品质、照料弱者与“为生活而工作”；高 MAS（如日本 95、美国 62）则崇尚竞争、物质成功与“为工作而活”。"
    },
    {
      id: "icq-20",
      chapter: "Unit 3: Hofstede's 6 Dimensions",
      difficulty: "中等",
      stem: "Which Hofstede dimension reflects the degree to which members of a culture feel uncomfortable with unstructured, ambiguous situations and rely on strict codes, rules, and formal procedures?",
      code: "",
      options: [
        "A. Individualism vs. Collectivism (IDV)",
        "B. Indulgence vs. Restraint (IVR)",
        "C. Long-Term vs. Short-Term Orientation (LTO)",
        "D. Uncertainty Avoidance Index (UAI)"
      ],
      answer: 3,
      explanation: "不确定性规避指数（UAI: Uncertainty Avoidance Index）衡量社会面对未知与模糊情境的焦虑程度及对严格规章制度的依赖度。日本（92）、德国（65）UAI 较高，中国（30）、瑞典（29）UAI 偏低。"
    },
    {
      id: "icq-21",
      chapter: "Unit 3: Hofstede's 6 Dimensions",
      difficulty: "中等",
      stem: "Which of Hofstede's six dimensions originated from Michael Bond's cross-cultural research on 'Confucian Dynamism', highlighting thrift, perseverance, and long-range planning?",
      code: "",
      options: [
        "A. Long-Term vs. Short-Term Orientation (LTO)",
        "B. Power Distance Index (PDI)",
        "C. Uncertainty Avoidance Index (UAI)",
        "D. Masculinity vs. Femininity (MAS)"
      ],
      answer: 0,
      explanation: "第五维度长期导向 vs 短期导向（LTO）源于彭迈克（Michael Bond）在东亚提出的“儒家动力”（Confucian Dynamism），强调节俭、坚毅、教育投资与长远规划，中（87）、日（88）、韩均高分，美国（26）偏短期导向。"
    },
    {
      id: "icq-22",
      chapter: "Unit 3: Hofstede's 6 Dimensions",
      difficulty: "中等",
      stem: "Hofstede's sixth dimension, Indulgence vs. Restraint (IVR), contrasts societies that allow relatively free gratification of basic human desires to enjoy life with societies that:",
      code: "",
      options: [
        "A. Abolish all written laws in favor of informal verbal agreements",
        "B. Score identically to Western Europe on every other cultural index",
        "C. Prohibit long-term financial savings and intergenerational education",
        "D. Regulate personal gratification through stricter social norms, self-discipline, and duty"
      ],
      answer: 3,
      explanation: "第六维度纵容 vs 克制（IVR: Indulgence vs. Restraint）对比两类社会：高 IVR（纵容型，如瑞典、美国、墨西哥）鼓励自由享乐与情绪释放；低 IVR（克制型，如中国 24、东欧）强调以社会规范约束个人欲望、重视自律与责任。"
    },
    {
      id: "icq-23",
      chapter: "Unit 3: Hofstede's 6 Dimensions",
      difficulty: "难题",
      stem: "In a university seminar, undergraduates routinely address their senior professor by first name, interrupt lectures to debate theoretical claims, and evaluate projects based solely on individual grades. Which combination of Hofstede dimensions best accounts for this classroom norm?",
      code: "",
      options: [
        "A. High Power Distance and Low Individualism",
        "B. High Uncertainty Avoidance and High Restraint",
        "C. Low Power Distance and High Individualism",
        "D. High Power Distance and High Masculinity"
      ],
      answer: 2,
      explanation: "直呼教授其名、随时打断辩论体现扁平平等的师生关系，对应低权力距离（Low PDI）；以个人成绩为核心考核、凸显个体独立发言对应高个人主义（High IDV）。"
    },
    {
      id: "icq-24",
      chapter: "Unit 3: Hofstede's 6 Dimensions",
      difficulty: "难题",
      stem: "In Hofstede's framework, why is China's relatively low Uncertainty Avoidance score (30) frequently misinterpreted by beginners?",
      code: "",
      options: [
        "A. Because a low UAI score proves that a society lacks any legal system or educational standards.",
        "B. Because low UAI does not mean chaos or recklessness; rather, it reflects high tolerance for ambiguity and pragmatic flexibility in adapting to changing circumstances.",
        "C. Because Uncertainty Avoidance is completely identical to financial risk aversion in stock markets.",
        "D. Because high-UAI cultures such as Japan never follow rules or detailed operational manuals."
      ],
      answer: 1,
      explanation: "高频易错辨析：霍夫斯泰德明确指出“不确定性规避（UAI）≠ 风险规避（Risk Avoidance）”，且低 UAI 绝不等于混乱无序（A错），而是体现对模糊性的较高容忍度与务实应变能力（如“摸着石头过河”的实用哲学）。"
    },

    /* ================= Unit 4: Value Orientations (8) ================= */
    {
      id: "icq-25",
      chapter: "Unit 4: Value Orientations",
      difficulty: "基础",
      stem: "Within Kluckhohn and Strodtbeck's Human-Nature value orientation, which perspective aligns most closely with the traditional Chinese philosophical ideal of unity between humanity and nature?",
      code: "",
      options: [
        "A. Mastery over nature through technological domination",
        "B. Total subjugation to an uncontrollable natural fate",
        "C. Complete detachment of human ethics from the natural world",
        "D. Harmony with nature, seeking ecological balance and coexistence"
      ],
      answer: 3,
      explanation: "克拉克洪与斯特罗特贝克（Kluckhohn & Strodtbeck）在“人与自然关系”维度提出三种取向：顺从自然（Subjugation）、与自然和谐共生（Harmony）、征服主宰自然（Mastery）。中华传统“天人合一”思想典型对应与自然和谐共生（Harmony with nature）。"
    },
    {
      id: "icq-26",
      chapter: "Unit 4: Value Orientations",
      difficulty: "基础",
      stem: "In Kluckhohn and Strodtbeck's Activity orientation, a culture that judges human worth primarily through measurable external achievements, productivity, and 'getting things done' exemplifies which mode?",
      code: "",
      options: [
        "A. The Being orientation",
        "B. The Doing orientation",
        "C. The Being-in-becoming orientation",
        "D. The Collateral orientation"
      ],
      answer: 1,
      explanation: "活动取向（Activity Orientation）分三种：①存在取向（Being，注重当下生命体验与本真）；②成长修养取向（Being-in-becoming，注重内在精神修为与自我完善）；③行动成就取向（Doing，重效率、实绩与外在成就，典型如主流美国文化）。"
    },
    {
      id: "icq-27",
      chapter: "Unit 4: Value Orientations",
      difficulty: "基础",
      stem: "Kluckhohn and Strodtbeck classify societies' Relational orientations into three forms. Which form emphasizes group consensus, mutual interdependence, and the welfare of the extended family or peer group?",
      code: "",
      options: [
        "A. Individualistic orientation",
        "B. Lineal (hierarchical ancestral) orientation",
        "C. Collateral orientation",
        "D. Universalistic orientation"
      ],
      answer: 2,
      explanation: "人际关系取向（Relational Orientation）分为：①直系等级型（Lineal，重纵向辈分权威与血脉传承）；②旁系群体型（Collateral，重横向大家庭/群体共识与互助，C正确）；③个人独立型（Individualistic，重个体自主选择）。"
    },
    {
      id: "icq-28",
      chapter: "Unit 4: Value Orientations",
      difficulty: "中等",
      stem: "Which two of Kluckhohn and Strodtbeck's five universal human questions address (1) whether people are innately good, evil, or mixed, and (2) whether society focuses primarily on tradition, the immediate moment, or long-range progress?",
      code: "",
      options: [
        "A. Human Nature orientation and Time orientation",
        "B. Activity orientation and Proxemic orientation",
        "C. Relational orientation and Indulgence orientation",
        "D. Context orientation and Face orientation"
      ],
      answer: 0,
      explanation: "克拉克洪与斯特罗特贝克五大价值取向对应人类五大基本问题：①人性观（Human Nature：善/恶/善恶混合，且是否可变）；②人与自然关系；③时间取向（Time：重过去传统/重当下/重未来规划）；④活动取向；⑤人际关系取向。"
    },
    {
      id: "icq-29",
      chapter: "Unit 4: Value Orientations",
      difficulty: "中等",
      stem: "In Fons Trompenaars' classic 'speeding friend' dilemma, you are the sole passenger when your close friend exceeds the speed limit and hits a pedestrian. According to Trompenaars, how does a Universalist culture typically differ from a Particularist culture?",
      code: "",
      options: [
        "A. Universalists prioritize protecting close friends over legal testimony, whereas Particularists strictly enforce written laws.",
        "B. Universalists express intense emotions openly in court, whereas Particularists hide all personal feelings.",
        "C. Universalists assign legal credibility based on family lineage, whereas Particularists ignore all contracts.",
        "D. Universalists insist that abstract laws and rules apply equally to everyone, whereas Particularists weigh situational circumstances and relational loyalty more heavily."
      ],
      answer: 3,
      explanation: "特龙佩纳斯（Trompenaars）的普遍主义 vs 特殊主义（Universalism vs. Particularism）：普遍主义（美、德、瑞士）强调“规则与法律对所有人一视同仁”；特殊主义（中、韩、拉美）则更看重具体情境与亲友关系义务。"
    },
    {
      id: "icq-30",
      chapter: "Unit 4: Value Orientations",
      difficulty: "中等",
      stem: "Under Trompenaars' Specific vs. Diffuse dimension, why might a manager from a Specific culture be puzzled when a colleague from a Diffuse culture takes blunt criticism of a work report personally?",
      code: "",
      options: [
        "A. Diffuse cultures refuse to participate in any workplace collaboration.",
        "B. Specific cultures sharply separate professional tasks from personal identity, whereas Diffuse cultures view work roles and personal selfhood as closely intertwined.",
        "C. Specific cultures never give negative feedback to junior employees.",
        "D. Diffuse cultures strictly forbid colleagues from socializing after business hours."
      ],
      answer: 1,
      explanation: "具体型 vs 弥散型（Specific vs. Diffuse）：具体型文化（如美国、德国）把工作角色与私人领域清晰切割（公事公办、对事不对人）；弥散型文化（如中国、日本、西班牙）将工作与个人整体关系融为一体，否定方案易被感知为否定个人。"
    },
    {
      id: "icq-31",
      chapter: "Unit 4: Value Orientations",
      difficulty: "难题",
      stem: "During a tense international negotiation, delegates from Country X remain calm, poker-faced, and soft-spoken, while delegates from Country Y speak passionately with vivid gestures and visible excitement. In Trompenaars' framework, this contrast illustrates:",
      code: "",
      options: [
        "A. Neutral versus Affective (Emotional) cultures",
        "B. Achievement versus Ascription cultures",
        "C. Universalism versus Particularism",
        "D. Past-oriented versus Future-oriented cultures"
      ],
      answer: 0,
      explanation: "中性型 vs 情绪化/情感外露型（Neutral vs. Affective）：中性型文化（如日本、英国、瑞典）主张在公共与商务场合克制情绪、沉着理性；情感外露型文化（如意大利、西班牙、巴西）视热情外露为真诚与投入。"
    },
    {
      id: "icq-32",
      chapter: "Unit 4: Value Orientations",
      difficulty: "难题",
      stem: "A multinational firm sends a brilliant 27-year-old engineer to lead talks with a traditional foreign ministry where senior directors expect to negotiate with older, high-ranking executives. Which Trompenaars dimension best diagnoses this friction?",
      code: "",
      options: [
        "A. Specific versus Diffuse",
        "B. Neutral versus Affective",
        "C. Achievement versus Ascription",
        "D. Internal versus External control"
      ],
      answer: 2,
      explanation: "成就导向 vs 归属导向（Achievement vs. Ascription）：成就型文化依据个人近期业绩与专业能力赋予地位（年轻有为即可担纲）；归属型文化则高度看重年龄、资历、头衔、职位层级与背景，派过于年轻的代表易被视为缺乏重视。"
    },

    /* ================= Unit 5: Verbal Communication & Language (8) ================= */
    {
      id: "icq-33",
      chapter: "Unit 5: Verbal Communication & Language",
      difficulty: "基础",
      stem: "Regarding the Sapir-Whorf Hypothesis on the relationship between language and thought, which version is widely accepted by contemporary intercultural communication scholars?",
      code: "",
      options: [
        "A. The weak version (Linguistic Relativity): language structure and vocabulary habitually influence and guide how speakers categorize and perceive reality.",
        "B. The strong version (Linguistic Determinism): language rigidly traps human thought so speakers of different tongues can never translate ideas.",
        "C. The neutral-tool hypothesis: language has zero connection to cultural values, history, or social norms.",
        "D. The phonetic superiority thesis: alphabetic scripts are cognitively superior to logographic scripts."
      ],
      answer: 0,
      explanation: "萨丕尔-沃尔夫假说（Sapir-Whorf Hypothesis）分两个版本：强版本“语言决定论”（Linguistic Determinism，认为语言绝对决定思维）过于绝对已被摒弃；弱版本“语言相对论”（Linguistic Relativity，认为语言习惯性地引导和影响认知分类）获现代学界广泛认可。"
    },
    {
      id: "icq-34",
      chapter: "Unit 5: Verbal Communication & Language",
      difficulty: "基础",
      stem: "Chinese kinship vocabulary uses distinct terms to specify whether an uncle is a father's older brother, father's younger brother, or mother's brother, whereas English uses the single word 'uncle'. What does this linguistic contrast best illustrate?",
      code: "",
      options: [
        "A. English speakers do not care about extended family members.",
        "B. Translation between Chinese and English is logically impossible.",
        "C. Kinship terminology is determined purely by climate and geography.",
        "D. Linguistic relativity: a language's lexical precision reflects the social distinctions and family hierarchy emphasized by its culture."
      ],
      answer: 3,
      explanation: "汉语精细区分“伯父、叔父、舅父”，英语统称为 uncle，正是语言相对论（Linguistic Relativity）的经典例证：语言词汇的精细分化折射出特定文化对宗法辈分与亲属关系的高度重视。"
    },
    {
      id: "icq-35",
      chapter: "Unit 5: Verbal Communication & Language",
      difficulty: "基础",
      stem: "In Gudykunst and Ting-Toomey's taxonomy of verbal communication styles, what is the primary difference between a Direct style and an Indirect style?",
      code: "",
      options: [
        "A. Direct speakers talk faster, whereas indirect speakers always whisper.",
        "B. Direct verbal style reveals the speaker's true intentions explicitly, whereas indirect style softens or masks intentions to protect face and relational harmony.",
        "C. Direct style is used only in written emails, whereas indirect style is used only in poetry.",
        "D. Indirect style avoids politeness markers altogether in order to save time."
      ],
      answer: 1,
      explanation: "古迪昆斯特与丁允珠（Gudykunst & Ting-Toomey）划分的四对言语风格之一：直接风格（Direct style，如欧美低语境）坦率明示真实意图；间接风格（Indirect style，如东亚高语境）借委婉措辞与暗示维护面子与关系和谐。"
    },
    {
      id: "icq-36",
      chapter: "Unit 5: Verbal Communication & Language",
      difficulty: "中等",
      stem: "According to Gudykunst and Ting-Toomey's Elaborate, Exacting, and Succinct verbal styles, which style values understatement, carefully chosen brief remarks, and meaningful pauses rather than abundant verbal elaboration?",
      code: "",
      options: [
        "A. Elaborate style",
        "B. Exacting style",
        "C. Succinct style",
        "D. Instrumental style"
      ],
      answer: 2,
      explanation: "繁复/精准/简练三风格（Elaborate / Exacting / Succinct）：繁复风格（Elaborate，如阿拉伯、拉美）善用华丽修辞与隐喻；精准风格（Exacting，如北美、北欧）信息不多不少、力求精确；简练风格（Succinct，如日本及部分东亚高语境文化）崇尚言简意赅、留白与有意义的停顿（C正确）。"
    },
    {
      id: "icq-37",
      chapter: "Unit 5: Verbal Communication & Language",
      difficulty: "中等",
      stem: "A language system that relies heavily on honorific verb endings, hierarchical titles, and distinct pronouns depending on the listener's age and social rank exemplifies which verbal style?",
      code: "",
      options: [
        "A. Personal verbal style emphasizing egalitarian individuality",
        "B. Contextual verbal style emphasizing role-defined status and social hierarchy",
        "C. Exacting verbal style prioritizing mathematical brevity",
        "D. Elaborate verbal style prioritizing emotional exaggeration"
      ],
      answer: 1,
      explanation: "个人风格 vs 语境/角色风格（Personal vs. Contextual style）：个人风格（如英语）弱化等级、通用 you 且常直呼其名；语境风格（如日语、韩语敬语体系及汉语尊称）通过敬语、称谓和词汇层级凸显说话双方在特定社会语境中的角色与身份地位。"
    },
    {
      id: "icq-38",
      chapter: "Unit 5: Verbal Communication & Language",
      difficulty: "中等",
      stem: "How does an 'Instrumental' verbal communication style differ from an 'Affective' verbal communication style?",
      code: "",
      options: [
        "A. Instrumental style relies solely on musical pitch, while affective style relies only on grammar.",
        "B. Instrumental style forbids persuasion, while affective style requires legal jargon.",
        "C. Instrumental style is sender-oriented and goal-driven, whereas affective style is receiver-oriented and attuned to interpersonal feelings and process.",
        "D. Instrumental style belongs exclusively to high-context cultures, while affective style belongs exclusively to low-context cultures."
      ],
      answer: 2,
      explanation: "工具型 vs 情感型言语风格（Instrumental vs. Affective style）：工具型（低语境/个人主义常见）以发送者和目标任务为中心，重说服与结果；情感型（高语境/集体主义常见）以接收者和互动过程为中心，重体察听者感受与关系维系。"
    },
    {
      id: "icq-39",
      chapter: "Unit 5: Verbal Communication & Language",
      difficulty: "难题",
      stem: "When translating a culturally loaded proverb or metaphor for an international readership, what does Eugene Nida's principle of 'dynamic (functional) equivalence' advise translators to prioritize?",
      code: "",
      options: [
        "A. Preserving the exact word order and grammatical structure of the source text even if it sounds baffling",
        "B. Deleting every cultural reference so the target text loses all original meaning",
        "C. Transliterating every noun into phonetic spelling without adding any context",
        "D. Producing a natural target-language expression that evokes a comparable communicative and pragmatic effect on target readers"
      ],
      answer: 3,
      explanation: "翻译学家尤金·奈达（Eugene Nida）提出“动态/功能对等”（Dynamic / Functional Equivalence），强调跨文化翻译习语和隐喻时不应机械逐字死译（formal equivalence），而应追求目标语读者获得与源语读者相当的交际与语用效果（pragmatic effect）。"
    },
    {
      id: "icq-40",
      chapter: "Unit 5: Verbal Communication & Language",
      difficulty: "难题",
      stem: "In Chinese tradition, the dragon symbolizes benevolence, auspiciousness, and vitality, whereas in classic Western medieval folklore it often evokes greed and destruction. Which linguistic distinction explains why a dictionary-correct translation can still trigger cross-cultural misunderstanding?",
      code: "",
      options: [
        "A. Shared denotative reference versus sharply divergent cultural connotations",
        "B. Identical syntactic word order versus different punctuation marks",
        "C. Phonetic stress patterns versus written capitalization rules",
        "D. Spoken slang versus formal mathematical symbols"
      ],
      answer: 0,
      explanation: "词义分外延/指称意义（Denotative meaning，词典字面义）与内涵/联想意义（Connotative meaning，文化情感联想）。中华文化中的“龙”象征祥瑞与奋进，而西方传统语境中的 dragon 常含邪恶联想，二者指称对应但文化内涵截然不同（故外宣常辅以语境说明或音译 Loong）。"
    },

    /* ================= Unit 6: Nonverbal Communication (8) ================= */
    {
      id: "icq-41",
      chapter: "Unit 6: Nonverbal Communication",
      difficulty: "基础",
      stem: "In Ekman and Friesen's classification of kinesics (body movements), the 'OK' hand gesture — which means 'good' in the United States, 'money' in Japan, and an offensive insult in Brazil — is a classic example of:",
      code: "",
      options: [
        "A. Adaptors",
        "B. Regulators",
        "C. Emblems",
        "D. Affect displays"
      ],
      answer: 2,
      explanation: "埃克曼与弗里森（Ekman & Friesen）将体态语（Kinesics）分为五类：象征语（Emblems，能脱离语言独立传达明确词义的手势，如 OK、竖大拇指，跨文化最易引发冒犯）、说明语（Illustrators）、调节语（Regulators）、情感流露（Affect displays）与适应语（Adaptors）。"
    },
    {
      id: "icq-42",
      chapter: "Unit 6: Nonverbal Communication",
      difficulty: "基础",
      stem: "During a stressful cross-cultural job interview, a candidate unconsciously taps a pen, adjusts their glasses repeatedly, and rubs the back of their neck. In kinesics research, these unconscious self-soothing behaviors are classified as:",
      code: "",
      options: [
        "A. Emblems",
        "B. Adaptors",
        "C. Illustrators",
        "D. Proxemic markers"
      ],
      answer: 1,
      explanation: "适应语/调节动作（Adaptors）是指个体在紧张、焦虑或不适时无意识做出的自我安抚行为（如转笔、摸头发、扶眼镜、搓脖子）；说明语（Illustrators）伴随讲话比划大小方向，调节语（Regulators）控制话轮转换。"
    },
    {
      id: "icq-43",
      chapter: "Unit 6: Nonverbal Communication",
      difficulty: "基础",
      stem: "In the study of oculesics (eye behavior), why can differing norms of eye contact cause misjudgments in an international classroom or interview?",
      code: "",
      options: [
        "A. Western low-context cultures associate steady eye contact with honesty and attentiveness, whereas many East Asian norms view prolonged direct gaze at elders or superiors as disrespectful.",
        "B. Eye contact carries identical social meanings in every human society without exception.",
        "C. High-context cultures prohibit looking at anyone during any form of social interaction.",
        "D. Western cultures consider looking down at the floor to be the ultimate sign of confidence."
      ],
      answer: 0,
      explanation: "眼神语（Oculesics）差异巨大：欧美低语境文化视直视对方双眼为坦诚、自信与专注，回避目光易被误解为心虚；而在东亚高语境/高权力距离传统中，晚辈或下属长时间直视长辈上司可能被视作冒犯，适度避让反而表尊重。"
    },
    {
      id: "icq-44",
      chapter: "Unit 6: Nonverbal Communication",
      difficulty: "中等",
      stem: "In haptics (the study of touch in communication), how do 'high-contact cultures' such as Latin America and the Mediterranean typically compare with 'low-contact cultures' such as East Asia and Northern Europe?",
      code: "",
      options: [
        "A. High-contact cultures strictly forbid handshakes or hugs in social greetings.",
        "B. Low-contact cultures maintain closer physical proximity and frequent cheek kisses among acquaintances.",
        "C. High-contact and low-contact cultures show zero differences in greeting etiquette.",
        "D. High-contact cultures interact at closer distances with more frequent affectionate touch, whereas low-contact cultures favor greater physical space and more restrained touch."
      ],
      answer: 3,
      explanation: "触觉学（Haptics）将文化分为高接触文化（High-contact，如拉美、地中海、中东：交谈距离近、拥抱贴面礼与拍肩接触多）与低接触文化（Low-contact，如东亚、北欧、北美：保持较大个人空间，身体接触克制，多用握手或鞠躬）。"
    },
    {
      id: "icq-45",
      chapter: "Unit 6: Nonverbal Communication",
      difficulty: "中等",
      stem: "Which branch of nonverbal communication examines vocal qualities accompanying speech — such as pitch, volume, speaking rate, vocal stress, sighs, and hesitations — rather than the literal words spoken?",
      code: "",
      options: [
        "A. Proxemics",
        "B. Chronemics",
        "C. Paralanguage (Vocalics)",
        "D. Artifacts"
      ],
      answer: 2,
      explanation: "副语言/有声非言语（Paralanguage / Vocalics）研究伴随言语但独立于字面词义的声音特征，包括音高、音量、语速、重音、叹息、停顿与语气词，往往决定了讽刺、热情或不满等真实态度。"
    },
    {
      id: "icq-46",
      chapter: "Unit 6: Nonverbal Communication",
      difficulty: "中等",
      stem: "During a joint business meeting, East Asian delegates pause in silence for several seconds after hearing an overseas partner's proposal. Which interpretation best reflects intercultural competence?",
      code: "",
      options: [
        "A. Silence universally indicates total confusion and lack of preparation.",
        "B. Silence always signals anger and an immediate desire to terminate negotiations.",
        "C. The partner should immediately fill the gap by lowering the price without waiting.",
        "D. In many high-context cultures, silence serves positive functions such as respectful reflection, careful deliberation, or tactful hesitation."
      ],
      answer: 3,
      explanation: "沉默（Silence）具有鲜明文化差异：西方低语境谈判中沉默常引发尴尬，谈判者急于打破沉默；而在东亚高语境文化中，适度沉默常代表深思熟虑、尊重对方发言或委婉保留意见。"
    },
    {
      id: "icq-47",
      chapter: "Unit 6: Nonverbal Communication",
      difficulty: "难题",
      stem: "How does 'chronemics' function as a nonverbal message in intercultural professional settings?",
      code: "",
      options: [
        "A. Arrival punctuality, waiting duration, and advance notice silently communicate status, urgency, and respect according to a culture's time norms.",
        "B. Chronemics refers strictly to the physical brand of wristwatch worn by business executives.",
        "C. Chronemics measures only the grammatical verb tenses used in formal speeches.",
        "D. Chronemics confirms that arriving thirty minutes late is universally viewed as polite worldwide."
      ],
      answer: 0,
      explanation: "时间学（Chronemics）研究时间本身作为非言语符号传递的意义：准时与否、让对方等待多久、提前多久预约，都会在不同时间观（M-time vs P-time）下悄然传达尊重、权力地位或怠慢态度。"
    },
    {
      id: "icq-48",
      chapter: "Unit 6: Nonverbal Communication",
      difficulty: "难题",
      stem: "A team leader says 'I am completely open to your criticism' while crossing their arms tightly, frowning, and turning their torso away from the speaker. According to nonverbal communication principles, how do listeners typically respond when verbal and nonverbal messages contradict?",
      code: "",
      options: [
        "A. Listeners ignore body language completely and trust only the literal spoken words.",
        "B. Listeners generally find the nonverbal cues more credible because nonverbal behaviors are less consciously controlled than speech.",
        "C. Contradictory cues are classified as artifacts rather than kinesic signals.",
        "D. Contradictions occur only when communicators speak different native languages."
      ],
      answer: 1,
      explanation: "非言语交际具有重复、替代、补充、强调、调节与矛盾（contradicting）六大功能。当言语内容与非言语线索（如双臂交叉、皱眉、侧身回避）发生冲突时，接收者普遍更信任非言语线索，因其多属潜意识流露、更难伪装。"
    },

    /* ================= Unit 7: Identity, Prejudice & Ethics (8) ================= */
    {
      id: "icq-49",
      chapter: "Unit 7: Identity, Prejudice & Ethics",
      difficulty: "基础",
      stem: "Evaluating another society's customs exclusively through the norms of one's own culture and assuming that one's own cultural practices are naturally superior is defined as:",
      code: "",
      options: [
        "A. Ethnocentrism",
        "B. Cultural relativism",
        "C. Cultural humility",
        "D. Intercultural empathy"
      ],
      answer: 0,
      explanation: "民族中心主义（Ethnocentrism）指以自身文化为唯一优等标尺评判他者文化，将本文化习俗视为“理所当然的正常标准”，是跨文化交际最核心的心理与伦理障碍。"
    },
    {
      id: "icq-50",
      chapter: "Unit 7: Identity, Prejudice & Ethics",
      difficulty: "基础",
      stem: "Which statement accurately captures the stance of 'cultural relativism' in intercultural communication ethics?",
      code: "",
      options: [
        "A. Assuming that all cultural practices around the world are identical beneath superficial accents",
        "B. Seeking to understand a culture's beliefs and behaviors within its own historical and social context before passing judgment",
        "C. Believing that one's own heritage culture is inherently more advanced than developing societies",
        "D. Refusing to learn about any foreign customs in order to keep one's worldview pure"
      ],
      answer: 1,
      explanation: "文化相对主义（Cultural Relativism）主张在特定文化自身的历史与社会语境中去理解其习俗与价值体系，反对用单一文化标准傲慢贴标签（并非放弃基本人道底线，而是强调评判前先共情理解）。"
    },
    {
      id: "icq-51",
      chapter: "Unit 7: Identity, Prejudice & Ethics",
      difficulty: "基础",
      stem: "In intercultural psychology, how do stereotypes, prejudice, and discrimination correspond to cognitive, affective, and behavioral dimensions respectively?",
      code: "",
      options: [
        "A. Stereotype = behavioral action; Prejudice = cognitive belief; Discrimination = emotional feeling",
        "B. Stereotype = emotional hostility; Prejudice = unfair action; Discrimination = neutral curiosity",
        "C. All three terms refer exclusively to unconscious behavioral actions in the workplace",
        "D. Stereotype = cognitive overgeneralization; Prejudice = affective/attitudinal hostility; Discrimination = behavioral unfair treatment"
      ],
      answer: 3,
      explanation: "三者呈递进对应：刻板印象（Stereotype）在“脑”（认知层面：过度简化的群体标签）→ 偏见（Prejudice）在“心”（情感态度层面：缺乏依据的负面敌意）→ 歧视（Discrimination）在“手”（行为层面：不公正的排斥行为）。"
    },
    {
      id: "icq-52",
      chapter: "Unit 7: Identity, Prejudice & Ethics",
      difficulty: "中等",
      stem: "Why do intercultural scholars caution that even 'positive stereotypes' (such as assuming every student from a given region is naturally gifted at mathematics) remain harmful?",
      code: "",
      options: [
        "A. Because positive stereotypes are legally classified as violent crimes in every country",
        "B. Because positive stereotypes accurately predict the exact talent of every individual",
        "C. Because they still erase individuality, impose rigid expectations, and reduce diverse people to a monolithic group label",
        "D. Because positive stereotypes instantly eliminate all negative prejudices in society"
      ],
      answer: 2,
      explanation: "即便是看似赞美的“正向刻板印象”（Positive stereotypes），本质上仍是过度泛化（overgeneralization）：它抹杀了群体内部的个体差异，给个体施加不合理期待与压力，且同样强化了以群体标签代替真实了解的固化思维。"
    },
    {
      id: "icq-53",
      chapter: "Unit 7: Identity, Prejudice & Ethics",
      difficulty: "中等",
      stem: "In Social Identity Theory, perceiving members of one's own cultural group as richly diverse individuals while viewing members of an unfamiliar out-group as 'all pretty much alike' is known as:",
      code: "",
      options: [
        "A. Cultural adaptation",
        "B. The out-group homogeneity effect",
        "C. Mutual-face negotiation",
        "D. Linguistic determinism"
      ],
      answer: 1,
      explanation: "社会认同理论（Social Identity Theory, Tajfel）揭示了内群体偏爱（in-group favoritism）与外群体同质性效应（out-group homogeneity effect）——人们深知自己所在群体内部千差万别，却容易把外群体成员一概视作“全都差不多”。"
    },
    {
      id: "icq-54",
      chapter: "Unit 7: Identity, Prejudice & Ethics",
      difficulty: "中等",
      stem: "According to Stella Ting-Toomey's Face-Negotiation Theory, how do individualistic/low-context cultures and collectivistic/high-context cultures typically differ during interpersonal conflict?",
      code: "",
      options: [
        "A. Individualistic cultures prioritize self-face protection through direct or dominating styles, whereas collectivistic cultures emphasize other-face and mutual-face through avoiding, obliging, or mediation.",
        "B. Only East Asian cultures possess the concept of 'face', while Western cultures have no concern for social image.",
        "C. Collectivistic cultures prefer loud public confrontation to prove individual autonomy.",
        "D. Individualistic cultures rely exclusively on silent avoidance to resolve disagreements."
      ],
      answer: 0,
      explanation: "丁允珠（Stella Ting-Toomey）的面子协商理论（Face-Negotiation Theory）指出，“面子”是人类普遍需求，但关注重心不同：个人主义/低语境偏重自我面子（Self-face）与直接/竞争策略；集体主义/高语境偏重他人面子（Other-face）与相互面子（Mutual-face），多用回避、顺应或第三方斡旋。"
    },
    {
      id: "icq-55",
      chapter: "Unit 7: Identity, Prejudice & Ethics",
      difficulty: "难题",
      stem: "In Milton Bennett's six-stage Developmental Model of Intercultural Sensitivity (DMIS), which stage marks the critical transition out of ethnocentric stages into the first ethnorelative stage?",
      code: "",
      options: [
        "A. Denial",
        "B. Minimization",
        "C. Acceptance",
        "D. Defense"
      ],
      answer: 2,
      explanation: "贝内特 DMIS 六阶段必考分界线：前三个阶段——否认（Denial）、防御（Defense）、最小化（Minimization，误以为“全人类本质都一样”而抹平深层差异）仍属民族中心主义（Ethnocentric）；从第四阶段“接受”（Acceptance，真正承认并尊重深层文化差异）才跨入民族相对主义（Ethnorelative）。"
    },
    {
      id: "icq-56",
      chapter: "Unit 7: Identity, Prejudice & Ethics",
      difficulty: "难题",
      stem: "In Identity Negotiation Theory, an international student identifies herself primarily as a bilingual environmental scientist, yet classmates keep reducing her to a narrow national stereotype. This tension illustrates the gap between:",
      code: "",
      options: [
        "A. Surface culture and deep culture",
        "B. Monochronic time and polychronic time",
        "C. Semantic noise and physical noise",
        "D. Avowed identity (self-claimed) and ascribed identity (externally imposed)"
      ],
      answer: 3,
      explanation: "身份协商理论区分“自认身份”（Avowed identity，个体自我认同并宣称的多元身份）与“归属身份”（Ascribed identity，他人贴上的外部标签）。合乎伦理的跨文化沟通应尊重对方自认身份，避免强加刻板归属标签。"
    },

    /* ================= Unit 8: Adaptation & Culture Shock (8) ================= */
    {
      id: "icq-57",
      chapter: "Unit 8: Adaptation & Culture Shock",
      difficulty: "基础",
      stem: "Anthropologist Kalervo Oberg (1960) coined the term 'culture shock' to describe the anxiety and disorientation that result primarily from:",
      code: "",
      options: [
        "A. Experiencing mild jet lag during a short three-day holiday",
        "B. Disliking the local climate of a foreign vacation resort",
        "C. Losing all familiar social signs, symbols, and everyday cues of interpersonal intercourse upon entering a new culture",
        "D. Studying foreign grammar textbooks in one's home university"
      ],
      answer: 2,
      explanation: "人类学家奥伯格（Kalervo Oberg, 1960）将文化休克（Culture Shock）界定为个体进入陌生文化后，因失去所有熟悉的日常行为符号、社交线索与参照系而引发的焦虑、迷茫与心理失调。"
    },
    {
      id: "icq-58",
      chapter: "Unit 8: Adaptation & Culture Shock",
      difficulty: "基础",
      stem: "What is the standard chronological sequence of the four classic stages in Oberg's culture shock / U-Curve adjustment model?",
      code: "",
      options: [
        "A. Crisis -> Honeymoon -> Adaptation -> Recovery",
        "B. Adaptation -> Crisis -> Honeymoon -> Recovery",
        "C. Honeymoon -> Recovery -> Crisis -> Adaptation",
        "D. Honeymoon -> Crisis (Hostility) -> Recovery (Adjustment) -> Adaptation (Mastery)"
      ],
      answer: 3,
      explanation: "U 型曲线（Lysgaard）与奥伯格文化休克四阶段的标准顺序为：①蜜月期（Honeymoon，新奇兴奋）→ ②危机/敌对期（Crisis/Hostility，挫折焦虑暴发，处于谷底）→ ③恢复/调整期（Recovery/Adjustment，理解新规范、逐步回升）→ ④适应/精通期（Adaptation/Mastery，双文化自如融入）。"
    },
    {
      id: "icq-59",
      chapter: "Unit 8: Adaptation & Culture Shock",
      difficulty: "基础",
      stem: "Why do researchers using the W-Curve model (Gullahorn & Gullahorn) note that 're-entry (reverse) culture shock' can sometimes feel even more unsettling than initial culture shock abroad?",
      code: "",
      options: [
        "A. Because returnees expect coming home to be effortless and have no psychological preparation for how both they and their home environment have changed.",
        "B. Because returnees completely lose the ability to speak their native language.",
        "C. Because reverse culture shock occurs only among people who never experienced the honeymoon stage.",
        "D. Because home societies legally forbid returning graduates from sharing international perspectives."
      ],
      answer: 0,
      explanation: "W 型曲线在 U 型曲线之后接上回国再适应过程。逆向文化休克（Re-entry / Reverse Culture Shock）往往令人措手不及，因为人们出国前有充分心理预期，回国时却假定一切如故而毫无防备，结果发现自身观念与母国社会都已悄然变迁。"
    },
    {
      id: "icq-60",
      chapter: "Unit 8: Adaptation & Culture Shock",
      difficulty: "中等",
      stem: "According to John Berry's acculturation framework, which strategy involves maintaining strong ties to one's heritage culture while simultaneously participating actively in the host society?",
      code: "",
      options: [
        "A. Assimilation",
        "B. Integration",
        "C. Separation",
        "D. Marginalization"
      ],
      answer: 1,
      explanation: "约翰·贝里（John Berry）文化适应四策略中，“保留母文化认同 + 积极融入东道国社会”双高即为整合（Integration），多项跨文化实证研究证实其心理适应压力最小、适应效果最优。"
    },
    {
      id: "icq-61",
      chapter: "Unit 8: Adaptation & Culture Shock",
      difficulty: "中等",
      stem: "In John Berry's two-dimensional acculturation model, which outcome occurs when an individual loses connection with their heritage culture AND faces exclusion or withdrawal from the host society, producing the highest psychological stress?",
      code: "",
      options: [
        "A. Integration",
        "B. Assimilation",
        "C. Separation",
        "D. Marginalization"
      ],
      answer: 3,
      explanation: "边缘化（Marginalization）指母文化认同与东道国融入度“双低”，个体既失去原有归属又无法融入新社会，陷入双重孤立，心理压力最大、适应效果最差。"
    },
    {
      id: "icq-62",
      chapter: "Unit 8: Adaptation & Culture Shock",
      difficulty: "中等",
      stem: "An expatriate living overseas for five years strictly preserves home-country customs, shops and socializes exclusively within an expatriate enclave, and deliberately avoids interacting with host-country nationals. Which Berry strategy does this exemplify?",
      code: "",
      options: [
        "A. Separation",
        "B. Assimilation",
        "C. Integration",
        "D. Cultural relativism"
      ],
      answer: 0,
      explanation: "该旅居者高度保留母文化（Yes），却回避与东道国主流社会交往（No），属于贝里模型中的分离策略（Separation）；与之相反，放弃母文化并全盘融入新社会则属于同化（Assimilation）。"
    },
    {
      id: "icq-63",
      chapter: "Unit 8: Adaptation & Culture Shock",
      difficulty: "难题",
      stem: "Models of Intercultural Communication Competence (ICC) highlight Knowledge, Attitude/Motivation, and Skills alongside 'mindfulness'. In intercultural interaction, what does practicing 'mindfulness' primarily require?",
      code: "",
      options: [
        "A. Memorizing rigid national stereotypes so one can judge strangers instantaneously",
        "B. Staying consciously aware of one's own cultural assumptions, monitoring emotional reactions, and remaining open to multiple perspectives in real time",
        "C. Abandoning one's own values completely to imitate every foreign gesture mechanically",
        "D. Avoiding all emotionally sensitive conversations with international colleagues"
      ],
      answer: 1,
      explanation: "跨文化传播能力（ICC）不仅需要知识（Knowledge）、态度（Attitude）与技能（Skills），丁允珠等学者特别强调正念/觉察力（Mindfulness）——即在真实互动中跳出“自动驾驶”刻板模式，主动觉察自身文化预设、调控情绪并保持多视角开放性。"
    },
    {
      id: "icq-64",
      chapter: "Unit 8: Adaptation & Culture Shock",
      difficulty: "难题",
      stem: "Why is 'tolerance for ambiguity' widely recognized by researchers as one of the strongest psychological predictors of successful long-term intercultural adaptation?",
      code: "",
      options: [
        "A. It prevents sojourners from ever learning the host country's grammar or etiquette.",
        "B. It encourages individuals to enforce their home country's rules rigidly abroad.",
        "C. It enables sojourners to remain calm, curious, and flexible when encountering unclear norms or contradictory expectations instead of reacting with defensive hostility.",
        "D. It guarantees that a newcomer will skip the adjustment phase and never feel homesick."
      ],
      answer: 2,
      explanation: "对模糊性的容忍度（Tolerance for ambiguity）指面对未知规则、含蓄反馈或预期落差时不急于贴负面标签、能保持平和好奇与行为弹性（behavioral flexibility），是平稳度过文化休克危机期的关键心理素质。"
    },

    /* ================= Unit 9: Business & Communicating China (8) ================= */
    {
      id: "icq-65",
      chapter: "Unit 9: Business & Communicating China",
      difficulty: "基础",
      stem: "In international business negotiations, how do high-context negotiators typically differ from low-context negotiators regarding trust and written contracts?",
      code: "",
      options: [
        "A. High-context negotiators skip relationship building entirely to sign detailed contracts on day one.",
        "B. High-context negotiators invest heavily in building personal trust first and view a signed contract as the beginning of an evolving relationship, whereas low-context negotiators rely on exhaustive legal clauses as the binding foundation.",
        "C. Low-context negotiators refuse to put pricing or deadlines in writing.",
        "D. High-context negotiators never enter commercial partnerships with foreign firms."
      ],
      answer: 1,
      explanation: "高低语境商务谈判核心差异：高语境谈判者（如中、日、阿拉伯）先建立长期信任与人际关系，将签约视作长期动态合作的起点；低语境谈判者（如美、德）聚焦详尽严谨的书面契约与法律条文，讲究快速就事论事拍板。"
    },
    {
      id: "icq-66",
      chapter: "Unit 9: Business & Communicating China",
      difficulty: "中等",
      stem: "In the Thomas-Kilmann Conflict Mode Instrument (TKI), which intercultural conflict management style combines high assertiveness with high cooperativeness to pursue a creative, win-win integrative solution?",
      code: "",
      options: [
        "A. Competing (high assertiveness, low cooperativeness)",
        "B. Avoiding (low assertiveness, low cooperativeness)",
        "C. Accommodating (low assertiveness, high cooperativeness)",
        "D. Collaborating (high assertiveness, high cooperativeness)"
      ],
      answer: 3,
      explanation: "托马斯-基尔曼冲突模式量表（Thomas-Kilmann Conflict Mode Instrument, TKI）按“坚定度（Assertiveness）”与“合作度（Cooperativeness）”划分五种风格：竞争（高/低）、回避（低/低）、迁就（低/高）、妥协（中/中）、协作（Collaborating，高/高，寻求创造性双赢整合方案）。"
    },
    {
      id: "icq-67",
      chapter: "Unit 9: Business & Communicating China",
      difficulty: "基础",
      stem: "When sharing Chinese films, digital games, and heritage stories with global audiences, how can communicators most effectively reduce 'cultural discount' (Hoskins & Mirus) through 'glocalization' (Robertson)?",
      code: "",
      options: [
        "A. By translating every historical idiom literally word for word without visual or narrative context",
        "B. By erasing all Chinese cultural elements and copying foreign scripts mechanically",
        "C. By pairing authentic Chinese cultural cores with universal human themes and locally resonant storytelling formats",
        "D. By restricting distribution solely to domestic platforms so foreign viewers cannot misinterpret them"
      ],
      answer: 2,
      explanation: "霍斯金斯与米鲁斯（Hoskins & Mirus）提出“文化折扣”（Cultural Discount），罗伯逊（Robertson）推广“全球本土化”（Glocalization）。对外讲好中国故事的关键在于“中国内核 + 国际表达”，借人类共通情感与在地化叙事大幅降低文化折扣。"
    },
    {
      id: "icq-68",
      chapter: "Unit 9: Business & Communicating China",
      difficulty: "基础",
      stem: "Which English translation best renders the classic Confucian intercultural principle of 'He er bu tong', advocating peaceful coexistence alongside respect for diversity?",
      code: "",
      options: [
        "A. Harmony without uniformity",
        "B. Peace through total sameness",
        "C. Silence without disagreement",
        "D. Unity through cultural assimilation"
      ],
      answer: 0,
      explanation: "儒家经典名言“和而不同”（He er bu tong）的标准权威英译为 `harmony without uniformity`（亦常作 `harmony in diversity`），精准传达尊重文明多样性基础上的和谐共生，而非强求一律（uniformity / sameness）。"
    },
    {
      id: "icq-69",
      chapter: "Unit 9: Business & Communicating China",
      difficulty: "中等",
      stem: "In international communication, which English expression is the standard official rendering of the Belt and Road Initiative's core guiding principle ('Gongshang, Gongjian, Gongxiang')?",
      code: "",
      options: [
        "A. Unilateral investment, single control, and exclusive profit",
        "B. Informal talking, separate building, and delayed returns",
        "C. Extensive consultation, joint contribution, and shared benefits",
        "D. Rapid competition, individual ownership, and local protection"
      ],
      answer: 2,
      explanation: "“一带一路”倡议（Belt and Road Initiative, BRI）核心原则“共商、共建、共享”的官方权威英译为 `extensive consultation, joint contribution, and shared benefits`，体现平等协商与互利共赢。"
    },
    {
      id: "icq-70",
      chapter: "Unit 9: Business & Communicating China",
      difficulty: "中等",
      stem: "Which authoritative English translation best expresses China's ecological civilization philosophy linking environmental protection directly with lasting economic prosperity?",
      code: "",
      options: [
        "A. Green rivers and tall hills are real gold mines.",
        "B. Lucid waters and lush mountains are invaluable assets.",
        "C. Clean ponds and bright forests can replace modern industry.",
        "D. Clear lakes and green trees are better than silver coins."
      ],
      answer: 1,
      explanation: "生态文明核心理念“绿水青山就是金山银山”的标准权威外宣英译为 `Lucid waters and lush mountains are invaluable assets.`，巧用 `lucid`（清澈）、`lush`（茂盛）与 `invaluable assets`（无价资产），既留意象又免除中式直译感。"
    },
    {
      id: "icq-71",
      chapter: "Unit 9: Business & Communicating China",
      difficulty: "难题",
      stem: "Which set of English expressions accurately matches the standard international renderings for (1) China's UNESCO-listed traditional arts such as the 24 Solar Terms and tea-making techniques, (2) sustainable innovation-led economic growth, and (3) China's vision of global solidarity?",
      code: "",
      options: [
        "A. Invisible folk relics / rapid quantity expansion / a single world government",
        "B. Non-material old customs / high-speed material output / a global fate club",
        "C. Spiritual ancient property / heavy industrial growth / a uniform cultural empire",
        "D. Intangible cultural heritage / high-quality development / a community with a shared future for mankind"
      ],
      answer: 3,
      explanation: "对外传播三大核心权威译名：①非物质文化遗产（含二十四节气、传统制茶技艺等）= `intangible cultural heritage`（ICH）；②高质量发展 = `high-quality development`；③人类命运共同体 = `a community with a shared future for mankind`。"
    },
    {
      id: "icq-72",
      chapter: "Unit 9: Business & Communicating China",
      difficulty: "难题",
      stem: "Read the media-literacy excerpt and identify the critical concept it illustrates: 'When reporting on overseas clean-energy and rail projects, certain outlets spotlight isolated disputes while systematically omitting local job creation figures, grid upgrades, and host-country residents' interviews. Examining what is left out is just as vital as reading the headline.'",
      code: "",
      options: [
        "A. Selective media framing and omission bias",
        "B. Direct word-for-word machine translation",
        "C. High-contact haptic communication",
        "D. Monochronic time management"
      ],
      answer: 0,
      explanation: "媒体框架理论（Framing）与议程设置（Agenda-Setting）揭示，国际报道中的“选择性框架与省略偏见”（selective media framing and omission bias）往往通过放大局部争议、隐去实证数据与当地声音来塑造刻板印象，批判性阅读须关注“未被说出的事实（what is left out）”。"
    },

    /* ================= Unit 10: Academic English & Language in Use (8) ================= */
    {
      id: "icq-73",
      chapter: "Unit 10: Academic English & Language in Use",
      difficulty: "基础",
      stem: "To thrive in an increasingly multicultural workplace, young graduates must learn to ____ rapidly to unfamiliar communication norms and feedback styles.",
      code: "",
      options: [
        "A. adopt",
        "B. adept",
        "C. adapt",
        "D. adore"
      ],
      answer: 2,
      explanation: "高频形近词辨析：`adapt to` 为固定搭配，意为“适应……”（adapt to unfamiliar norms）。`adopt` 为及物动词“采纳/收养”（不接 to）；`adept` 为形容词“熟练的”（be adept at）；`adore` 意为“热爱、崇拜”。"
    },
    {
      id: "icq-74",
      chapter: "Unit 10: Academic English & Language in Use",
      difficulty: "基础",
      stem: "Many intercultural scholars ____ the global success of contemporary Chinese cultural documentaries to their authentic human storytelling and high visual craftsmanship.",
      code: "",
      options: [
        "A. attribute",
        "B. contribute",
        "C. distribute",
        "D. substitute"
      ],
      answer: 0,
      explanation: "高频学术动词搭配：`attribute A to B` 意为“把 A 归因于 B”，完全契合语境。`contribute to` 意为“有助于/导致”，`distribute` 意为“分发/分配”，`substitute A for B` 意为“用 A 替代 B”。"
    },
    {
      id: "icq-75",
      chapter: "Unit 10: Academic English & Language in Use",
      difficulty: "中等",
      stem: "Which revision best transforms the informal sentence 'A lot of studies show that bad translations really mess up cross-cultural trust' into an appropriate formal academic register?",
      code: "",
      options: [
        "A. Tons of papers say that awful translations totally wreck trust between cultures.",
        "B. Lots of folks notice that weak translations kind of ruin intercultural trust.",
        "C. Big research stuff proves that silly translation mistakes kill trust.",
        "D. A substantial body of research indicates that inaccurate translations significantly undermine cross-cultural trust."
      ],
      answer: 3,
      explanation: "正式学术语域（Formal Academic Register）应避免口语量词与短语（a lot of / tons of / kind of / mess up / wreck），改用精确学术表达：`a substantial body of research`（大量研究）、`indicates`（表明）、`inaccurate`（不准确）、`significantly undermine`（显著削弱）。"
    },
    {
      id: "icq-76",
      chapter: "Unit 10: Academic English & Language in Use",
      difficulty: "中等",
      stem: "____ extensive pre-departure intercultural training, many expatriates still encounter unexpected adjustment stress during their initial months abroad.",
      code: "",
      options: [
        "A. Although",
        "B. Despite",
        "C. Because",
        "D. Whereas"
      ],
      answer: 1,
      explanation: "考查让步话语标记词（Discourse Markers of Concession）及词性语法：横线后为名词短语 `extensive pre-departure intercultural training`（而非完整从句），表“尽管……”须填介词 `Despite`（或 In spite of）。`Although` 与 `Whereas` 为连词，后须接主谓完整的从句；`Because` 逻辑关系不符。"
    },
    {
      id: "icq-77",
      chapter: "Unit 10: Academic English & Language in Use",
      difficulty: "中等",
      stem: "In academic writing on intercultural communication, which sentence demonstrates appropriate 'hedging' to express scholarly caution and avoid cultural overgeneralization?",
      code: "",
      options: [
        "A. Empirical findings tend to suggest that high-context communicators may favor indirect feedback in public meetings.",
        "B. Every single East Asian professional always avoids disagreement in all workplace contexts without exception.",
        "C. Culture 100% determines how an individual reacts, leaving zero room for personality or context.",
        "D. Hofstede's country averages prove beyond any doubt how every citizen of a nation behaves."
      ],
      answer: 0,
      explanation: "学术写作中的谨慎措辞/模糊限制语（Hedging，如 `tend to suggest`, `may favor`, `appear to`）能准确表达倾向性规律、避免以偏概全与文化刻板印象；B/C/D 使用 `every single`, `100%`, `beyond any doubt` 等绝对化表述，在学术写作中属严重失范。"
    },
    {
      id: "icq-78",
      chapter: "Unit 10: Academic English & Language in Use",
      difficulty: "难题",
      stem: "Over a twelve-month fieldwork period, interview transcripts from four international campuses ____ systematically to identify recurring pragmatic misunderstandings.",
      code: "",
      options: [
        "A. collected and analyzed",
        "B. was collected and analyzed",
        "C. were collected and analyzed",
        "D. have been collecting and analyzing"
      ],
      answer: 2,
      explanation: "考查学术英语被动语态（Passive Voice）与主谓一致：主语 `interview transcripts` 为复数，与 `collect and analyze` 构成被动关系，且时间状语 `Over a twelve-month fieldwork period` 指向过去已完成研究过程，故用 `were collected and analyzed`。学术方法论部分常用被动语态以凸显客观性与研究过程。"
    },
    {
      id: "icq-79",
      chapter: "Unit 10: Academic English & Language in Use",
      difficulty: "基础",
      stem: "After an international conference talk, a British colleague warmly remarks, 'Your presentation was wonderfully clear and insightful!' Which reply best avoids cross-cultural pragmatic misunderstanding in English?",
      code: "",
      options: [
        "A. 'No, no, it was terrible and poorly prepared; I wasted everyone's time.'",
        "B. 'Thank you so much — I'm really glad you found it helpful!'",
        "C. 'Why are you exaggerating? You must be joking.'",
        "D. 'That's obvious because I practiced more than anyone else here.'"
      ],
      answer: 1,
      explanation: "跨文化语用失误高频考点（谦虚规范 vs 接受赞美）：汉语语境常通过自我贬抑（“哪里哪里，讲得不好”）示谦，但在英语交际中过度自贬（A/C）容易令对方尴尬，甚至被误解为质疑对方的判断力或变相索要夸奖；礼貌大方地致谢（B）最符合英语语用规范。"
    },
    {
      id: "icq-80",
      chapter: "Unit 10: Academic English & Language in Use",
      difficulty: "难题",
      stem: "When making polite small talk with a newly met North American or Northern European professional at an academic reception, which opening question is generally considered a pragmatic taboo due to personal privacy norms?",
      code: "",
      options: [
        "A. 'How are you enjoying the city and the conference sessions so far?'",
        "B. 'Have you had a chance to try any of the local cuisine since arriving?'",
        "C. 'What areas of research is your department currently focusing on?'",
        "D. 'How old are you, are you married yet, and roughly how much do you earn per month?'"
      ],
      answer: 3,
      explanation: "跨文化寒暄禁忌（Taboo Small-Talk Topics）：在低语境、高个人主义（High IDV）的欧美文化中，年龄、婚恋状况与收入（age, marital status, salary）属高度敏感的个人隐私，初次见面直问易造成冒犯；而天气、美食、旅行见闻与专业兴趣（A/B/C）则是安全得体的寒暄话题。"
    }
  ],
  essays: [
    {
      id: "ice-1",
      type: "名词解释",
      chapter: "Unit 2: Hall's Context & Time",
      title: "High-Context vs. Low-Context Communication (Edward T. Hall)",
      prompt: "Explain Edward T. Hall's distinction between High-Context and Low-Context cultures ('Beyond Culture', 1976). Summarize their core verbal and relational features, give representative countries for each, and offer practical advice for cross-cultural negotiation.",
      keywords: [
        "Edward T. Hall",
        "High-context / implicit / face-saving",
        "Low-context / explicit / written contracts",
        "China / Japan vs. Germany / US",
        "Bidirectional adaptation"
      ],
      answer: "【English Model Answer / 英文核心作答】\n1. Origin & Definition: Proposed by anthropologist Edward T. Hall in 'Beyond Culture' (1976), this framework classifies cultures by how heavily communication relies on implicit contextual cues versus explicit verbal codes.\n2. High-Context Culture: Most meaning is embedded in physical settings, shared history, interpersonal relationships, and subtle nonverbal signals. Communicators favor indirect expression, 'reading between the lines', face-saving, and relational harmony (e.g., China, Japan, South Korea, Arab countries).\n3. Low-Context Culture: Most information is conveyed explicitly through clear, literal words. Communicators value directness, linear logic, separating tasks from personal feelings, and detailed written contracts (e.g., Germany, Switzerland, the United States, Scandinavia).\n4. Practical Implication: In international negotiations, high-context negotiators should make deadlines and core terms more explicit in writing, while low-context negotiators should attend to nonverbal cues and avoid blunt public criticism that threatens face.\n\n【中文要点精析】\n1. 提出者与著作：爱德华·霍尔（Edward T. Hall）《超越文化》（1976），按信息依赖“隐含语境”还是“显性言语代码”的程度划分。\n2. 高语境特征：话在言外、重关系与面子（face-saving）、表达含蓄委婉；代表国家：中、日、韩、阿拉伯国家。\n3. 低语境特征：开门见山、就事论事、字面精确、重书面契约；代表国家：德、瑞、美、北欧。\n4. 实践启示：双方双向调适——高语境方在关键条款上提高明晰度，低语境方学会察言观色与保全对方体面。",
      tip: "Short-answer formula / 名词解释四步法：Scholar & Work（学者与著作）→ Paired Definitions（成对定义对比）→ Representative Countries（代表国家）→ Intercultural Takeaway（实践启示）。"
    },
    {
      id: "ice-2",
      type: "名词解释",
      chapter: "Unit 8: Adaptation & Culture Shock",
      title: "Culture Shock, U/W-Curves, and Berry's Acculturation Strategies",
      prompt: "Define Kalervo Oberg's concept of Culture Shock, trace the four stages of the U-Curve and its extension into the W-Curve (Re-entry Shock), and compare John Berry's four acculturation strategies.",
      keywords: [
        "Kalervo Oberg (1960)",
        "Honeymoon / Crisis / Recovery / Adaptation",
        "U-Curve vs. W-Curve (Reverse Culture Shock)",
        "Integration / Assimilation / Separation / Marginalization"
      ],
      answer: "【English Model Answer / 英文核心作答】\n1. Culture Shock (Kalervo Oberg, 1960): Psychological anxiety and disorientation triggered when a sojourner enters an unfamiliar culture and suddenly loses all familiar social signs, symbols, and everyday cues.\n2. U-Curve & W-Curve Models: Lysgaard's U-Curve charts four stages: (1) Honeymoon (excitement and fascination), (2) Crisis/Hostility (frustration, anxiety, and homesickness), (3) Recovery/Adjustment (learning local norms and regaining balance), and (4) Adaptation/Mastery (bicultural comfort). Gullahorn & Gullahorn extended this into the W-Curve to include Re-entry (Reverse) Culture Shock upon returning home, which is often unexpectedly difficult because returnees do not anticipate change in themselves or their home society.\n3. John Berry's Four Acculturation Strategies (based on two questions — heritage maintenance vs. host participation):\n   - Integration (High Heritage + High Host): Retains native identity while actively engaging in host society; lowest stress and healthiest outcome.\n   - Assimilation (Low Heritage + High Host): Relinquishes heritage identity to merge fully into the host culture.\n   - Separation (High Heritage + Low Host): Preserves heritage customs while avoiding interaction with host society.\n   - Marginalization (Low Heritage + Low Host): Loses heritage ties while remaining excluded from host society; highest psychological distress.\n\n【中文要点精析】\n- 奥伯格四阶段（U型曲线）：蜜月期 → 危机/敌对期 → 恢复/调整期 → 适应/精通期；叠加归国“逆向文化休克”（Reverse Culture Shock）即成 W 型曲线。\n- 贝里二维四策略：整合（双高，最优）、同化（弃母融新）、分离（保母拒新）、边缘化（双低，压力最大）。",
      tip: "Always state Berry's TWO underlying axes (heritage maintenance × host participation) before listing the four strategies, and explicitly highlight Integration = optimal, Marginalization = highest stress! / 先亮二维坐标轴再列四策略，直接拿满结构分。"
    },
    {
      id: "ice-3",
      type: "名词解释",
      chapter: "Unit 5: Verbal Communication & Language",
      title: "The Sapir-Whorf Hypothesis: Linguistic Determinism vs. Linguistic Relativity",
      prompt: "Distinguish between the strong version (Linguistic Determinism) and the weak version (Linguistic Relativity) of the Sapir-Whorf Hypothesis. Explain why modern scholars favor the weak version and provide concrete English-Chinese examples.",
      keywords: [
        "Sapir-Whorf Hypothesis",
        "Linguistic Determinism (strong)",
        "Linguistic Relativity (weak)",
        "Kinship terminology / cultural connotations",
        "Language shapes cognition"
      ],
      answer: "【English Model Answer / 英文核心作答】\n1. Overview: Developed by Edward Sapir and Benjamin Lee Whorf, this hypothesis examines how the vocabulary and grammatical structures of a language shape its speakers' worldview and cognitive habits.\n2. Strong Version — Linguistic Determinism: Claims that language rigidly determines thought, meaning speakers of different languages are locked into mutually untranslatable mental worlds. Modern linguistics largely rejects this extreme claim because humans can learn foreign concepts, coin new terms, and translate across languages.\n3. Weak Version — Linguistic Relativity: Holds that language does not imprison thought, but habitually directs speakers' attention, memory, and categorization of reality. This moderate version enjoys broad empirical support.\n4. English-Chinese Illustrations:\n   - Kinship Terms: Chinese differentiates maternal and paternal uncles/aunts with distinct lexical items reflecting family lineage and hierarchy, whereas English groups them under 'uncle' and 'aunt'.\n   - Spatial/Cultural Metaphors & Connotations: Chinese uses vertical time metaphors ('shang ge yue' / 'xia ge yue') alongside horizontal ones, and assigns auspicious connotations to 'dragon' (Loong) unlike traditional Western folklore.\n\n【中文要点精析】\n1. 强版本（语言决定论 Linguistic Determinism）：语言绝对决定思维，因无法解释跨语翻译与新词创造，现代学界已摒弃。\n2. 弱版本（语言相对论 Linguistic Relativity）：语言结构与词汇习惯性影响认知分类与思维焦点，获学界普遍认可。\n3. 汉英例证：亲属称谓（伯/叔/舅 vs uncle）、时间空间隐喻（上个月/下个月）及文化内涵差异（龙 vs dragon）。",
      tip: "Never confuse the two versions! Clearly state 'Strong = Determinism (rejected)' and 'Weak = Relativity (widely accepted)', then back it up with one concrete lexical example. / 强弱版本定性要一针见血，配亲属称谓例证最稳妥。"
    },
    {
      id: "ice-4",
      type: "名词解释",
      chapter: "Unit 9: Business & Communicating China",
      title: "Cultural Discount and Glocalization in Global Media Flows",
      prompt: "Define 'Cultural Discount' (Hoskins & Mirus) and 'Glocalization' (Roland Robertson), explain how the two concepts are logically connected in international communication, and illustrate how contemporary Chinese cultural exports apply glocalization to overcome cultural discount.",
      keywords: [
        "Cultural Discount (Hoskins & Mirus)",
        "Glocalization (Roland Robertson)",
        "Think globally, act locally",
        "Universal human themes",
        "Chinese cultural exports"
      ],
      answer: "【English Model Answer / 英文核心作答】\n1. Cultural Discount (Colin Hoskins & Rolf Mirus, 1988): Refers to the diminished appeal and market value a media or cultural product experiences when exported across borders, because foreign audiences lack the shared language, historical allusions, humor, and social norms needed to fully appreciate it.\n2. Glocalization (Roland Robertson): A blend of 'globalization' and 'localization' summarized as 'Think globally, act locally' — combining global production quality and universal values with localized cultural adaptation.\n3. Logical Connection: Cultural Discount diagnoses the structural barrier facing cross-border storytelling, whereas Glocalization provides the key strategic remedy.\n4. Contemporary Chinese Examples: Works such as the sci-fi film 'The Wandering Earth', the video game 'Black Myth: Wukong', and rural heritage short videos retain authentic Chinese aesthetics and philosophical motifs while foregrounding universal human emotions (family devotion, courage, craftsmanship) and high-quality multilingual localization — substantially lowering cultural discount overseas.\n\n【中文要点精析】\n1. 文化折扣（霍斯金斯与米鲁斯）：文化产品出海因受众缺乏相应历史典故与语境背景导致吸引力折损。\n2. 全球本土化（罗伯逊）：全球视野与本土表达结合（Think globally, act locally）。\n3. 逻辑关联：文化折扣是“病症”，全球本土化是“药方”。《流浪地球》《黑神话：悟空》及非遗短视频以人类共通情感+顶级视听制作+多语在地化转译实现成功“破圈”。",
      tip: "For paired concepts, ALWAYS include a dedicated section explaining their problem-solution linkage — examiners reward theoretical synthesis! / 成对名词解释务必单列“二者逻辑关联（问题—对策）”加分段。"
    },
    {
      id: "ice-5",
      type: "简答论述",
      chapter: "Unit 3: Hofstede's 6 Dimensions",
      title: "Case Analysis: Diagnosing a Sino-US Workplace Clash via Hofstede & Hall",
      prompt: "Case: An American engineering director transferred to a joint-venture team in China invites junior staff to call him by his first name, pushes them to challenge his roadmap publicly during weekly reviews, and focuses strictly on quarterly KPIs. Local engineers remain politely quiet in meetings, prefer formal titles, and later share critical design concerns privately via senior leads. Analyze this workplace friction using at least three Hofstede dimensions (PDI, IDV, LTO) plus Hall's context theory, and propose actionable bridging strategies.",
      keywords: [
        "Power Distance (PDI)",
        "Individualism vs. Collectivism (IDV)",
        "Long-Term vs. Short-Term Orientation (LTO)",
        "High-context vs. Low-context",
        "Bridging strategies / Psychological safety"
      ],
      answer: "【Case Diagnosis / 理论诊断】\n1. Power Distance (PDI): China scores high on PDI (80), where respecting hierarchy, using formal titles, and deferring to senior leadership signal professionalism. The US scores lower (40), favoring flat egalitarian interaction and open questioning of superiors. The director misreads polite silence as passivity, while staff view public contradiction as disrespectful.\n2. Individualism vs. Collectivism (IDV): US culture (IDV 91) rewards individual visibility and outspoken debate; Chinese workplace norms (IDV 20) prioritize group consensus, team harmony, and preserving collective cohesion rather than spotlighting individual dissent.\n3. Long-Term vs. Short-Term Orientation (LTO): US management (LTO 26) emphasizes rapid quarterly metrics, whereas Chinese partners (LTO 87) invest early patience in relationship stability and sustainable long-term execution.\n4. High-Context vs. Low-Context (Hall): Local engineers raise sensitive concerns privately through trusted channels to protect the director's face (high-context indirectness), whereas the director expects blunt, on-the-spot verbal critique (low-context explicitness).\n\n【Actionable Bridging Recommendations / 落地调适建议】\n1. Diversify Feedback Channels: Combine open brainstorming with anonymous pre-meeting written inputs or small-group breakout sessions so engineers can share candid critiques without public face-threat.\n2. Practice Metacommunication: Explicitly discuss expectations around titles, dissent, and decision timelines during team onboarding rather than assuming universal workplace norms.\n3. Balance Short-Term & Long-Term Goals: Pair quarterly milestones with a shared multi-year vision to align both sides' time horizons.\n\n【中文答题骨架】\n维度拆解（PDI 权力距离 + IDV 个人/集体主义 + LTO 长短期导向 + 霍尔高低语境）→ 双向心理误判剖析 → 三条可操作建议（双轨反馈渠道、显性元沟通约定、兼顾短期指标与长期愿景）。",
      tip: "In case analyses, never just recite textbook definitions — tie EVERY dimension directly to a concrete clue in the case scenario! / 案例分析切忌空背定义，每个维度必须回扣题干具体细节。"
    },
    {
      id: "ice-6",
      type: "简答论述",
      chapter: "Unit 7: Identity, Prejudice & Ethics",
      title: "Overcoming Ethnocentrism and Stereotypes to Build Intercultural Competence (ICC)",
      prompt: "Analyze how ethnocentrism, stereotypes, prejudice, and discrimination progressively undermine intercultural communication. Drawing on Milton Bennett's DMIS and the Knowledge-Attitude-Skills-Mindfulness framework of Intercultural Communication Competence (ICC), discuss how university students can cultivate genuine intercultural competence.",
      keywords: [
        "Ethnocentrism vs. Cultural Relativism",
        "Stereotype / Prejudice / Discrimination",
        "Bennett's DMIS (Acceptance -> Adaptation)",
        "ICC: Knowledge, Attitude, Skills, Mindfulness"
      ],
      answer: "【Barriers Analysis / 障碍机制剖析】\n1. Ethnocentrism places one's own cultural norms at the moral center, fostering superiority, defensiveness, and dismissal of unfamiliar practices.\n2. Escalation Chain: Stereotypes (cognitive overgeneralizations — even 'positive' ones) filter perception via confirmation bias, easily escalating into Prejudice (affective hostility) and Discrimination (unfair exclusionary behavior).\n\n【Pathways to Cultivating ICC / 提升跨文化传播能力的四大支柱】\n1. Knowledge (Cognitive): Study core intercultural theories alongside deep mastery of both world civilizations and one's own cultural heritage; practice critical media literacy to question simplistic headlines.\n2. Attitude & Ethnorelativism (Affective): Move beyond Bennett's ethnocentric stages (Denial, Defense, Minimization) into Acceptance and Adaptation by embracing cultural relativism, humility, curiosity, and tolerance for ambiguity.\n3. Skills (Behavioral): Hone bilingual clarity, pragmatic sensitivity (e.g., compliment responses, small-talk boundaries), active listening, and nonverbal awareness (eye contact, space, silence).\n4. Mindfulness (Reflective): Pause automatic judgment during awkward cross-cultural moments, monitor emotional triggers, and treat initial assumptions as tentative hypotheses open to revision through real dialogue.\n\n【中文要点总结】\n障碍剖析（民族中心主义 + 刻板印象/偏见/歧视“脑-心-手”递进链）→ 结合贝内特 DMIS（跨过最小化迈向接受与适应）与 ICC 四要素（知识 Knowledge、态度 Attitude、技能 Skills、正念觉察 Mindfulness）提出大学生实践路径。",
      tip: "Combining the K-A-S-M (Knowledge, Attitude, Skills, Mindfulness) structure with Bennett's DMIS boundary (Minimization -> Acceptance) elevates any ICC essay to top-tier grading! / 用“知识-态度-技能-觉察”四维框架结合 DMIS 阶段跃迁，结构严密无懈可击。"
    },
    {
      id: "ice-7",
      type: "简答论述",
      chapter: "Unit 7: Identity, Prejudice & Ethics",
      title: "Case Analysis: Face-Negotiation Theory and Time Orientation in Multicultural Teams",
      prompt: "Case: During a multinational R&D sprint, a German lead bluntly points out flaws in an East Asian teammate's prototype during a full-team meeting, leaving the teammate silent and disengaged thereafter. Later that afternoon, the German lead grows irritated when a Brazilian partner pauses a scheduled milestone review for 20 minutes to warmly welcome an unexpected senior client. Diagnose both incidents using Stella Ting-Toomey's Face-Negotiation Theory and Edward T. Hall's M-Time vs. P-Time model, then draft a practical 'Team Communication Charter'.",
      keywords: [
        "Face-Negotiation Theory (Ting-Toomey)",
        "Self-face vs. Other-face / Mutual-face",
        "M-Time vs. P-Time (Hall)",
        "Conflict styles (Dominating vs. Avoiding)",
        "Team Communication Charter"
      ],
      answer: "【Dual Conflict Diagnosis / 双重冲突理论诊断】\n1. Incident One — Face-Negotiation Theory (Stella Ting-Toomey): Face is universal, yet individualistic/low-context cultures (e.g., Germany) emphasize Self-face protection and direct, issue-focused critique, whereas collectivistic/high-context East Asian norms prioritize Other-face and Mutual-face harmony. Publicly faulting the prototype constituted a severe face-threatening act (FTA), prompting the teammate's withdrawal (Avoiding style).\n2. Incident Two — Time Orientation (Edward T. Hall): Germany exemplifies Monochronic time (M-time), viewing schedules as strict commitments where interrupting an agenda signals disrespect. Brazil leans Polychronic (P-time), where nurturing human relationships and honoring VIP visitors naturally outweighs rigid timetable adherence.\n\n【Team Communication Charter / 跨文化团队沟通宪章】\n1. Feedback Protocol: Adopt 'praise in public, critique constructively in private' or structured written peer reviews focusing on shared quality rubrics.\n2. Schedule Protocol: Distinguish 'Hard Deadlines' (non-negotiable technical milestones) from 'Flexible Buffer Windows' (relationship/client calls), with clear advance notice rules.\n3. Cultural Bridge & Check-ins: Rotate meeting facilitators and establish brief metacommunication check-ins ('Let me summarize to make sure we share the same takeaway') so subtle reservations surface safely.\n\n【中文要点总结】\n冲突一（丁允珠面子协商：自我面子直接批驳 vs 他人/相互面子受损而回避）；冲突二（霍尔单向时间观严守议程 vs 多向时间观关系优先）；对策落脚在“反馈规则 + 刚性/弹性日程分级 + 元沟通确认”三项团队宪章。",
      tip: "Structure dual-incident cases symmetrically: Incident 1 (Theory + Mechanism) -> Incident 2 (Theory + Mechanism) -> Unified Charter (3 concrete rules). / 双场景案例题坚持“场景一诊断 + 场景二诊断 + 统一治理宪章”三段式，得分点一目了然。"
    },
    {
      id: "ice-8",
      type: "简答论述",
      chapter: "Unit 9: Business & Communicating China",
      title: "Critical Essay: Countering Selective Media Framing and Telling China's Stories Well",
      prompt: "International coverage of China often exhibits noticeable perception gaps between external media narratives and lived reality. Drawing on Agenda-Setting/Framing theory, Cultural Discount, and Glocalization, analyze why such gaps persist and propose concrete strategies for young communicators to tell China's stories authentically and effectively to global audiences.",
      keywords: [
        "Agenda-Setting & Framing",
        "Selective omission bias",
        "Cultural Discount & Glocalization",
        "Micro-level human stories",
        "Shared human values / Mutual learning"
      ],
      answer: "【Why Perception Gaps Persist / 认知鸿沟成因】\n1. Media Agenda-Setting & Selective Framing: Media outlets shape not only what audiences think about (McCombs & Shaw) but how they interpret events through selective framing (Entman). Highlighting isolated disputes while omitting broader socio-economic data and everyday voices entrenches outdated stereotypes.\n2. Cultural Discount in Communication: Relying solely on abstract slogans or literal translations of culturally dense concepts widens comprehension barriers for international audiences lacking shared historical context.\n\n【Strategic Recommendations for Youth Communicators / 青年讲好中国故事的三大路径】\n1. Macro Themes via Micro Human Narratives: Anchor broad topics — green transition, sci-tech innovation, rural revitalization, rule of law — in relatable personal stories (e.g., young researchers, forest guardians, artisans) backed by transparent empirical evidence.\n2. Glocalized Framing & Shared Values: Connect Chinese concepts ('harmony without uniformity', ecological civilization) to universal human concerns such as climate stewardship, equitable opportunity, and technological ethics.\n3. Dialogic Multimodal Storytelling: Leverage short-form video, podcasts, interactive campus exchanges, and candid two-way dialogue — avoiding defensive lecturing — so international audiences experience an open, multidimensional, and credible China.\n\n【中文要点总结】\n理论诊断（议程设置/选择性框架 + 文化折扣）→ 破局三策（宏大主题微观个体叙事、全球本土化对接人类共同价值、多模态平等对话替代单向说教）。",
      tip: "Avoid empty slogans in international-communication essays! Pair communication theory (Framing + Cultural Discount + Glocalization) with concrete storytelling tactics ('macro themes, micro human stories'). / 切忌空喊口号，用传播学理论+“宏大主题微观切口”实操策略瞬间拉开档次。"
    },
    {
      id: "ice-9",
      type: "中英翻译",
      chapter: "Unit 9: Business & Communicating China",
      title: "Intercultural Translation Task: The Chinese Dream and Shared Global Aspirations",
      prompt: "Below is an overly literal ('Chinglish') draft of a Chinese public-diplomacy passage:\n\"To realize the Chinese nation's great revival is modern time's biggest dream of Chinese people. Different from the 'American Dream' emphasizing personal success, the 'Chinese Dream' ties country rich-strong, nation revival, and people happiness tightly together. It is not only Chinese people's own dream, also breathes together with world countries' people's dream of pursuing peace and development.\"\nRevise and translate this passage into idiomatic, authoritative academic English, and explain at least three intercultural translation improvements you made.",
      keywords: [
        "the great rejuvenation of the Chinese nation",
        "Unlike / In contrast to",
        "national prosperity, national rejuvenation, and the people's well-being",
        "closely connected with / aspirations",
        "Hypotaxis & official terminology"
      ],
      answer: "【中文原文参考】\n实现中华民族伟大复兴是近代以来中华民族最伟大的梦想。与强调个人成功的“美国梦”不同，“中国梦”把国家富强、民族振兴与人民幸福紧密联系在一起。它不仅是属于中国人民的梦想，也与世界各国人民追求和平与发展的梦想息息相通。\n\n【High-Scoring Model Translation / 高分权威译文】\nRealizing the great rejuvenation of the Chinese nation is the greatest dream of the Chinese people in modern times. Unlike the \"American Dream\", which focuses largely on individual success, the \"Chinese Dream\" closely integrates national prosperity, national rejuvenation, and the people's well-being. It is not only a dream belonging to the Chinese people, but also one that resonates deeply with the aspirations of people around the world for peace and development.\n\n【Key Translation Strategies / 核心改译技巧】\n1. Official Terminology: Replaced 'great revival' and 'country rich-strong' with standard diplomatic renderings: 'the great rejuvenation of the Chinese nation' and 'national prosperity, national rejuvenation, and the people's well-being'.\n2. Hypotactic Subordination (形合升级): Transformed the awkward pre-modifier ('Different from the American Dream emphasizing...') into a smooth non-restrictive relative clause ('Unlike the \"American Dream\", which focuses largely on...').\n3. Idiomatic Metaphor Rendering: Converted the literal 'breathes together with' (息息相通) into natural English collocation 'resonates deeply with' / 'is closely connected with' + 'aspirations' (avoiding repetitive 'dream').",
      tip: "Never repeat 'dream' four times in three sentences — vary with 'aspirations' and convert heavy Chinese pre-modifiers into clean English relative clauses! / 善用非限制性定语从句拆解中文长前置定语，并用 aspirations 避免 dream 重复。"
    },
    {
      id: "ice-10",
      type: "中英翻译",
      chapter: "Unit 9: Business & Communicating China",
      title: "Intercultural Translation Task: Innovation-Driven Development and Sci-Tech Self-Reliance",
      prompt: "Revise the following literal draft into authoritative, fluent international English suitable for a global science-and-economy briefing, paying close attention to official terminology and participial subordination:\n\"In recent years, China deeply carried out the strategy of exciting China by science and education and the innovation-driving development plan, speeding up to realize high-level technology self-standing and self-strengthening. From fast trains, new energy cars to AI, China is changing from 'Made in China' to 'Created in China', putting strong power into global science innovation.\"",
      keywords: [
        "invigorating China through science and education",
        "innovation-driven development strategy",
        "greater self-reliance and strength in science and technology",
        "transform from ... to ...",
        "inject strong momentum into"
      ],
      answer: "【中文原文参考】\n近年来，中国深入实施科教兴国战略和创新驱动发展战略，加快实现高水平科技自立自强。从高速铁路、新能源汽车到人工智能，中国正加速从“中国制造”向“中国创造”转型，为全球科技创新注入强劲动力。\n\n【High-Scoring Model Translation / 高分权威译文】\nIn recent years, China has vigorously implemented the strategy of invigorating China through science and education as well as the innovation-driven development strategy, accelerating efforts to achieve greater self-reliance and strength in science and technology. From high-speed railways and new energy vehicles to artificial intelligence, China is rapidly transforming from \"Made in China\" to \"Created in China\", injecting strong momentum into global scientific and technological innovation.\n\n【Key Translation Strategies / 核心改译技巧】\n1. Accurate Verb & Term Choices: Replaced Chinglish 'exciting China' with official 'invigorating China through science and education', and 'self-standing' with 'greater self-reliance and strength in science and technology'.\n2. Tense Alignment: Used present perfect ('has vigorously implemented') for 'In recent years' (近年来) and present continuous ('is rapidly transforming') for ongoing industrial transition.\n3. Participial Clauses (分词降格): Converted trailing coordinate actions into crisp present-participle clauses ('accelerating efforts to...', 'injecting strong momentum into...'), avoiding comma splices and choppy run-on sentences.",
      tip: "Remember the golden verb 'invigorate' for 科教兴国 (never 'excite' or 'wake up'), and 'inject strong momentum into' for 注入强劲动力! / 牢记 invigorate、greater self-reliance and strength 与 inject strong momentum into 三大高频金词块。"
    },
    {
      id: "ice-11",
      type: "中英翻译",
      chapter: "Unit 9: Business & Communicating China",
      title: "Intercultural Translation Task: Ecological Civilization and Law-Based Governance",
      prompt: "Translate and polish the following literal draft on ecological governance and the rule of law into idiomatic academic English, and briefly explain why 'rule of law' must not be confused with 'rule by law':\n\"Under the idea guidance that green water and green mountains are gold and silver mountains, China insists on humans and nature living harmoniously together and walks firmly on a green, low-carbon, high-quality road. At the same time, China keeps pushing all-round rule by law, using strict legal systems to protect the ecology and giving a solid guarantee for building a Beautiful China.\"",
      keywords: [
        "Lucid waters and lush mountains are invaluable assets",
        "harmony between humanity and nature",
        "advancing law-based governance in all areas",
        "rule of law vs. rule by law",
        "safeguarding / providing a solid guarantee"
      ],
      answer: "【中文原文参考】\n在“绿水青山就是金山银山”理念的指引下，中国坚持人与自然和谐共生，坚定走绿色低碳的高质量发展之路。同时，中国不断推进全面依法治国，以严格的法律制度守护生态环境，为建设美丽中国提供坚实保障。\n\n【High-Scoring Model Translation / 高分权威译文】\nGuided by the philosophy that \"lucid waters and lush mountains are invaluable assets\", China upholds harmony between humanity and nature and stays firmly committed to a path of green, low-carbon, and high-quality development. Meanwhile, China continues to advance law-based governance in all areas, safeguarding the ecological environment through rigorous legal institutions and providing a solid guarantee for building a Beautiful China.\n\n【Key Translation Strategies & Distinction / 核心技巧与辨析】\n1. 'Rule of Law' vs. 'Rule by Law': 'Rule of law' (法治 / law-based governance) emphasizes supremacy of law, fairness, and accountability for all; 'rule by law' carries an instrumental connotation of ruling merely via decrees. International communication strictly uses 'rule of law' or 'advancing law-based governance in all areas'.\n2. Concise Past-Participle Opener: Replaced wordy 'Under the idea guidance that...' with crisp 'Guided by the philosophy that...'.\n3. Official Ecological Idiom: Rendered 绿水青山就是金山银山 as 'Lucid waters and lush mountains are invaluable assets.' instead of literal 'gold and silver mountains'.",
      tip: "Start with 'Guided by the philosophy that...' and ALWAYS distinguish 'rule of law' (法治) from 'rule by law' (以法驭民的工具化含义) in both exams and international discourse! / 过去分词开头极其干练，法治译名严守 rule of law / law-based governance。"
    },
    {
      id: "ice-12",
      type: "中英翻译",
      chapter: "Unit 9: Business & Communicating China",
      title: "Intercultural Translation Task: Intangible Cultural Heritage and Mutual Learning Among Civilizations",
      prompt: "Refine the following literal draft into eloquent, publication-ready international English suitable for an intercultural youth forum:\n\"Holding the concept of 'peace without sameness', China actively pushes civilization exchanges and mutual learning. In recent years, borrowing short videos, VR and other digital technologies, more and more Chinese non-material cultural heritage goes out to the world, greatly cutting the 'cultural discount' in cross-cultural spread. Contemporary youth should harden cultural confidence while using language international audiences understand to tell China's stories well.\"",
      keywords: [
        "harmony without uniformity",
        "exchanges and mutual learning among civilizations",
        "intangible cultural heritage",
        "cultural discount",
        "cultural confidence / resonate with"
      ],
      answer: "【中文原文参考】\n秉持“和而不同”的理念，中国积极推动文明交流互鉴。近年来，借助短视频、虚拟现实等数字技术，越来越多中国非物质文化遗产走向世界，大幅降低了跨文化传播中的“文化折扣”。当代青年应当在坚定文化自信的同时，用国际受众听得懂的语言讲好中国故事。\n\n【High-Scoring Model Translation / 高分权威译文】\nUpholding the philosophy of \"harmony without uniformity\", China actively promotes exchanges and mutual learning among civilizations. In recent years, empowered by digital technologies such as short videos and virtual reality, a growing number of Chinese intangible cultural heritage items have reached global audiences, significantly reducing the \"cultural discount\" in intercultural communication. While strengthening cultural confidence, contemporary youth should tell China's stories well in a language that international audiences can easily understand and resonate with.\n\n【Key Translation Strategies / 核心改译技巧】\n1. Standard UNESCO & Cultural Terms: Corrected 'peace without sameness' -> 'harmony without uniformity'; 'non-material cultural heritage' -> UNESCO standard 'intangible cultural heritage' (ICH); 'harden cultural confidence' -> 'strengthen cultural confidence'.\n2. Elevated Participle Framing: Used 'Upholding...', 'empowered by...' (replacing 'borrowing'), and resultative 'significantly reducing...' to build rich English syntactic hierarchy.\n3. Audience-Centered Closure: Added 'and resonate with' (产生共鸣) alongside 'understand' to capture the true communicative goal of intercultural storytelling.",
      tip: "Pairing 'Upholding...' + 'empowered by...' + 'significantly reducing...' creates textbook-level academic rhythm; remember UNESCO's exact phrase 'intangible cultural heritage'! / 三个分词结构撑起英文高级句式骨架，联合国标准译名 intangible cultural heritage 切勿拼错。"
    },
    {
      id: "ice-13",
      type: "简答论述",
      chapter: "Unit 2: Hall's Context & Time",
      title: "Workplace Applications of Hall's High/Low-Context and Monochronic/Polychronic Time Frameworks",
      prompt: "Drawing on Edward T. Hall's frameworks of High-Context vs. Low-Context communication ('Beyond Culture', 1976) and Monochronic (M-Time) vs. Polychronic (P-Time) orientations ('The Dance of Life', 1983), analyze how these two dimensions interact across three workplace scenarios: (1) cross-border project emails and meeting feedback, (2) commercial contract negotiations, and (3) scheduling, punctuality, and client interruptions. Propose concrete management practices that help multinational teams operate effectively across both orientations.",
      keywords: [
        "Edward T. Hall",
        "High-Context vs. Low-Context",
        "Monochronic (M-Time) vs. Polychronic (P-Time)",
        "Workplace emails / contracts / scheduling",
        "Dual-norm workplace alignment"
      ],
      answer: "【English Model Answer / 英文核心作答】\n1. Theoretical Integration (Edward T. Hall):\n   - High-Context vs. Low-Context ('Beyond Culture', 1976) explains where communicative meaning resides: implicit shared background, relationships, and nonverbal cues (High-Context, e.g., China, Japan, Arab states) versus explicit, literal verbal codes (Low-Context, e.g., Germany, Switzerland, the United States).\n   - Monochronic (M-Time) vs. Polychronic (P-Time) ('The Dance of Life', 1983) explains how cultures organize time: linear, compartmentalized schedules emphasizing one task at a time and strict punctuality (M-Time) versus fluid, circular time emphasizing multitasking and prioritizing human relationships over rigid agendas (P-Time).\n   - Crucially, these two dimensions frequently cluster together: Low-Context cultures tend to be M-Time, whereas High-Context cultures often exhibit P-Time flexibility.\n\n2. Analysis Across Three Workplace Scenarios:\n   - Scenario 1 — Project Emails & Meeting Feedback: A Low-Context/M-Time manager sends concise, bullet-pointed emails getting straight to problems and expects blunt verbal disagreement during timed agenda slots. A High-Context/P-Time colleague builds relational warmth first, couches criticism indirectly ('perhaps we could reconsider...'), and interprets abrupt bluntness as hostility rather than efficiency.\n   - Scenario 2 — Commercial Contract Negotiations: Low-Context/M-Time negotiators treat the signed contract as an exhaustive, binding blueprint drafted quickly to close the deal. High-Context/P-Time negotiators invest upfront time in banquets, personal rapport, and trust-building, viewing the contract as a flexible milestone in an evolving long-term partnership.\n   - Scenario 3 — Scheduling, Punctuality & Interruptions: When an M-Time director sees a P-Time partner take an unexpected senior client's call mid-meeting or arrive 15 minutes late after chatting in the hallway, the M-Time director perceives disrespect; conversely, the P-Time partner views cutting off a valued relationship simply to obey a clock as cold and mechanistic.\n\n3. Practical Management Strategies:\n   - Separate 'Relational Buffer Time' from 'Hard Technical Milestones' on shared calendars.\n   - Combine explicit written action summaries (satisfying Low-Context/M-Time clarity) with respectful private pre-briefings and relationship check-ins (honoring High-Context/P-Time harmony).\n   - Train teams to decode implicit hesitation ('that may be slightly challenging' often signals a polite 'no') without stereotyping individuals.\n\n【中文要点精析】\n1. 理论联动：霍尔高低语境（《超越文化》）常与单/多向时间观（《生命的舞蹈》）高度耦合——低语境多伴随单向时间观（直白、线性、重日程），高语境多伴随多向时间观（含蓄、弹性、重关系）。\n2. 三大职场场景剖析：①邮件与会议反馈（开门见山 vs 铺垫委婉）；②商务签约谈判（契约即终局条款 vs 信任先行、契约为长期合作起点）；③日程与突发插队（视打断为不尊重 vs 视顾全人情为礼貌）。\n3. 跨文化管理对策：明确区分“刚性技术节点”与“弹性关系缓冲窗”、推行“会前私下沟通 + 会后书面纪要”双轨制，双向调适而非单边同化。",
      tip: "Connect Hall's two books explicitly ('Beyond Culture' for Context; 'The Dance of Life' for M/P-Time) and show how Low-Context + M-Time vs. High-Context + P-Time reinforce each other in real workplaces! / 明确点出两部著作与维度耦合机制，三场景对照逻辑极强。"
    },
    {
      id: "ice-14",
      type: "简答论述",
      chapter: "Unit 8: Adaptation & Culture Shock",
      title: "Longitudinal Intercultural Adaptation: Oberg's U/W-Curve Dynamics and Berry's Four Acculturation Strategies",
      prompt: "Analyze the longitudinal psychological journey of international students or expatriates using Kalervo Oberg's Culture Shock model (U-Curve and Gullahorn & Gullahorn's W-Curve extension) alongside John Berry's two-dimensional acculturation framework (Integration, Assimilation, Separation, Marginalization). Explain (1) why the Crisis stage and Re-entry (Reverse) Culture Shock occur, (2) how Berry's four strategies differ in psychological outcomes, and (3) what proactive steps individuals and host institutions can take to foster healthy integration.",
      keywords: [
        "Kalervo Oberg (1960)",
        "U-Curve & W-Curve (Re-entry Shock)",
        "John Berry's Acculturation Matrix",
        "Integration / Assimilation / Separation / Marginalization",
        "Intercultural support & resilience"
      ],
      answer: "【English Model Answer / 英文核心作答】\n1. Dynamics of the U-Curve and W-Curve (Oberg, Lysgaard, Gullahorn & Gullahorn):\n   - Culture Shock (Kalervo Oberg, 1960) arises from the sudden loss of familiar social signs, linguistic cues, and everyday scripts upon entering a foreign environment.\n   - The U-Curve traces four phases abroad: (1) Honeymoon (novelty and euphoria), (2) Crisis/Hostility (when routine friction in housing, academics, and unspoken social rules triggers fatigue, irritability, and homesickness), (3) Recovery/Adjustment (gradual acquisition of local pragmatic competence and humor), and (4) Adaptation/Mastery (comfortable bicultural functioning).\n   - The W-Curve adds a second dip upon returning home: Re-entry (Reverse) Culture Shock. It frequently feels even more jarring than initial culture shock because returnees expect homecoming to be effortless, failing to anticipate how deeply their own perspectives have evolved and how much their home society and peer networks have changed during their absence.\n\n2. John Berry's Four Acculturation Strategies & Psychological Outcomes:\n   - Defined by two independent axes: (a) Maintaining one's heritage cultural identity (Yes/No) and (b) Actively participating in the host society (Yes/No):\n     - **Integration (Yes / Yes)**: Preserves heritage roots while engaging warmly with host nationals. Empirical studies consistently show Integration yields the lowest acculturative stress and highest academic/workplace well-being.\n     - **Assimilation (No / Yes)**: Abandons heritage identity to blend completely into the host culture; may speed short-term conformity but risks identity loss and alienation from family roots.\n     - **Separation (Yes / No)**: Maintains strong heritage ties exclusively inside co-national enclaves while avoiding host interaction; reduces daily anxiety temporarily but limits language growth and career mobility.\n     - **Marginalization (No / No)**: Loses connection with heritage culture while experiencing rejection or withdrawal from the host society; produces severe isolation and the highest psychological distress.\n\n3. Fostering Healthy Integration:\n   - Individual Level: Cultivate tolerance for ambiguity, build dual social networks (both co-national support and local friendships), practice reflective journaling, and prepare mentally for re-entry before returning home.\n   - Institutional Level: Provide structured pre-departure and re-entry workshops, peer-mentoring buddy programs, accessible counseling, and inclusive campus/workplace policies that value cultural diversity rather than demanding one-way assimilation.\n\n【中文要点精析】\n1. U 型与 W 型曲线深层动因：出国危机期源于熟悉参照系丧失后的日常摩擦累积；回国“逆向文化休克”（W 型第二谷底）往往更令人猝不及防，因归国者缺乏心理预期，忽略了“自我观念更新”与“母国环境变迁”的双重错位。\n2. 贝里四策略心理绩效对照：整合（双高，心理压力最小、适应最优）、同化（弃母融新，易致身份迷失）、分离（保母拒新，圈层封闭发展受限）、边缘化（双低，双重孤立压力最大）。\n3. 个人与机构双层支持：个人保持模糊容忍度并建立“母文化+东道国”双社交圈、提前做好归国心理建设；机构提供行前/归国培训与多元包容机制。",
      tip: "Contrast U-Curve vs. W-Curve by highlighting the 'expectation gap' behind Reverse Culture Shock, and always frame Berry's four strategies as a 2x2 matrix rather than a single linear spectrum! / 紧扣“预期落差”解释逆向休克，用二维四象限剖析贝里模型，论点极具深度。"
    },
    {
      id: "ice-15",
      type: "简答论述",
      chapter: "Unit 7: Identity, Prejudice & Ethics",
      title: "Managing Intercultural Conflict: Ethnocentrism, Stereotyping, and Ting-Toomey's Face-Negotiation Theory",
      prompt: "Explain how ethnocentrism and stereotyping act as cognitive and attitudinal catalysts for intercultural conflict, and examine how Stella Ting-Toomey's Face-Negotiation Theory accounts for diverging conflict management styles across cultures. Propose a step-by-step mindful conflict-resolution strategy for handling high-stakes disagreements in multicultural settings.",
      keywords: [
        "Ethnocentrism",
        "Stereotyping & Out-group homogeneity",
        "Stella Ting-Toomey's Face-Negotiation Theory",
        "Self-face vs. Other-face / Mutual-face",
        "Mindful integrative conflict resolution"
      ],
      answer: "【English Model Answer / 英文核心作答】\n1. Ethnocentrism and Stereotyping as Conflict Catalysts:\n   - **Ethnocentrism** positions one's own cultural worldview as the natural benchmark of rationality and morality. In disagreements, ethnocentric communicators interpret unfamiliar negotiation styles as 'unprofessional', 'dishonest', or 'aggressive' rather than culturally different.\n   - **Stereotyping** (oversimplified, rigid group generalizations reinforced by the out-group homogeneity effect) locks communicators into confirmation bias. Even seemingly 'positive' stereotypes erase individuality, impose an ascribed identity onto the counterpart, and rapidly escalate into affective prejudice and defensive hostility when conflict surfaces.\n\n2. Stella Ting-Toomey's Face-Negotiation Theory in Conflict Management:\n   - Core Premise: 'Face' — one's claimed sense of positive social image and dignity — is a universal human concern, yet cultures differ sharply in whose face is prioritized and how facework is performed during conflict.\n   - **Individualistic / Low-Context Cultures** emphasize **Self-face** protection and autonomy. In conflict, speakers prefer direct verbal confrontation, explicit problem-solving, or **Dominating / Competing** styles to defend personal stance and factual accuracy.\n   - **Collectivistic / High-Context Cultures** emphasize **Other-face** and **Mutual-face** preservation alongside group harmony. Communicators rely on preventive facework, indirect hints, third-party mediation, and **Avoiding, Obliging, or Compromising** styles so neither party suffers public humiliation.\n   - Conflict Escalation Mechanism: When a Low-Context party delivers blunt public critique (protecting Self-face/truth), a High-Context partner experiences severe face-loss and withdraws; the Low-Context party then misreads withdrawal through an ethnocentric stereotype ('they are evasive'), trapping both sides in an escalating spiral.\n\n3. Mindful Intercultural Conflict-Resolution Strategy:\n   - Step 1 — Suspend Ethnocentric Judgment (Mindfulness): Reframe friction as a clash of cultural norms rather than personal malice, and check one's own stereotypes.\n   - Step 2 — Practice Preventive & Restorative Facework: Affirm mutual respect and shared goals before addressing contentious issues; deliver critical feedback privately and focus strictly on issues rather than personal identity.\n   - Step 3 — Pursue Integrative (Collaborating) Solutions: Combine high assertiveness with high cooperativeness — inviting quiet voices via structured channels and co-designing win-win outcomes that protect both Self-face and Mutual-face.\n\n【中文要点精析】\n1. 冲突催化剂：民族中心主义将本文化视为唯一合理标尺，把文化差异曲解为品行问题；刻板印象与外群体同质性效应制造归属标签与证实偏见，点燃防御与敌意。\n2. 丁允珠面子协商理论剖析：面子是人类普遍需求，但西方个人主义/低语境重自我面子（Self-face）与直接/竞争策略，东方集体主义/高语境重他人/相互面子（Other/Mutual-face）与回避/顺应/第三方斡旋；双方误读彼此护面方式极易陷入冲突升级螺旋。\n3. 正念冲突调解三步：觉察并悬置民族中心评判 → 运用预防与修复性面子工作（私下对事不对人）→ 转向高坚定+高合作的“整合协作（Integrating/Collaborating）”双赢方案。",
      tip: "Highlight Ting-Toomey's key insight that face is UNIVERSAL (not 'Asian-only') — what varies is Self-face vs. Other/Mutual-face focus and preventive vs. restorative facework! / 强调“面子普遍存在，只是关注对象与护面策略不同”，是拿高分的理论精髓。"
    },
    {
      id: "ice-16",
      type: "中英翻译",
      chapter: "Unit 9: Business & Communicating China",
      title: "Standard English Renderings and Discourse Explanations of Five Key Chinese Cultural and Ecological Concepts",
      prompt: "Provide the authoritative standard English rendering for each of the five classic Chinese cultural, diplomatic, and ecological concepts listed below (replacing literal 'Chinglish' traps), explain its core meaning in international discourse, and write one natural academic English sentence illustrating each term:\n1) Ren yu ziran hexie gongsheng (avoid literal: 'humans and nature living peacefully side by side')\n2) Qiutong cunyi (avoid literal: 'looking for same points and saving different points')\n3) Lvshui qingshan jiushi jinshan yinshan (avoid literal: 'green water and green hills are gold and silver mountains')\n4) Feiwuzhi wenhua yichan (avoid literal: 'non-material old cultural property')\n5) Gaozhiliang fazhan (avoid literal: 'high-speed big-quantity development')",
      keywords: [
        "harmony between humanity and nature",
        "seeking common ground while reserving differences",
        "lucid waters and lush mountains are invaluable assets",
        "intangible cultural heritage",
        "high-quality development"
      ],
      answer: "【Authoritative Renderings & Discourse Explanations / 权威英译与外宣阐释】\n\n1. 人与自然和谐共生 -> **harmony between humanity and nature**\n   - Discourse Explanation: Rooted in the classical Chinese philosophical ideal of 'unity of heaven and humanity', this concept frames human society as an integral part of the ecosystem rather than its conqueror, aligning closely with global sustainability and biodiversity discourse.\n   - Sample Sentence: China's modernization prioritizes *harmony between humanity and nature*, integrating ecological conservation into long-term urban and rural planning.\n\n2. 求同存异 -> **seeking common ground while reserving differences**\n   - Discourse Explanation: A cornerstone principle of Chinese diplomacy and intercultural dialogue emphasizing pragmatic cooperation on shared interests (peace, climate, trade) while respectfully acknowledging political, cultural, and historical diversity rather than demanding uniformity.\n   - Sample Sentence: Guided by the spirit of *seeking common ground while reserving differences*, international partners can sustain constructive dialogue despite diverging cultural perspectives.\n\n3. 绿水青山就是金山银山 -> **lucid waters and lush mountains are invaluable assets**\n   - Discourse Explanation: Replaces literal 'gold and silver mountains' with 'invaluable assets' through functional equivalence, conveying clearly to global readers that healthy ecosystems and economic prosperity are mutually reinforcing rather than a zero-sum trade-off.\n   - Sample Sentence: Guided by the conviction that *lucid waters and lush mountains are invaluable assets*, former mining counties have successfully transformed into thriving eco-tourism hubs.\n\n4. 非物质文化遗产 -> **intangible cultural heritage** (abbreviation: ICH)\n   - Discourse Explanation: Adopts the exact UNESCO international convention terminology covering living traditions, performing arts, festive rituals, and traditional craftsmanship (such as the 24 Solar Terms and traditional tea-processing techniques), ensuring instant global institutional recognition.\n   - Sample Sentence: Digital storytelling has helped China's *intangible cultural heritage* reach younger global audiences while significantly reducing cultural discount.\n\n5. 高质量发展 -> **high-quality development**\n   - Discourse Explanation: Captures China's strategic shift away from resource-intensive, quantity-driven expansion toward innovation-led, green, coordinated, open, and inclusive growth that improves people's well-being.\n   - Sample Sentence: Technological self-reliance and green manufacturing have become the twin engines powering China's *high-quality development*.\n\n【中文翻译与外宣要点总结】\n1. 严格对接国际组织与权威外宣标准译名（如联合国教科文组织标准词 intangible cultural heritage），杜绝字面硬译（Chinglish）。\n2. 运用奈达“功能对等（Functional Equivalence）”处理中文四字格与比喻意象（将“金山银山”转为 invaluable assets、将“绿/青”雅化为头韵 lucid / lush），既保文化意境又契合英语受众认知习惯。",
      tip: "Memorize the exact spelling of all 5 authoritative phrases — especially 'lucid', 'lush', 'invaluable assets', 'reserving differences', and 'intangible'! / 五大高频权威词组必须逐字母精确拼写，配一句地道例句即可稳拿翻译阐释双满分。"
    }
  ]
};
