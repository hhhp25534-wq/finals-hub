window.NCU_DATA = window.NCU_DATA || {};
window.NCU_DATA.ai_intro = {
  id: "ai_intro",
  name: "计算机科学导论 (CS Illuminated 全英版)",
  shortName: "计导全英",
  icon: "CS",
  accent: "#fbbf24",
  defaultExamDate: "2027-01-15",
  summary: "基于经典教材《Computer Science Illuminated (7th ed.)》全面覆盖第 1–9、13 及 15–16 章：12 张中英双语核心速记卡 + 150 道全英文精选客观题（配精确中文解析）+ 16 道全英文期末论述、计算与追踪大题。",
  cheatSheets: [
    {
      id: "ai-1",
      title: "Ch 1: The Big Picture（计算全景、分层抽象与计算机简史）",
      tag: "必考",
      points: [
        {
          k: "Computing System, Abstraction & Miller's Law",
          v: "Computing System 由 Hardware（硬件）、Software（软件）与它们管理的 Data（数据）组成。Abstraction（抽象）是移除复杂细节、仅保留当前目标所需信息的思维模型。Miller's Law（米勒定律）指出人类短期记忆一次约只能处理 7±2 个信息块，因此必须借助分层抽象来管理复杂计算系统。",
          tip: "高频辨析：抽象不是删除功能，而是隐藏底层实现细节以降低认知负荷（应对 Miller's Law 的 7 个信息块上限）。"
        },
        {
          k: "Six-Layer Onion Model（六层洋葱模型）",
          v: "由内到外依次为：① Information Layer（信息层：二进制数据表示）→ ② Hardware Layer（硬件层：门电路、CPU、存储器）→ ③ Programming Layer（程序设计层：指令与软件）→ ④ Operating Systems Layer（操作系统层：管理软硬件资源）→ ⑤ Applications Layer（应用层：解决领域问题）→ ⑥ Communication Layer（通信层：计算机网络与万维网）。",
          tip: "记忆口诀：信-硬-程-系-应-通（I-H-P-O-A-C），最内层是 Information，最外层是 Communication。"
        },
        {
          k: "Three Limits of Computing（计算的三大局限）",
          v: "① Hardware Limits（硬件局限：光速物理上限、芯片微缩与散热）；② Software Limits（软件局限：大型软件复杂度与可靠性缺陷）；③ Problem Limits（问题局限：存在不可解/不可判定问题如 Halting Problem，以及指数级难解问题 Intractable Problems）。",
          tip: "并非硬件无限升级就能解决所有问题，停机问题属于本质上的 Problem Limit。"
        },
        {
          k: "Pioneers & Milestone Machines（先驱人物与里程碑机器）",
          v: "Blaise Pascal（Pascaline 加减计算器）；Gottfried Leibniz（Stepped Reckoner 增设乘除）；Joseph Jacquard（打孔卡织布机 Loom）；Charles Babbage（Difference Engine 与首个通用机设计 Analytical Engine）；Ada Lovelace（为分析机编写首个算法，“第一位程序员”）；Herman Hollerith（1890 美国人口普查打孔卡片制表机，IBM 前身）；Alan Turing（图灵机与图灵测试）；ENIAC（电子管十进制机）、EDVAC（存储程序思想）、UNIVAC I（首台商用机）。",
          tip: "易混人物：Jacquard 把打孔卡用于织布，Hollerith 把打孔卡用于人口普查数据处理，Babbage 设计分析机，Lovelace 写首个算法。"
        },
        {
          k: "4 Hardware & 5 Software Generations（软硬件代际演进）",
          v: "硬件四代：① 1st (1951–59) Vacuum Tubes 真空管；② 2nd (1959–65) Transistors 晶体管 + 磁芯内存；③ 3rd (1965–71) Integrated Circuits 集成电路；④ 4th (1971–今) LSI/VLSI 与 Microprocessor 微处理器。软件五代：① Machine & Assembly Language；② High-Level Languages (FORTRAN/COBOL/Lisp)；③ Systems Software (OS/Timesharing)；④ Structured Programming (C/Pascal/UNIX)；⑤ GUI/Windows、Object-Oriented Design、WWW 与移动云计算。",
          tip: "Peter Denning 提出 Computing 融合了 Theory（数学理论）、Abstraction（科学建模）与 Design（工程设计）三大范式。"
        }
      ],
      code: "Layers (Inner -> Outer): Information -> Hardware -> Programming -> OS -> Applications -> Communication\nHW Gens: 1.Vacuum Tubes | 2.Transistors | 3.ICs | 4.Microprocessors (LSI/VLSI)\nSW Gens: 1.Machine/Asm  | 2.HLL         | 3.OS  | 4.Structured/UNIX | 5.GUI/OOD/WWW"
    },
    {
      id: "ai-2",
      title: "Ch 2: Binary Values & Number Systems（进制与数制转换）",
      tag: "计算必考",
      points: [
        {
          k: "Number Sets & Positional Notation（数集与位权记数法）",
          v: "教材定义数集包含关系 N ⊂ Z ⊂ Q：Natural Numbers（自然数 0, 1, 2, ...）、Integers（整数含负数）、Rational Numbers（有理数即整数或两整数之商）。Base/Radix（基数 R）决定可用数字符号为 0 到 R-1；Positional Notation（位置记数法）中数值为 ∑ d_i × R^i，0 作为占位符（Placeholder）至关重要。",
          tip: "常见陷阱：八进制合法数字仅 0–7，因此 782 不是合法的 Base-8 数！十六进制用 0–9 与 A–F（10–15）。"
        },
        {
          k: "Why Binary?（为何计算机采用二进制）",
          v: "计算机在数学上【并不必须】使用二进制（任何进制理论上都可行）；选择二进制的根本原因是硬件工程优势——电子电路极易稳定、廉价地表示和区分高/低两种电压状态（Two-state electrical signals：0 与 1）。",
          tip: "高频判断陷阱：“Binary numbers MUST be used mathematically in computers” 是错的！是硬件实现偏好，而非数学必然。"
        },
        {
          k: "Base R ↔ Base 10 Conversions（任意进制与十进制互转）",
          v: "R → 10：按位权展开求和（如 257_8 = 2×8² + 5×8¹ + 7×8⁰ = 175_10）。10 → R：整数部分反复除以 R 取余数，直到商为 0，将所有余数【逆序（由下至上）】拼接（如 156_10 = 9C_16）。",
          tip: "余数顺序极易写反：第一次除法得到的余数是最低位（LSB），最后一次余数是最高位（MSB）。"
        },
        {
          k: "Binary ↔ Octal / Hex Grouping Trap（2/8/16 互转分组方向陷阱）",
          v: "因 8 = 2³、16 = 2⁴，二进制与八/十六进制可直接按 3 位或 4 位分组转换。关键陷阱：Binary → Octal/Hex 时【必须从右向左（Right-to-Left）】分组并在最左侧补 0；而 Octal/Hex → Binary 时每位独立展开为 3/4 位二进制，【从左到右或从右到左均可】！",
          tip: "千万记牢：二转八/十六只能从右往左分组；八/十六转二方向不限，但中间位必须补足 3 位或 4 位！"
        },
        {
          k: "Binary Arithmetic, Storage Units & Digital Divide",
          v: "二进制加法逢二进一（1+1=10₂，1+1+1=11₂）；减法向左借 1 当 2。存储单位：Bit（1 位 0/1）、Byte（8 bits）、Word（CPU 一次处理的位数，Word Length 为字长）；n 位可表示 2^n 种不同状态。Digital Divide（数字鸿沟）指不同群体在获取现代数字技术与互联网上的差距。",
          tip: "速算锚点：2⁷=128，2⁸=256，2¹⁰=1024，2¹⁶=65,536。"
        }
      ],
      code: "Binary -> Hex (Right-to-Left, 4 bits): 10110110_2 -> [1011][0110] -> B6_16\nBinary -> Oct (Right-to-Left, 3 bits): 1101011_2  -> [001][101][011] -> 153_8\nHex -> Binary (Left or Right, 4 bits): 9C_16      -> 1001 1100_2"
    },
    {
      id: "ai-3",
      title: "Ch 3: Data Representation & Compression（数据表示与压缩）",
      tag: "高频易错",
      points: [
        {
          k: "Compression Ratio, Bandwidth & Lossless vs. Lossy",
          v: "Bandwidth（带宽）是单位时间传输的比特/字节数。教材定义 Compression Ratio = Compressed Size / Original Size（介于 0 与 1 之间，越接近 0 压缩率越高/越紧）。Lossless（无损：可 100% 还原，如 RLE、Huffman、Keyword、PNG、GIF）；Lossy（有损：永久丢失部分次要信息换取高压缩，如 JPEG、MP3、MPEG）。",
          tip: "审题注意：400 KB 压成 120 KB，教材公式下 Compression Ratio = 120 / 400 = 0.30。"
        },
        {
          k: "Analog vs. Digital, PCM & Reclocking（模拟、数字与重定时）",
          v: "Analog Data（模拟数据）是连续表示（如水银温度计）；Digital Data（数字数据）是离散表示（Digitizing 将数据切分为独立元素编码）。PCM（Pulse Code Modulation）周期性采样模拟电压并量化为二进制。Reclocking（重定时/信号再生）在数字信号彻底劣化前将其恢复到标准高/低电平，因此数字信号抗噪能力远胜模拟信号。",
          tip: "关键术语：Reclocking 是数字信号不易因噪声永久失真的核心机制。"
        },
        {
          k: "Signed Integers, Overflow & Floating-Point（有符号整数与浮点）",
          v: "Sign-Magnitude（原码）存在 +0 和 -0 两个零且运算不便；Ten's Complement（十进制补码，k 位负数 = 10^k - I）与 Two's Complement（二进制补码，按位取反加 1，或 2^k - I）只有唯一零且加减统一（k 位范围 -2^(k-1) ~ 2^(k-1)-1）。Overflow（溢出）指运算结果超出固定位宽可表示范围。实数以 Radix Point（小数点）分隔整数与小数，Floating-Point 用 sign × mantissa × base^exp 表示。",
          tip: "8 位补码速算：-45 → +45 (00101101) 取反 (11010010) + 1 = 11010011₂。"
        },
        {
          k: "Text Encoding & Lossless Text Compression（文本编码与压缩）",
          v: "ASCII（7 位 128 字符，Extended ASCII 8 位 256 字符）；Unicode（ASCII 超集，最初 16 位并扩展覆盖全球文字）。三种无损文本压缩：① Keyword Encoding（高频词换单符号）；② Run-Length Encoding (RLE，连续重复字符记为标志+字符+次数，如 *A7）；③ Huffman Encoding（高频字符短码、低频长码，满足 Prefix Property 前缀性质——任一字符编码都不是另一编码的前缀，无需分隔符即可唯一解码）。",
          tip: "必考陷阱：RLE 在纯色块图像上效果好，但在普通英文文本（English text）上压缩效果极差，因为英文极少出现长串连续相同字母！"
        },
        {
          k: "Audio, Raster/Vector Images & Video Compression（音视频图像）",
          v: "音频 CD 标准：44,100 Hz 采样率、16-bit 量化、立体声。RGB 三原色（0–255）；HiColor（16-bit）、TrueColor（24-bit RGB）；Indexed Color（索引色用 256 色调色板代替 24-bit RGB，大幅【减小】文件体积）。Raster 光栅图：BMP（未压缩）、GIF（256 索引色/无损）、PNG（无损真彩）、JPEG（有损照片）；Vector 矢量图（SVG，几何公式描述，无限缩放不失真）。视频压缩：Temporal（帧间压缩：Keyframe 存完整画面，后续帧仅存差异 Delta）vs Spatial（帧内压缩：消除单帧内部冗余）。",
          tip: "三大高频坑：① Indexed Color 减小体积而非增大；② Keyframe 存的是【整帧完整图像】；③ Vector 图适合几何图形而非复杂照片。"
        }
      ],
      code: "Compression Ratio = Compressed / Original  (closer to 0 = tighter)\nTen's Comp (3 digits): -128 -> 1000 - 128 = 872\nTwo's Comp (8 bits):   -45  -> ~(00101101) + 1 = 11010011_2\nVideo: Temporal = between frames (Keyframe + deltas) | Spatial = within 1 frame"
    },
    {
      id: "ai-4",
      title: "Ch 4: Gates & Circuits（逻辑门、晶体管与组合/时序电路）",
      tag: "核心电路",
      points: [
        {
          k: "Voltage Thresholds & Six Basic Gates（电压阈值与六大基本门）",
          v: "数字电路中 0–2V 表示低电平二进制 0，2–5V 表示高电平二进制 1。描述门和电路的三种等价方式：Boolean Expression（布尔表达式）、Logic Diagram（逻辑图）与 Truth Table（真值表）。六大基本门：NOT (A')、AND (A·B)、OR (A+B)、XOR (A⊕B，相异为 1)、NAND ((A·B)')、NOR ((A+B)')。",
          tip: "XOR 与 OR 区别：当 A=1, B=1 时，OR 输出 1，XOR 输出 0。"
        },
        {
          k: "Transistor as an Electronic Switch（晶体管电子开关）",
          v: "硅半导体晶体管无机械运动部件，教材列出三端：Source（电源/输入线）、Base（基极控制信号）、Emitter（发射极接地）。构成 NOT 门原理：Base=1（高电平）时导通接地，输出被拉低为 0；Base=0（低电平）时截止断路，Source 高电平流向输出为 1。NAND 用 2 个晶体管串联，NOR 用 2 个晶体管并联，比 AND/OR 硬件更简洁。",
          tip: "简答题必背：Base=1 → 通向 Emitter 接地 → Output=0；Base=0 → 阻断接地 → Output=1。"
        },
        {
          k: "Combinational Circuits, Boolean Laws & Functional Completeness",
          v: "Combinational Circuit（组合电路）的输出【仅取决于当前输入】；Sequential Circuit（时序电路）输出还取决于先前状态（含记忆）。核心定律：DeMorgan's Laws：(A·B)' = A' + B' 与 (A+B)' = A'·B'；分配律 A(B+C)=AB+AC 且 A+BC=(A+B)(A+C)。NAND 单独（或 NOR 单独）具有 Functional Completeness（功能完备性），可搭建任意布尔电路。",
          tip: "DeMorgan 口诀：“断杠换号”——乘变加、加变乘，各自取反。"
        },
        {
          k: "Adders & Multiplexers（加法器与多路选择器）",
          v: "Half Adder（半加器）仅加 2 位 A、B（不含低位进位），输出 Sum = A⊕B，Carry = A·B；Full Adder（全加器）加 3 位（A、B、Carry-in），输出 Sum 与 Carry-out；Ripple-Carry Adder 串联多个全加器实现多位加法。Multiplexer（MUX 多路选择器）用 n 条选择控制线（Select Lines）从 2^n 条输入线中选出 1 条送往单输出；DEMUX 相反。",
          tip: "考题常问：3 条选择线的 MUX 最多管理 2³ = 8 条输入线；8 位加法需 8 个全加器（或 1 半加 + 7 全加）。"
        },
        {
          k: "NAND S-R Latch & Integrated Circuits（锁存器与芯片集成度）",
          v: "NAND S-R Latch 由两个交叉耦合的 NAND 门存储 1 bit 状态，为低电平有效（Active-Low）：S=1, R=1 为 Hold（保持当前状态）；S=0, R=1 置 X=1；S=1, R=0 清 X=0；S=0, R=0 非法禁用。芯片集成度分级：SSI（1–10 门）、MSI（10–100 门）、LSI（100–100,000 门）、VLSI（>100,000 门）。Gate-to-Pin Ratio（门脚比）越高，单芯片封装效率越高。",
          tip: "超级易错陷阱：教材中的 NAND S-R Latch 在 S=1, R=1 时是【保持状态 Hold】，千万别和 NOR Latch 的 0,0 搞混！"
        }
      ],
      code: "DeMorgan: (A * B)' = A' + B'   |   (A + B)' = A' * B'\nHalf Adder: Sum = A XOR B, Carry = A AND B\nNAND S-R Latch (Active-Low): S=1,R=1 -> HOLD | S=0,R=1 -> Set(X=1) | S=1,R=0 -> Reset(X=0)\nIC Scale: SSI(1-10) | MSI(10-100) | LSI(100-100K) | VLSI(>100K gates)"
    },
    {
      id: "ai-5",
      title: "Ch 5: Computing Components（冯·诺依曼架构与存储体系）",
      tag: "体系核心",
      points: [
        {
          k: "Units, SI Prefixes & Grace Hopper's Nanosecond",
          v: "主频单位 Hertz（Hz，每秒周期数）：kHz (10³)、MHz (10⁶)、GHz (10⁹)。时间小数词头：milli (10⁻³)、micro (10⁻⁶)、nano (10⁻⁹)、pico (10⁻¹²)；大数词头：kilo~peta (10³~10¹⁵ / 2¹⁰~2⁵⁰)。Grace Hopper 用约 11.8 英寸（~30 cm）的导线演示 1 纳秒内电信号最大传播距离。Bottleneck（瓶颈）指限制整体吞吐的最慢环节。",
          tip: "高频数零陷阱：140,000,000 Hz = 1.4×10⁸ Hz = 0.14 GHz（千万别看成 1.4 GHz，GHz 是 10⁹）！"
        },
        {
          k: "Stored-Program Concept & von Neumann Architecture",
          v: "Stored-Program Concept（存储程序概念）指指令与数据同存于主存。五大部件：Memory Unit、ALU（含 Registers）、Control Unit（含 PC 与 IR）、Input Unit、Output Unit，通过 Bus 总线互连。von Neumann Bottleneck 指 CPU 与内存间共享总线造成的带宽限制（指令与数据争用通道）。",
          tip: "CU 内最核心两个寄存器：PC（Program Counter，下一条指令地址）与 IR（Instruction Register，当前正执行的指令）。"
        },
        {
          k: "Memory Capacity, Addressability & Cache Locality",
          v: "Capacity（容量）指可寻址单元总数；Addressability（可寻址性）指每个可寻址内存单元包含的【比特数】（如 8-bit 字节编址机器 Addressability = 8）。n 位地址线可寻址 2^n 个单元。Cache（高速缓存）利用 Temporal Locality（时间局部性：刚访问的数据很快再用）与 Spatial Locality（空间局部性：相邻地址数据很快会用）加速访存。",
          tip: "高频概念题：An 8-bit byte-addressable machine has an addressability of 8 (bits per address)!"
        },
        {
          k: "Fetch-Execute Cycle & RAM vs. ROM Trap",
          v: "Fetch-Execute Cycle 四步：① Fetch next instruction（按 PC 取指进 IR，PC 递增）→ ② Decode instruction（CU 译码）→ ③ Get data if needed（取操作数）→ ④ Execute instruction（执行并写回）。RAM（易失、可读写）vs ROM（非易失、只读存固件）。关键陷阱：RAM 和 ROM 【都是随机存取 Random Access】，ROM 绝不是顺序存取！",
          tip: "两大必考判断：① ROM 支持 Random Access；② PC 永远指向“下一条”而非“当前正在执行”的指令。"
        },
        {
          k: "Secondary Storage & Parallel Architectures（辅存与并行计算）",
          v: "磁带（Magnetic Tape）是顺序存取；磁盘（HDD）是直接存取：Track（同心磁道）、Sector（扇区）、Block（单扇区存储的数据块）、Cylinder（柱面）。磁盘访问时间 Access Time = Seek Time（寻道）+ Latency（旋转延迟），另计 Transfer Rate（传输率）。光盘：CD-DA、CD-R（一次写入）、CD-RW（可擦写）、DVD、Blu-Ray（蓝紫激光波长更短容量更大）；SSD（闪存无机械部件）。并行架构：Pipelining（指令流水线重叠）、SIMD（同步并行：单指令多数据）、MIMD（多指令多数据）。",
          tip: "公式速记：Access Time = Seek Time + Latency（不含 Transfer Time 时常直接考前两者之和）。"
        }
      ],
      code: "Fetch-Execute: 1.Fetch(PC->IR, PC++) -> 2.Decode -> 3.Get Data -> 4.Execute\nMemory: n address bits -> 2^n locations | Addressability = bits per location\nDisk: Access Time = Seek Time + Latency (Rotational Delay)\nParallel: Pipelining (overlap stages) | SIMD (same instr, diff data) | MIMD (diff instr, diff data)"
    },
    {
      id: "ai-6",
      title: "Ch 6: Problem Solving & Algorithm Design（算法设计与 OOD）",
      tag: "设计必考",
      points: [
        {
          k: "George Polya's 4 Steps & Algorithm Definition",
          v: "波利亚（Polya）解题四步：① Understand the problem（理解问题）→ ② Devise a plan（制定计划）→ ③ Carry out the plan（执行计划）→ ④ Look back（回顾检验）。教材逐字 Algorithm 定义：A set of unambiguous instructions for solving a problem or subproblem in a finite amount of time using a finite amount of data（在有限时间内用有限数据解决问题的无歧义指令集）。",
          tip: "算法定义三大关键词：Unambiguous（无歧义）、Finite time（有限时间）、Finite data（有限数据）。"
        },
        {
          k: "Top-Down Design & Abstract vs. Concrete Steps",
          v: "Top-Down Design（自顶向下设计 / Functional Decomposition 功能分解）把大问题递归拆解为可直接实现的子问题。Abstract Step（抽象步骤）包含尚未细化的细节；Concrete Step（具体步骤）中所有细节均已完全明确。分解一直持续到所有步骤变为 Concrete Steps。",
          tip: "区分口诀：Abstract Step 留待下一层展开，Concrete Step 可直接写成代码。"
        },
        {
          k: "Four Threads & Information Hiding（软件设计四主线）",
          v: "设计过程贯穿四条主线：Information Hiding（信息隐藏）、Abstraction（抽象）、Naming Things（命名规范）与 Testing（测试）。Information Hiding 指刻意推迟/隐藏模块的底层实现细节，让高层设计专注于“做什么”而非“怎么做”。",
          tip: "Information Hiding 与 Abstraction 互为表里：隐藏细节即形成抽象。"
        },
        {
          k: "Object-Oriented Design (OOD) 4 Stages & CRC Cards",
          v: "OOD 以包含数据与操作（Methods）的 Object/Class 为核心。四大阶段：① Brainstorming（头脑风暴：从需求名词中找候选类）→ ② Filtering（过滤：去重并保留核心类）→ ③ Scenarios（场景推演：用 CRC Cards 分配职责与协作）→ ④ Responsibility Algorithms（职责算法：为每个类的方法编写具体算法）。CRC Card 记录 Class（类名）、Responsibilities（职责）与 Collaborations（协作类）。",
          tip: "阶段顺序必背：Brainstorming → Filtering → Scenarios (CRC) → Responsibility Algorithms。"
        },
        {
          k: "Clear-Box vs. Black-Box Testing & Test Plan",
          v: "Clear-Box / White-Box Testing（白盒测试）依据程序内部代码结构设计用例，追求 Code Coverage（语句/分支覆盖）；Black-Box Testing（黑盒测试）不看源码，仅按输入输出规格做 Data Coverage（等价类与边界值）。完整 Test Plan（测试计划）包含四项：① Input Data、② Expected Output、③ Actual Output、④ Pass/Fail Analysis。",
          tip: "测试只能证明存在 Bug，不能绝对证明没有 Bug；白盒看内部路径，黑盒看外部输入输出。"
        }
      ],
      code: "Polya: 1.Understand -> 2.Devise Plan -> 3.Carry Out -> 4.Look Back\nOOD 4 Stages: 1.Brainstorming -> 2.Filtering -> 3.Scenarios(CRC) -> 4.Responsibility Algorithms\nTesting: Clear-Box = internal code coverage | Black-Box = external I/O data coverage\nTest Plan 4 Items: Input | Expected Output | Actual Output | Pass/Fail"
    },
    {
      id: "ai-7",
      title: "Ch 7: Low-Level Programming Languages — Pep/9（虚拟机与汇编）",
      tag: "汇编必考",
      points: [
        {
          k: "Pep/9 Virtual Machine Architecture & Registers",
          v: "Pep/9 是教学虚拟机（Virtual Machine），主存 65,536 字节（0x0000–0xFFFF），字长（Word）为 2 bytes（16 bits）。三大核心寄存器：A（Accumulator，16 bits / 2 bytes）、PC（Program Counter，16 bits / 2 bytes，存下条指令地址）、IR（Instruction Register，24 bits / 3 bytes = 8-bit Instruction Specifier + 16-bit Operand Specifier）。",
          tip: "必考位宽陷阱：PC 和 A 是 2 字节（16 位），而 IR 是 3 字节（24 位）！"
        },
        {
          k: "Unary (1-Byte) vs. Nonunary (3-Byte) & IS Bit Fields",
          v: "Unary（一元指令，如 STOP=00）仅占 1 字节，无操作数；Nonunary（非一元指令）占 3 字节（1B IS + 2B OS）。故【并非所有 Pep/9 指令都是 3 字节】！典型非一元 IS（8 位）划分：4-bit Opcode + 1-bit Register r（0=A, 1=X）+ 3-bit Addressing Mode aaa：000 = Immediate（,i 立即寻址：操作数即常量本身），001 = Direct（,d 直接寻址：操作数在 Mem[OS]）。",
          tip: "寻址速判：尾数为 0（如 C0/D0/60/70）是 ,i 立即寻址；尾数为 1（如 C1/D1/E1/F1/61/71）是 ,d 直接寻址！"
        },
        {
          k: "Core Pep/9 Opcodes & Memory-Mapped I/O",
          v: "核心机器码：00 (STOP 停机)；04 (MOVFLGA；注：部分旧版 Pep/8 列表将 04 作 BR，Pep/9 标准中 BR 为 12)；C0/C1 (LDWA ,i/,d 加载字到 A)；D0/D1 (LDBA ,i/,d 加载字节到 A 低 8 位)；E1 (STWA ,d 存字到内存)；F1 (STBA ,d 存字节到内存)；60/61 (ADDA ,i/,d 加到 A)；70/71 (SUBA ,i/,d 从 A 减)。内存映射 I/O：0xFC15 = charIn（字符输入），0xFC16 = charOut（字符输出）；zz 标记机器码加载结束。",
          tip: "经典输出套路：D0 00 48（把 ASCII 0x48='H' 载入 A）+ F1 FC 16（写入 charOut 屏幕输出 'H'）！"
        },
        {
          k: "Assembly Instructions vs. Pseudo-Ops (Assembler Directives)",
          v: "Translated Instructions（如 LDWA/ADDA/STBA/STOP）直接翻译为 CPU 机器码；Assembler Directives / Pseudo-Ops（以点号开头）仅指导汇编器分配空间或结束汇编：.BLOCK n（预留 n 字节零初始化空间）、.WORD v（分配 2 字节字并赋初值 v）、.ASCII（分配字符串字节）、.END（汇编源文件结束标记）。",
          tip: "易混辨析：.BLOCK / .WORD / .END 不是 CPU 执行的机器指令，而是给 Assembler 看的伪指令。"
        },
        {
          k: "Hand-Tracing Pep/9 Machine Code（手工追踪必考例题）",
          v: "例 1：若 Mem[0001..0002]=A2 11，执行 C1 00 01（LDWA 0x0001,d → A=0xA211）后执行 60 00 01（ADDA 0x0001,i → A=0xA211+0x0001）得 A = A212！例 2：D0 00 07（LDBA 7,i → A=0007）后执行 70 00 02（SUBA 2,i）得 A = 0005！注意直接寻址要查内存，立即寻址直接用操作数！",
          tip: "看到 C1/D1/61/71 先去内存表找地址对应的值；看到 C0/D0/60/70 直接把后两字节当数值算！"
        }
      ],
      code: "Pep/9 Quick Table (r=0 -> A | aaa=000 -> ,i | aaa=001 -> ,d):\n 00 = STOP (1B)   | C0/C1 = LDWA ,i/,d | D0/D1 = LDBA ,i/,d\n E1 = STWA ,d     | F1    = STBA ,d    | 60/61 = ADDA ,i/,d | 70/71 = SUBA ,i/,d\n I/O: 0xFC15 = charIn | 0xFC16 = charOut | zz = loader sentinel\nExample: D0 00 48  F1 FC 16  00  zz  --> outputs 'H' and halts"
    },
    {
      id: "ai-8",
      title: "Ch 8: High-Level Programming Languages（高级语言与编程范式）",
      tag: "编程必考",
      points: [
        {
          k: "Compiler vs. Interpreter & Portability via JVM",
          v: "Compiler（编译器）将整个源程序一次性翻译为目标机器码再运行（运行快、依赖平台）；Interpreter（解释器）逐句翻译并立即执行（易调试、运行较慢）。可移植性方案：① Standardized HLL（不同平台各配编译器重编译）；② Bytecode + JVM（Java 编译为平台无关的 Bytecode，再由目标机上的 Java Virtual Machine 解释/执行）。",
          tip: "Java “一次编写、到处运行”靠的是 Compiler → Bytecode → 平台特定 JVM，而非生成原生机器码。"
        },
        {
          k: "Four Programming Paradigms（四大编程范式）",
          v: "① Imperative / Procedural（命令式/过程式：C, FORTRAN, Pascal，按步骤修改状态变量）；② Functional（函数式：Lisp, Scheme, ML，基于数学函数与递归，避免可变状态）；③ Logic / Declarative（逻辑/声明式：Prolog，给出事实与规则，由推理引擎推导结果）；④ Object-Oriented（面向对象：Java, C++, Smalltalk，以对象及其交互为核心）。",
          tip: "记住代表语言：Prolog → Logic，Lisp/Scheme → Functional，C/FORTRAN → Imperative，Java/Smalltalk → OO。"
        },
        {
          k: "Strong Typing & Loop Control Structures（强类型与循环）",
          v: "Strong Typing（强类型）要求每个变量有明确数据类型，仅允许存入兼容类型的值以防错误。循环分两类：Count-Controlled Loop（计数控制循环，含初始化、条件测试、计数器递增三要素，易犯 Off-by-One Error 多跑或少跑一次）；Event-Controlled Loop（事件控制循环，直到特定事件或哨兵值发生才终止）。",
          tip: "Off-by-one error 常见诱因：把 i < n 误写成 i <= n 或初值 0/1 混淆。"
        },
        {
          k: "Parameters (Formal/Actual, Value/Reference) & Recursion",
          v: "Formal Parameters（形参）位于函数定义头中；Actual Parameters（实参）位于函数调用处。Value Parameter（值传递）传入值的副本，函数内修改不影响原变量；Reference Parameter（引用传递）传入变量的内存地址，函数内修改直接改写调用方变量！Recursion（递归）必须包含 Base Case（终止基例）与向基例收敛的 General Case。",
          tip: "速判：按值传参“改副本不动原值”，按引用传参“传地址直接改原值”；缺 Base Case 必致无限递归。"
        },
        {
          k: "Record vs. Array & Three Pillars of OOP",
          v: "Array（数组）是同质集合（Homogeneous，所有元素同类型，用下标索引）；Record / Struct（记录/结构体）是异质集合（Heterogeneous，各字段类型可不同，用字段名访问）。OOP 三支柱：Encapsulation（封装：数据与方法打包+信息隐藏）、Inheritance（继承：子类复用父类属性与方法）、Polymorphism（多态：同一方法调用依据运行时对象类型展现不同行为）。",
          tip: "高频对比：Array = homogeneous + index；Record = heterogeneous + field name。"
        }
      ],
      code: "Java Portability: Source (.java) --[Compiler]--> Bytecode (.class) --[JVM]--> Execution\nParadigms: Imperative(C) | Functional(Lisp) | Logic(Prolog) | Object-Oriented(Java)\nParams: Value = copy (safe) | Reference = address (mutates caller)\nComposite: Array = same type (index) | Record = mixed types (field name)"
    },
    {
      id: "ai-9",
      title: "Ch 9: Problem Solving & Algorithms（查找、排序与三类抽象）",
      tag: "算法必考",
      points: [
        {
          k: "Sequential Search vs. Binary Search（顺序与二分查找）",
          v: "Sequential Search（顺序查找）逐个比对，适用无序或有序数组，最坏需 n 次比较。Binary Search（二分查找）要求数组【必须有序】：取 middle = (first + last) / 2（整除），若 target < data[middle] 令 last = middle - 1，若 target > data[middle] 令 first = middle + 1；查找失败的终止条件为 first > last！n 个元素最多比 ⌊log₂ n⌋ + 1 次（n=1000 仅 10 次）。",
          tip: "三大考点：① 二分必须有序；② 失败终止条件是 first > last；③ 每次排除一半，对数级加速。"
        },
        {
          k: "Selection Sort & Bubble Sort（选择与冒泡排序）",
          v: "Selection Sort（选择排序）：每轮在未排序区找最小元素与未排序区首元素交换，无论数组是否已有序，比较次数恒为 O(n²)。Bubble Sort（冒泡排序）：反复比较相邻元素并交换逆序对；引入 boolean swap flag（交换标志）后，若某趟零交换说明已完全有序，可立即提前终止（最好情况 O(n)）。",
          tip: "必考优化：Bubble Sort 加 swap flag 可提前结束；Selection Sort 无法靠早期检测变成 O(n)。"
        },
        {
          k: "Insertion Sort（插入排序）",
          v: "将数组分为已排序区与未排序区，每次取出未排序区首元素，在已排序区中从后向前比较并右移较大元素，将其插入正确位置。平均与最坏 O(n²)，但对几乎有序（nearly sorted）的小规模数据接近 O(n)，非常高效。",
          tip: "类比打扑克牌理牌：每摸一张新牌就插进手里已排好序的牌中。"
        },
        {
          k: "Quicksort & Split Dual-Pointer Rule（快排与双指针划分）",
          v: "Quicksort 采用分治递归思想，核心是 Split(first, last, splitPoint)：取首元素作基准 splitVal = data[first]，saveFirst = first，左指针 first 右移直到遇到 > splitVal，右指针 last 左移直到遇到 <= splitVal；若 first < last 则交换两元素继续，直至 first > last，最后将基准 data[saveFirst] 与 data[last] 交换，splitPoint = last！平均 O(n log n)，最坏 O(n²)。",
          tip: "手算 Split 必记收尾动作：指针交错（first > last）后，把基准 data[saveFirst] 与【data[last]】交换！"
        },
        {
          k: "Data, Procedural & Control Abstraction（三大抽象类型）",
          v: "① Data Abstraction（数据抽象）：分离数据的逻辑视图与底层物理存储（如 ADT 栈/队列/列表）；② Procedural Abstraction（过程抽象）：分离操作的逻辑功能与具体代码实现（调用函数无需关心内部算法）；③ Control Abstraction（控制抽象）：分离控制流逻辑结构与底层机器跳转实现（如 while/if 隐藏汇编分支指令）。",
          tip: "区分锚点：ADT/数据结构 → Data；函数/子程序 → Procedural；循环/分支语句 → Control。"
        }
      ],
      code: "Binary Search: middle = floor((first + last) / 2); stop (not found) when first > last\nQuicksort Split (pivot = data[saveFirst]):\n  left scans while <= pivot; right scans while > pivot; swap if left < right;\n  when left > right, swap(data[saveFirst], data[right]); splitPoint = right."
    },
    {
      id: "ai-10",
      title: "Ch 15: Computer Networks（计算机网络、OSI 与互联网协议）",
      tag: "网络必考",
      points: [
        {
          k: "Nodes, Client-Server, LAN Topologies & Ethernet",
          v: "Node/Host 是网络中的任意设备；Bandwidth 指数据传输速率；Client/Server 中客户端发请求、服务器响应服务；Protocol 是通信规则。LAN（局域网）三种拓扑：Ring（环形单向传递）、Star（星形连至中心节点，外围单点故障不影响全局）、Bus（总线共享单条双向信道）；Ethernet（以太网）是 LAN 工业标准。MAN（城域网）、WAN（广域网）通过 Gateway（网关）连接不同局域网；Internet Backbone 承载主干流量，ISP 提供接入。",
          tip: "常考区分：Gateway 连接 LAN 与外部网络；Router 在互联网络间为数据包选路转发。"
        },
        {
          k: "Access Tech, Packet Switching & Open Systems",
          v: "接入方式：Phone Modem（拨号调制成模拟音频）、DSL（铜线电话线高速数字传输）、Cable Modem（有线电视同轴电缆）；Broadband（宽带）教材标准为下行速率 ≥ 25 Mbps。Packet Switching（分组交换）把消息切分为独立 Packet，经 Router 动态选路（路径可不同），终点重排组装。Open Systems（开放系统）基于通用架构与协议套件，对抗 Proprietary System（专有封闭系统），实现不同厂商设备的 Interoperability（互操作性）。",
          tip: "数字锚点：Broadband 门槛 = 25 Mbps；分组交换允许同一消息的不同数据包走不同路由。"
        },
        {
          k: "OSI 7-Layer Model & TCP/UDP/IP/Utilities",
          v: "OSI 七层由下至上：1.Physical → 2.Data Link → 3.Network → 4.Transport → 5.Session → 6.Presentation → 7.Application（口诀 Please Do Not Throw Sausage Pizza Away）。TCP（面向连接、拆分重组并重传纠错、可靠）vs UDP（无连接、低开销、不保证送达、速度快）；IP 负责跨网路由。工具：Ping（检测目标主机是否可达与往返时延）、Traceroute（追踪数据包经过的每一跳路由）。",
          tip: "高频端口必背：FTP 21 | Telnet 23 | SMTP 25 | DNS 53 | HTTP 80 | POP3 110。"
        },
        {
          k: "MIME, Firewall, IPv4 vs. IPv6 & DNS",
          v: "MIME 规范邮件与 Web 中非纯文本附件（图像/音频）的编码传输；Firewall（防火墙）按安全策略过滤进出网络流量。IPv4 为 32 位（四段十进制 0–255，地址枯竭）；IPv6 为 128 位（八组十六进制，空间海量）。DNS（域名系统）将易记 Hostname 解析为 IP，末尾后缀为 TLD（Top-Level Domain，如 .com/.edu/.org）。Domain Squatting（域名抢注）指恶意注册域名待高价转卖。",
          tip: "位宽对比：IPv4 = 32 bits，IPv6 = 128 bits（不是 64 bits！）。"
        },
        {
          k: "4 Cloud Computing Models & Blockchain",
          v: "云计算四大部署模型：① Public Cloud（公有云，面向公众租用）；② Private Cloud（私有云，单一组织独占）；③ Community Cloud（社区云，多组织因共同合规/目标共享）；④ Hybrid Cloud（混合云，公私结合灵活调度）。Blockchain（区块链）是去中心化、由密码学哈希串联区块的分布式账本，具备防篡改特性。",
          tip: "按“归谁用”秒判云计算四类：大众→Public，独享→Private，同行共享→Community，混搭→Hybrid。"
        }
      ],
      code: "OSI (Bottom 1 -> Top 7): Physical | Data Link | Network | Transport | Session | Presentation | Application\nPorts: FTP=21 | Telnet=23 | SMTP=25 | DNS=53 | HTTP=80 | POP3=110\nIP: IPv4 = 32 bits | IPv6 = 128 bits | Broadband >= 25 Mbps"
    },
    {
      id: "ai-11",
      title: "Ch 16: The World Wide Web（万维网、HTML5、Cookie 与 XML）",
      tag: "Web 必考",
      points: [
        {
          k: "The Web vs. The Internet & Core Web Terms",
          v: "Internet 是全球互联的物理网络基础设施（硬件、链路、TCP/IP）；World Wide Web（WWW）是运行在 Internet 之上的分布式信息超文本系统（二者绝不等价！Email、FTP 也运行在 Internet 上而非 Web）。核心概念：Web Page（网页）、Hyperlinks（超链接）、Website（关联网页集合）、Web Browser（客户端浏览软件）、Web Server（响应请求的服务器）、URL（Uniform Resource Locator，协议://主机名/路径）。",
          tip: "高频辨析：The Web is an information infrastructure built ON TOP OF the Internet — they are NOT synonymous!"
        },
        {
          k: "Search Engines, IM Security Trap & Blogs",
          v: "Search Engine 通过爬虫索引网页，支持 Keyword Search（关键词）与 Concept-Based Search（概念检索）。Weblog（Blog 博客）是按时间倒序展示日志的在线站点。教材高频考点：Instant Messaging (IM) 传统上【不安全（NOT secure）】，明文传输易被截获且易伪造身份，不宜传输敏感机密数据。",
          tip: "必考判断：Standard IM is NOT secure for transmitting sensitive personal/financial data!"
        },
        {
          k: "Cookies: Three Main Uses & Security Myth",
          v: "Cookie 是 Web 服务器存储在用户本机的小型纯文本文件。三大正当用途：① 识别回访用户与偏好设置；② 维持登录会话状态；③ 保存电商 Shopping Cart（购物车）数据。关键考坑：Cookie【并非危险程序（NOT dangerous）】——它只是纯文本，不能执行代码、不能传播病毒、也不能读取你硬盘上的其他文件（主要涉及隐私追踪顾虑）。",
          tip: "必考辟谣：A cookie is a small text file, NOT an executable program — it cannot infect your PC with a virus!"
        },
        {
          k: "HTML, HTML5 Semantic Tags & Applet vs. JSP",
          v: "HTML（HyperText Markup Language）用尖括号 Tags 定义元素（Elements）与属性（Attributes，如 href/src），是标记语言而非编程语言。HTML5 语义标签：<section>、<header>、<footer>、<nav>、<article>、<aside>、<figure>。必考客户端 vs 服务端对比：Java Applet 下载到【客户端浏览器】运行；JSP（Java Server Pages）在【Web 服务器端】执行并动态生成 HTML 返回给浏览器！",
          tip: "位置死记：Java Applet = Client-side；JSP (Java Server Pages) = Server-side！"
        },
        {
          k: "XML, Metalanguage, DTD & XSL",
          v: "HTML 使用固定预定义标签侧重展示结构；XML（Extensible Markup Language）允许自定义标签以描述【数据的含义与结构】，本身不规定显示样式！XML 是一种 Metalanguage（元语言——用于定义其他标记语言的语言）。DTD（Document Type Definition）规定 XML 合法文档语法：*（0 次或多次）、+（1 次或多次）、?（0 或 1 次）、#PCDATA（可解析字符文本）。XSL（Extensible Stylesheet Language）用于将 XML 转换为 HTML/PDF 等展示格式。",
          tip: "三件套分工：XML 存语义数据，DTD 定语法规范，XSL 做格式转换与展示。"
        }
      ],
      code: "Cookie: small text file (NOT executable/dangerous) -> repeat visits, prefs, shopping cart\nClient vs Server: Java Applet = Client-side | JSP = Server-side\nXML Stack: XML (custom data tags, metalanguage) + DTD (*, +, ?, #PCDATA) + XSL (transform/display)\nHTML5 Semantic Tags: <header> <nav> <section> <article> <aside> <figure> <footer>"
    },
    {
      id: "ai-12",
      title: "Ch 13: Artificial Intelligence（人工智能、图灵测试、知识表示、神经网络、NLP 与机器人）",
      tag: "AI 必考",
      points: [
        {
          k: "AI Overview, The Turing Test & Weak vs. Strong Equivalence",
          v: "Artificial Intelligence（人工智能）研究旨在模拟并应用人类心智智能的计算机系统。1950 年 Alan Turing 提出 Turing Test（图灵测试）：人类评审员通过纯文本同时与隐蔽的真人和计算机对话，若无法可靠分辨哪一方是计算机，则计算机通过测试。Weak Equivalence（弱等价）指两个系统产生相同的外部结果；Strong Equivalence（强等价）指产生相同结果且采用相同的底层内部推理过程——通过图灵测试【仅证明弱等价】！1991 年设立的 Loebner Prize 是图灵测试的首个正式年度竞赛化实例。",
          tip: "高频辨析：Passing the Turing Test proves WEAK equivalence only — NOT strong equivalence!"
        },
        {
          k: "Knowledge Representation & Semantic Networks（知识表示与语义网络）",
          v: "Knowledge Representation（知识表示）将事实与关系编码为计算机可推理的形式。Semantic Network（语义网络）是一种有向图：Nodes（节点）表示对象或概念，Labeled Directed Arrows（带标签有向边）表示对象间关系（如 IS-A 表示类属继承、INSTANCE-OF 表示个体实例、lives-in / has-a 等）。查询难度分三档：直接沿单条边或继承关系查为 Easy；需跨多条边组合推理为 Harder；询问网络中根本未表示的关系或属性则为【Impossible Query（不可回答查询）】。",
          tip: "必考概念：Semantic Network 只能回答图中已显式编码或可通过关系推导的事实；缺失的关系构成 Impossible Query。"
        },
        {
          k: "Search Trees & Adversarial Game Playing（搜索树与 DFS/BFS）",
          v: "Search Tree（搜索树）是用于表示国际象棋等对抗博弈中所有可能棋局状态与合法走法的通用树（General Tree，不限于二叉树），其交替层级（Alternating Levels）分别代表对战双方的轮流走步。由于完整博弈树规模极大，通常只向前搜索有限步并辅以启发式评估。两种基本遍历策略：Depth-First Search (DFS，深度优先) 沿单条分支一路深入到底再回溯至兄弟分支；Breadth-First Search (BFS，广度优先) 逐层扫描当前深度的所有节点后再进入下一层。",
          tip: "对比死记：DFS = 沿单路钻到底再回溯；BFS = 逐层横向铺开扫完一层再深入下一层。"
        },
        {
          k: "Expert Systems（专家系统：知识库、推理引擎与优雅降级）",
          v: "Expert System（专家系统，又称 Rule-Based / Knowledge-Based System）封装人类专家在特定窄领域内的决策知识。两大核心部件：① Knowledge Base（知识库）存储领域事实与大量 if-then 规则；② Inference Engine（推理引擎）对知识库进行【非线性循环（non-linear looping）】推理，而非机械自上而下只扫一遍，并在信息不足时主动向用户提问。核心优势：聚焦特定领域、高效稳定，且面对不完整或边界数据时能 Degrade Gracefully（优雅降级，给出尽力而为的部分结论而非直接崩溃）。",
          tip: "高频考点：Inference Engine 不是顺序执行一次就结束，而是非线性迭代匹配并可交互询问用户；Degrades Gracefully 是专家系统关键特征。"
        },
        {
          k: "Biological & Artificial Neural Networks（生物神经元与人工神经网络）",
          v: "生物神经元中，Dendrites（树突）接收输入信号，Axon（轴突）传出冲动，Synapse（突触）是神经元间传递信号的间隙；输入信号可起兴奋（Excited）或抑制（Inhibited）作用。人工神经网络（ANN）用数值输入 v_i 与数值权重 w_i（正权兴奋、负权抑制）模拟该机制，计算有效权重 Effective Weight = ∑(v_i × w_i)：若 Effective Weight ≥ Threshold（阈值）则激发输出 1，否则输出 0。Training（训练）通过反复输入样本并调整权重与阈值来逼近目标输出；单个权重本身【没有人类可读的固有语义（no inherent meaning）】。",
          tip: "必考计算：Effective Weight = ∑(v_i × w_i)，注意 v_i = 0 的输入贡献为 0，负权重代表抑制，最后与阈值比较决定是否输出 1！"
        },
        {
          k: "Natural Language Processing (NLP) & Robotics（自然语言处理、三类歧义与机器人）",
          v: "NLP 三大分支：① Voice Recognition（语音识别：语音→文本）；② Natural Language Comprehension（自然语言理解：解析语义）；③ Voice Synthesis（语音合成：文本→语音）。Voiceprint（声纹）记录说话者频率特征；Continuous Speech（连续语音缺少清晰词间停顿）与 Homophones（同音词组如 \"ice cream\" vs \"I scream\"）令识别极具挑战。三类语言歧义：① Lexical Ambiguity（词汇歧义，一词多义如 \"bank\"/\"bat\"）；② Syntactic Ambiguity（句法歧义，多种合法语法树如 \"I saw the man with the telescope\"）；③ Referential Ambiguity（指代歧义，代词指代对象不明如 \"The boy told his father... He was upset\"）。机器人分 Fixed（固定式，如流水线）与 Mobile（移动式）；传统 Sense-Plan-Act (SPA) 因每次行动前构建过于庞大的通用世界模型而迟缓，Subsumption Architecture（包容架构）则通过分层并行反应式行为（高层可覆盖低层）绕开慢速中央模型。",
          tip: "三类歧义秒辨：一词多义 = Lexical；句式多解 = Syntactic；代词指谁不清 = Referential！SPA 慢在中央世界模型，Subsumption 靠分层反应式行为。"
        }
      ],
      code: "Turing Test (1950) -> Weak Equivalence ONLY (same results != same internal process) | Loebner Prize (1991)\nSemantic Network: Nodes (objects) + Labeled Arrows (IS-A, INSTANCE-OF, lives-in) -> Easy / Harder / Impossible queries\nSearch Tree: Alternating player levels | DFS (deep down 1 branch, backtrack) vs BFS (level-by-level)\nExpert System: Knowledge Base (if-then rules) + Inference Engine (non-linear loop, queries user) -> Degrades gracefully\nANN Neuron: Effective Weight E = sum(v_i * w_i); fire (1) if E >= Threshold else 0 | individual weights have NO inherent meaning\nNLP Ambiguity: Lexical (\"bank\") | Syntactic (\"saw man with telescope\") | Referential (\"He was upset\")\nRobotics: Fixed vs Mobile | Sense-Plan-Act (slow general world model) vs Subsumption Architecture (layered reactive behaviors)"
    }
  ],
  questions: [
    {
      id: "aiq-1",
      chapter: "Ch 1: The Big Picture",
      difficulty: "基础",
      stem: "Which of the following best defines a computing system?",
      code: "",
      options: [
        "A. A collection of physical circuits and silicon chips without any programs",
        "B. A network of web browsers connected to remote cloud servers",
        "C. A dynamic entity composed of hardware, software, and the data they manage",
        "D. A purely mathematical model of binary arithmetic operations"
      ],
      answer: 2,
      explanation: "根据教材第 1 章定义，Computing System（计算系统）是由硬件（Hardware）、软件（Software）以及它们所管理的数据（Data）共同构成的动态整体。A 缺少软件与数据，B 仅指通信应用，D 忽略了实体软硬件。"
    },
    {
      id: "aiq-2",
      chapter: "Ch 1: The Big Picture",
      difficulty: "基础",
      stem: "In computer science, what is the primary purpose of abstraction, especially in light of Miller's Law?",
      code: "",
      options: [
        "A. To remove complex implementation details so humans can manage systems within short-term memory limits (about 7 chunks)",
        "B. To permanently delete unnecessary hardware layers to reduce manufacturing costs",
        "C. To convert every high-level program directly into analog electrical signals",
        "D. To allow a single programmer to memorize millions of binary machine instructions at once"
      ],
      answer: 0,
      explanation: "Miller's Law（米勒定律）指出人类短期记忆一次大约只能容纳 7±2 个信息块。Abstraction（抽象）作为思维模型隐藏复杂底层细节、仅保留当前层级所需信息，帮助人类在有限认知容量内设计和使用庞大计算系统。"
    },
    {
      id: "aiq-3",
      chapter: "Ch 1: The Big Picture",
      difficulty: "基础",
      stem: "In the six-layer 'onion' model of a computing system, which sequence lists all six layers from innermost to outermost?",
      code: "",
      options: [
        "A. Hardware -> Information -> Operating Systems -> Programming -> Applications -> Communication",
        "B. Communication -> Applications -> Operating Systems -> Programming -> Hardware -> Information",
        "C. Information -> Programming -> Hardware -> Operating Systems -> Communication -> Applications",
        "D. Information -> Hardware -> Programming -> Operating Systems -> Applications -> Communication"
      ],
      answer: 3,
      explanation: "教材六层洋葱模型由内到外（从最底层到最外层）严格顺序为：Information（信息层）→ Hardware（硬件层）→ Programming（程序设计层）→ Operating Systems（操作系统层）→ Applications（应用层）→ Communication（通信层）。B 项顺序完全颠倒。"
    },
    {
      id: "aiq-4",
      chapter: "Ch 1: The Big Picture",
      difficulty: "中等",
      stem: "Which layer of a computing system is directly responsible for managing hardware, software, and data resources so that users and programs can interact effectively with the machine?",
      code: "",
      options: [
        "A. The Information Layer",
        "B. The Operating Systems Layer",
        "C. The Communication Layer",
        "D. The Applications Layer"
      ],
      answer: 1,
      explanation: "Operating Systems Layer（操作系统层）位于程序设计层与应用层之间，核心职责是统一调度与管理硬件、软件和数据资源，为用户和其他程序提供交互接口。"
    },
    {
      id: "aiq-5",
      chapter: "Ch 1: The Big Picture",
      difficulty: "中等",
      stem: "Which historical pioneer designed the Analytical Engine, widely regarded as the first mechanical blueprint for a general-purpose programmable computer?",
      code: "",
      options: [
        "A. Blaise Pascal",
        "B. Charles Babbage",
        "C. Herman Hollerith",
        "D. Gottfried Wilhelm Leibniz"
      ],
      answer: 1,
      explanation: "Charles Babbage（巴贝奇）先后设计了差分机（Difference Engine）与分析机（Analytical Engine），其中分析机包含运算器、存储器与输入输出构想，是首个通用可编程计算机蓝图。Pascal 发明加减机 Pascaline，Leibniz 增加乘除，Hollerith 发明人口普查打孔制表机。"
    },
    {
      id: "aiq-6",
      chapter: "Ch 1: The Big Picture",
      difficulty: "基础",
      stem: "Who is widely recognized as the world's first computer programmer for writing an algorithm intended for the Analytical Engine and envisioning computing beyond pure number crunching?",
      code: "",
      options: [
        "A. Grace Hopper",
        "B. Alan Turing",
        "C. Joseph Marie Jacquard",
        "D. Ada Lovelace"
      ],
      answer: 3,
      explanation: "Ada Lovelace（阿达·洛芙莱斯）为巴贝奇的分析机编写了计算伯努利数的首个算法，提出循环（loop）概念并预见计算机能处理音乐与符号而非仅做数值计算，被誉为“第一位程序员”。"
    },
    {
      id: "aiq-7",
      chapter: "Ch 1: The Big Picture",
      difficulty: "中等",
      stem: "How did Joseph Marie Jacquard and Herman Hollerith each contribute to early computing history using punched cards?",
      code: "",
      options: [
        "A. Jacquard used punched cards to control weaving patterns on a loom; Hollerith used punched cards to tabulate the 1890 U.S. Census",
        "B. Jacquard built the first vacuum-tube computer; Hollerith invented the first integrated circuit",
        "C. Jacquard created the first high-level language; Hollerith designed the first web browser",
        "D. Jacquard used punched cards for census data; Hollerith used punched cards to weave silk fabrics"
      ],
      answer: 0,
      explanation: "Jacquard（1801）发明打孔卡提花织布机，首次用可更换卡片控制机械模式；Hollerith 用机电打孔制表机大幅加速 1890 年美国人口普查统计，并创立了后来演化为 IBM 的公司。D 项将二人贡献颠倒。"
    },
    {
      id: "aiq-8",
      chapter: "Ch 1: The Big Picture",
      difficulty: "中等",
      stem: "Which early electronic computer was the first commercial computer sold in the United States and famously predicted the outcome of the 1952 presidential election?",
      code: "",
      options: [
        "A. ENIAC",
        "B. EDVAC",
        "C. UNIVAC I",
        "D. Pascaline"
      ],
      answer: 2,
      explanation: "UNIVAC I（1951）是美国首台面向商业客户销售的通用电子计算机，因成功预测 1952 年美国总统大选结果而轰动一时。ENIAC 是早期电子管十进制机，EDVAC 提出存储程序思想。"
    },
    {
      id: "aiq-9",
      chapter: "Ch 1: The Big Picture",
      difficulty: "基础",
      stem: "Which sequence accurately matches the four generations of computer hardware from first to fourth?",
      code: "",
      options: [
        "A. Vacuum tubes -> Transistors -> Integrated circuits -> Microprocessors (LSI/VLSI)",
        "B. Transistors -> Vacuum tubes -> Microprocessors -> Integrated circuits",
        "C. Vacuum tubes -> Integrated circuits -> Transistors -> Magnetic drums",
        "D. Mechanical gears -> Vacuum tubes -> Transistors -> Quantum chips"
      ],
      answer: 0,
      explanation: "计算机硬件四代演进顺序为：第一代 Vacuum Tubes（真空管）→ 第二代 Transistors（晶体管）→ 第三代 Integrated Circuits（集成电路 IC）→ 第四代 Large-Scale Integration / Microprocessors（大规模集成电路与微处理器）。"
    },
    {
      id: "aiq-10",
      chapter: "Ch 1: The Big Picture",
      difficulty: "中等",
      stem: "In the five generations of computer software, which major milestone first characterized the second generation (1959-1965)?",
      code: "",
      options: [
        "A. Graphical user interfaces and the World Wide Web",
        "B. Binary machine language written directly on plugboards",
        "C. High-level programming languages such as FORTRAN, COBOL, and Lisp",
        "D. Structured programming languages such as Pascal and C alongside UNIX"
      ],
      answer: 2,
      explanation: "软件五代演进：第 1 代机器/汇编语言；第 2 代（1959–1965）诞生高级语言（FORTRAN/COBOL/Lisp），并促成系统程序员与应用程序员分工；第 3 代操作系统与分时系统；第 4 代结构化编程（Pascal/C）与 UNIX；第 5 代 GUI、面向对象与 WWW。"
    },
    {
      id: "aiq-11",
      chapter: "Ch 1: The Big Picture",
      difficulty: "难题",
      stem: "The Halting Problem, proved unsolvable by Alan Turing, is a classic illustration of which fundamental limitation of computing?",
      code: "",
      options: [
        "A. Hardware limits caused by the physical speed of light and transistor heat dissipation",
        "B. Problem limits, showing that some well-defined problems have no algorithmic solution regardless of hardware speed",
        "C. Software limits caused solely by programmers forgetting to write comments",
        "D. Communication limits resulting from insufficient network bandwidth"
      ],
      answer: 1,
      explanation: "计算的三大局限为 Hardware Limits（物理光速/散热）、Software Limits（软件复杂度与缺陷）以及 Problem Limits（理论不可解或难解问题）。图灵证明的停机问题（Halting Problem）说明某些问题根本不存在通用算法，属于本质上的 Problem Limit。"
    },
    {
      id: "aiq-12",
      chapter: "Ch 2: Number Systems",
      difficulty: "基础",
      stem: "Why do modern digital computers use the binary (base-2) number system internally?",
      code: "",
      options: [
        "A. Because binary is the only number system in which addition and subtraction are mathematically valid",
        "B. Because binary requires fewer digits than hexadecimal to represent large integers",
        "C. Because human mathematicians invented base 2 before base 10",
        "D. Because electronic hardware can reliably and cheaply represent two distinct voltage states (low and high), not because binary is mathematically mandatory"
      ],
      answer: 3,
      explanation: "高频考坑：数学上任何进制都可完成计算，计算机【并不必须】在数学上使用二进制！采用二进制是工程与硬件原因——电子器件用高低两种电压状态（0/1）最简单、稳定且廉价。"
    },
    {
      id: "aiq-13",
      chapter: "Ch 2: Number Systems",
      difficulty: "基础",
      stem: "Which of the following numbers is NOT a valid representation in the base-8 (octal) number system?",
      code: "",
      options: [
        "A. 705",
        "B. 1234",
        "C. 670",
        "D. 782"
      ],
      answer: 3,
      explanation: "在基数为 R 的进制中，合法数字符号严格为 0 到 R-1。八进制（Base 8）只能使用数字 0–7，因此包含数字 '8' 的 782 不是合法八进制数。"
    },
    {
      id: "aiq-14",
      chapter: "Ch 2: Number Systems",
      difficulty: "基础",
      stem: "What is the decimal (base-10) equivalent of the octal (base-8) number 257_8?",
      code: "",
      options: [
        "A. 167",
        "B. 175",
        "C. 183",
        "D. 215"
      ],
      answer: 1,
      explanation: "按位权展开计算：257_8 = 2 × 8² + 5 × 8¹ + 7 × 8⁰ = 2 × 64 + 5 × 8 + 7 × 1 = 128 + 40 + 7 = 175_10。"
    },
    {
      id: "aiq-15",
      chapter: "Ch 2: Number Systems",
      difficulty: "中等",
      stem: "What is the hexadecimal (base-16) equivalent of the decimal number 156_10?",
      code: "",
      options: [
        "A. 8C_16",
        "B. 9B_16",
        "C. 9C_16",
        "D. A6_16"
      ],
      answer: 2,
      explanation: "除 16 取余逆序排列：156 ÷ 16 = 9 余 12（十六进制中 12 为 C）；9 ÷ 16 = 0 余 9。自下而上（逆序）拼接余数得 9C_16。验算：9 × 16 + 12 = 144 + 12 = 156。"
    },
    {
      id: "aiq-16",
      chapter: "Ch 2: Number Systems",
      difficulty: "难题",
      stem: "Which statement accurately describes the required grouping/conversion direction between binary and octal/hexadecimal integers?",
      code: "",
      options: [
        "A. Converting binary to octal or hexadecimal MUST group bits from right to left, whereas converting octal or hexadecimal to binary can be performed either left to right or right to left",
        "B. Converting binary to hexadecimal MUST group bits from left to right and pad trailing zeros on the right",
        "C. Converting octal to binary MUST always be performed strictly from right to left",
        "D. Binary cannot be converted directly to octal or hexadecimal without first converting to decimal"
      ],
      answer: 0,
      explanation: "超级高频考点：Binary → Octal/Hex 必须从右向左（从最低位/小数点向左）按 3 位或 4 位分组并在最左侧补 0；而 Octal/Hex → Binary 是每位独立展开为 3 位或 4 位二进制，因此从左到右或从右到左转换都可以得到完全相同的结果！"
    },
    {
      id: "aiq-17",
      chapter: "Ch 2: Number Systems",
      difficulty: "基础",
      stem: "What is the hexadecimal (base-16) equivalent of the binary number 10110110_2?",
      code: "",
      options: [
        "A. A6_16",
        "B. B6_16",
        "C. B5_16",
        "D. C6_16"
      ],
      answer: 1,
      explanation: "从右向左每 4 位分组：1011 | 0110。1011_2 = 8+2+1 = 11 = B_16；0110_2 = 4+2 = 6_16。合并得 B6_16。"
    },
    {
      id: "aiq-18",
      chapter: "Ch 2: Number Systems",
      difficulty: "中等",
      stem: "What is the octal (base-8) equivalent of the binary number 1101011_2?",
      code: "",
      options: [
        "A. 653_8",
        "B. 143_8",
        "C. 153_8",
        "D. 326_8"
      ],
      answer: 2,
      explanation: "从右向左每 3 位分组，最高位左侧补 0：001 | 101 | 011。对应八进制数字为 1、5、3，即 153_8。若错误地从左向右分组（110|101|100）则会误选 654 等干扰项。"
    },
    {
      id: "aiq-19",
      chapter: "Ch 2: Number Systems",
      difficulty: "中等",
      stem: "What is the sum of the unsigned binary numbers 10110_2 and 01101_2?",
      code: "  10110\n+ 01101\n-------",
      options: [
        "A. 100011_2",
        "B. 100001_2",
        "C. 110011_2",
        "D. 100111_2"
      ],
      answer: 0,
      explanation: "逐位相加（逢二进一）：从右至左 0+1=1；1+0=1；1+1=0 进 1；0+1+1=0 进 1；1+0+1=0 进 1；最高位写 1，得 100011_2。十进制验算：22 + 13 = 35 = 32 + 2 + 1 = 100011_2。"
    },
    {
      id: "aiq-20",
      chapter: "Ch 2: Number Systems",
      difficulty: "中等",
      stem: "What is the result of the unsigned binary subtraction 10100_2 - 01011_2?",
      code: "  10100\n- 01011\n-------",
      options: [
        "A. 01011_2",
        "B. 01101_2",
        "C. 00111_2",
        "D. 01001_2"
      ],
      answer: 3,
      explanation: "二进制借位减法（借 1 当 2），也可转十进制快速核验：10100_2 = 16 + 4 = 20；01011_2 = 8 + 2 + 1 = 11；20 - 11 = 9 = 8 + 1 = 01001_2。"
    },
    {
      id: "aiq-21",
      chapter: "Ch 2: Number Systems",
      difficulty: "基础",
      stem: "How many distinct values can be represented using exactly 7 bits, and which set inclusion holds for Natural (N), Integer (Z), and Rational (Q) numbers?",
      code: "",
      options: [
        "A. 64 distinct values; Q is a subset of Z",
        "B. 14 distinct values; Z is a subset of N",
        "C. 128 distinct values; N is a subset of Z, which is a subset of Q",
        "D. 256 distinct values; N and Q are completely disjoint"
      ],
      answer: 2,
      explanation: "n 个比特位可表示 2^n 种不同状态，故 7 位可表示 2^7 = 128 种不同值。数集包含关系为自然数 N ⊂ 整数 Z ⊂ 有理数 Q。"
    },
    {
      id: "aiq-22",
      chapter: "Ch 2: Number Systems",
      difficulty: "基础",
      stem: "Which term describes the number of bits processed or transferred as a single unit by a CPU, and what does the 'Digital Divide' refer to?",
      code: "",
      options: [
        "A. Byte length; the boundary between RAM and ROM inside a computer",
        "B. Bit rate; the division operation in binary arithmetic",
        "C. Radix size; the difference between base 2 and base 16",
        "D. Word length; the socioeconomic gap between those who have access to modern digital technology and those who do not"
      ],
      answer: 3,
      explanation: "Word（字）是计算机作为单一单元处理的比特组，Word Length（字长）即每个字包含的比特数；Byte 固定为 8 bits。Digital Divide（数字鸿沟）指不同群体在获取现代数字技术与信息资源方面的不平等差距。"
    },
    {
      id: "aiq-23",
      chapter: "Ch 3: Data Representation",
      difficulty: "基础",
      stem: "Using the textbook definition (compression ratio = compressed size / original size), what is the compression ratio when a 400 KB file is compressed to 120 KB?",
      code: "",
      options: [
        "A. 3.33",
        "B. 0.30",
        "C. 0.70",
        "D. 0.25"
      ],
      answer: 1,
      explanation: "教材公式：Compression Ratio = Compressed Size / Original Size = 120 / 400 = 0.30。数值越接近 0 表示压缩得越紧（体积缩小越多）；0.70 是节省比例（1 - 0.30），3.33 是倒数，注意区分。"
    },
    {
      id: "aiq-24",
      chapter: "Ch 3: Data Representation",
      difficulty: "基础",
      stem: "Why are digital signals much less susceptible to permanent noise degradation during transmission than analog signals?",
      code: "",
      options: [
        "A. Reclocking periodically restores degraded digital signals back to clean high/low voltage thresholds before bit errors occur",
        "B. Digital signals travel faster than the speed of light and therefore bypass electrical noise",
        "C. Analog signals cannot be represented as electrical voltages",
        "D. Digital signals automatically use lossy compression to delete all background noise"
      ],
      answer: 0,
      explanation: "模拟信号是连续波形，叠加噪声后无法与原信号分离；数字信号只有离散的高/低电平状态，借助 Reclocking（重定时/再生）在信号彻底劣化前即可恢复出干净的原始方波。"
    },
    {
      id: "aiq-25",
      chapter: "Ch 3: Data Representation",
      difficulty: "基础",
      stem: "What is the main drawback of Sign-Magnitude representation compared to Two's Complement representation for signed integers?",
      code: "",
      options: [
        "A. Sign-Magnitude has two distinct representations for zero (+0 and -0) and complicates addition/subtraction circuitry",
        "B. Sign-Magnitude cannot represent any negative odd numbers",
        "C. Two's Complement requires twice as many bits to store the same range of integers",
        "D. Two's Complement cannot represent negative numbers without a floating radix point"
      ],
      answer: 0,
      explanation: "原码（Sign-Magnitude）存在 +0（00000000）和 -0（10000000）两个零且加减法需单独判断符号；补码（Two's Complement）只有唯一的零（00000000），并可将减法统一为加法运算。"
    },
    {
      id: "aiq-26",
      chapter: "Ch 3: Data Representation",
      difficulty: "中等",
      stem: "What is the 8-bit Two's Complement binary representation of the decimal integer -45?",
      code: "",
      options: [
        "A. 10101101_2",
        "B. 11010011_2",
        "C. 11010010_2",
        "D. 00101101_2"
      ],
      answer: 1,
      explanation: "求 8 位补码步骤：① +45 = 32+8+4+1 = 00101101_2；② 按位取反（反码）得 11010010_2；③ 末位加 1 得 11010011_2。也可直接算 2^8 - 45 = 256 - 45 = 211 = 128+64+16+2+1 = 11010011_2。A 为原码，C 忘记加 1。"
    },
    {
      id: "aiq-27",
      chapter: "Ch 3: Data Representation",
      difficulty: "中等",
      stem: "In a 3-digit Ten's Complement decimal system, how is the negative integer -128 represented, and when does overflow occur in fixed-width complement arithmetic?",
      code: "",
      options: [
        "A. 871; overflow occurs whenever a carry out of the leftmost digit is produced",
        "B. 128; overflow occurs only during subtraction of zero",
        "C. 972; overflow occurs whenever two numbers of opposite signs are added",
        "D. 872; overflow occurs when the computed result falls outside the representable fixed-width range"
      ],
      answer: 3,
      explanation: "3 位十进制补码（Ten's Complement）计算公式为 Negative(I) = 10^3 - I = 1000 - 128 = 872。Overflow（溢出）指运算结果超出了固定位宽所能表示的上下界（例如两正数相加结果超出正数上限变成负数，注意两异号数相加绝不会溢出）。"
    },
    {
      id: "aiq-28",
      chapter: "Ch 3: Data Representation",
      difficulty: "中等",
      stem: "What is the decimal value of the fractional binary number 10.101_2?",
      code: "",
      options: [
        "A. 2.525",
        "B. 2.75",
        "C. 2.625",
        "D. 2.375"
      ],
      answer: 2,
      explanation: "按位权展开小数部分（小数点后位权依次为 2^-1=0.5, 2^-2=0.25, 2^-3=0.125）：10.101_2 = 1×2^1 + 0×2^0 + 1×0.5 + 0×0.25 + 1×0.125 = 2 + 0.5 + 0.125 = 2.625。"
    },
    {
      id: "aiq-29",
      chapter: "Ch 3: Data Representation",
      difficulty: "基础",
      stem: "How does Unicode relate to the ASCII character set?",
      code: "",
      options: [
        "A. Unicode uses 7 bits and supports fewer characters than Extended ASCII",
        "B. Unicode is a lossy compression format used exclusively for photographs",
        "C. Unicode replaces all ASCII codes with completely incompatible numbers",
        "D. Unicode is a superset of ASCII designed to represent characters and symbols from virtually all world languages"
      ],
      answer: 3,
      explanation: "标准 ASCII 为 7 位（128 字符），Extended ASCII 为 8 位（256 字符）；Unicode 是 ASCII 的超集（前 128 个码位与 ASCII 完全兼容），通过更宽编码支持全球几乎所有语言文字与符号。"
    },
    {
      id: "aiq-30",
      chapter: "Ch 3: Data Representation",
      difficulty: "难题",
      stem: "Why does Run-Length Encoding (RLE) generally perform poorly on typical English prose text?",
      code: "",
      options: [
        "A. Typical English text rarely contains long consecutive runs of the exact same character, so RLE offers little savings or can even expand the file",
        "B. RLE is a lossy compression algorithm that deletes vowels from English words",
        "C. RLE can only encode numeric digits and fails on alphabetic ASCII characters",
        "D. RLE violates the prefix property and therefore cannot be decoded unambiguously"
      ],
      answer: 0,
      explanation: "高频考坑：RLE（游程编码）通过“标志+字符+重复次数”压缩长串连续重复字符（如纯色块图像效果极佳），但普通英文文本极少出现 4 个以上连续相同字母，因此 RLE 在英文文本上几乎没有压缩收益甚至可能让文件变大！"
    },
    {
      id: "aiq-31",
      chapter: "Ch 3: Data Representation",
      difficulty: "中等",
      stem: "What guarantees that a variable-length Huffman-encoded bit stream can be decoded unambiguously without inserting delimiter symbols between characters?",
      code: "",
      options: [
        "A. Every character is padded to exactly 8 bits",
        "B. Every character occurs with the exact same frequency",
        "C. The prefix property: no bit string representing a character is the prefix of any other character's bit string",
        "D. All characters are sorted alphabetically before encoding"
      ],
      answer: 2,
      explanation: "Huffman 编码为高频字符分配短码、低频字符分配长码，其无歧义解码的核心保障是 Prefix Property（前缀性质）：任何一个字符的二进制编码都不会成为另一个字符编码的前缀。"
    },
    {
      id: "aiq-32",
      chapter: "Ch 3: Data Representation",
      difficulty: "难题",
      stem: "How does using Indexed Color (a color palette such as 256 colors) affect an image compared to 24-bit TrueColor?",
      code: "",
      options: [
        "A. It increases image file size by storing three 24-bit copies of every pixel",
        "B. It reduces image file size by replacing 24-bit RGB values per pixel with smaller palette indices, at the cost of fewer distinct colors",
        "C. It converts a raster photograph into mathematical vector equations",
        "D. It eliminates the need for any pixel resolution"
      ],
      answer: 1,
      explanation: "高频考坑：Indexed Color（索引色，如 GIF 的 256 色调色板）每个像素仅存 8 位索引号去查调色板表，取代 24-bit RGB 真彩色，因此【大幅减小文件体积】（而非增大），代价是可同时呈现的颜色种数变少。"
    },
    {
      id: "aiq-33",
      chapter: "Ch 3: Data Representation",
      difficulty: "基础",
      stem: "Which statement accurately compares Vector graphics (such as SVG) and Raster graphics (such as JPEG and BMP)?",
      code: "",
      options: [
        "A. Vector graphics store every individual pixel's RGB value and blur when scaled up",
        "B. Vector graphics represent images via geometric formulas and scale cleanly without pixelation, whereas raster formats like JPEG are better suited for complex photographs",
        "C. BMP is a lossy photographic format while JPEG is always uncompressed",
        "D. Audio CDs use vector graphics sampled at 44,100 Hz"
      ],
      answer: 1,
      explanation: "Vector 矢量图（如 SVG）用线段/曲线等几何公式描述图像，放大缩小不失真但难以表达复杂真实照片；Raster 光栅图按像素存储，其中 BMP 未压缩、JPEG 有损压缩适合照片、PNG/GIF 无损。音频 CD 采样率为 44,100 Hz。"
    },
    {
      id: "aiq-34",
      chapter: "Ch 3: Data Representation",
      difficulty: "难题",
      stem: "In video compression, what is the role of a keyframe in temporal compression, and how does temporal compression differ from spatial compression?",
      code: "",
      options: [
        "A. A keyframe stores only the pixel differences from the previous frame; temporal compression works within a single frame",
        "B. A keyframe deletes all audio tracks; spatial compression works exclusively across different frames",
        "C. A keyframe stores an entire reference frame while subsequent frames store only inter-frame differences (temporal); spatial compression removes redundant data within a single frame",
        "D. Both temporal and spatial compression are lossless text-encoding algorithms"
      ],
      answer: 2,
      explanation: "必考概念陷阱：Temporal Compression（时间/帧间压缩）利用相邻帧相似性，Keyframe（关键帧）存储【一整帧完整画面】，后续帧只记录与关键帧的变化量（delta）；Spatial Compression（空间/帧内压缩）则消除单帧内部的像素冗余。"
    },
    {
      id: "aiq-35",
      chapter: "Ch 4: Gates & Circuits",
      difficulty: "基础",
      stem: "In standard digital electronic circuits described in the textbook, which voltage ranges represent binary 0 (low) and binary 1 (high)?",
      code: "",
      options: [
        "A. 0-10 volts = 0; 10-20 volts = 1",
        "B. -5 to 0 volts = 0; 5 to 12 volts = 1",
        "C. 2-5 volts = 0; 0-2 volts = 1",
        "D. 0-2 volts = 0 (low); 2-5 volts = 1 (high)"
      ],
      answer: 3,
      explanation: "教材第 4 章规定数字电路高低电平阈值：0–2 伏特表示低电平二进制 0（false），2–5 伏特表示高电平二进制 1（true）。"
    },
    {
      id: "aiq-36",
      chapter: "Ch 4: Gates & Circuits",
      difficulty: "基础",
      stem: "What is the output of a 2-input XOR gate and a 2-input NAND gate when both inputs are A = 1 and B = 1?",
      code: "",
      options: [
        "A. XOR outputs 0; NAND outputs 0",
        "B. XOR outputs 1; NAND outputs 0",
        "C. XOR outputs 0; NAND outputs 1",
        "D. XOR outputs 1; NAND outputs 1"
      ],
      answer: 0,
      explanation: "XOR（异或门）仅在两输入相异时输出 1，故 1 XOR 1 = 0；NAND（与非门）是 AND 取反，1 AND 1 = 1，取反后 1 NAND 1 = 0。"
    },
    {
      id: "aiq-37",
      chapter: "Ch 4: Gates & Circuits",
      difficulty: "基础",
      stem: "Which three notations are equivalent ways to describe the behavior of logic gates and digital circuits?",
      code: "",
      options: [
        "A. Boolean expressions, logic diagrams, and truth tables",
        "B. Flowcharts, CRC cards, and HTML tags",
        "C. Octal numbers, Huffman trees, and URLs",
        "D. Assembly directives, test plans, and IP addresses"
      ],
      answer: 0,
      explanation: "描述逻辑门和数字电路的三种等价表达方式为：Boolean expressions（布尔表达式）、Logic diagrams（逻辑图）与 Truth tables（真值表），三者可相互唯一转换。"
    },
    {
      id: "aiq-38",
      chapter: "Ch 4: Gates & Circuits",
      difficulty: "中等",
      stem: "When a single transistor (with Source, Base, and Emitter terminals) is wired to function as a NOT gate, what happens when the Base input signal is high (1)?",
      code: "",
      options: [
        "A. The transistor blocks current to ground, forcing the output line high (1)",
        "B. The transistor physically flips a mechanical lever to disconnect the Source",
        "C. The transistor doubles the voltage on the Emitter to 10 volts",
        "D. The transistor conducts current to ground through the Emitter, pulling the output line low (0)"
      ],
      answer: 3,
      explanation: "晶体管作电子开关构成 NOT 门：当控制端 Base 为高电平（1）时，晶体管导通，将输出线直接拉向接地端 Emitter，故 Output = 0；当 Base 为低电平（0）时截止断路，Source 高电平通向输出，故 Output = 1。"
    },
    {
      id: "aiq-39",
      chapter: "Ch 4: Gates & Circuits",
      difficulty: "基础",
      stem: "What distinguishes a combinational circuit from a sequential circuit?",
      code: "",
      options: [
        "A. A combinational circuit can only use NOT gates, whereas a sequential circuit uses only OR gates",
        "B. A combinational circuit's output depends solely on its current input values, whereas a sequential circuit's output also depends on previous state (memory)",
        "C. A combinational circuit requires a clock pulse to compute AND, whereas a sequential circuit has no memory",
        "D. A combinational circuit operates on analog waves while a sequential circuit operates on digital bits"
      ],
      answer: 1,
      explanation: "组合电路（Combinational Circuit）无记忆功能，输出完全由当前输入决定（如加法器、MUX）；时序电路（Sequential Circuit）含记忆元件，输出同时取决于当前输入与历史状态（如 S-R 锁存器）。"
    },
    {
      id: "aiq-40",
      chapter: "Ch 4: Gates & Circuits",
      difficulty: "中等",
      stem: "According to DeMorgan's Laws in Boolean algebra, which expression is logically equivalent to (A + B)'?",
      code: "",
      options: [
        "A. A' + B'",
        "B. A * B",
        "C. A' * B'",
        "D. (A * B)'"
      ],
      answer: 2,
      explanation: "德·摩根定律（DeMorgan's Laws）：(A + B)' = A' · B'，且 (A · B)' = A' + B'（断长杠、变运算符、各自取反）。A 项对应的是 (A · B)'。"
    },
    {
      id: "aiq-41",
      chapter: "Ch 4: Gates & Circuits",
      difficulty: "中等",
      stem: "Why are NAND and NOR gates called 'universal' (functionally complete) gates in digital logic design?",
      code: "",
      options: [
        "A. Because they are the only gates that accept three voltage levels",
        "B. Because they require zero transistors to build on silicon",
        "C. Because any Boolean operation (NOT, AND, OR) and therefore any digital logic circuit can be constructed using only NAND gates (or only NOR gates)",
        "D. Because they automatically store 16 bits of permanent memory"
      ],
      answer: 2,
      explanation: "功能完备性（Functional Completeness）：仅用 NAND 门（或仅用 NOR 门）即可搭出 NOT、AND、OR，进而构造任意布尔逻辑电路；且在晶体管层面 NAND/NOR 比 AND/OR 所需晶体管更少、成本更低。"
    },
    {
      id: "aiq-42",
      chapter: "Ch 4: Gates & Circuits",
      difficulty: "中等",
      stem: "How does a Full Adder differ from a Half Adder?",
      code: "",
      options: [
        "A. A Half Adder adds 8 bits at once while a Full Adder adds only 2 bits",
        "B. A Half Adder adds two input bits (A, B) without a carry-in, whereas a Full Adder adds three input bits (A, B, and Carry-in) to produce Sum and Carry-out",
        "C. A Half Adder outputs only Carry while a Full Adder outputs only Sum",
        "D. A Full Adder cannot be chained into a ripple-carry adder"
      ],
      answer: 1,
      explanation: "Half Adder（半加器）只有 2 个输入 A、B，输出 Sum = A⊕B 和 Carry = A·B，无法接收低位进位；Full Adder（全加器）有 3 个输入 A、B 与 Carry-in，串联多个全加器即构成 Ripple-Carry Adder。"
    },
    {
      id: "aiq-43",
      chapter: "Ch 4: Gates & Circuits",
      difficulty: "中等",
      stem: "A Multiplexer (MUX) has 3 select control lines. How many data input lines can it route to its single output line?",
      code: "",
      options: [
        "A. 8 input lines",
        "B. 6 input lines",
        "C. 3 input lines",
        "D. 9 input lines"
      ],
      answer: 0,
      explanation: "多路选择器（MUX）的 n 条选择控制线可编码 2^n 种选择组合，因此 3 条控制线可从 2^3 = 8 条输入线中选出 1 条送至单输出线。"
    },
    {
      id: "aiq-44",
      chapter: "Ch 4: Gates & Circuits",
      difficulty: "难题",
      stem: "In the cross-coupled NAND S-R Latch circuit (active-low inputs S and R), which input combination holds (maintains) the currently stored bit unchanged?",
      code: "",
      options: [
        "A. S = 0, R = 0",
        "B. S = 0, R = 1",
        "C. S = 1, R = 0",
        "D. S = 1, R = 1"
      ],
      answer: 3,
      explanation: "超级易错考坑：教材中的 NAND S-R Latch 是低电平有效（Active-Low）锁存器！当 S = 1, R = 1 时两个 NAND 门互锁反馈，【保持当前存储状态 Hold】；S=0,R=1 置位 X=1；S=1,R=0 复位 X=0；S=0,R=0 为禁用非法态。"
    },
    {
      id: "aiq-45",
      chapter: "Ch 4: Gates & Circuits",
      difficulty: "中等",
      stem: "Which integrated circuit (IC) classification corresponds to a chip containing more than 100,000 gates, and why is a high gate-to-pin ratio desirable?",
      code: "",
      options: [
        "A. SSI; fewer gates per pin reduces clock speed",
        "B. MSI; more pins always makes a chip smaller and cheaper",
        "C. LSI; pins perform all Boolean arithmetic directly",
        "D. VLSI; packing more gates per external pin maximizes computational capability relative to physical packaging space"
      ],
      answer: 3,
      explanation: "芯片集成度分级：SSI（1–10 门）、MSI（10–100 门）、LSI（100–100,000 门）、VLSI（>100,000 门）。外部引脚（Pin）占用封装面积与成本，Gate-to-Pin Ratio（门脚比）越高，单芯片集成算力效率越高。"
    },
    {
      id: "aiq-46",
      chapter: "Ch 5: Computing Components",
      difficulty: "难题",
      stem: "A processor clock operates at 140,000,000 Hz. What is this clock speed expressed in gigahertz (GHz)?",
      code: "Clock rate = 140,000,000 Hz  (1 GHz = 10^9 Hz)",
      options: [
        "A. 0.14 GHz",
        "B. 1.4 GHz",
        "C. 14 GHz",
        "D. 0.014 GHz"
      ],
      answer: 0,
      explanation: "高频数零陷阱！1 GHz = 1,000,000,000 Hz（10^9 Hz，9 个零）。140,000,000 Hz = 1.4 × 10^8 Hz = 140 MHz = 0.14 GHz！审题若漏数一位零极易误选 B（1.4 GHz）。"
    },
    {
      id: "aiq-47",
      chapter: "Ch 5: Computing Components",
      difficulty: "基础",
      stem: "What did Admiral Grace Hopper famously demonstrate using a piece of wire roughly 11.8 inches (30 cm) long?",
      code: "",
      options: [
        "A. The thickness of an optical fiber needed for 1 Gbps Ethernet",
        "B. The minimum antenna length for Wi-Fi transmission",
        "C. The maximum distance electricity or light can travel in one nanosecond (10^-9 seconds)",
        "D. The diameter of a first-generation magnetic disk platter"
      ],
      answer: 2,
      explanation: "Grace Hopper 用约 11.8 英寸（约 30 厘米）长的导线直观展示 1 纳秒（10^-9 秒）内光/电信号能传播的最大距离，说明芯片尺寸为何必须极度微缩才能突破时钟速度瓶颈。"
    },
    {
      id: "aiq-48",
      chapter: "Ch 5: Computing Components",
      difficulty: "基础",
      stem: "What is the 'von Neumann bottleneck' in traditional stored-program computer architectures?",
      code: "",
      options: [
        "A. The inability of the ALU to perform binary subtraction",
        "B. The shared bus between the CPU and main memory that limits throughput because both instructions and data must travel over the same pathway",
        "C. The requirement that ROM be accessed sequentially like magnetic tape",
        "D. The limit of only 4 registers inside any modern microprocessor"
      ],
      answer: 1,
      explanation: "冯·诺依曼架构的五大部件共享连接 CPU 与主存的总线，由于程序指令和数据同存主存并争用同一总线通道，形成限制系统整体吞吐的 von Neumann Bottleneck（冯·诺依曼瓶颈）。"
    },
    {
      id: "aiq-49",
      chapter: "Ch 5: Computing Components",
      difficulty: "难题",
      stem: "If a computer is described as an 8-bit byte-addressable machine with a 16-bit address bus, what are its memory addressability and maximum number of addressable locations?",
      code: "",
      options: [
        "A. Addressability = 16 bits; 256 addressable locations",
        "B. Addressability = 8 bits per location; 2^16 = 65,536 addressable locations",
        "C. Addressability = 65,536 bits; 8 addressable locations",
        "D. Addressability = 1 bit; 16 addressable locations"
      ],
      answer: 1,
      explanation: "超级易错定义：Addressability（可寻址性）指【每个可寻址内存单元里存放的比特数】，8-bit 按字节编址机器的 Addressability = 8！而 n 位地址线可寻址 2^n 个不同单元，故 16 位地址总线对应 2^16 = 65,536 个地址（64 KiB）。"
    },
    {
      id: "aiq-50",
      chapter: "Ch 5: Computing Components",
      difficulty: "中等",
      stem: "In the CPU's Control Unit, what are the distinct roles of the Program Counter (PC) and the Instruction Register (IR)?",
      code: "",
      options: [
        "A. PC holds arithmetic results; IR holds the hard disk sector number",
        "B. PC holds the current instruction's binary code; IR counts total programs installed on disk",
        "C. PC holds user input characters; IR stores permanent BIOS firmware",
        "D. PC holds the memory address of the next instruction to be executed; IR holds the instruction currently being executed"
      ],
      answer: 3,
      explanation: "控制单元（CU）两大核心寄存器：PC（Program Counter 程序计数器）保存【下一条】待执行指令的内存地址；IR（Instruction Register 指令寄存器）保存【当前正在执行】的指令本身。"
    },
    {
      id: "aiq-51",
      chapter: "Ch 5: Computing Components",
      difficulty: "基础",
      stem: "What is the correct order of the four steps in the von Neumann Fetch-Execute Cycle?",
      code: "",
      options: [
        "A. Fetch the next instruction -> Decode the instruction -> Get data if needed -> Execute the instruction",
        "B. Decode the instruction -> Fetch the next instruction -> Execute -> Get data",
        "C. Get data -> Execute -> Fetch the next instruction -> Decode",
        "D. Execute -> Store to disk -> Fetch -> Decode"
      ],
      answer: 0,
      explanation: "教材 Fetch-Execute Cycle 标准四步：① Fetch the next instruction（按 PC 取指入 IR 并更新 PC）→ ② Decode the instruction（译码）→ ③ Get data if needed（取操作数）→ ④ Execute the instruction（执行）。"
    },
    {
      id: "aiq-52",
      chapter: "Ch 5: Computing Components",
      difficulty: "难题",
      stem: "Which statement comparing RAM and ROM is completely TRUE?",
      code: "",
      options: [
        "A. RAM is random-access and non-volatile, whereas ROM is sequential-access and volatile",
        "B. RAM is writable and non-volatile, whereas ROM cannot be read by the CPU directly",
        "C. Both RAM and ROM support random (direct) access; RAM is volatile and readable/writable, whereas ROM is non-volatile and read-only",
        "D. Neither RAM nor ROM is considered primary memory"
      ],
      answer: 2,
      explanation: "必考概念陷阱！RAM 和 ROM 都是【随机存取（Random Access）】主存储器，ROM 绝不是顺序存取！二者核心差异在于易失性与可写性：RAM 断电丢失（Volatile）且可读写；ROM 断电保留（Non-volatile）且通常只读。"
    },
    {
      id: "aiq-53",
      chapter: "Ch 5: Computing Components",
      difficulty: "中等",
      stem: "Cache memory dramatically improves effective memory speed by exploiting which two principles of locality?",
      code: "",
      options: [
        "A. Temporal locality (recently accessed items are likely to be accessed again soon) and spatial locality (items near recently accessed addresses are likely to be accessed soon)",
        "B. Optical locality and magnetic locality",
        "C. Sequential locality and lossy compression",
        "D. Bandwidth locality and voltage reclocking"
      ],
      answer: 0,
      explanation: "高速缓存（Cache）性能依赖两大局部性原理：Temporal Locality（时间局部性，如循环变量反复被访问）与 Spatial Locality（空间局部性，如数组相邻元素顺序访问）。"
    },
    {
      id: "aiq-54",
      chapter: "Ch 5: Computing Components",
      difficulty: "中等",
      stem: "On a magnetic hard disk, if the average seek time is 8.0 ms and the average rotational latency is 4.2 ms, what is the disk's average access time?",
      code: "",
      options: [
        "A. 3.8 ms",
        "B. 33.6 ms",
        "C. 12.2 ms",
        "D. 6.1 ms"
      ],
      answer: 2,
      explanation: "教材磁盘性能公式：Access Time（访问时间）= Seek Time（磁头移到目标磁道的寻道时间）+ Latency（目标扇区转到磁头下的旋转延迟）= 8.0 + 4.2 = 12.2 ms。"
    },
    {
      id: "aiq-55",
      chapter: "Ch 5: Computing Components",
      difficulty: "基础",
      stem: "Which storage technology uses a shorter-wavelength blue-violet laser to achieve much higher capacity than CDs and DVDs, and which medium has no moving mechanical parts?",
      code: "",
      options: [
        "A. Magnetic tape; HDD",
        "B. CD-R; CD-RW",
        "C. DVD; magnetic drum",
        "D. Blu-ray disc; Solid-State Drive (SSD / flash memory)"
      ],
      answer: 3,
      explanation: "Blu-ray（蓝光光盘）采用波长更短的蓝紫光激光束实现更高刻录密度与容量；SSD（固态硬盘）基于非易失性闪存芯片，无旋转盘片与机械磁头。"
    },
    {
      id: "aiq-56",
      chapter: "Ch 5: Computing Components",
      difficulty: "中等",
      stem: "Which parallel processing technique overlaps different stages of the fetch-execute cycle across multiple instructions like an assembly line, and which architecture applies the same instruction simultaneously to multiple data items?",
      code: "",
      options: [
        "A. MIMD; magnetic striping",
        "B. Pipelining; SIMD (synchronous processing)",
        "C. Caching; ROM banking",
        "D. Sequential tape access; single-core batching"
      ],
      answer: 1,
      explanation: "Pipelining（指令流水线）像装配线一样把取指、译码、执行阶段重叠进行；SIMD（单指令多数据 / 同步处理）让多个处理单元同时对不同数据执行相同指令；MIMD 则是多指令多数据并行。"
    },
    {
      id: "aiq-57",
      chapter: "Ch 6: Algorithm Design & OOD",
      difficulty: "基础",
      stem: "What are George Polya's four classic steps for problem solving in the correct order?",
      code: "",
      options: [
        "A. Code -> Compile -> Debug -> Deploy",
        "B. Brainstorm -> Filter -> Code -> Print",
        "C. Understand the problem -> Devise a plan -> Carry out the plan -> Look back",
        "D. Devise a plan -> Understand the problem -> Look back -> Carry out the plan"
      ],
      answer: 2,
      explanation: "数学家 George Polya 在《How to Solve It》中提出经典解题四步：① Understand the problem（理解问题）→ ② Devise a plan（制定方案）→ ③ Carry out the plan（执行方案）→ ④ Look back（回顾反思）。"
    },
    {
      id: "aiq-58",
      chapter: "Ch 6: Algorithm Design & OOD",
      difficulty: "基础",
      stem: "Which of the following matches the textbook's exact definition of an algorithm?",
      code: "",
      options: [
        "A. Any program written in Java or C++ regardless of whether it terminates",
        "B. A set of unambiguous instructions for solving a problem or subproblem in a finite amount of time using a finite amount of data",
        "C. A collection of hardware gates wired on a printed circuit board",
        "D. A vague natural-language brainstorm that leaves key steps unspecified"
      ],
      answer: 1,
      explanation: "教材逐字定义：An algorithm is a set of unambiguous instructions for solving a problem or subproblem in a finite amount of time using a finite amount of data。三大铁律：无歧义、有限时间、有限数据。"
    },
    {
      id: "aiq-59",
      chapter: "Ch 6: Algorithm Design & OOD",
      difficulty: "中等",
      stem: "In Top-Down Design (functional decomposition), what is the difference between an abstract step and a concrete step?",
      code: "",
      options: [
        "A. An abstract step runs faster on the CPU than a concrete step",
        "B. A concrete step can never be written in a programming language",
        "C. An abstract step is always a loop, whereas a concrete step is always an if-statement",
        "D. An abstract step still contains unspecified details to be broken down further, whereas a concrete step has all details completely specified"
      ],
      answer: 3,
      explanation: "自顶向下设计（Top-Down Design）不断将 Abstract Step（包含未展开细节的抽象步骤）拆解细化，直到全部变为可直接编码实现的 Concrete Step（所有细节完全明确的具体步骤）。"
    },
    {
      id: "aiq-60",
      chapter: "Ch 6: Algorithm Design & OOD",
      difficulty: "基础",
      stem: "In software design, what does 'Information Hiding' mean?",
      code: "",
      options: [
        "A. Deferring and concealing the internal implementation details of a module so higher-level design does not depend on them",
        "B. Encrypting source code files so that teammates cannot read them",
        "C. Deleting test results that reveal bugs in a program",
        "D. Removing all variable names from a high-level program"
      ],
      answer: 0,
      explanation: "Information Hiding（信息隐藏）是软件设计四主线之一，指有意将模块内部的实现细节隐藏并推迟处理，使上层设计只需关注接口职责，大幅降低耦合度。"
    },
    {
      id: "aiq-61",
      chapter: "Ch 6: Algorithm Design & OOD",
      difficulty: "基础",
      stem: "What are the four stages of the Object-Oriented Design (OOD) methodology in the correct sequence?",
      code: "",
      options: [
        "A. Filtering -> Brainstorming -> Coding -> Debugging",
        "B. Brainstorming -> Filtering -> Scenarios -> Responsibility Algorithms",
        "C. Scenarios -> Brainstorming -> Responsibility Algorithms -> Filtering",
        "D. Top-Down Decomposition -> Compiling -> Linking -> Testing"
      ],
      answer: 1,
      explanation: "教材面向对象设计（OOD）四大标准阶段顺序为：① Brainstorming（头脑风暴寻找候选类）→ ② Filtering（过滤冗余类）→ ③ Scenarios（场景推演确定职责与协作）→ ④ Responsibility Algorithms（编写每个职责的具体算法）。"
    },
    {
      id: "aiq-62",
      chapter: "Ch 6: Algorithm Design & OOD",
      difficulty: "基础",
      stem: "What do the letters C, R, and C stand for in 'CRC Cards' used during the Scenarios stage of Object-Oriented Design?",
      code: "",
      options: [
        "A. Compile, Run, Check",
        "B. Central, Register, Counter",
        "C. Code, Recursion, Complexity",
        "D. Class, Responsibilities, Collaborations"
      ],
      answer: 3,
      explanation: "CRC Card 是在 OOD 的 Scenarios 阶段用于角色扮演建模的索引卡片，三项内容依次为：Class（类名）、Responsibilities（该类自身知道什么/做什么）以及 Collaborations（需要与之协作的其他类）。"
    },
    {
      id: "aiq-63",
      chapter: "Ch 6: Algorithm Design & OOD",
      difficulty: "中等",
      stem: "During the Brainstorming stage of OOD, which grammatical category in a problem specification is typically examined first to locate candidate classes?",
      code: "",
      options: [
        "A. Nouns (representing objects, entities, and concepts)",
        "B. Verbs (representing algorithms and actions)",
        "C. Prepositions (representing network links)",
        "D. Conjunctions (representing Boolean AND/OR gates)"
      ],
      answer: 0,
      explanation: "在 OOD 头脑风暴阶段，通常首先扫描问题陈述中的【名词（Nouns）】作为候选类（Classes），而动词（Verbs）则往往对应后续场景阶段分配给类的操作/职责（Methods/Responsibilities）。"
    },
    {
      id: "aiq-64",
      chapter: "Ch 6: Algorithm Design & OOD",
      difficulty: "中等",
      stem: "Which statement accurately distinguishes Clear-Box (White-Box) testing from Black-Box testing?",
      code: "",
      options: [
        "A. Clear-Box testing ignores source code completely, whereas Black-Box testing inspects every internal branch",
        "B. Clear-Box testing is only for hardware chips, whereas Black-Box testing is only for web pages",
        "C. Clear-Box testing designs tests based on internal code structure (code coverage), whereas Black-Box testing designs tests solely from input/output specifications (data coverage)",
        "D. Black-Box testing guarantees that a program contains zero bugs"
      ],
      answer: 2,
      explanation: "Clear-Box（白盒/透明盒）测试依据源码内部路径与分支设计测试用例（Code Coverage）；Black-Box（黑盒）测试不看内部代码，仅根据外部输入输出规格选取等价类与边界值（Data Coverage）。任何有限测试都无法绝对证明零缺陷。"
    },
    {
      id: "aiq-65",
      chapter: "Ch 6: Algorithm Design & OOD",
      difficulty: "基础",
      stem: "Which four components belong in a complete software Test Plan?",
      code: "",
      options: [
        "A. Input data, expected output, actual output, and pass/fail analysis",
        "B. Transistor count, bus width, clock rate, and cache size",
        "C. Hexadecimal opcodes, pseudo-ops, memory addresses, and register width",
        "D. Domain names, IPv6 addresses, firewall rules, and port numbers"
      ],
      answer: 0,
      explanation: "规范的测试计划（Test Plan）包含四要素：① Input data（测试输入）→ ② Expected output（预期输出）→ ③ Actual output（实际运行输出）→ ④ Pass/Fail analysis（比对结果与问题分析）。"
    },
    {
      id: "aiq-66",
      chapter: "Ch 6: Algorithm Design & OOD",
      difficulty: "中等",
      stem: "In Object-Oriented Design, what is the relationship between a 'class' and an 'object'?",
      code: "",
      options: [
        "A. An object is the blueprint, and a class is a single running instance in memory",
        "B. A class and an object are synonyms for a low-level assembly directive",
        "C. A class is the blueprint/template describing shared attributes and behaviors, and an object is a concrete instance of that class",
        "D. A class can only contain functions, whereas an object can only contain integers"
      ],
      answer: 2,
      explanation: "Class（类）是对一类相似对象的抽象蓝图/模板（定义共同的数据属性和方法），而 Object（对象）是根据类创建出来的具体实体实例（Instance）。"
    },
    {
      id: "aiq-67",
      chapter: "Ch 7: Pep/9 Assembly",
      difficulty: "基础",
      stem: "What are the main memory capacity and word length of the Pep/9 virtual machine?",
      code: "",
      options: [
        "A. 1,024 bytes of memory; 8-bit (1-byte) word length",
        "B. 4,096 bytes of memory; 32-bit (4-byte) word length",
        "C. 32,768 bytes of memory; 24-bit (3-byte) word length",
        "D. 65,536 bytes (64 KB) of memory; 16-bit (2-byte) word length"
      ],
      answer: 3,
      explanation: "Pep/9 虚拟机主存容量为 65,536 字节（0x0000–0xFFFF，即 64 KiB），按字节编址，字长（Word Length）为 2 bytes（16 bits）。"
    },
    {
      id: "aiq-68",
      chapter: "Ch 7: Pep/9 Assembly",
      difficulty: "难题",
      stem: "What are the exact sizes of the Program Counter (PC), Accumulator (A), and Instruction Register (IR) in the Pep/9 virtual machine?",
      code: "",
      options: [
        "A. PC = 3 bytes (24 bits); A = 2 bytes (16 bits); IR = 2 bytes (16 bits)",
        "B. PC = 2 bytes (16 bits); A = 2 bytes (16 bits); IR = 3 bytes (24 bits: 8-bit IS + 16-bit OS)",
        "C. PC = 1 byte (8 bits); A = 1 byte (8 bits); IR = 2 bytes (16 bits)",
        "D. PC = 4 bytes (32 bits); A = 4 bytes (32 bits); IR = 4 bytes (32 bits)"
      ],
      answer: 1,
      explanation: "超级高频考坑：Pep/9 中 PC 与累加器 A 都是 2 字节（16 位），但指令寄存器 IR 必须容纳完整的非一元指令，因此 IR 为 3 字节（24 位 = 8 位指令说明符 IS + 16 位操作数说明符 OS）！"
    },
    {
      id: "aiq-69",
      chapter: "Ch 7: Pep/9 Assembly",
      difficulty: "难题",
      stem: "Is the statement 'Every instruction in Pep/9 occupies exactly 3 bytes in memory' true or false, and why?",
      code: "",
      options: [
        "A. True, because the IR is always 24 bits wide and pads every instruction to 3 bytes",
        "B. True, because Pep/9 does not support a STOP instruction",
        "C. False, because every Pep/9 instruction occupies 2 bytes (one word)",
        "D. False, because unary instructions (such as STOP, hex 00) occupy only 1 byte, whereas nonunary instructions occupy 3 bytes"
      ],
      answer: 3,
      explanation: "高频判断陷阱！并非所有 Pep/9 指令都是 3 字节：Unary（一元指令，如停机指令 STOP = 00）不含操作数说明符，仅占 1 字节；Nonunary（非一元指令）才占 3 字节（1B IS + 2B OS）。"
    },
    {
      id: "aiq-70",
      chapter: "Ch 7: Pep/9 Assembly",
      difficulty: "中等",
      stem: "In a standard 8-bit Pep/9 nonunary Instruction Specifier (4-bit opcode | 1-bit r | 3-bit aaa), what do r = 0 and aaa = 001 represent?",
      code: "Instruction Specifier: [ oooo | r | aaa ]",
      options: [
        "A. Register A (Accumulator) and Direct addressing mode (,d)",
        "B. Register X (Index) and Immediate addressing mode (,i)",
        "C. Register A (Accumulator) and Immediate addressing mode (,i)",
        "D. Program Counter (PC) and Indirect addressing mode"
      ],
      answer: 0,
      explanation: "Pep/9 标准非一元指令说明符 8 位分解：高 4 位为操作码；第 5 位 r（0=累加器 A，1=变址寄存器 X）；低 3 位 aaa 为寻址模式（000 = 立即寻址 ,i；001 = 直接寻址 ,d）。"
    },
    {
      id: "aiq-71",
      chapter: "Ch 7: Pep/9 Assembly",
      difficulty: "基础",
      stem: "In Pep/9, what is the exact difference between Immediate addressing (,i / 000) and Direct addressing (,d / 001)?",
      code: "",
      options: [
        "A. Immediate addressing reads from memory address 0xFC15; Direct addressing writes to 0xFC16",
        "B. Immediate addressing uses the Operand Specifier itself as the data value, whereas Direct addressing treats the Operand Specifier as the memory address holding the data",
        "C. Immediate addressing is 1 byte long; Direct addressing is 4 bytes long",
        "D. Immediate addressing works only for STWA; Direct addressing works only for STOP"
      ],
      answer: 1,
      explanation: "立即寻址（,i，模式码 000）：操作数就是指令里自带的 16 位常量值本身（Oprnd = OS）；直接寻址（,d，模式码 001）：指令里给出的是内存地址，需去主存读取/写入数据（Oprnd = Mem[OS]）。"
    },
    {
      id: "aiq-72",
      chapter: "Ch 7: Pep/9 Assembly",
      difficulty: "基础",
      stem: "In Pep/9 machine-code programs, what are the roles of memory addresses 0xFC15, 0xFC16, and the sentinel 'zz'?",
      code: "",
      options: [
        "A. 0xFC15 is the STOP opcode, 0xFC16 is the Program Counter, and zz resets the CPU",
        "B. 0xFC15 is character output, 0xFC16 is character input, and zz marks a comment line",
        "C. 0xFC15 is memory-mapped character input (charIn), 0xFC16 is memory-mapped character output (charOut), and zz marks the end of machine-code bytes for the loader",
        "D. 0xFC15 and 0xFC16 are unused reserved RAM, and zz is a 2-byte integer variable"
      ],
      answer: 2,
      explanation: "Pep/9 采用内存映射 I/O：0xFC15 是字符输入端口（charIn），0xFC16 是字符输出端口（charOut）；在机器码加载器末尾输入 zz 表示待加载的字节流到此结束。"
    },
    {
      id: "aiq-73",
      chapter: "Ch 7: Pep/9 Assembly",
      difficulty: "难题",
      stem: "Suppose Pep/9 memory holds byte A2 at address 0x0001 and byte 11 at address 0x0002. After executing the two machine instructions 'C1 00 01' followed by '60 00 01', what 16-bit hexadecimal value is stored in Accumulator A?",
      code: "Memory: Mem[0001] = A2, Mem[0002] = 11\nInstr 1: C1 00 01\nInstr 2: 60 00 01",
      options: [
        "A. 00 02",
        "B. A2 11",
        "C. A2 12",
        "D. 44 22"
      ],
      answer: 2,
      explanation: "经典必考追踪题！① C1 = 1100 0 001 = LDWA ,d（直接寻址加载字到 A），从地址 0001–0002 读入 2 字节，得 A = 0xA211；② 60 = 0110 0 000 = ADDA ,i（立即寻址加常量到 A），把立即数 0x0001 加到 A：0xA211 + 0x0001 = 0xA212（即 A2 12）！"
    },
    {
      id: "aiq-74",
      chapter: "Ch 7: Pep/9 Assembly",
      difficulty: "中等",
      stem: "What single character is printed to the output screen when Pep/9 executes the machine-code sequence 'D0 00 48  F1 FC 16  00' (given ASCII 0x48 = 72 = 'H')?",
      code: "D0 00 48\nF1 FC 16\n00",
      options: [
        "A. '8'",
        "B. 'H'",
        "C. 'h'",
        "D. '0'"
      ],
      answer: 1,
      explanation: "逐条译码：① D0 = 1101 0 000 = LDBA ,i（立即寻址加载字节到 A 低 8 位），加载 0x48（十进制 72，即大写字母 'H'）；② F1 FC 16 = STBA 0xFC16,d（直接寻址将 A 低字节写入 charOut 端口 0xFC16），屏幕输出字符 'H'；③ 00 = STOP 停机。"
    },
    {
      id: "aiq-75",
      chapter: "Ch 7: Pep/9 Assembly",
      difficulty: "中等",
      stem: "Assuming Accumulator A starts at 0x0000, what hexadecimal value remains in Accumulator A after Pep/9 executes 'D0 00 07' followed by '70 00 02'?",
      code: "D0 00 07\n70 00 02",
      options: [
        "A. 0005",
        "B. 0009",
        "C. 0002",
        "D. 0072"
      ],
      answer: 0,
      explanation: "① D0 00 07 = LDBA 0x0007,i，将低字节置为 0x07（A = 0x0007）；② 70 = 0111 0 000 = SUBA ,i（立即寻址从 A 减去常量），计算 0x0007 - 0x0002 = 0x0005（即 0005）。"
    },
    {
      id: "aiq-76",
      chapter: "Ch 7: Pep/9 Assembly",
      difficulty: "中等",
      stem: "What is the exact 3-byte hexadecimal machine code for the Pep/9 assembly instruction 'LDWA 0x000A,d'?",
      code: "Opcode LDW = 1100, r = 0 (A), Direct aaa = 001",
      options: [
        "A. C0 00 0A",
        "B. D1 00 0A",
        "C. E1 00 0A",
        "D. C1 00 0A"
      ],
      answer: 3,
      explanation: "拼接指令说明符：LDW(1100) + A(0) + Direct(001) = 1100 0001_2 = C1_16；加上 2 字节操作数说明符 00 0A，完整机器码为 C1 00 0A。A 是立即寻址 LDWA ,i，B 是 LDBA ,d，C 是 STWA ,d。"
    },
    {
      id: "aiq-77",
      chapter: "Ch 7: Pep/9 Assembly",
      difficulty: "基础",
      stem: "In Pep/9 assembly language, how do assembler directives (pseudo-ops) like .BLOCK, .WORD, and .END differ from translated instructions like LDWA and ADDA?",
      code: "",
      options: [
        "A. Pseudo-ops execute directly inside the ALU at runtime, whereas LDWA is ignored by the CPU",
        "B. Pseudo-ops instruct the assembler how to reserve/initialize memory or mark end-of-source during assembly and are NOT CPU runtime opcodes",
        "C. .BLOCK allocates 1 bit, .WORD allocates 1 byte, and .END halts the CPU instead of STOP",
        "D. Pseudo-ops can only appear after the .END directive"
      ],
      answer: 1,
      explanation: "伪指令（Assembler Directives / Pseudo-ops，以点号开头）是写给汇编器（Assembler）看的编译期指令：.BLOCK 预留字节空间、.WORD 分配并初始化 2 字节字、.END 标识源文件结束；而 STOP 才是运行时让 CPU 停机的机器指令。"
    },
    {
      id: "aiq-78",
      chapter: "Ch 7: Pep/9 Assembly",
      difficulty: "中等",
      stem: "Why is the Pep/9 store instruction 'STWA 0x0005,i' (Store Word Accumulator with Immediate addressing) illegal?",
      code: "",
      options: [
        "A. Because storing data from A requires a writable memory destination address (such as direct mode ,d), whereas immediate mode ,i specifies a literal constant rather than a memory location",
        "B. Because STWA can only store a single 8-bit byte, never a 16-bit word",
        "C. Because 0x0005 is an odd number and Pep/9 only stores even integers",
        "D. Because STWA is a 1-byte unary instruction that takes no operand"
      ],
      answer: 0,
      explanation: "STWA / STBA 的作用是将累加器 A 的内容写入主存，目标必须是内存地址（如直接寻址 ,d，对应机器码 E1/F1）；立即寻址 ,i 代表的是只读字面常量而非内存单元地址，因此禁止用于存储指令。"
    },
    {
      id: "aiq-79",
      chapter: "Ch 8: High-Level Languages",
      difficulty: "基础",
      stem: "What is the fundamental operational difference between a compiler and an interpreter?",
      code: "",
      options: [
        "A. A compiler translates one line at a time during execution, while an interpreter translates the entire program before execution",
        "B. A compiler works only on hardware gates, while an interpreter works only on XML documents",
        "C. A compiler translates the entire high-level source program into target machine code before execution, whereas an interpreter translates and executes source statements one at a time",
        "D. Compiled programs always run slower than interpreted programs"
      ],
      answer: 2,
      explanation: "Compiler（编译器）在运行前将整个源程序一次性翻译为目标代码（执行效率高）；Interpreter（解释器）边逐条翻译边立即执行（便于交互调试但运行时有翻译开销）。"
    },
    {
      id: "aiq-80",
      chapter: "Ch 8: High-Level Languages",
      difficulty: "中等",
      stem: "How does Java achieve cross-platform portability ('write once, run anywhere') without recompiling source code for every target hardware architecture?",
      code: "",
      options: [
        "A. Java compiles directly into Pep/9 machine code that runs natively on all CPUs",
        "B. Every computer hardware vendor uses the exact same physical CPU instruction set",
        "C. Java source code is transmitted as an uncompressed BMP image",
        "D. The Java compiler translates source code into platform-independent Bytecode, which is then executed by a platform-specific Java Virtual Machine (JVM)"
      ],
      answer: 3,
      explanation: "Java 可移植性的核心架构：源代码经编译器编译为与硬件无关的中间代码 Bytecode（字节码），再由各操作系统/芯片上安装的 Java Virtual Machine（JVM）解释或即时编译执行。"
    },
    {
      id: "aiq-81",
      chapter: "Ch 8: High-Level Languages",
      difficulty: "基础",
      stem: "Which pairing correctly matches programming languages with their primary programming paradigm?",
      code: "",
      options: [
        "A. C -> Imperative/Procedural; Lisp/Scheme -> Functional; Prolog -> Logic/Declarative; Java -> Object-Oriented",
        "B. Prolog -> Imperative; C -> Logic; Lisp -> Object-Oriented; FORTRAN -> Functional",
        "C. Java -> Logic; C -> Functional; Prolog -> Procedural; HTML -> Object-Oriented",
        "D. FORTRAN -> Logic; Scheme -> Imperative; Smalltalk -> Functional; Prolog -> Hardware"
      ],
      answer: 0,
      explanation: "四大编程范式经典代表语言：Imperative/Procedural（命令式：C, FORTRAN, Pascal）、Functional（函数式：Lisp, Scheme, ML）、Logic/Declarative（逻辑声明式：Prolog）、Object-Oriented（面向对象：Java, C++, Smalltalk）。"
    },
    {
      id: "aiq-82",
      chapter: "Ch 8: High-Level Languages",
      difficulty: "基础",
      stem: "What does 'strong typing' enforce in a high-level programming language?",
      code: "",
      options: [
        "A. Programmers must type all variable names in uppercase letters",
        "B. Programs can only manipulate integer data and never floating-point numbers",
        "C. Loops must execute at least 100 times before terminating",
        "D. Every variable has a specific declared data type, and only values of that type (or compatible types) may be stored in it"
      ],
      answer: 3,
      explanation: "Strong Typing（强类型）要求每个变量拥有明确的数据类型，编译器/运行时严格约束只允许存入兼容类型的值，从而及早拦截非法类型混用导致的逻辑错误。"
    },
    {
      id: "aiq-83",
      chapter: "Ch 8: High-Level Languages",
      difficulty: "中等",
      stem: "A programmer writes 'for (int i = 0; i <= 10; i++)' intending to process exactly 10 elements in an array, but the loop executes 11 times. What kind of loop and bug is this?",
      code: "for (int i = 0; i <= 10; i++) { /* intended 10 iterations */ }",
      options: [
        "A. Event-controlled loop; stack overflow error",
        "B. Recursive loop; syntax error",
        "C. Count-controlled loop; off-by-one error",
        "D. Infinite loop; hardware bottleneck"
      ],
      answer: 2,
      explanation: "使用计数器控制固定迭代次数的循环属于 Count-Controlled Loop（计数控制循环）；因边界条件把 i < 10 误写成 i <= 10 导致多执行或少执行 1 次，是最经典的 Off-by-One Error（差一错误）。"
    },
    {
      id: "aiq-84",
      chapter: "Ch 8: High-Level Languages",
      difficulty: "中等",
      stem: "In a subprogram call 'update(score)', how are 'formal parameters' and 'actual parameters' distinguished?",
      code: "void update(int x) { ... }  // definition\nupdate(score);              // call",
      options: [
        "A. 'score' is the formal parameter, and 'x' is the actual parameter",
        "B. 'x' in the subprogram definition is the formal parameter, and 'score' in the call is the actual parameter (argument)",
        "C. Both 'x' and 'score' are assembler pseudo-ops",
        "D. Formal parameters exist only in Logic languages like Prolog"
      ],
      answer: 1,
      explanation: "Formal Parameter（形参）是函数定义首部中的占位符标识符（如 x）；Actual Parameter（实参/Argument）是函数调用语句中实际传入的变量或表达式（如 score）。"
    },
    {
      id: "aiq-85",
      chapter: "Ch 8: High-Level Languages",
      difficulty: "难题",
      stem: "Suppose variable 'num' is initially 10 and is passed to subprogram 'triple(p)' which executes 'p = p * 3'. What is 'num' after the call under pass-by-value versus pass-by-reference?",
      code: "int num = 10;\ntriple(num); // inside triple: p = p * 3;",
      options: [
        "A. Pass-by-value -> num becomes 30; Pass-by-reference -> num remains 10",
        "B. Both pass-by-value and pass-by-reference leave num unchanged at 10",
        "C. Both pass-by-value and pass-by-reference change num to 30",
        "D. Pass-by-value -> num remains 10 (only a copy was modified); Pass-by-reference -> num becomes 30 (memory address was passed)"
      ],
      answer: 3,
      explanation: "高频追踪题！Value Parameter（按值传参）传入实参的副本，子程序改 p 不影响原变量（num 仍为 10）；Reference Parameter（按引用传参）传入实参的内存地址，子程序直接改写调用方变量（num 变为 30）。"
    },
    {
      id: "aiq-86",
      chapter: "Ch 8: High-Level Languages",
      difficulty: "基础",
      stem: "What critical component MUST every valid recursive subprogram include to avoid infinite recursion?",
      code: "",
      options: [
        "A. A global array of size 100",
        "B. A base case (stopping condition) that returns a result without making another recursive call",
        "C. A hardware NAND latch",
        "D. At least two nested for-loops"
      ],
      answer: 1,
      explanation: "Recursion（递归）必须包含一个 Base Case（基例/终止条件）使调用链最终停止，以及不断向基例收敛的 General Case（一般递推情况）；缺少基例会导致无限递归与调用栈溢出。"
    },
    {
      id: "aiq-87",
      chapter: "Ch 8: High-Level Languages",
      difficulty: "基础",
      stem: "What is the primary difference between an Array and a Record (struct) as composite data types?",
      code: "",
      options: [
        "A. An Array is a homogeneous collection accessed by index, whereas a Record is a heterogeneous collection of named fields that may have different data types",
        "B. An Array can store mixed types, whereas a Record can only store integers",
        "C. An Array is accessed by field names, whereas a Record is accessed only by binary search",
        "D. Records are immutable while Arrays can never be modified"
      ],
      answer: 0,
      explanation: "Array（数组）是同质集合（Homogeneous，所有元素类型相同，通过整数下标访问）；Record / Struct（记录/结构体）是异质集合（Heterogeneous，各字段可为不同类型，通过字段名访问）。"
    },
    {
      id: "aiq-88",
      chapter: "Ch 8: High-Level Languages",
      difficulty: "中等",
      stem: "In Object-Oriented Programming, which pillar allows the same method call (such as 'shape.draw()') to invoke different implementations depending on the object's actual class at runtime?",
      code: "",
      options: [
        "A. Strong typing",
        "B. Functional decomposition",
        "C. Polymorphism",
        "D. Procedural abstraction"
      ],
      answer: 2,
      explanation: "OOP 三大支柱区分：Encapsulation（封装：捆绑数据与方法并隐藏实现）、Inheritance（继承：子类复用父类特征）、Polymorphism（多态：同一接口/方法调用依据运行时具体对象类型执行不同实现）。"
    },
    {
      id: "aiq-89",
      chapter: "Ch 9: Search & Sorting",
      difficulty: "基础",
      stem: "What strict precondition must hold before Binary Search can be applied to an array, and what condition signals that the target item is NOT in the array?",
      code: "",
      options: [
        "A. The array must contain only positive numbers; stops when middle == 0",
        "B. The array can be in any random order; stops when first == last",
        "C. The array must be sorted; search terminates unsuccessfully when first > last",
        "D. The array length must be a power of 2; stops when first < 0"
      ],
      answer: 2,
      explanation: "Binary Search（二分查找）两大铁律：① 数组必须已按序排列（Sorted）；② 当区间指针交叉满足 first > last 时，说明搜索区间为空，目标元素不存在并终止循环！注意 first == last 时仍有 1 个元素待查，不能停。"
    },
    {
      id: "aiq-90",
      chapter: "Ch 9: Search & Sorting",
      difficulty: "中等",
      stem: "In the worst case, at most how many element comparisons does Binary Search perform on a sorted array of 1,000 items (compared to 1,000 for Sequential Search)?",
      code: "Max comparisons = floor(log2(n)) + 1",
      options: [
        "A. 10 comparisons",
        "B. 500 comparisons",
        "C. 100 comparisons",
        "D. 32 comparisons"
      ],
      answer: 0,
      explanation: "二分查找最坏比较次数为 floor(log2(n)) + 1。因为 2^9 = 512 < 1000 < 1024 = 2^10，所以 floor(log2(1000)) + 1 = 9 + 1 = 10 次！而顺序查找最坏需 1,000 次。"
    },
    {
      id: "aiq-91",
      chapter: "Ch 9: Search & Sorting",
      difficulty: "难题",
      stem: "Trace Binary Search using middle = floor((first + last) / 2) on the sorted array [10, 20, 30, 40, 50, 60, 70] (indices 0..6) when searching for target = 25. Which sequence of 'middle' indices is inspected before terminating?",
      code: "Index:  0   1   2   3   4   5   6\nData: [10, 20, 30, 40, 50, 60, 70], target = 25",
      options: [
        "A. 3, 2, 1",
        "B. 0, 1, 2",
        "C. 3, 5, 4",
        "D. 3, 1, 2"
      ],
      answer: 3,
      explanation: "逐步追踪：① first=0, last=6 → middle=(0+6)/2=3，data[3]=40 > 25 → last=2；② first=0, last=2 → middle=(0+2)/2=1，data[1]=20 < 25 → first=2；③ first=2, last=2 → middle=(2+2)/2=2，data[2]=30 > 25 → last=1；此时 first(2) > last(1) 终止。依次检查的下标为 3, 1, 2！"
    },
    {
      id: "aiq-92",
      chapter: "Ch 9: Search & Sorting",
      difficulty: "基础",
      stem: "How does Sequential Search behave on a sorted array versus an unsorted array when the target element is absent?",
      code: "",
      options: [
        "A. On an unsorted array it stops at the first element; on a sorted array it must check every element",
        "B. On an unsorted array it must check all n elements, whereas on a sorted ascending array it can terminate early as soon as the current element exceeds the target",
        "C. Sequential Search cannot operate on unsorted arrays",
        "D. On a sorted array Sequential Search runs in O(log n) worst-case time"
      ],
      answer: 1,
      explanation: "顺序查找（Sequential Search）在无序数组中必须遍历全部 n 个元素才能确认不存在；但在升序有序数组中，一旦发现当前元素大于目标值即可提前结束查找（不过平均与最坏仍为 O(n)）。"
    },
    {
      id: "aiq-93",
      chapter: "Ch 9: Search & Sorting",
      difficulty: "中等",
      stem: "How does adding a boolean 'swap' flag optimize Bubble Sort when given an array that is already sorted?",
      code: "",
      options: [
        "A. It converts Bubble Sort into Quicksort automatically",
        "B. If a full pass completes with zero swaps (swap == false), the algorithm terminates early after just one pass (O(n) comparisons)",
        "C. It eliminates the need to compare adjacent elements",
        "D. It guarantees O(n log n) worst-case performance on reverse-sorted arrays"
      ],
      answer: 1,
      explanation: "经典冒泡排序优化：每趟遍历前设 swap = false，只要发生交换就置为 true；若一整趟下来 swap 仍为 false，说明所有相邻元素均已有序，立即提前终止（对已有序数组仅需 1 趟 O(n) 比较）。"
    },
    {
      id: "aiq-94",
      chapter: "Ch 9: Search & Sorting",
      difficulty: "中等",
      stem: "Which sorting algorithm repeatedly selects the smallest remaining element from the unsorted portion and swaps it into the front of the unsorted portion, always performing O(n^2) comparisons even if the array is already sorted?",
      code: "",
      options: [
        "A. Insertion Sort",
        "B. Quicksort",
        "C. Selection Sort",
        "D. Optimized Bubble Sort with swap flag"
      ],
      answer: 2,
      explanation: "Selection Sort（选择排序）每轮都必须扫描整个未排序子数组找最小值再交换到前端，即使输入本身已经完全有序，比较次数依然恒为 n(n-1)/2 = O(n²)。"
    },
    {
      id: "aiq-95",
      chapter: "Ch 9: Search & Sorting",
      difficulty: "难题",
      stem: "Apply the textbook Quicksort Split(first, last, splitPoint) dual-pointer algorithm (pivot splitVal = data[0] = 42) to the array [42, 18, 65, 29, 51, 12]. What is the resulting array and splitPoint index after Split finishes?",
      code: "Initial: [42, 18, 65, 29, 51, 12], splitVal = 42 (at index 0)",
      options: [
        "A. [29, 18, 12, 42, 51, 65], splitPoint = 3",
        "B. [12, 18, 29, 42, 51, 65], splitPoint = 3",
        "C. [42, 18, 12, 29, 51, 65], splitPoint = 0",
        "D. [29, 18, 65, 42, 51, 12], splitPoint = 3"
      ],
      answer: 0,
      explanation: "严格追踪教材 Split 算法：saveFirst=0, splitVal=42, first=1, last=5。① first 右移：18<=42 过，停在 index 2 (65)；last 左移：12<=42 停在 index 5 (12)；交换 data[2] 与 data[5] → [42, 18, 12, 29, 51, 65]，first=3, last=4。② first 右移：29<=42 过，停在 index 4 (51)；last 左移：51>42 过，停在 index 3 (29)；此时 first(4) > last(3) 结束循环。③ 最后把基准 data[0]=42 与 data[last]=data[3]=29 交换 → [29, 18, 12, 42, 51, 65]，splitPoint = 3！"
    },
    {
      id: "aiq-96",
      chapter: "Ch 9: Search & Sorting",
      difficulty: "中等",
      stem: "Which sorting algorithm mimics organizing playing cards in your hand by taking each next unsorted item and shifting larger sorted items right to insert it in place, performing near O(n) on nearly sorted data?",
      code: "",
      options: [
        "A. Selection Sort",
        "B. Quicksort",
        "C. Binary Search",
        "D. Insertion Sort"
      ],
      answer: 3,
      explanation: "Insertion Sort（插入排序）逐一将未排序元素插入左侧有序区的恰当位置（如同理扑克牌），在数据规模较小或几乎有序时非常高效（最好情况 O(n)）。"
    },
    {
      id: "aiq-97",
      chapter: "Ch 9: Search & Sorting",
      difficulty: "基础",
      stem: "Separating the logical view of a data structure (such as a Stack or Queue) from its underlying physical memory implementation is an example of which kind of abstraction?",
      code: "",
      options: [
        "A. Data abstraction",
        "B. Control abstraction",
        "C. Hardware abstraction",
        "D. Temporal compression"
      ],
      answer: 0,
      explanation: "教材三大抽象类型：Data Abstraction（数据抽象：分离数据逻辑视图与物理存储实现，如 ADT）；Procedural Abstraction（过程抽象：分离操作逻辑与内部代码）；Control Abstraction（控制抽象：分离控制语句逻辑与底层跳转指令）。"
    },
    {
      id: "aiq-98",
      chapter: "Ch 9: Search & Sorting",
      difficulty: "中等",
      stem: "Using a high-level 'while' loop statement without needing to write low-level machine branch and compare instructions illustrates which type of abstraction?",
      code: "",
      options: [
        "A. Data abstraction",
        "B. Procedural abstraction",
        "C. Information hiding of pixel color depth",
        "D. Control abstraction"
      ],
      answer: 3,
      explanation: "高级语言中的 if、while、for 等控制结构将循环与分支的逻辑含义与底层机器码跳转指令解耦，是典型的 Control Abstraction（控制抽象）。"
    },
    {
      id: "aiq-99",
      chapter: "Ch 15: Computer Networks",
      difficulty: "基础",
      stem: "In a Local-Area Network (LAN), which topology connects every node directly to a central hub or switch so that a single peripheral node failure does not disrupt the rest of the network?",
      code: "",
      options: [
        "A. Ring topology",
        "B. Star topology",
        "C. Bus topology",
        "D. Serial tape topology"
      ],
      answer: 1,
      explanation: "LAN 三种经典拓扑：Ring（环形单向传递，单点断开易断环）；Star（星形连至中心节点，外围节点故障不影响其他节点，但中心节点是关键单点）；Bus（总线共用一条双向信道）。Ethernet 是 LAN 工业标准。"
    },
    {
      id: "aiq-100",
      chapter: "Ch 15: Computer Networks",
      difficulty: "基础",
      stem: "What is the role of a Gateway in wide-area networking, and what minimum download speed defines 'Broadband' Internet access in the textbook?",
      code: "",
      options: [
        "A. A Gateway compresses JPEG images; Broadband requires at least 56 Kbps",
        "B. A Gateway amplifies analog telephone audio; Broadband requires at least 1 Mbps",
        "C. A Gateway is a node that handles communication between a LAN and other networks; Broadband is defined as download speeds of at least 25 Mbps",
        "D. A Gateway stores HTML cookies; Broadband requires at least 10 Gbps"
      ],
      answer: 2,
      explanation: "Gateway（网关）负责处理本局域网（LAN）与外部其他网络之间的跨网通信。按教材第 15 章（FCC 定义），Broadband（宽带）指下载速度至少达到 25 Mbps（上传 ≥ 3 Mbps）的高速网络连接。"
    },
    {
      id: "aiq-101",
      chapter: "Ch 15: Computer Networks",
      difficulty: "中等",
      stem: "How does Packet Switching transmit a large message across the Internet?",
      code: "",
      options: [
        "A. It reserves a single dedicated physical copper wire exclusively between sender and receiver for the entire session",
        "B. It converts the message into an analog audio wave sent over dial-up lines",
        "C. It breaks the message into fixed-size packets that routers forward independently (possibly over different paths) and reassembles them at the destination",
        "D. It broadcasts the entire unsplit file simultaneously to every computer on Earth"
      ],
      answer: 2,
      explanation: "Packet Switching（分组交换）将消息切分为独立数据包（Packets），由沿途 Router 动态选路（同一消息的不同包可走不同路径以避开拥塞或故障），到达目的地后重新组装还原。"
    },
    {
      id: "aiq-102",
      chapter: "Ch 15: Computer Networks",
      difficulty: "基础",
      stem: "What are 'Open Systems' in computer networking, and what key advantage do they provide over proprietary systems?",
      code: "",
      options: [
        "A. Networks with no firewalls or passwords so anyone can edit server files",
        "B. Systems built on a common network architecture model and public protocol suite, enabling interoperability across hardware and software from multiple commercial vendors",
        "C. Networks restricted to a single manufacturer's private hardware standards",
        "D. Wireless networks that only transmit unencrypted instant messages"
      ],
      answer: 1,
      explanation: "Proprietary System（专有系统）采用单一厂商保密技术；Open Systems（开放系统）基于公开通用的网络架构与协议套件，从而实现不同厂商软硬件设备之间的 Interoperability（互操作性）。"
    },
    {
      id: "aiq-103",
      chapter: "Ch 15: Computer Networks",
      difficulty: "中等",
      stem: "Which sequence correctly lists the seven layers of the OSI Reference Model from Layer 1 (bottom) to Layer 7 (top)?",
      code: "",
      options: [
        "A. Application -> Presentation -> Session -> Transport -> Network -> Data Link -> Physical",
        "B. Physical -> Network -> Data Link -> Session -> Transport -> Presentation -> Application",
        "C. Physical -> Data Link -> Transport -> Network -> Presentation -> Session -> Application",
        "D. Physical -> Data Link -> Network -> Transport -> Session -> Presentation -> Application"
      ],
      answer: 3,
      explanation: "OSI 七层参考模型自下而上（Layer 1 → Layer 7）：Physical → Data Link → Network → Transport → Session → Presentation → Application（口诀 Please Do Not Throw Sausage Pizza Away）。A 项顺序完全反了。"
    },
    {
      id: "aiq-104",
      chapter: "Ch 15: Computer Networks",
      difficulty: "中等",
      stem: "How do TCP and UDP differ at the Transport Layer of the TCP/IP protocol suite?",
      code: "",
      options: [
        "A. TCP provides reliable, ordered delivery with error checking and retransmission, whereas UDP sacrifices reliability for lower overhead and faster transmission",
        "B. UDP guarantees error-free delivery, whereas TCP drops lost packets without retransmission",
        "C. TCP handles only IP address routing across routers, whereas UDP assigns domain names",
        "D. Both TCP and UDP are physical layer electrical cable standards"
      ],
      answer: 0,
      explanation: "TCP（传输控制协议）负责拆包、重组、确认与丢包重传，保证可靠有序传输；UDP（用户数据报协议）无连接、开销极低，牺牲可靠性换取更快速度和更低延迟（适合音视频、游戏、DNS）。IP 负责跨网路由。"
    },
    {
      id: "aiq-105",
      chapter: "Ch 15: Computer Networks",
      difficulty: "基础",
      stem: "Which pair of network utilities lets you (1) test whether a remote host is active and reachable, and (2) display the exact hop-by-hop route packets take to reach it?",
      code: "",
      options: [
        "A. MIME and Firewall",
        "B. HTTP and POP3",
        "C. Compiler and Assembler",
        "D. Ping and Traceroute"
      ],
      answer: 3,
      explanation: "Ping 用于测试目标主机是否在线可达并测量往返延迟；Traceroute（Windows 下 tracert）用于逐跳显示数据包到达目的地经过的所有中间路由器路径。"
    },
    {
      id: "aiq-106",
      chapter: "Ch 15: Computer Networks",
      difficulty: "中等",
      stem: "Which set of standard well-known TCP/UDP port numbers is completely accurate?",
      code: "",
      options: [
        "A. FTP = 21, Telnet = 23, SMTP = 25, DNS = 53, HTTP = 80, POP3 = 110",
        "B. FTP = 80, Telnet = 21, SMTP = 110, DNS = 25, HTTP = 23, POP3 = 53",
        "C. FTP = 25, Telnet = 53, SMTP = 80, DNS = 110, HTTP = 21, POP3 = 23",
        "D. FTP = 23, Telnet = 25, SMTP = 21, DNS = 80, HTTP = 110, POP3 = 53"
      ],
      answer: 0,
      explanation: "高频常考默认端口表：FTP 21（文件传输）、Telnet 23（远程终端）、SMTP 25（发送邮件）、DNS 53（域名解析）、HTTP 80（超文本传输）、POP3 110（接收邮件）。"
    },
    {
      id: "aiq-107",
      chapter: "Ch 15: Computer Networks",
      difficulty: "基础",
      stem: "What are the respective purposes of MIME and a Firewall in networked computing?",
      code: "",
      options: [
        "A. MIME filters malicious packets; a Firewall formats email image attachments",
        "B. MIME translates hostnames to IP addresses; a Firewall connects copper phone lines",
        "C. MIME defines how non-text data (such as images and audio attachments) is formatted for email/web transfer; a Firewall protects a network by filtering traffic according to security rules",
        "D. Both MIME and Firewalls are cloud computing deployment models"
      ],
      answer: 2,
      explanation: "MIME（多用途互联网邮件扩展）规定邮件和 Web 中图像、音频等非纯文本数据的编码传输标准；Firewall（防火墙）是部署在网络边界的网关软硬件，按访问控制策略过滤进出流量。"
    },
    {
      id: "aiq-108",
      chapter: "Ch 15: Computer Networks",
      difficulty: "基础",
      stem: "How many bits are used for an IPv4 address versus an IPv6 address?",
      code: "",
      options: [
        "A. IPv4 = 16 bits; IPv6 = 64 bits",
        "B. IPv4 = 32 bits; IPv6 = 128 bits",
        "C. IPv4 = 64 bits; IPv6 = 256 bits",
        "D. IPv4 = 32 bits; IPv6 = 64 bits"
      ],
      answer: 1,
      explanation: "IPv4 地址长 32 bits（4 字节，点分十进制，约 43 亿个地址已耗尽）；IPv6 地址扩展至 128 bits（8 组 16 进制数，2^128 个地址空间极其庞大）。千万别把 IPv6 记成 64 bits！"
    },
    {
      id: "aiq-109",
      chapter: "Ch 15: Computer Networks",
      difficulty: "中等",
      stem: "In the Domain Name System (DNS), what is a Top-Level Domain (TLD), and what practice is known as 'Domain Squatting'?",
      code: "",
      options: [
        "A. A TLD is the leftmost server name like 'www'; Domain Squatting is hosting a free educational website",
        "B. A TLD is the last section of a domain name (such as .com, .edu, or .org); Domain Squatting is registering domain names solely to resell them later at an inflated price",
        "C. A TLD is a 128-bit IPv6 address; Domain Squatting is encrypting packets with TLS",
        "D. A TLD is a firewall rule; Domain Squatting is disconnecting a star-topology hub"
      ],
      answer: 1,
      explanation: "DNS 将人类可读的 Hostname 映射为 IP 地址；TLD（顶级域）位于域名最右端（如 .com/.edu/.org 或国家码 .uk/.cn）；Domain Squatting（域名抢注）指抢先注册商标或热门域名以高价倒卖。"
    },
    {
      id: "aiq-110",
      chapter: "Ch 15: Computer Networks",
      difficulty: "中等",
      stem: "Several regional hospitals jointly share a dedicated cloud infrastructure tailored to healthcare privacy compliance, while a ledger links transaction blocks cryptographically across decentralized nodes. Which two technologies do these describe?",
      code: "",
      options: [
        "A. Public cloud; Dial-up modem",
        "B. Private cloud; Ethernet bus",
        "C. Community cloud; Blockchain",
        "D. Hybrid cloud; Domain squatting"
      ],
      answer: 2,
      explanation: "云计算四大部署模型：Public（公众共享）、Private（单一组织独享）、Community（具有共同需求/合规目标的多家组织共享，如医疗联盟）、Hybrid（公私混合）。Blockchain（区块链）是去中心化、密码学哈希串联防篡改的分布式账本。"
    },
    {
      id: "aiq-111",
      chapter: "Ch 16: World Wide Web",
      difficulty: "基础",
      stem: "Which statement accurately describes the relationship between the Internet and the World Wide Web (WWW)?",
      code: "",
      options: [
        "A. The Internet is the global physical network infrastructure, whereas the World Wide Web is a distributed information infrastructure of linked documents built on top of the Internet",
        "B. The Internet and the World Wide Web are completely identical synonyms",
        "C. The Internet runs inside a web browser as a small subsystem of the World Wide Web",
        "D. Email and FTP are part of the World Wide Web and cannot run over the Internet alone"
      ],
      answer: 0,
      explanation: "高频基础概念：Internet 是底层的全球互联计算机网络基础设施，World Wide Web（WWW）则是运行在 Internet 之上的分布式超文本信息系统（二者绝不等价，Email/FTP 等也运行在 Internet 上但并非 Web）。"
    },
    {
      id: "aiq-112",
      chapter: "Ch 16: World Wide Web",
      difficulty: "基础",
      stem: "In the URL 'https://www.example.org/courses/cs101.html', what are the three main components identified in order?",
      code: "https://www.example.org/courses/cs101.html",
      options: [
        "A. Filename -> Protocol -> IP address",
        "B. Hostname -> File path -> Top-level domain",
        "C. Port number -> HTML tag -> Cookie",
        "D. Protocol (https) -> Hostname/domain (www.example.org) -> Path to resource (/courses/cs101.html)"
      ],
      answer: 3,
      explanation: "URL（Uniform Resource Locator 统一资源定位符）标准结构为：协议（Protocol，如 https）:// 主机域名（Hostname，如 www.example.org）/ 服务器资源路径（Path，如 /courses/cs101.html）。"
    },
    {
      id: "aiq-113",
      chapter: "Ch 16: World Wide Web",
      difficulty: "中等",
      stem: "According to the textbook, what is an important security limitation of traditional Instant Messaging (IM) services, and what is a Weblog (Blog)?",
      code: "",
      options: [
        "A. Traditional IM is NOT secure for sensitive data (messages can be intercepted or spoofed); a Blog is a website serving as an online public journal",
        "B. Traditional IM uses military-grade encryption by default; a Blog is a type of hardware router",
        "C. Traditional IM can only send XML files; a Blog is a server-side Java compiler",
        "D. Traditional IM runs offline without the Internet; a Blog is a private LAN firewall"
      ],
      answer: 0,
      explanation: "教材第 16 章重点提醒：传统 Instant Messaging（即时通讯）并非安全通信信道（易被明文截获或伪造身份），不应发送机密敏感信息；Weblog（Blog 博客）是充当在线公开日记的网站。"
    },
    {
      id: "aiq-114",
      chapter: "Ch 16: World Wide Web",
      difficulty: "难题",
      stem: "Which statement about Web Cookies is completely TRUE according to the textbook?",
      code: "",
      options: [
        "A. Cookies are dangerous executable programs that can run viruses and erase files on your hard drive",
        "B. Cookies are stored permanently inside the CPU Instruction Register",
        "C. Cookies can read any unrelated private document stored anywhere on a user's computer",
        "D. A cookie is a small plain-text file stored by a web server on the user's machine (NOT dangerous or executable), commonly used to recognize repeat visits, store preferences, and maintain shopping carts"
      ],
      answer: 3,
      explanation: "超级高频辟谣考题！Cookie 是 Web 服务器存在用户本机的小型【纯文本文件】，绝不是可执行程序，因此【不具有病毒危害性（NOT dangerous）】，也不能读取硬盘其他文件；其三大正当用途为识别回访、记住偏好/登录态与维持购物车（主要关注点是隐私追踪）。"
    },
    {
      id: "aiq-115",
      chapter: "Ch 16: World Wide Web",
      difficulty: "基础",
      stem: "In HTML, what is the role of an 'attribute' (such as href='...' inside <a href='...'>Link</a>), and what is the purpose of HTML5 semantic tags like <header>, <nav>, <article>, <section>, <aside>, <figure>, and <footer>?",
      code: "<article>\n  <header><h1>CS News</h1></header>\n  <a href=\"https://example.org\">Read more</a>\n</article>",
      options: [
        "A. Attributes compile HTML into binary machine code; HTML5 semantic tags replace TCP/IP",
        "B. Attributes provide extra name='value' information inside a start tag; HTML5 semantic tags give explicit structural meaning to distinct regions of a web page",
        "C. Attributes only appear in end tags; HTML5 semantic tags are strictly for drawing 3D vectors",
        "D. Attributes define XML DTD rules; HTML5 tags are deprecated in modern browsers"
      ],
      answer: 1,
      explanation: "HTML 的 Attribute（属性）以 name=\"value\" 写在开始标签内提供附加信息（如 href/src）；HTML5 语义化标签（<header>/<nav>/<section>/<article>/<aside>/<figure>/<footer>）清晰表达页面各区块的文档结构与语义。"
    },
    {
      id: "aiq-116",
      chapter: "Ch 16: World Wide Web",
      difficulty: "基础",
      stem: "How does a web browser handle multiple consecutive spaces and line breaks typed inside raw HTML paragraph text?",
      code: "<p>Hello      world\nfrom   HTML</p>",
      options: [
        "A. It rejects the page with a fatal syntax error",
        "B. It preserves every exact space and newline character automatically",
        "C. It collapses extra whitespace and ignores raw line breaks unless explicit tags such as <br> or <p> are used",
        "D. It converts every space into a horizontal rule <hr>"
      ],
      answer: 2,
      explanation: "HTML 浏览器默认将源码中的多个连续空格与换行折叠为单个空格并忽略普通换行，需要显式使用 <br>（换行）、<p>（分段）或 <hr>（水平分隔线）等标签控制排版。"
    },
    {
      id: "aiq-117",
      chapter: "Ch 16: World Wide Web",
      difficulty: "难题",
      stem: "Where do a Java Applet and a JSP (Java Server Pages) scriptlet execute respectively?",
      code: "",
      options: [
        "A. Both Java Applets and JSP execute exclusively on the client browser",
        "B. Both Java Applets and JSP execute exclusively on the remote web server",
        "C. A Java Applet executes on the web server, whereas JSP executes on the client machine",
        "D. A Java Applet is downloaded and executed on the client machine, whereas JSP is processed and executed on the web server to produce standard HTML"
      ],
      answer: 3,
      explanation: "必考客户端 vs 服务端陷阱！Java Applet 嵌在网页中随页面下载到【客户端浏览器（Client-side）】执行；JSP（Java Server Pages）在【Web 服务器端（Server-side）】运行并动态生成纯 HTML 发回给客户端！"
    },
    {
      id: "aiq-118",
      chapter: "Ch 16: World Wide Web",
      difficulty: "中等",
      stem: "What is the fundamental difference between HTML and XML, and why is XML called a 'metalanguage'?",
      code: "",
      options: [
        "A. HTML allows custom user-defined tags for data meaning, whereas XML has a fixed tag set for visual display",
        "B. HTML has a predefined tag set focused on page structure/display, whereas XML lets users define custom tags describing data meaning and structure—making XML a metalanguage used to define other markup languages",
        "C. XML is a binary programming language that replaces C++, whereas HTML is an operating system",
        "D. XML specifies exact pixel colors and fonts without needing any stylesheet"
      ],
      answer: 1,
      explanation: "核心对比：HTML 拥有固定预定义标签侧重网页展示结构；XML（可扩展标记语言）不规定如何显示，而是允许用户自定义标签来描述【数据的含义与层次结构】，并可用来定义其他专用标记语言（如 SVG/MathML），因此 XML 被称为 Metalanguage（元语言）。"
    },
    {
      id: "aiq-119",
      chapter: "Ch 16: World Wide Web",
      difficulty: "中等",
      stem: "In an XML Document Type Definition (DTD), what do the symbols '*', '+', and '#PCDATA' mean in '<!ELEMENT library (book+)>', '<!ELEMENT author (note*)>', and '<!ELEMENT title (#PCDATA)>'?",
      code: "<!ELEMENT library (book+)>\n<!ELEMENT author (note*)>\n<!ELEMENT title (#PCDATA)>",
      options: [
        "A. '*' = exactly one; '+' = zero; '#PCDATA' = encrypted binary image",
        "B. '*' = multiplication; '+' = arithmetic addition; '#PCDATA' = Program Counter address",
        "C. '*' = zero or more occurrences; '+' = one or more occurrences; '#PCDATA' = parsed character data (plain text content)",
        "D. '*' = optional comment; '+' = required hyperlink; '#PCDATA' = CSS font style"
      ],
      answer: 2,
      explanation: "DTD（文档类型定义）常用符号：* 表示出现 0 次或多次；+ 表示出现 1 次或多次；? 表示 0 次或 1 次（可选）；#PCDATA（Parsed Character Data）表示元素内部包含可解析的普通文本字符数据。"
    },
    {
      id: "aiq-120",
      chapter: "Ch 16: World Wide Web",
      difficulty: "基础",
      stem: "Since an XML document describes only the structure and meaning of data rather than its visual presentation, which companion language is used to transform XML into displayable formats such as HTML or PDF?",
      code: "",
      options: [
        "A. XSL (Extensible Stylesheet Language)",
        "B. DTD (Document Type Definition)",
        "C. DNS (Domain Name System)",
        "D. RLE (Run-Length Encoding)"
      ],
      answer: 0,
      explanation: "XML 只关注数据内容与结构；DTD 负责校验 XML 语法合法性；而 XSL（Extensible Stylesheet Language，可扩展样式表语言）专门定义转换规则，将 XML 文档转换为 HTML、PDF 或其他格式以供呈现。"
    },
    {
      id: "aiq-121",
      chapter: "Ch 13: Artificial Intelligence",
      difficulty: "基础",
      stem: "Who proposed the Turing Test in 1950, and how does the test determine whether a computer exhibits intelligent behavior?",
      code: "",
      options: [
        "A. John von Neumann; the computer passes if it solves differential equations faster than a human mathematician",
        "B. Alan Turing; a human interrogator communicates via text with a hidden human and a hidden computer, and the computer passes if the interrogator cannot reliably identify which responder is the machine",
        "C. Claude Shannon; the computer passes if its internal transistor circuit physically replicates human brain anatomy",
        "D. Grace Hopper; the computer passes if it compiles its own high-level source code with zero syntax errors"
      ],
      answer: 1,
      explanation: "1950 年 Alan Turing 提出图灵测试（Turing Test）：人类评审员通过纯文本界面同时与隐蔽的人类和计算机对话，如果评审员无法可靠分辨哪一方是计算机，则判定该计算机通过测试。"
    },
    {
      id: "aiq-122",
      chapter: "Ch 13: Artificial Intelligence",
      difficulty: "中等",
      stem: "In artificial intelligence, passing the Turing Test proves which kind of equivalence between a computer and a human, and why?",
      code: "",
      options: [
        "A. Strong equivalence, because matching human answers guarantees the machine uses identical biological thought processes",
        "B. Neither weak nor strong equivalence, because text communication cannot measure any computational results",
        "C. Weak equivalence only, because it shows the two systems achieve the same external results without proving they use the same internal cognitive processes",
        "D. Hardware equivalence, because both the human brain and the computer use binary voltage signals"
      ],
      answer: 2,
      explanation: "高频辨析：Weak Equivalence（弱等价）指两个系统产生相同的结果；Strong Equivalence（强等价）指产生相同结果且采用相同的底层内部过程。图灵测试仅检验外部对话表现，因此通过测试【仅证明弱等价】。"
    },
    {
      id: "aiq-123",
      chapter: "Ch 13: Artificial Intelligence",
      difficulty: "基础",
      stem: "What is the historical significance of the Loebner Prize, first held in 1991?",
      code: "",
      options: [
        "A. It was the first formal instantiation of the Turing Test as a recurring public competition for conversational programs",
        "B. It awarded the invention of the first silicon microprocessor in a personal computer",
        "C. It established the international standard for XML Document Type Definitions",
        "D. It funded the creation of the first mechanical punched-card loom"
      ],
      answer: 0,
      explanation: "1991 年创办的 Loebner Prize（勒布纳奖）是图灵测试的首个正式公开年度竞赛化实例，旨在评选最能像人类一样进行自然语言对话的 AI 程序。"
    },
    {
      id: "aiq-124",
      chapter: "Ch 13: Artificial Intelligence",
      difficulty: "基础",
      stem: "In a semantic network used for knowledge representation, what do the nodes and labeled directed arrows represent?",
      code: "",
      options: [
        "A. Nodes represent CPU registers, and arrows represent binary clock pulses",
        "B. Nodes represent web servers, and arrows represent TCP port numbers",
        "C. Nodes represent unsorted array elements, and arrows represent swap operations",
        "D. Nodes represent objects or concepts, and labeled directed arrows represent relationships between them such as IS-A, INSTANCE-OF, or lives-in"
      ],
      answer: 3,
      explanation: "Semantic Network（语义网络）是一种有向图知识表示模型：Nodes（节点）表示对象或概念，Labeled Directed Arrows（带标签有向边）表示对象间的关系，如 IS-A（类属继承）、INSTANCE-OF（个体实例）、lives-in 等。"
    },
    {
      id: "aiq-125",
      chapter: "Ch 13: Artificial Intelligence",
      difficulty: "中等",
      stem: "Consider the semantic network fragment shown below. Which of the following queries is IMPOSSIBLE to answer using ONLY the information represented in this network?",
      code: "Penguin --(IS-A)--> Bird\nBird --(has-covering)--> Feathers\nPenguin --(lives-in)--> Antarctica\nPingu --(INSTANCE-OF)--> Penguin",
      options: [
        "A. What body covering does a penguin inherit from being a bird?",
        "B. What is the average lifespan of a penguin in years?",
        "C. Where does a penguin live?",
        "D. Is Pingu an instance of a penguin?"
      ],
      answer: 1,
      explanation: "语义网络只能回答图中已显式编码或可通过 IS-A/INSTANCE-OF 关系推导的查询（A 可经 IS-A 继承得到 Feathers，C、D 直接沿单条有向边查得）；网络中完全未表示“寿命（lifespan）”属性，故 B 属于 Impossible Query（不可回答查询）。"
    },
    {
      id: "aiq-126",
      chapter: "Ch 13: Artificial Intelligence",
      difficulty: "基础",
      stem: "In an AI search tree for a two-player adversarial game such as chess, what do the tree structure and its alternating levels represent?",
      code: "",
      options: [
        "A. A strictly binary tree where left branches always represent wins and right branches always represent losses",
        "B. A hash table storing only the final checkmate configuration of the game",
        "C. A linked list of rules executed strictly from top to bottom once per game",
        "D. A general tree of possible game states where alternating depth levels represent alternating turns of the two competing players"
      ],
      answer: 3,
      explanation: "Search Tree（搜索树）是表示博弈所有可能状态与合法走法的通用树（General Tree，分支数不限于 2），其交替层级（Alternating Levels）分别代表对战双方（如计算机与人类对手）的轮流走步。"
    },
    {
      id: "aiq-127",
      chapter: "Ch 13: Artificial Intelligence",
      difficulty: "中等",
      stem: "How does Depth-First Search (DFS) differ from Breadth-First Search (BFS) when traversing a search tree?",
      code: "",
      options: [
        "A. DFS explores as deeply as possible down a single branch before backtracking to sibling branches, whereas BFS explores all nodes at the current level before moving to the next deeper level",
        "B. DFS checks every node at the root's child level first, whereas BFS jumps randomly to leaf nodes without backtracking",
        "C. DFS can only be used on sorted arrays, whereas BFS can only be used on neural networks",
        "D. DFS always guarantees the shallowest solution path first, whereas BFS always ignores shallow nodes"
      ],
      answer: 0,
      explanation: "核心遍历对比：Depth-First Search（DFS，深度优先）沿单条分支一路深入到底后再回溯探索兄弟分支；Breadth-First Search（BFS，广度优先）逐层扫描当前深度的所有节点后再进入下一层。"
    },
    {
      id: "aiq-128",
      chapter: "Ch 13: Artificial Intelligence",
      difficulty: "基础",
      stem: "In a rule-based expert system, what are the distinct roles of the Knowledge Base and the Inference Engine?",
      code: "",
      options: [
        "A. The Knowledge Base draws 3D graphics, while the Inference Engine compiles assembly instructions",
        "B. The Knowledge Base queries the user linearly once, while the Inference Engine stores raw bitmap images",
        "C. The Knowledge Base stores domain facts and if-then rules, while the Inference Engine evaluates rules in a non-linear iterative loop and queries the user for additional facts when needed",
        "D. The Knowledge Base adjusts neural weights automatically, while the Inference Engine performs voice synthesis"
      ],
      answer: 2,
      explanation: "专家系统（Expert System / Rule-Based System）由两大核心模块组成：Knowledge Base（知识库）保存特定领域的事实与 if-then 规则；Inference Engine（推理引擎）采用非线性循环（non-linear looping）反复匹配规则并在必要时向用户提问以推导结论。"
    },
    {
      id: "aiq-129",
      chapter: "Ch 13: Artificial Intelligence",
      difficulty: "中等",
      stem: "Which description best explains the expert-system property known as 'degrades gracefully'?",
      code: "",
      options: [
        "A. The system deliberately deletes its own knowledge base after each user session to save RAM",
        "B. When faced with incomplete, uncertain, or boundary-case inputs near the limits of its domain, the system still provides partial reasoning or best-effort advice rather than failing abruptly",
        "C. The system slows down its CPU clock frequency every hour to prevent transistor overheating",
        "D. The system switches from English output to hexadecimal machine code whenever a rule matches"
      ],
      answer: 1,
      explanation: "Degrades Gracefully（优雅降级）是优秀专家系统的重要特征：面对不完整、存在不确定性或接近知识边界的输入时，不会直接崩溃或完全失效，而是能给出部分推理依据或尽力而为的参考建议。"
    },
    {
      id: "aiq-130",
      chapter: "Ch 13: Artificial Intelligence",
      difficulty: "基础",
      stem: "In a biological neuron, which components receive incoming signals, carry the outgoing impulse, and form the signaling gap between neurons?",
      code: "",
      options: [
        "A. Dendrites receive incoming signals (which excite or inhibit firing), the axon carries the outgoing impulse, and the synapse is the gap across which signals pass to the next neuron",
        "B. The axon receives incoming signals, dendrites form the synaptic gap, and the synapse stores long-term binary files",
        "C. The synapse receives incoming light waves, the axon blocks all signals, and dendrites produce electrical resistance",
        "D. Dendrites transmit outgoing impulses to muscles, while axons only inhibit neighboring neurons"
      ],
      answer: 0,
      explanation: "生物神经元基本结构：Dendrites（树突）接收来自其他神经元的输入信号（起到兴奋 Excited 或抑制 Inhibited 作用），Axon（轴突）将输出冲动向外传出，Synapse（突触）是神经元之间传递信号的连接间隙。"
    },
    {
      id: "aiq-131",
      chapter: "Ch 13: Artificial Intelligence",
      difficulty: "难题",
      stem: "An artificial neuron receives three active inputs with numeric weights: v1 = 1 (w1 = 0.6), v2 = 1 (w2 = -0.4), and v3 = 1 (w3 = 0.5). If the neuron's firing threshold is T = 0.6, what is its effective weight and resulting output?",
      code: "v1 = 1, w1 =  0.6\nv2 = 1, w2 = -0.4\nv3 = 1, w3 =  0.5\nThreshold T = 0.6",
      options: [
        "A. Effective weight = 1.5; since 1.5 >= 0.6, the neuron fires (output = 1)",
        "B. Effective weight = 0.5; since 0.5 < 0.6, the neuron does not fire (output = 0)",
        "C. Effective weight = 0.7; since 0.7 >= 0.6, the neuron fires (output = 1)",
        "D. Effective weight = 0.7; since 0.7 >= 0.6, the neuron is inhibited and outputs 0"
      ],
      answer: 2,
      explanation: "有效权重（Effective Weight）计算公式为 E = ∑(v_i × w_i) = (1 × 0.6) + (1 × -0.4) + (1 × 0.5) = 0.6 - 0.4 + 0.5 = 0.7。因为 E = 0.7 ≥ 阈值 0.6，所以该人工神经元激发并输出 1（A 项错将负权取了绝对值）。"
    },
    {
      id: "aiq-132",
      chapter: "Ch 13: Artificial Intelligence",
      difficulty: "中等",
      stem: "Which statement accurately describes how an Artificial Neural Network (ANN) is trained and how its learned knowledge is represented?",
      code: "",
      options: [
        "A. Programmers manually write explicit if-then rules into every weight so each weight represents one English word",
        "B. Training fixes all weights permanently at 1.0 and deletes all negative connections",
        "C. Each single numeric weight directly encodes one human-readable concept such as 'cat' or 'dog'",
        "D. Training repeatedly presents labeled examples and adjusts numeric weights and thresholds until outputs match target answers; individual weights carry no inherent symbolic meaning"
      ],
      answer: 3,
      explanation: "人工神经网络的 Training（训练）是通过反复输入训练样本并调整数值权重（weights）与阈值（thresholds）来逼近预期输出；知识分布式蕴含在整个权重模式中，单个权重本身【没有任何人类可读的固有符号含义（no inherent meaning）】。"
    },
    {
      id: "aiq-133",
      chapter: "Ch 13: Artificial Intelligence",
      difficulty: "基础",
      stem: "Which option correctly describes the three core sub-areas of Natural Language Processing (NLP)?",
      code: "",
      options: [
        "A. Voice Recognition translates English to French; Natural Language Comprehension records MP3 audio; Voice Synthesis compresses text files",
        "B. Voice Recognition converts spoken audio into text; Natural Language Comprehension interprets the meaning of words and sentences; Voice Synthesis converts text into spoken audio",
        "C. Voice Recognition generates spoken speech from text; Natural Language Comprehension stores audio waveforms; Voice Synthesis parses HTML tags",
        "D. Voice Recognition scans barcodes; Natural Language Comprehension runs binary search; Voice Synthesis renders vector graphics"
      ],
      answer: 1,
      explanation: "NLP 三大子领域分工明确：Voice Recognition（语音识别：识别口语为文本）、Natural Language Comprehension（自然语言理解：解析文本语义与意图）、Voice Synthesis（语音合成：将文本转为合成语音输出）。"
    },
    {
      id: "aiq-134",
      chapter: "Ch 13: Artificial Intelligence",
      difficulty: "中等",
      stem: "Even when a voice recognition system stores a speaker's voiceprint, why do continuous speech and homophonous phrases such as 'ice cream' versus 'I scream' make speech recognition difficult?",
      code: "",
      options: [
        "A. Because voiceprints can only record vowels and completely ignore all consonants",
        "B. Because computer microphones cannot digitize sound waves above 100 Hz",
        "C. Because natural continuous speech has no crisp silent boundaries between words, and homophonous phrases produce nearly identical sound waves that require context to disambiguate",
        "D. Because continuous speech is always encrypted with two's complement arithmetic"
      ],
      answer: 2,
      explanation: "Voiceprint（声纹）记录说话者的声音频率特征，但在实际语音识别中，Continuous Speech（连续语音）词与词之间缺少清晰静音停顿，且像 \"ice cream\" 与 \"I scream\" 这样的 Homophones（同音词组）声学波形几乎相同，必须依赖上下文语义切分消歧。"
    },
    {
      id: "aiq-135",
      chapter: "Ch 13: Artificial Intelligence",
      difficulty: "基础",
      stem: "In the sentence 'The fisherman sat near the bank,' the word 'bank' could mean either a river's edge or a financial institution. Which type of natural language ambiguity does this illustrate?",
      code: "",
      options: [
        "A. Lexical ambiguity",
        "B. Syntactic ambiguity",
        "C. Referential ambiguity",
        "D. Temporal ambiguity"
      ],
      answer: 0,
      explanation: "Lexical Ambiguity（词汇歧义）指单个词语本身拥有多个不同词义（如 \"bank\" 可指河岸或银行，\"bat\" 可指蝙蝠或球棒），属于词汇层面的歧义。"
    },
    {
      id: "aiq-136",
      chapter: "Ch 13: Artificial Intelligence",
      difficulty: "中等",
      stem: "The sentence 'I saw the man with the telescope' can be interpreted either as using a telescope to see the man or seeing a man who was holding a telescope. Which type of ambiguity is this?",
      code: "",
      options: [
        "A. Lexical ambiguity",
        "B. Referential ambiguity",
        "C. Acoustic ambiguity",
        "D. Syntactic ambiguity"
      ],
      answer: 3,
      explanation: "Syntactic Ambiguity（句法歧义）指同一个句子能够被解析出两种或多种合法的语法结构树（介词短语 \"with the telescope\" 既可修饰动词 saw 也可修饰名词 the man）。"
    },
    {
      id: "aiq-137",
      chapter: "Ch 13: Artificial Intelligence",
      difficulty: "中等",
      stem: "Consider the two sentences: 'The boy told his father about the theft. He was very upset.' Because 'He' could refer to either the boy or his father, this illustrates which type of ambiguity?",
      code: "",
      options: [
        "A. Lexical ambiguity",
        "B. Referential ambiguity",
        "C. Syntactic ambiguity",
        "D. Phonetic ambiguity"
      ],
      answer: 1,
      explanation: "Referential Ambiguity（指代歧义）指句子中的代词（如 \"He\"）或指代短语可能指向前文中的多个不同先行词（本例中既可指 the boy 也可指 his father），导致指代对象不明。"
    },
    {
      id: "aiq-138",
      chapter: "Ch 13: Artificial Intelligence",
      difficulty: "基础",
      stem: "How are fixed robots and mobile robots primarily distinguished in robotics?",
      code: "",
      options: [
        "A. Fixed robots use neural networks exclusively, while mobile robots have no sensors",
        "B. Fixed robots are software-only chatbots, while mobile robots are smartphones",
        "C. Fixed robots remain stationary in a tightly controlled environment (such as an assembly line) performing repetitive tasks, whereas mobile robots move through dynamic environments and must continuously sense and adapt",
        "D. Fixed robots can only move along straight hallways, while mobile robots can never change direction"
      ],
      answer: 2,
      explanation: "机器人主要分为 Fixed Robots（固定式机器人：基座固定于受控环境如工厂装配线，高精度重复作业）与 Mobile Robots（移动式机器人：能在真实环境中移动，必须持续感知并适应不断变化的周围世界）。"
    },
    {
      id: "aiq-139",
      chapter: "Ch 13: Artificial Intelligence",
      difficulty: "中等",
      stem: "What is the primary flaw of the classical Sense-Plan-Act (SPA) paradigm for mobile robots operating in real-world environments?",
      code: "",
      options: [
        "A. Constructing and updating a comprehensive, overly general internal world model before every action is too slow and computationally heavy for rapidly changing environments",
        "B. SPA forbids the robot from using any physical sensors to inspect its environment",
        "C. SPA forces the robot to act completely at random without ever planning",
        "D. SPA can only be implemented using mechanical vacuum tubes"
      ],
      answer: 0,
      explanation: "Sense-Plan-Act（SPA，感知-规划-行动）范式的核心缺陷在于每次行动前都要构造并维护一个庞大且过于通用的中央世界模型（overly general world model），计算耗时过长，面对动态真实环境反应迟钝。"
    },
    {
      id: "aiq-140",
      chapter: "Ch 13: Artificial Intelligence",
      difficulty: "中等",
      stem: "How does the Subsumption Architecture (pioneered by Rodney Brooks) improve upon the Sense-Plan-Act paradigm for mobile robots?",
      code: "",
      options: [
        "A. It builds an even larger centralized 3D world model before moving a single millimeter",
        "B. It organizes layered, parallel reactive behaviors wired directly to sensors where higher-level behaviors can subsume (override) lower-level ones without needing a slow central world model",
        "C. It eliminates all motors and converts mobile robots into stationary factory arms",
        "D. It requires a human operator to type every movement command manually via Telnet"
      ],
      answer: 1,
      explanation: "Subsumption Architecture（包容架构）摒弃了笨重缓慢的中央世界模型，改为构建分层并行的反应式行为模块（如避障、漫游、探索），传感器直接驱动动作，且高层行为可在需要时包容/覆盖（subsume）低层行为，响应极快。"
    },
    {
      id: "aiq-141",
      chapter: "Ch 9: Search & Sorting",
      difficulty: "基础",
      stem: "Using standard Sequential Search starting at index 0 on the 13-element sorted array below, exactly how many element comparisons are performed to find the target value 69?",
      code: "Index:  0   1   2   3   4   5   6   7   8   9  10  11  12\nArray: [11, 18, 24, 31, 39, 45, 57, 61, 65, 69, 74, 82, 95]\nTarget: 69",
      options: [
        "A. 2",
        "B. 4",
        "C. 9",
        "D. 10"
      ],
      answer: 3,
      explanation: "顺序查找（Sequential Search）从下标 0 依次逐个比对元素：11(1)、18(2)、24(3)、31(4)、39(5)、45(6)、57(7)、61(8)、65(9)、69(10)。目标值 69 位于下标 9，因此共执行 9 + 1 = 10 次比较（切勿漏加 1 误选下标 9！）。"
    },
    {
      id: "aiq-142",
      chapter: "Ch 9: Search & Sorting",
      difficulty: "中等",
      stem: "Using Binary Search with middle = floor((first + last) / 2) on the exact same 13-element sorted array below (indices 0..12), how many element comparisons are required to find the target value 69?",
      code: "Index:  0   1   2   3   4   5   6   7   8   9  10  11  12\nArray: [11, 18, 24, 31, 39, 45, 57, 61, 65, 69, 74, 82, 95]\nTarget: 69",
      options: [
        "A. 1 comparison (index 9 immediately)",
        "B. 2 comparisons (inspecting index 6 -> 57, then index 9 -> 69)",
        "C. 3 comparisons (inspecting indices 6, 10, and 9)",
        "D. 10 comparisons (scanning indices 0 through 9)"
      ],
      answer: 1,
      explanation: "二分查找追踪（middle = floor((first + last)/2)）：① 第 1 次：first=0, last=12 → middle=6，arr[6]=57 < 69，令 first = 6 + 1 = 7；② 第 2 次：first=7, last=12 → middle=floor(19/2)=9，arr[9]=69 == 69 命中！共仅需 2 次比较（对比顺序查找的 10 次）。"
    },
    {
      id: "aiq-143",
      chapter: "Ch 6: Algorithm Design & OOD",
      difficulty: "中等",
      stem: "Which option accurately defines Top-Down Design AND correctly pairs each classic problem-solving hint ('Don't reinvent the wheel', 'Apparent contradiction', and Binary Search/Quicksort) with its textbook strategy?",
      code: "",
      options: [
        "A. Top-Down Design decomposes a general solution into more concrete solutions to subproblems; 'Don't reinvent the wheel' -> Look for familiar things, 'Apparent contradiction' -> Ask questions, and Binary Search/Quicksort -> Divide and conquer",
        "B. Top-Down Design builds low-level hardware gates before reading the problem; 'Don't reinvent the wheel' -> Ask questions, 'Apparent contradiction' -> Divide and conquer, and Binary Search/Quicksort -> Look for familiar things",
        "C. Top-Down Design eliminates all subproblems into a single loop; 'Don't reinvent the wheel' -> Divide and conquer, 'Apparent contradiction' -> Look for familiar things, and Binary Search/Quicksort -> Ask questions",
        "D. Top-Down Design only applies to HTML web pages; all three examples represent Black-Box testing"
      ],
      answer: 0,
      explanation: "教材第 6 章经典题库映射：Top-Down Design（自顶向下设计）定义为将一般方案逐步分解为更具体的子问题方案；“不要重复造轮子”对应 Look for familiar things（寻找熟悉事物），发现表面矛盾对应 Ask questions（提出疑问），二分查找与快速排序则体现 Divide and conquer（分治策略）。"
    },
    {
      id: "aiq-144",
      chapter: "Ch 9: Search & Sorting",
      difficulty: "基础",
      stem: "Which fundamental programming concept underlies the Quicksort algorithm, and what is the primary output produced by the Implementation Phase of problem solving?",
      code: "",
      options: [
        "A. Linear scanning only; an informal problem statement",
        "B. Object inheritance; a CRC card deck",
        "C. Recursion; a working program",
        "D. Sequential tape storage; a hardware truth table"
      ],
      answer: 2,
      explanation: "快速排序（Quicksort）的底层核心机制是 Recursion（递归分治，不断划分并递归排序左右子区间）；软件问题求解的两大阶段中，Problem-Solving Phase 产出算法（Algorithm），Implementation Phase（实现阶段）产出可运行的程序（Working Program）。"
    },
    {
      id: "aiq-145",
      chapter: "Ch 8: High-Level Languages",
      difficulty: "基础",
      stem: "Which two statement categories form the core control structures used to direct program execution flow in high-level languages, and how is recursion defined?",
      code: "",
      options: [
        "A. Variable declarations and comments; executing two programs in parallel on separate CPUs",
        "B. Compilers and interpreters; translating source code into platform-independent bytecode",
        "C. Arrays and records; passing a variable's memory address instead of a value copy",
        "D. Selection statements and repetition statements; recursion is the ability for a subprogram to call itself"
      ],
      answer: 3,
      explanation: "高级语言改变默认顺序执行流的两大基本控制结构（Control Structures）是 Selection statements（选择/分支语句如 if/switch）与 Repetition statements（重复/循环语句如 while/for）；Recursion（递归）定义为子程序调用自身的能力（ability for a subprogram to call itself）。"
    },
    {
      id: "aiq-146",
      chapter: "Ch 5: Computing Components",
      difficulty: "基础",
      stem: "In computer hardware specifications, what do the acronyms FSB and GPU stand for, and what is the direct performance effect of a higher RPM (revolutions per minute) rating on a magnetic hard disk?",
      code: "",
      options: [
        "A. Fast Storage Buffer and General Processing Unit; higher RPM eliminates track seek time completely",
        "B. Front Side Bus and Graphics Processing Unit; higher RPM spins the disk platter faster, directly reducing average rotational latency",
        "C. File System Block and Global Peripheral Utility; higher RPM doubles main RAM capacity",
        "D. Front Side Bus and Graphics Processing Unit; higher RPM reduces the number of bits per byte"
      ],
      answer: 1,
      explanation: "高频硬件缩写与磁盘性能：FSB = Front Side Bus（前端总线），GPU = Graphics Processing Unit（图形处理器）；磁盘转速 RPM 越高，盘片旋转越快，目标扇区转到磁头下方所需的平均等待时间即 Rotational Latency（旋转延迟）越短。"
    },
    {
      id: "aiq-147",
      chapter: "Ch 7: Pep/9 Assembly",
      difficulty: "难题",
      stem: "Given the initial Pep/9 memory bytes below, what are the values of Accumulator A and memory addresses 0x0001 through 0x0004 after executing the two machine-code instructions 'C1 00 03' followed by 'E1 00 01'?",
      code: "Initial Memory:\n0001: A2   0002: 11   0003: 00   0004: FF\n\nInstructions:\nC1 00 03\nE1 00 01",
      options: [
        "A. A = 00FF; Mem[0001]=00, Mem[0002]=FF, Mem[0003]=00, Mem[0004]=FF",
        "B. A = A211; Mem[0001]=A2, Mem[0002]=11, Mem[0003]=A2, Mem[0004]=11",
        "C. A = 0003; Mem[0001]=00, Mem[0002]=03, Mem[0003]=00, Mem[0004]=FF",
        "D. A = 00FF; Mem[0001]=FF, Mem[0002]=00, Mem[0003]=00, Mem[0004]=FF"
      ],
      answer: 0,
      explanation: "Pep/9 大端 2 字节字操作追踪：① C1 00 03 = LDWA 0x0003,d（直接寻址加载字）：从地址 0003–0004 读取 2 字节 00 FF 装入累加器 A → A = 0x00FF；② E1 00 01 = STWA 0x0001,d（直接寻址存字）：将 A 的高字节 00 写入 Mem[0001]、低字节 FF 写入 Mem[0002]，地址 0003–0004 保持 00 FF 不变。"
    },
    {
      id: "aiq-148",
      chapter: "Ch 7: Pep/9 Assembly",
      difficulty: "难题",
      stem: "Assume Pep/9 Accumulator A initially holds 0x0000 and memory holds the bytes shown below. What 16-bit hexadecimal value is in Accumulator A after executing 'D1 00 06' (LDBA 0x0006,d) followed by '70 00 03' (SUBA 0x0003,i)?",
      code: "Initial A = 0000\nMemory:\n0001: 12   0002: 0F   0003: 03   0004: 08   0005: 00   0006: 1A\n\nInstructions:\nD1 00 06\n70 00 03",
      options: [
        "A. 001D",
        "B. 0003",
        "C. 0017",
        "D. FFFD"
      ],
      answer: 2,
      explanation: "严格区分单字节加载与立即寻址减法：① D1 00 06 = LDBA 0x0006,d（直接寻址加载【1 个字节】到 A 低 8 位）：取 Mem[0006] = 1A，因 A 原为 0000，故 A = 0x001A（十进制 26）；② 70 00 03 = SUBA 0x0003,i（立即寻址减法）：直接减去立即数 0x0003（而非访存 0003），得 0x001A - 0x0003 = 0x0017（26 - 3 = 23 = 0x17）。"
    },
    {
      id: "aiq-149",
      chapter: "Ch 7: Pep/9 Assembly",
      difficulty: "基础",
      stem: "In the Pep/9 virtual machine architecture, in which CPU register are arithmetic operations (such as addition and subtraction) performed, and can general arithmetic be performed directly in the IR or PC?",
      code: "",
      options: [
        "A. Arithmetic is performed exclusively inside the Instruction Register (IR), never in the Accumulator",
        "B. Arithmetic is performed inside the Program Counter (PC), while the Accumulator only stores memory addresses",
        "C. Arithmetic can be performed freely inside all three registers (A, IR, and PC) using the same opcodes",
        "D. Arithmetic is performed in the Accumulator (A register), NOT in the Instruction Register (IR) or Program Counter (PC)"
      ],
      answer: 3,
      explanation: "Pep/9 寄存器职责辨析：算术运算（如 ADDA、SUBA）在累加器 Accumulator（A 寄存器）中执行；IR（指令寄存器）仅暂存当前译码中的指令，PC（程序计数器）仅存放下一条待取指令的地址，通用算术指令不能直接在 IR 或 PC 中运算。"
    },
    {
      id: "aiq-150",
      chapter: "Ch 4: Gates & Circuits",
      difficulty: "基础",
      stem: "In digital logic hardware, how are binary 0 and 1 represented electrically, and how are a combinational circuit and a multiplexer defined?",
      code: "",
      options: [
        "A. 0 is high voltage and 1 is low voltage; a combinational circuit depends on past memory state, and a multiplexer adds three bits together",
        "B. 0 is low voltage and 1 is high voltage; a combinational circuit remembers previous outputs using latches, and a multiplexer converts analog audio to binary",
        "C. 0 is low voltage and 1 is high voltage; a combinational circuit's output depends solely on its current input values, and a multiplexer uses a few control signals to select one of several input signals to route to a single output",
        "D. 0 and 1 are represented by mechanical gear positions; a multiplexer stores 1 bit of volatile RAM"
      ],
      answer: 2,
      explanation: "第 4 章电路核心定义：数字电路中 0 表示低电压（0–2V）、1 表示高电压（2–5V）；Combinational Circuit（组合电路）输出仅由当前输入唯一决定（无记忆，区别于时序电路）；Multiplexer（多路复用器）利用少量控制信号（select/control lines）从多个输入信号中选通一路输出。"
    }
  ],
  essays: [
    {
      id: "aie-1",
      type: "简答论述",
      chapter: "Ch 1: The Big Picture",
      title: "Six-Layer Computing Model, Abstraction & Miller's Law, and Hardware/Software Generations",
      prompt: "Answer the following questions based on Chapter 1 (The Big Picture):\n1) List the six layers of a computing system from innermost to outermost and briefly state the role of each layer.\n2) Define abstraction and explain how it helps humans overcome Miller's Law.\n3) Summarize the four generations of computer hardware and the three fundamental limits of computing.",
      keywords: ["Information/Hardware/Programming/OS/Applications/Communication", "Abstraction", "Miller's Law (7 chunks)", "Vacuum tubes/Transistors/ICs/Microprocessors", "Hardware/Software/Problem limits"],
      answer: "[Model Answer]\n1. Six-Layer Onion Model (Innermost to Outermost):\n- Information Layer: Represents all data (numbers, text, audio, images, video) in binary digits.\n- Hardware Layer: Physical components (gates, circuits, CPU, memory, I/O devices) that process signals.\n- Programming Layer: Software instructions and programs written to solve computational problems.\n- Operating Systems Layer: Manages hardware, software, and data resources and mediates user/system interaction.\n- Applications Layer: Domain-specific programs (databases, browsers, AI, spreadsheets) solving real-world tasks.\n- Communication Layer: Connects computing systems into networks and the World Wide Web to share information.\n\n2. Abstraction & Miller's Law:\n- Abstraction is a mental model that removes complex implementation details, keeping only the information needed for the current goal.\n- George Miller's Law observes that human short-term memory can hold roughly 7 (+/- 2) chunks of information at once. Layering a computer into clean abstractions lets engineers work on one layer without simultaneously tracking billions of underlying transistors.\n\n3. Four Hardware Generations & Three Limits:\n- Hardware Generations: 1st = Vacuum Tubes (1951-1959); 2nd = Transistors (1959-1965); 3rd = Integrated Circuits (1965-1971); 4th = Large-Scale Integration / Microprocessors (1971-present).\n- Three Limits of Computing: (a) Hardware limits (speed of light, miniaturization, heat); (b) Software limits (human design complexity and bugs); (c) Problem limits (unsolvable/undecidable problems like Turing's Halting Problem and intractable exponential-time problems).\n\n【中文要点总结】\n洋葱六层由内而外为“信-硬-程-系-应-通”；抽象通过隐藏细节帮人类突破米勒定律（7±2 信息块）的短期记忆瓶颈；硬件四代为真空管→晶体管→集成电路→微处理器；计算三大局限为硬件、软件与问题局限。",
      tip: "作答时务必注明六层顺序是“from innermost to outermost”，并点出 Miller's Law 的核心数字 7 chunks。"
    },
    {
      id: "aie-2",
      type: "计算证明",
      chapter: "Ch 2: Number Systems",
      title: "Number System Conversions, Grouping Direction Rules, and Binary Arithmetic",
      prompt: "Show all intermediate steps for each problem below:\n1) Convert the octal number 347_8 to decimal (base 10), and then convert that decimal result to hexadecimal (base 16).\n2) Convert the binary integer 1101101110_2 directly into BOTH hexadecimal (base 16) and octal (base 8). Explain why the grouping direction matters here compared to converting octal/hex into binary.\n3) Compute the unsigned binary sum 11011_2 + 10110_2 and verify your answer in base 10.\n4) Briefly explain why computers use binary internally (is binary mathematically mandatory?).",
      keywords: ["Positional notation", "231_10 = E7_16", "36E_16 and 1556_8", "Right-to-left grouping", "Two-state hardware"],
      answer: "[Model Answer]\n1. Base 8 -> Base 10 -> Base 16:\n- 347_8 = 3 * 8^2 + 4 * 8^1 + 7 * 8^0 = 3 * 64 + 4 * 8 + 7 = 192 + 32 + 7 = 231_10.\n- Convert 231_10 to base 16 by repeated division:\n  231 / 16 = 14 remainder 7 (LSB)\n   14 / 16 =  0 remainder 14 (= E, MSB)\n  Reading remainders bottom-to-top gives E7_16.\n\n2. Direct Binary -> Hex & Octal (1101101110_2):\n- To Hex (group 4 bits from RIGHT to LEFT, pad leading zeros on the left):\n  0011 | 0110 | 1110  ->  3 | 6 | E  =  36E_16.\n- To Octal (group 3 bits from RIGHT to LEFT, pad leading zeros on the left):\n  001 | 101 | 101 | 110  ->  1 | 5 | 5 | 6  =  1556_8.\n- Direction Rule: Binary-to-octal/hex MUST start from the right (radix point) so least-significant bit weights align with powers of 8 or 16; grouping from the left shifts bit weights and produces wrong values. Conversely, octal/hex-to-binary expands each digit independently into 3 or 4 bits, so it can proceed left-to-right or right-to-left.\n\n3. Binary Addition:\n    11011_2  (27_10)\n  + 10110_2  (22_10)\n  ---------\n   110001_2  (32 + 16 + 1 = 49_10; verified 27 + 22 = 49).\n\n4. Why Binary?\n- Binary is NOT mathematically required—any positional base works mathematically. Computers use binary because electronic circuits can represent, distinguish, and switch between two voltage states (low = 0, high = 1) far more reliably and inexpensively than 10 distinct levels.\n\n【中文要点总结】\n347_8 = 231_10 = E7_16；1101101110_2 必须从右向左分组得 36E_16 与 1556_8；11011_2 + 10110_2 = 110001_2；计算机选二进制源于两态硬件电路的可靠性而非数学必然。",
      tip: "做完二进制直接转八/十六进制后，可用十进制交叉验算（36E_16 = 878 = 1556_8），确保 100% 零失误。"
    },
    {
      id: "aie-3",
      type: "代码与设计",
      chapter: "Ch 3: Data Representation",
      title: "Data Compression: Compression Ratio, Huffman Prefix Property, and Run-Length Encoding (RLE) in C++",
      prompt: "1) Distinguish lossless from lossy compression, and explain why Run-Length Encoding (RLE) works well on solid-color bitmap regions but poorly on typical English text.\n2) Explain how Huffman encoding achieves compression and why the prefix property is essential for decoding.\n3) Write a clean C++ function `string rleEncode(const string& s)` that compresses any consecutive run of 4 or more identical characters into the format `*<char><count>` (leaving runs of length 1-3 unchanged). Trace your function on `\"AAABBBBBBCCDDDDD\"` and compute the compression ratio.",
      keywords: ["Lossless vs Lossy", "RLE flag/char/count", "Prefix property", "C++ rleEncode", "Compression ratio = 11/16 = 0.6875"],
      answer: "[Model Answer]\n1. Lossless vs. Lossy & RLE Suitability:\n- Lossless compression allows exact bit-for-bit reconstruction of the original data (e.g., RLE, Huffman, PNG), whereas lossy compression permanently discards less perceptible information for tighter ratios (e.g., JPEG, MP3).\n- RLE replaces long consecutive runs of an identical symbol with a flag, the character, and the repetition count. Solid-color images have long identical pixel runs, yielding high savings; typical English prose rarely repeats the same letter 4+ times in a row, so RLE yields negligible compression or even expands short runs.\n\n2. Huffman Encoding & Prefix Property:\n- Huffman encoding assigns shorter binary codes to more frequent characters and longer codes to rare characters.\n- The prefix property guarantees that no character's bit code is the prefix of any other character's bit code, enabling unambiguous left-to-right decoding of a continuous bit stream without separator characters.\n\n3. C++ Run-Length Encoding Algorithm & Trace:\n```cpp\n#include <string>\nusing namespace std;\n\nstring rleEncode(const string& s) {\n    string out;\n    size_t i = 0;\n    while (i < s.size()) {\n        char ch = s[i];\n        size_t count = 1;\n        while (i + count < s.size() && s[i + count] == ch) {\n            count++;\n        }\n        if (count >= 4) {\n            out += '*';\n            out += ch;\n            out += to_string(count);\n        } else {\n            out.append(count, ch);\n        }\n        i += count;\n    }\n    return out;\n}\n```\n- Trace on `\"AAABBBBBBCCDDDDD\"` (length = 16):\n  - `AAA` (3 < 4) -> `AAA`\n  - `BBBBBB` (6 >= 4) -> `*B6`\n  - `CC` (2 < 4) -> `CC`\n  - `DDDDD` (5 >= 4) -> `*D5`\n  - Output: `\"AAA*B6CC*D5\"` (length = 11).\n- Compression Ratio = compressed / original = 11 / 16 = 0.6875.\n\n【中文要点总结】\nRLE 依赖连续重复游程故不适合普通英文文本；Huffman 靠高频短码与前缀性质实现无分隔符唯一解码；C++ RLE 算法对长度 ≥4 的连续串输出 *字符次数，样例压缩比为 11/16 = 0.6875。",
      tip: "写 C++ RLE 代码时切记内层 while 循环要先判断 `i + count < s.size()` 防止数组越界，并且外层用 `i += count` 推进。"
    },
    {
      id: "aie-4",
      type: "计算证明",
      chapter: "Ch 3: Data Representation",
      title: "Signed Integer Representations (Two's & Ten's Complement, Overflow) and Multimedia Encoding",
      prompt: "1) Find the 8-bit Two's Complement representation of -54, and find the 3-digit Ten's Complement representation of -245.\n2) Explain what overflow is, and demonstrate why adding +100 and +50 in 8-bit Two's Complement causes overflow.\n3) Compare Indexed Color vs. 24-bit TrueColor, Raster vs. Vector graphics, and Temporal (keyframe) vs. Spatial video compression.",
      keywords: ["11001010_2", "755 (Ten's Complement)", "Overflow", "Indexed color reduces size", "Keyframe + Temporal vs Spatial"],
      answer: "[Model Answer]\n1. Complement Conversions:\n- 8-bit Two's Complement of -54:\n  +54 = 32 + 16 + 4 + 2 = 00110110_2.\n  Invert bits (One's Complement): 11001001_2.\n  Add 1: 11001010_2 (Check: 256 - 54 = 202 = 0xCA = 11001010_2).\n- 3-digit Ten's Complement of -245:\n  Negative(I) = 10^3 - I = 1000 - 245 = 755.\n  (Check: 310 - 245 -> 310 + 755 = 1065; discard carry -> 065 = 65.)\n\n2. Overflow Demonstration (8-bit Two's Complement range: -128 to +127):\n- Overflow occurs when an arithmetic result exceeds the fixed-width representable range.\n- +100 = 01100100_2; +50 = 00110010_2.\n- Sum = 10010110_2. Although both addends are positive, the sign bit flipped to 1 (interpreted as -106) because the true sum +150 exceeds +127 -> Overflow!\n\n3. Multimedia Comparisons:\n- Indexed Color vs. TrueColor: TrueColor uses 24 bits/pixel (8R+8G+8B, ~16.7M colors); Indexed Color maps each pixel to a small palette index (e.g., 8 bits for 256 colors), REDUCING file size at the expense of color variety.\n- Raster vs. Vector: Raster stores a pixel grid (BMP uncompressed, GIF/PNG lossless, JPEG lossy for photos); Vector (SVG) stores geometric math equations that scale infinitely without pixelation.\n- Temporal vs. Spatial Video Compression: Temporal removes redundancy BETWEEN frames by saving a full reference Keyframe followed by inter-frame deltas; Spatial removes redundancy WITHIN a single frame.\n\n【中文要点总结】\n-54 的 8 位补码为 11001010_2，-245 的 3 位十进制补码为 755；8 位补码下 100+50 超出 +127 上限发生正溢出；索引色缩小体积，关键帧存整帧画面，时间压缩去帧间冗余、空间压缩去帧内冗余。",
      tip: "验算溢出最直观的方法：两正数相加得负数，或两负数相加得正数，必然溢出！"
    },
    {
      id: "aie-5",
      type: "简答论述",
      chapter: "Ch 4: Gates & Circuits",
      title: "Transistor Electronic Switch (NOT Gate), DeMorgan's Laws, Adders, and NAND S-R Latch",
      prompt: "1) Explain how a single silicon transistor with Source, Base, and Emitter terminals operates as an electronic switch to implement a NOT gate (inverter).\n2) State both of DeMorgan's Laws and verify `(A + B)' = A' * B'` with a complete truth table.\n3) Explain the difference between a Half Adder and a Full Adder, and complete the behavior table of an active-low NAND S-R Latch (explicitly stating which input combination holds the stored bit).",
      keywords: ["Source/Base/Emitter", "NOT gate inversion", "DeMorgan's Laws", "Half vs Full Adder", "NAND S-R Latch Hold (S=1, R=1)"],
      answer: "[Model Answer]\n1. Transistor as a NOT Gate Switch:\n- A transistor is a solid-state semiconductor switch with no moving parts and three terminals: Source (high-voltage supply/output feed), Base (control input), and Emitter (connected to ground).\n- When Base input is HIGH (1, 2-5V), the transistor conducts, creating a path to ground through the Emitter and pulling the output line LOW (0, 0-2V).\n- When Base input is LOW (0, 0-2V), the path to ground is blocked, so high voltage from the Source flows to the output line -> HIGH (1). Thus Output = NOT(Base).\n\n2. DeMorgan's Laws & Truth Table:\n- Laws: (A * B)' = A' + B'  and  (A + B)' = A' * B'.\n- Truth Table for (A + B)' = A' * B':\n  A=0, B=0 -> (A+B)'=1, A'*B'=1*1=1\n  A=0, B=1 -> (A+B)'=0, A'*B'=1*0=0\n  A=1, B=0 -> (A+B)'=0, A'*B'=0*1=0\n  A=1, B=1 -> (A+B)'=0, A'*B'=0*0=0\n  Both columns match for all 4 input rows -> Proven.\n\n3. Half vs. Full Adder & NAND S-R Latch:\n- Half Adder adds 2 bits (A, B) -> Sum = A XOR B, Carry = A AND B (no Carry-in). Full Adder adds 3 bits (A, B, Carry-in) -> Sum and Carry-out, allowing cascading into multi-bit ripple-carry adders.\n- Active-Low NAND S-R Latch (two cross-coupled NAND gates storing 1 bit):\n  - S=1, R=1 -> HOLD (maintains previous stored bit X unchanged!)\n  - S=0, R=1 -> SET (X = 1)\n  - S=1, R=0 -> RESET (X = 0)\n  - S=0, R=0 -> INVALID / Forbidden state.\n\n【中文要点总结】\n晶体管 Base=1 导通接地输出 0，Base=0 截止输出 1 实现非门；德摩根定律可用 4 行真值表完备证明；半加器不含进位输入而全加器含 Carry-in；低有效 NAND S-R 锁存器 S=1, R=1 时保持状态！",
      tip: "写 NAND S-R Latch 时务必高亮 S=1, R=1 为 Hold 状态，这是第 4 章最高频失分点。"
    },
    {
      id: "aie-6",
      type: "简答论述",
      chapter: "Ch 5: Computing Components",
      title: "von Neumann Architecture, Fetch-Execute Cycle, RAM vs. ROM, and Disk Access Time",
      prompt: "1) Identify the five major components of the von Neumann architecture and explain the stored-program concept and von Neumann bottleneck.\n2) Trace the four steps of the Fetch-Execute Cycle, specifying the exact roles of the Program Counter (PC) and Instruction Register (IR).\n3) Compare RAM and ROM (explicitly addressing access mode, volatility, and writability), and explain how magnetic hard disk Access Time is calculated from Seek Time and Latency.",
      keywords: ["5 components", "Stored-program concept", "Fetch-Decode-Get Data-Execute", "PC vs IR", "Both RAM & ROM are random access", "Access Time = Seek + Latency"],
      answer: "[Model Answer]\n1. von Neumann Architecture:\n- Five Components: (1) Memory Unit, (2) Arithmetic/Logic Unit (ALU, with registers), (3) Control Unit (CU, with PC and IR), (4) Input Unit, and (5) Output Unit, interconnected via a system Bus.\n- Stored-Program Concept: Both program instructions and data are stored together in binary form inside the same main memory.\n- von Neumann Bottleneck: Because instructions and data share the same bus between CPU and memory, memory transfer speed limits overall CPU throughput (mitigated by Cache using temporal and spatial locality).\n\n2. Fetch-Execute Cycle (4 Steps):\n- Step 1 (Fetch): Fetch the next instruction from the memory address held in PC into IR, and increment PC so it points to the next instruction.\n- Step 2 (Decode): The Control Unit decodes the instruction currently in IR.\n- Step 3 (Get Data): Retrieve required operand data from memory or registers if needed.\n- Step 4 (Execute): The ALU/CU performs the operation and stores the result.\n\n3. RAM vs. ROM & Disk Access Time:\n- RAM (Random Access Memory): Random access, volatile (loses data when powered off), readable and writable.\n- ROM (Read-Only Memory): ALSO random (direct) access—NOT sequential! Non-volatile (retains firmware/BIOS without power), readable but not normally writable.\n- Hard Disk Timing: Disk platters are organized into concentric Tracks, pie-shaped Sectors, and Blocks. Access Time = Seek Time (moving the read/write head to the target track) + Latency (rotational delay waiting for the target sector to spin beneath the head). Transfer rate then determines how fast the block moves to memory.\n\n【中文要点总结】\n冯·诺依曼五大部件共享总线构成瓶颈，核心为存储程序；取指执行四步中 PC 存下条指令地址、IR 存当前指令；RAM 与 ROM 均为随机存取；磁盘访问时间 = 寻道时间 + 旋转延迟。",
      tip: "对比 RAM 与 ROM 时一定要专门强调二者【都是 Random Access】，避免只写易失性漏掉关键采分点。"
    },
    {
      id: "aie-7",
      type: "简答论述",
      chapter: "Ch 6: Algorithm Design & OOD",
      title: "Polya's Problem Solving, Four Stages of OOD (with CRC Cards), and Software Testing",
      prompt: "1) State the textbook definition of an algorithm and list George Polya's four problem-solving steps.\n2) Describe the four stages of the Object-Oriented Design (OOD) methodology and explain how CRC cards are used during the Scenarios stage.\n3) Compare Clear-Box (White-Box) testing and Black-Box testing, and list the four required elements of a formal Test Plan.",
      keywords: ["Unambiguous/Finite time/Finite data", "Polya 4 steps", "Brainstorming/Filtering/Scenarios/Responsibility Algorithms", "CRC Cards", "Clear-Box vs Black-Box", "Test Plan 4 items"],
      answer: "[Model Answer]\n1. Algorithm Definition & Polya's Four Steps:\n- Algorithm: A set of unambiguous instructions for solving a problem or subproblem in a finite amount of time using a finite amount of data.\n- Polya's Four Steps: (1) Understand the problem -> (2) Devise a plan -> (3) Carry out the plan -> (4) Look back (review and verify).\n\n2. Four Stages of Object-Oriented Design (OOD):\n- Stage 1 (Brainstorming): Read the problem specification and identify all candidate classes (typically starting with nouns).\n- Stage 2 (Filtering): Review candidate classes to merge duplicates, eliminate irrelevant ones, and refine the core class list.\n- Stage 3 (Scenarios): Walk through 'what-if' use cases via role-playing to discover responsibilities and interactions, documenting them on CRC Cards (Class name, Responsibilities—what the class knows/does, Collaborations—other classes it invokes).\n- Stage 4 (Responsibility Algorithms): Write concrete step-by-step algorithms for each class's methods/responsibilities.\n\n3. Clear-Box vs. Black-Box Testing & Test Plan:\n- Clear-Box (White-Box) Testing designs test cases by inspecting internal code paths and branches (code coverage).\n- Black-Box Testing treats the program as an opaque box, deriving test cases solely from external input/output specifications such as equivalence partitions and boundary values (data coverage).\n- Test Plan (4 Items): (1) Input data, (2) Expected output, (3) Actual output, and (4) Pass/Fail analysis (corrective actions if failed).\n\n【中文要点总结】\n算法定义紧扣“无歧义、有限时间、有限数据”；OOD 四阶段为头脑风暴→过滤→场景(CRC卡)→职责算法；白盒看内部代码覆盖，黑盒看外部输入输出规格，测试计划含输入、预期输出、实际输出与判定分析四项。",
      tip: "答 OOD 题时可顺带说明 Top-Down Design 的 Abstract Step 与 Concrete Step 及 Information Hiding，逻辑更完整。"
    },
    {
      id: "aie-8",
      type: "代码与设计",
      chapter: "Ch 7: Pep/9 Assembly",
      title: "Pep/9 Programming: Outputting \"go\" and \"home\" Using Memory-Mapped I/O (0xFC16)",
      prompt: "Using the Pep/9 virtual machine instruction set (where `D0` = `LDBA ,i`, `F1` = `STBA ,d`, `00` = `STOP`, `0xFC16` = `charOut`, and `zz` terminates loader input):\n1) Write BOTH the Pep/9 Assembly language program AND the exact hexadecimal machine code to output the two-letter word `\"go\"` (ASCII `'g' = 0x67`, `'o' = 0x6F`) and halt. State the total number of bytes occupied in memory.\n2) Extend the hexadecimal machine code to output the four-letter word `\"home\"` (ASCII `'h' = 0x68`, `'o' = 0x6F`, `'m' = 0x6D`, `'e' = 0x65`) and halt. State the total byte size.",
      keywords: ["D0 (LDBA ,i)", "F1 FC 16 (STBA charOut)", "00 (STOP)", "zz sentinel", "\"go\" = 13 bytes", "\"home\" = 25 bytes"],
      answer: "[Model Answer]\n1. Program to Output \"go\":\n- Pep/9 Assembly Language:\n```text\nLDBA  0x0067,i    ; Load ASCII 'g' (0x67) into low byte of A\nSTBA  0xFC16,d    ; Store low byte of A to charOut (0xFC16)\nLDBA  0x006F,i    ; Load ASCII 'o' (0x6F) into low byte of A\nSTBA  0xFC16,d    ; Store low byte of A to charOut (0xFC16)\nSTOP              ; Halt execution\n.END              ; Assembler directive: end of source\n```\n- Pep/9 Hexadecimal Machine Code:\n```text\nD0 00 67\nF1 FC 16\nD0 00 6F\nF1 FC 16\n00\nzz\n```\n- Memory Footprint: 4 nonunary instructions (4 * 3 = 12 bytes) + 1 unary STOP instruction (1 byte) = **13 bytes** (addresses 0x0000 to 0x000C; `zz` is only a loader sentinel, not stored as code).\n\n2. Machine Code to Output \"home\" ('h'=68, 'o'=6F, 'm'=6D, 'e'=65):\n```text\nD0 00 68  F1 FC 16\nD0 00 6F  F1 FC 16\nD0 00 6D  F1 FC 16\nD0 00 65  F1 FC 16\n00\nzz\n```\n- Memory Footprint: 8 nonunary instructions (8 * 3 = 24 bytes) + 1 unary STOP (1 byte) = **25 bytes** (addresses 0x0000 to 0x0018).\n\n【中文要点总结】\n输出任意字符串的核心模式是重复“D0 00 <ASCII>（立即加载字节）+ F1 FC 16（写入屏幕输出端口）”，末尾以 00 停机并用 zz 结束加载；“go”占 13 字节，“home”占 25 字节。",
      tip: "写 Pep/9 机器码时记得每字符需两条 3 字节指令（共 6 字节），最后加 1 字节的 `00`，汇编版最后加 `.END`，机器码版最后加 `zz`！"
    },
    {
      id: "aie-9",
      type: "计算证明",
      chapter: "Ch 7: Pep/9 Assembly",
      title: "Pep/9 Instruction Decoding, Addressing Modes (,i vs. ,d), and Hand-Tracing",
      prompt: "Given the Pep/9 register architecture (PC = 16 bits, A = 16 bits, IR = 24 bits) and initial memory values `Mem[0001] = A2`, `Mem[0002] = 11`, `Mem[0003] = 00`, `Mem[0004] = 05`:\n1) Decode every byte of the following Pep/9 machine-code sequence into its Assembly mnemonic, addressing mode, and length:\n`C1 00 01` -> `60 00 01` -> `71 00 03` -> `E1 00 05` -> `00`\n2) Hand-trace the execution step by step, showing the hexadecimal value of Accumulator A and any modified memory bytes after each instruction.",
      keywords: ["C1 = LDWA ,d", "60 = ADDA ,i", "71 = SUBA ,d", "E1 = STWA ,d", "A = A211 -> A212 -> A20D", "Mem[0005..0006] = A2 0D"],
      answer: "[Model Answer]\n1. Instruction Decoding (IS = [4-bit opcode | 1-bit r | 3-bit aaa]):\n- `C1 00 01` (`C1` = 1100 0 001): `LDWA 0x0001,d` (Load Word into A, Direct mode, 3 bytes)\n- `60 00 01` (`60` = 0110 0 000): `ADDA 0x0001,i` (Add to A, Immediate mode, 3 bytes)\n- `71 00 03` (`71` = 0111 0 001): `SUBA 0x0003,d` (Subtract from A, Direct mode, 3 bytes)\n- `E1 00 05` (`E1` = 1110 0 001): `STWA 0x0005,d` (Store Word from A, Direct mode, 3 bytes)\n- `00` (`00` = 0000 0000): `STOP` (Unary halt instruction, 1 byte)\n\n2. Step-by-Step Hand Trace:\n- Step 1 (`C1 00 01` / `LDWA 0x0001,d`): Direct mode fetches the 2-byte word at addresses 0001-0002 (`A2 11`) -> **A = 0xA211**.\n- Step 2 (`60 00 01` / `ADDA 0x0001,i`): Immediate mode adds literal `0x0001` directly to A: `0xA211 + 0x0001` -> **A = 0xA212**.\n- Step 3 (`71 00 03` / `SUBA 0x0003,d`): Direct mode fetches the 2-byte word at 0003-0004 (`00 05`) and subtracts it from A: `0xA212 - 0x0005` -> **A = 0xA20D** (since 0x12 = 18, 18 - 5 = 13 = 0x0D).\n- Step 4 (`E1 00 05` / `STWA 0x0005,d`): Direct mode writes A (`A2 0D`) to memory -> **Mem[0005] = A2, Mem[0006] = 0D**.\n- Step 5 (`00` / `STOP`): Program halts cleanly.\n\n【中文要点总结】\n尾数 0（60/70/C0/D0）是立即寻址直接用操作数本身，尾数 1（61/71/C1/D1/E1/F1）是直接寻址查内存；本例追踪轨迹为 A: A211 → A212 → A20D，最终写入 Mem[0005..0006] = A2 0D。",
      tip: "十六进制减法借位按 16 算：0x12 - 0x05 = 18 - 5 = 13 = 0x0D，绝不能按十进制算成 0x07！"
    },
    {
      id: "aie-10",
      type: "简答论述",
      chapter: "Ch 8: High-Level Languages",
      title: "Compiler vs. Interpreter, JVM Portability, Parameter Passing, and OOP Three Pillars",
      prompt: "1) Contrast a compiler with an interpreter, and explain how Java achieves cross-platform portability using Bytecode and the JVM.\n2) Name the four major programming paradigms and give one classic language example for each.\n3) Distinguish formal vs. actual parameters and value vs. reference parameters.\n4) Define the three pillars of Object-Oriented Programming: Encapsulation, Inheritance, and Polymorphism.",
      keywords: ["Compiler vs Interpreter", "Bytecode + JVM", "Imperative/Functional/Logic/OO", "Value vs Reference", "Encapsulation/Inheritance/Polymorphism"],
      answer: "[Model Answer]\n1. Compiler vs. Interpreter & Java Portability:\n- A Compiler translates the entire source program into machine code prior to execution (fast runtime, target-specific executable); an Interpreter translates and executes statements one by one (easier debugging, slower execution).\n- Java Portability: Rather than compiling to a single CPU's native machine code, the Java compiler outputs platform-independent **Bytecode** (`.class`). Any operating system/CPU running a **Java Virtual Machine (JVM)** interprets/executes that exact same Bytecode.\n\n2. Four Programming Paradigms:\n- Imperative/Procedural (e.g., C, FORTRAN, Pascal): Step-by-step statements modifying memory state.\n- Functional (e.g., Lisp, Scheme, ML): Mathematical function evaluation and recursion without mutable side effects.\n- Logic/Declarative (e.g., Prolog): Facts and logical rules queried by an inference engine.\n- Object-Oriented (e.g., Java, C++, Smalltalk): Interacting objects combining data and behavior.\n\n3. Parameter Passing:\n- Formal parameters appear in the subprogram header/definition; Actual parameters (arguments) appear in the call.\n- Value parameter passes a COPY of the value (caller's variable is protected); Reference parameter passes the MEMORY ADDRESS (changes inside the subprogram directly mutate the caller's variable).\n\n4. Three Pillars of OOP:\n- Encapsulation: Bundling data and methods inside a class while hiding internal state behind controlled interfaces.\n- Inheritance: Deriving a new subclass from an existing superclass to reuse and extend attributes/methods.\n- Polymorphism: Allowing the same method call to invoke different class-specific behaviors dynamically at runtime.\n\n【中文要点总结】\n编译先全翻后运行、解释逐句翻边执行；Java 靠“编译器→字节码→各平台 JVM”实现可移植；值传参传副本、引用传参传地址；OOP 三支柱为封装、继承、多态。",
      tip: "对比 Composite Data Types 时也可补充：Array 同质下标索引，Record 异质字段名访问。"
    },
    {
      id: "aie-11",
      type: "计算证明",
      chapter: "Ch 9: Search & Sorting",
      title: "Step-by-Step Tracing of Binary Search and Quicksort's Split Dual-Pointer Algorithm",
      prompt: "1) Trace Binary Search (`middle = floor((first + last) / 2)`) on the sorted array `data = [5, 12, 19, 27, 34, 48, 55, 63, 71]` (indices 0..8) for:\n   (a) `target = 48`\n   (b) `target = 30`\n   Show `first`, `last`, `middle`, and `data[middle]` at every iteration, and state the exact unsuccessful termination condition.\n2) Trace the textbook Quicksort `Split(first, last, splitPoint)` dual-pointer partitioning algorithm on `data = [35, 14, 58, 22, 49, 10, 41]` using `splitVal = data[0] = 35`. Show every pointer stop, swap, the final array, and `splitPoint`.",
      keywords: ["middle = floor((first+last)/2)", "first > last termination", "Split dual-pointer", "Final swap data[saveFirst] with data[last]", "[22, 14, 10, 35, 49, 58, 41], splitPoint = 3"],
      answer: "[Model Answer]\n1. Binary Search Traces on [5, 12, 19, 27, 34, 48, 55, 63, 71] (indices 0..8):\n- (a) Searching for target = 48:\n  - Iter 1: first=0, last=8 -> middle=4, data[4]=34 < 48 -> set first = 5.\n  - Iter 2: first=5, last=8 -> middle=6, data[6]=55 > 48 -> set last = 5.\n  - Iter 3: first=5, last=5 -> middle=5, data[5]=48 == 48 -> **FOUND at index 5** (3 comparisons).\n- (b) Searching for target = 30:\n  - Iter 1: first=0, last=8 -> middle=4, data[4]=34 > 30 -> set last = 3.\n  - Iter 2: first=0, last=3 -> middle=1, data[1]=12 < 30 -> set first = 2.\n  - Iter 3: first=2, last=3 -> middle=2, data[2]=19 < 30 -> set first = 3.\n  - Iter 4: first=3, last=3 -> middle=3, data[3]=27 < 30 -> set first = 4.\n  - Now `first (4) > last (3)` -> **NOT FOUND** (terminates because `first > last`).\n\n2. Quicksort Split Trace on [35, 14, 58, 22, 49, 10, 41]:\n- Initialize: `saveFirst = 0`, `splitVal = 35`, `first = 1`, `last = 6`.\n- Pass 1:\n  - Advance `first` while `data[first] <= 35`: `data[1]=14 <= 35` -> `first=2`; `data[2]=58 > 35` stops at `first = 2`.\n  - Retreat `last` while `data[last] > 35`: `data[6]=41 > 35` -> `last=5`; `data[5]=10 <= 35` stops at `last = 5`.\n  - Since `first (2) < last (5)`, swap `data[2]` (58) and `data[5]` (10): `[35, 14, 10, 22, 49, 58, 41]`, advance `first = 3, last = 4`.\n- Pass 2:\n  - Advance `first`: `data[3]=22 <= 35` -> `first=4`; `data[4]=49 > 35` stops at `first = 4`.\n  - Retreat `last`: `data[4]=49 > 35` -> `last=3`; `data[3]=22 <= 35` stops at `last = 3`.\n  - Now `first (4) > last (3)` -> exit partitioning loop.\n- Final Pivot Swap: Swap `data[saveFirst]` (`data[0]=35`) with `data[last]` (`data[3]=22`):\n  - Resulting array: **`[22, 14, 10, 35, 49, 58, 41]`**, **`splitPoint = 3`**.\n  - Verification: All elements left of index 3 (`22, 14, 10`) are <= 35, and all right (`49, 58, 41`) are > 35.\n\n【中文要点总结】\n二分查找失败终止条件是 first > last；快排 Split 严格遵循左指针找 > 基准、右指针找 <= 基准，交错后把基准与 data[last] 交换，本例最终数组 [22, 14, 10, 35, 49, 58, 41]，splitPoint = 3。",
      tip: "做完 Split 后务必检验：基准左侧全 ≤ splitVal，右侧全 > splitVal，一秒就能查出指针有没有算错！"
    },
    {
      id: "aie-12",
      type: "简答论述",
      chapter: "Ch 9: Search & Sorting",
      title: "Comparison of Four Classic Sorting Algorithms and Three Types of Abstraction",
      prompt: "1) Compare Selection Sort, Bubble Sort (with a swap flag), Insertion Sort, and Quicksort in terms of core mechanism, best/average/worst performance, and when each shines or degrades.\n2) Define and give one concrete example for each of the three types of abstraction discussed in Chapter 9: Data Abstraction, Procedural Abstraction, and Control Abstraction.",
      keywords: ["Selection Sort", "Bubble Sort + swap flag", "Insertion Sort", "Quicksort O(n log n) / O(n^2)", "Data/Procedural/Control Abstraction"],
      answer: "[Model Answer]\n1. Sorting Algorithms Comparison:\n- Selection Sort: Repeatedly finds the minimum element in the unsorted subarray and swaps it to the front. Always performs O(n^2) comparisons (best, average, and worst), even on already-sorted input.\n- Bubble Sort (with boolean `swap` flag): Repeatedly swaps adjacent out-of-order pairs. Average/worst O(n^2), but with a `swap` flag it stops early after 1 pass (O(n)) if the array is already sorted.\n- Insertion Sort: Takes each unsorted element and inserts it into its proper slot within the sorted prefix by shifting larger elements right. Average/worst O(n^2), but very fast (O(n) best case) on nearly sorted or small arrays.\n- Quicksort: Recursive divide-and-conquer using `Split` around a pivot. Average O(n log n) (fast in practice), but degrades to O(n^2) worst case if pivot choices consistently yield unbalanced splits (e.g., first element on an already-sorted array).\n\n2. Three Kinds of Abstraction:\n- Data Abstraction: Separation of the logical view of data from its physical storage implementation (Example: using a Stack's `push`/`pop` ADT without knowing whether it is implemented via an array or linked list).\n- Procedural Abstraction: Separation of the logical view of an action from its code implementation (Example: calling `sort(list)` without inspecting how the sorting body is written).\n- Control Abstraction: Separation of the logical view of a control structure from its machine-level implementation (Example: writing a `while` loop without writing explicit assembly jump/branch instructions).\n\n【中文要点总结】\n选择排序恒定 O(n²)；冒泡加 swap 标志可对有序数组 O(n) 提前终止；插入排序适合小规模或近乎有序数据；快排平均 O(n log n) 但最坏退化至 O(n²)。三类抽象分别对应数据（ADT）、过程（函数调用）与控制（循环/分支语句）。",
      tip: "答排序对比题时，一定要专门对比“已完全有序数组”下四者表现（冒泡加标志/插入 O(n)，选择/朴素首元快排 O(n²)）。"
    },
    {
      id: "aie-13",
      type: "简答论述",
      chapter: "Ch 15: Computer Networks",
      title: "OSI 7-Layer Model, TCP vs. UDP, Standard Ports, IPv4/IPv6, DNS, and Cloud Models",
      prompt: "1) List all seven layers of the OSI Reference Model from Layer 1 (bottom) to Layer 7 (top) with a brief function for each.\n2) Contrast TCP and UDP, explain how Packet Switching and Routers deliver messages, and state the standard port numbers for FTP, Telnet, SMTP, DNS, HTTP, and POP3.\n3) Compare IPv4 and IPv6 bit widths, explain DNS (including TLD and Domain Squatting), and briefly define the four cloud computing deployment models.",
      keywords: ["OSI 7 Layers (P-D-N-T-S-P-A)", "TCP vs UDP", "Ports 21/23/25/53/80/110", "IPv4 (32b) vs IPv6 (128b)", "DNS/TLD/Squatting", "Public/Private/Community/Hybrid Cloud"],
      answer: "[Model Answer]\n1. OSI 7-Layer Reference Model (Layer 1 -> Layer 7):\n- 1. Physical: Raw bit transmission over physical media (cables, voltages, radio waves).\n- 2. Data Link: Framing, MAC addressing, and error detection across a single physical link (e.g., Ethernet).\n- 3. Network: Logical addressing (IP) and routing packets across interconnected networks.\n- 4. Transport: End-to-end delivery, segmentation, ports, and reliability (TCP / UDP).\n- 5. Session: Establishing, managing, and terminating communication sessions.\n- 6. Presentation: Data format translation, encryption/decryption, and compression.\n- 7. Application: User-facing network protocols (HTTP, SMTP, FTP, DNS).\n\n2. TCP vs. UDP, Packet Switching & Standard Ports:\n- Packet Switching breaks messages into independent packets routed dynamically by Routers (potentially over different paths) and reassembled at the destination.\n- TCP is connection-oriented and reliable (sequencing, acknowledgments, retransmission); UDP is connectionless with minimal overhead, trading reliability for low latency (streaming, DNS, gaming).\n- Standard Ports: FTP = 21, Telnet = 23, SMTP = 25, DNS = 53, HTTP = 80, POP3 = 110.\n\n3. IPv4 vs. IPv6, DNS & Four Cloud Models:\n- IPv4 uses 32-bit addresses (~4.3 billion, exhausted); IPv6 uses 128-bit addresses (2^128, virtually inexhaustible).\n- DNS translates human-readable hostnames to numeric IP addresses; TLD (Top-Level Domain) is the rightmost suffix (`.com`, `.edu`, `.org`); Domain Squatting is registering domain names solely to resell them at inflated prices.\n- Four Cloud Models: Public (shared public access), Private (exclusive to one organization), Community (shared by organizations with common goals/compliance), Hybrid (combines public and private clouds).\n\n【中文要点总结】\nOSI 七层自下而上 P-D-N-T-S-P-A；TCP 可靠重传、UDP 轻量高速；端口 21/23/25/53/80/110；IPv4 32 位 vs IPv6 128 位；云计算四类为公有、私有、社区与混合云。",
      tip: "写 OSI 七层务必标明数字 1 到 7 且注明 Bottom → Top，避免阅卷误判顺序颠倒。"
    },
    {
      id: "aie-14",
      type: "简答论述",
      chapter: "Ch 16: World Wide Web",
      title: "The Web vs. Internet, Cookies, Java Applet vs. JSP, and HTML vs. XML (DTD & XSL)",
      prompt: "1) Explain the distinction between the Internet and the World Wide Web.\n2) What is a Web Cookie? List its three primary uses and explain why cookies are NOT considered dangerous executable software.\n3) Contrast Java Applets and JSP (Java Server Pages) in terms of where code executes.\n4) Compare HTML and XML (explaining why XML is a metalanguage), and explain the roles of DTD (including `*`, `+`, `#PCDATA`) and XSL.",
      keywords: ["Internet vs WWW", "Cookie 3 uses & NOT dangerous", "Java Applet (client) vs JSP (server)", "XML metalanguage", "DTD (*, +, #PCDATA) & XSL"],
      answer: "[Model Answer]\n1. Internet vs. World Wide Web:\n- The Internet is the global physical network infrastructure of interconnected computers, cables, routers, and TCP/IP protocols.\n- The World Wide Web (WWW) is an information infrastructure of hyperlinked documents and resources accessed via HTTP/browsers that runs ON TOP OF the Internet (other Internet services like email and FTP are not part of the Web).\n\n2. Web Cookies:\n- A cookie is a small plain-text file stored on a user's computer by a web server.\n- Three Primary Uses: (a) Recognizing repeat visits to a site; (b) Storing user preferences or login session tokens; (c) Maintaining items in an online shopping cart.\n- Why NOT Dangerous: A cookie is NOT an executable program—it cannot run code, cannot transmit viruses, and cannot read arbitrary files on your hard drive (concerns around cookies relate to user privacy/tracking, not malware execution).\n\n3. Java Applet vs. JSP:\n- Java Applet: Embedded in HTML, downloaded over the Web, and executed on the **client's machine** (browser).\n- JSP (Java Server Pages): Contains server-side scriptlets executed on the **web server**, which dynamically generates standard HTML sent back to the client browser.\n\n4. HTML vs. XML, DTD, and XSL:\n- HTML uses a fixed, predefined set of tags (including HTML5 semantic tags like `<header>`, `<nav>`, `<section>`, `<article>`, `<aside>`, `<figure>`, `<footer>`) primarily for page structure and display.\n- XML allows users to define custom tags describing the **meaning and structure of data** (not display); because XML is used to define other specialized markup languages, it is a **metalanguage**.\n- DTD (Document Type Definition) defines the legal grammar of an XML document (`*` = zero or more, `+` = one or more, `#PCDATA` = parsed character text data).\n- XSL (Extensible Stylesheet Language) defines rules to transform XML documents into displayable formats such as HTML or PDF.\n\n【中文要点总结】\nInternet 是物理网络基础设施，Web 是其上的超文本信息系统；Cookie 是纯文本文件不可执行、不传播病毒，用于识别回访/偏好/购物车；Applet 客户端运行、JSP 服务端运行；XML 是描述数据语义的元语言，DTD 定语法、XSL 做转换显示。",
      tip: "第 16 章压轴高频辨析：Cookie 不是可执行程序、Applet 在客户端而 JSP 在服务端、XML 是元语言本身不管显示样式。"
    },
    {
      id: "aie-15",
      type: "简答论述",
      chapter: "Ch 13: Artificial Intelligence",
      title: "The Turing Test (Weak vs. Strong Equivalence), Semantic Networks vs. Search Trees, and Expert Systems",
      prompt: "1) Describe the experimental setup of Alan Turing's 1950 Turing Test and state the significance of the Loebner Prize (1991). Distinguish Weak Equivalence from Strong Equivalence, and explain which one passing the Turing Test demonstrates.\n2) Explain how a Semantic Network represents knowledge (including `IS-A` and `INSTANCE-OF` arrows) and classify easy, harder, and impossible queries. Then explain how an AI Search Tree models adversarial games and contrast Depth-First Search (DFS) with Breadth-First Search (BFS).\n3) Explain the two core components of a rule-based Expert System (Knowledge Base and Inference Engine), why the inference engine executes in a non-linear loop while querying the user, and what it means for an expert system to degrade gracefully.",
      keywords: ["Turing Test (1950) & Loebner Prize", "Weak vs Strong Equivalence", "Semantic Networks (IS-A / INSTANCE-OF)", "Search Trees (DFS vs BFS)", "Expert System (Knowledge Base / Inference Engine / Graceful Degradation)"],
      answer: "[Model Answer]\n1. The Turing Test, Loebner Prize & Equivalence:\n- Turing Test (1950): A human interrogator conducts a text-only conversation simultaneously with a hidden human and a hidden computer. If the interrogator cannot reliably identify which participant is the machine, the computer passes the test.\n- Loebner Prize (1991): Established as the first formal, recurring public instantiation of the Turing Test competition.\n- Weak vs. Strong Equivalence: Weak equivalence means two systems produce the same external results; strong equivalence means they produce the same results using the same internal mental/computational processes. Passing the Turing Test proves **weak equivalence only**, because observing text output alone cannot prove the machine thinks the same way a human brain does.\n\n2. Semantic Networks vs. Search Trees (DFS & BFS):\n- Semantic Network: A directed graph whose nodes represent objects/concepts and whose labeled directed edges represent relationships (e.g., `IS-A` for class/subclass hierarchy, `INSTANCE-OF` for a specific individual, `lives-in`, `has-a`).\n  - Easy queries follow a single direct link or direct inheritance; harder queries require traversing multiple links or comparing across nodes; impossible queries ask for facts/relationships that were never encoded in the graph.\n- Search Tree: A general tree (not limited to binary) representing possible board states and legal moves in adversarial games (e.g., chess), where alternating levels represent alternating turns of opposing players.\n  - Depth-First Search (DFS): Follows one path as deeply down a branch as possible before backtracking to explore sibling paths.\n  - Breadth-First Search (BFS): Examines all nodes at the current depth level before descending to the next level.\n\n3. Expert Systems:\n- Architecture: A **Knowledge Base** stores domain facts and `if-then` production rules; an **Inference Engine** matches rules against known facts to deduce conclusions.\n- Non-Linear Looping & Querying: The inference engine does not merely evaluate rules once from top to bottom; it iterates non-linearly as newly inferred facts trigger additional rules, and it prompts the user for missing observations whenever needed.\n- Graceful Degradation: Focused on a narrow domain, an expert system is fast and consistent; when faced with incomplete, uncertain, or boundary-case inputs, it **degrades gracefully** by still offering partial reasoning or best-effort advice instead of crashing or failing completely.\n\n【中文要点总结】\n图灵测试（1950）仅证明外部行为一致的弱等价（Weak Equivalence），而非内部机理一致的强等价；语义网络用节点与带标有向边表示关系，未建模的关系构成不可回答查询；博弈搜索树以交替层表示双方轮流走步，DFS 深入回溯、BFS 逐层展开；专家系统由知识库（if-then 规则）与推理引擎（非线性循环并交互提问）组成，具备优雅降级特性。",
      tip: "答第 13 章论述题时务必点明三个高频采分关键词：Weak Equivalence ONLY、Impossible Query、Degrades Gracefully。"
    },
    {
      id: "aie-16",
      type: "计算证明",
      chapter: "Ch 13: Artificial Intelligence",
      title: "Artificial Neural Network Effective-Weight Calculation, Three Types of NLP Ambiguity, and Robotics Architectures",
      prompt: "1) Briefly explain how a biological neuron transmits signals using dendrites, an axon, and a synapse (with excitatory and inhibitory inputs). Then consider an artificial neuron with four inputs (`v1 = 1, w1 = 0.7`, `v2 = 1, w2 = -0.3`, `v3 = 0, w3 = 0.9`, `v4 = 1, w4 = 0.4`) and a firing threshold `T = 0.75`. Calculate its effective weight `E = sum(v_i * w_i)`, determine whether it fires (`output = 1` or `0`), and explain how ANN training works and why individual weights have no inherent symbolic meaning.\n2) Name the three sub-areas of Natural Language Processing (NLP), explain why continuous speech and homophones (such as `\"ice cream\"` vs. `\"I scream\"`) make voice recognition difficult, and define each of the three types of ambiguity (Lexical, Syntactic, Referential) with a clear example.\n3) Distinguish Fixed robots from Mobile robots, explain the primary flaw of the Sense-Plan-Act (SPA) paradigm, and explain how the Subsumption Architecture solves it.",
      keywords: ["Dendrites/Axon/Synapse", "Effective Weight E = 0.80 >= 0.75 (Fires = 1)", "ANN training & distributed weights", "Lexical/Syntactic/Referential Ambiguity", "Sense-Plan-Act (SPA) vs Subsumption Architecture"],
      answer: "[Model Answer]\n1. Biological vs. Artificial Neural Networks & Effective Weight Calculation:\n- Biological Neuron: **Dendrites** receive incoming electrochemical signals (which either **excite** or **inhibit** firing), the cell body integrates them, the **axon** carries the outgoing impulse, and the **synapse** is the junction across which signals pass to adjacent neurons.\n- Artificial Neuron Calculation:\n  - `v1 * w1 = 1 * 0.7 = 0.70`\n  - `v2 * w2 = 1 * (-0.3) = -0.30` (inhibitory weight)\n  - `v3 * w3 = 0 * 0.9 = 0.00` (inactive input contributes zero!)\n  - `v4 * w4 = 1 * 0.4 = 0.40`\n  - Effective Weight `E = 0.70 - 0.30 + 0.00 + 0.40 = 0.80`.\n  - Firing Decision: Because `E = 0.80 >= T = 0.75`, the artificial neuron **FIRES (`output = 1`)**.\n- Training & Meaning of Weights: Training repeatedly feeds labeled examples into the ANN and iteratively adjusts numeric weights and thresholds until outputs match target answers. Knowledge is distributed across the entire network—no single numeric weight carries an inherent human-readable symbolic meaning.\n\n2. Natural Language Processing (NLP) & Three Ambiguities:\n- Three Sub-Areas: (a) **Voice Recognition** (spoken audio -> text); (b) **Natural Language Comprehension** (interpreting semantic meaning); (c) **Voice Synthesis** (text -> spoken audio).\n- Speech Recognition Challenges: Even with a speaker's **voiceprint**, natural **continuous speech** blends words without crisp pauses, and **homophones** like `\"ice cream\"` vs. `\"I scream\"` share virtually identical acoustic patterns, requiring context to segment accurately.\n- Three Types of Ambiguity:\n  - **Lexical Ambiguity**: One word has multiple distinct meanings (e.g., `\"The fisherman sat by the bank\"` — river edge vs. financial bank).\n  - **Syntactic Ambiguity**: One sentence can be parsed into multiple valid grammatical trees (e.g., `\"I saw the man with the telescope\"` — using a telescope vs. the man holding one).\n  - **Referential Ambiguity**: A pronoun can refer to more than one antecedent (e.g., `\"The boy told his father about the theft. He was very upset.\"` — `\"He\"` could be the boy or his father).\n\n3. Robotics Paradigms:\n- Fixed vs. Mobile Robots: **Fixed robots** stay bolted in a controlled setting (e.g., factory assembly arm) performing repetitive tasks; **Mobile robots** navigate dynamic environments and must continually react to obstacles and changing surroundings.\n- Sense-Plan-Act (SPA) Flaw: SPA attempts to build and update a complete, overly general internal world model before choosing each action—making the sense-plan cycle far too slow and brittle for real-time dynamic environments.\n- Subsumption Architecture: Organizes simple reactive behaviors into parallel layers (e.g., avoid obstacles, wander, explore) wired directly from sensors to actuators; higher-level behaviors can subsume (override) lower-level ones without waiting for a slow central world model.\n\n【中文要点总结】\n生物神经元由树突接收、轴突传出、突触传递；本例人工神经元有效权重 E = 0.70 - 0.30 + 0 + 0.40 = 0.80 ≥ 0.75，故激发输出 1（注意 v3=0 贡献为 0），且单个权重无固有符号语义；NLP 三大歧义分别为词汇（一词多义）、句法（结构多解）与指代（代词不明）；机器人 Subsumption 架构以分层反应式行为取代迟缓的 SPA 通用世界模型。",
      tip: "计算人工神经元有效权重时一定要先检查每个输入 v_i 是 0 还是 1（v_i=0 的权重直接乘 0 忽略），再与阈值严格比较 >=！"
    },
    {
      id: "aie-17",
      type: "简答论述",
      chapter: "Ch 1: The Big Picture",
      title: "Applying the Six-Layer Onion Model, Abstraction, and Miller's Law to a Real-World Computing Scenario",
      prompt: "Based on Chapter 1 (The Big Picture), answer the following applied questions:\n1) Trace a concrete end-user action — submitting an online flight check-in from a laptop browser — across all six layers of a computing system's Onion Model from innermost to outermost, explaining what each layer handles.\n2) Define abstraction and Miller's Law, and explain why layered abstraction is essential for both end-users and software engineers managing billion-transistor systems.\n3) Provide an original real-world non-computing example of abstraction and explain what details it hides versus what interface it exposes.",
      keywords: ["Six-Layer Onion Model", "Information/Hardware/Programming/OS/Applications/Communication", "Abstraction", "Miller's Law (7 +/- 2 chunks)", "Original real-world abstraction example"],
      answer: "[Model Answer]\n1. Tracing Online Flight Check-In Through the Six-Layer Onion Model (Innermost -> Outermost):\n- Layer 1 — Information Layer: Encodes the passenger's name, booking code, seat number, and boarding pass barcode into binary digits (bits and bytes).\n- Layer 2 — Hardware Layer: Logic gates, CPU registers, RAM, keyboard, display, and Wi-Fi network adapter execute low-level electrical switching and store/move binary signals.\n- Layer 3 — Programming Layer: Machine instructions and high-level software libraries perform form validation, TLS encryption, and HTTP request formatting.\n- Layer 4 — Operating Systems Layer: Schedules CPU time for the browser, manages RAM allocation, handles keyboard/display drivers, and coordinates network socket access.\n- Layer 5 — Applications Layer: The web browser and airline check-in web application present an interactive seat map and issue the digital boarding pass to solve the user's domain task.\n- Layer 6 — Communication Layer: Transmits packets across Wi-Fi, routers, and the Internet (TCP/IP and HTTP) between the laptop and the airline's remote server.\n\n2. Abstraction & Miller's Law:\n- Abstraction is a mental model that removes complex underlying details, leaving only the information relevant to the current task or goal. Importantly, abstraction hides complexity rather than removing capability.\n- Miller's Law (George Miller, 1956) observes that human short-term memory can actively hold only about 7 (+/- 2) chunks of information at one time.\n- Without layered abstraction, a programmer writing a web app would simultaneously have to manage raw transistor voltages, memory addresses, disk sectors, and radio modulation—instantly overwhelming human cognitive limits. By isolating each layer behind clean interfaces, engineers focus on just a few concepts at their working layer.\n\n3. Original Real-World Non-Computing Example of Abstraction:\n- Example: Driving an automatic-transmission car (or navigating a city with a stylized subway transit map).\n- Exposed Interface: The driver interacts with only a handful of high-level controls—steering wheel, accelerator, brake pedal, gear selector, and dashboard gauges (well within Miller's ~7-chunk cognitive limit).\n- Hidden Details: Fuel-injection timing, spark-plug combustion sequences, hydraulic brake-pressure distribution, and transmission gear ratios are all concealed beneath the hood. Removing these details from the driver's mental model makes safe driving possible, while mechanics can drop down to a deeper layer when repairs are needed.\n\n【中文要点总结】\n结合“网上值机”场景自内向外贯通六层洋葱模型（信息层→硬件层→程序设计层→操作系统层→应用层→通信层）；抽象通过隐藏底层实现细节而非删除功能，帮人类在米勒定律（短期记忆约 7±2 个信息块）的认知上限内驾驭亿级晶体管系统；现实类比（如驾驶自动挡汽车或看地铁线路图）清晰体现“暴露极简接口、隐藏复杂机理”。",
      tip: "结合真实场景作答时，六层务必严格按由内到外（Information → Communication）逐层落到具体动作，并用汽车驾驶或地铁图等原创生活实例点透 Abstraction 与 Miller's Law（7±2 chunks）的因果联系。"
    },
    {
      id: "aie-18",
      type: "计算证明",
      chapter: "Ch 3: Data Representation",
      title: "Eight-Bit Two's Complement Overflow, Binary Fraction Conversion (0.26), and Huffman vs. RLE Compression",
      prompt: "Show complete step-by-step work for each of the following problems from Chapter 3:\n1) In 8-bit Two's Complement representation (range -128 to +127), convert -85 and -60 to 8-bit binary. Compute (-85) + (-60) and (-85) + (+60) in binary, and explain why the first triggers overflow whereas adding opposite-signed integers can never overflow.\n2) Convert the decimal fraction 0.26_10 into binary up to 8 fractional bits using repeated multiplication by 2, and explain why 0.26 cannot be represented exactly in finite binary.\n3) Given the Huffman code table `E = 0`, `T = 10`, `A = 110`, `S = 111`, verify the Prefix Property, encode and uniquely decode `\"STATE\"`, compute its compression ratio relative to 8-bit ASCII, and contrast this with RLE (`*<char><count>` for runs >= 4) on both `\"STATE\"` and `\"WWWWWWWWWWWWBBBBBBBB\"`.",
      keywords: ["Two's Complement overflow", "(-85)+(-60) -> 01101111_2 overflow", "0.26_10 ~= 0.01000010_2", "Huffman Prefix Property", "RLE compression ratio"],
      answer: "[Model Answer]\n1. 8-Bit Two's Complement Conversions & Overflow Analysis:\n- Convert -85: +85 = 64 + 16 + 4 + 1 = `01010101_2` -> invert `10101010_2` -> add 1 = **`10101011_2`** (Check: 256 - 85 = 171 = 128+32+8+2+1).\n- Convert -60: +60 = 32 + 16 + 8 + 4 = `00111100_2` -> invert `11000011_2` -> add 1 = **`11000100_2`** (Check: 256 - 60 = 196 = 128+64+4).\n- Case A: `(-85) + (-60)`:\n  `  10101011` (-85)\n  `+ 11000100` (-60)\n  `------------`\n  `(1)01101111` (discard carry-out -> `01101111_2` = +111).\n  - Overflow Analysis: Both operands are negative (MSB = 1), yet the 8-bit sum has MSB = 0 (+111) because the true result -145 falls below the 8-bit lower bound -128 -> **Negative Overflow** (equivalently, carry into MSB = 0 differs from carry out of MSB = 1).\n- Case B: `(-85) + (+60)`:\n  `  10101011` (-85)\n  `+ 00111100` (+60)\n  `------------`\n  `  11100111` (invert `00011000` + 1 = `00011001_2` = 25 -> **-25**, exact!).\n  - Opposite-Sign Rule: Adding a negative number and a positive number always produces a sum strictly between the two operands, so it can NEVER exceed [-128, +127] and NEVER overflows.\n\n2. Decimal Fraction `0.26_10` to Binary (Repeated Multiplication by 2):\n- `0.26 * 2 = 0.52` -> bit `0` (2^-1)\n- `0.52 * 2 = 1.04` -> bit `1` (2^-2), remainder `0.04`\n- `0.04 * 2 = 0.08` -> bit `0` (2^-3)\n- `0.08 * 2 = 0.16` -> bit `0` (2^-4)\n- `0.16 * 2 = 0.32` -> bit `0` (2^-5)\n- `0.32 * 2 = 0.64` -> bit `0` (2^-6)\n- `0.64 * 2 = 1.28` -> bit `1` (2^-7), remainder `0.28`\n- `0.28 * 2 = 0.56` -> bit `0` (2^-8)  [next step: `0.56 * 2 = 1.12` -> bit `1`]\n- Reading integer parts top-to-bottom (8 fractional bits truncated): **`0.01000010_2`** (= 0.25 + 0.0078125 = 0.2578125; rounded to 8 bits: `0.01000011_2` = 0.26171875).\n- Why Non-Terminating: In lowest terms `0.26 = 13/50 = 13 / (2 * 5^2)`. Because the denominator contains prime factor 5 (not solely powers of 2), its base-2 expansion repeats infinitely and incurs small floating-point rounding error.\n\n3. Huffman Prefix Property vs. RLE Compression Ratio:\n- Prefix Property Check: `{E: 0, T: 10, A: 110, S: 111}`. No codeword is a prefix of any other codeword (every code ends with `0` except `111`, which is max length 3), so a continuous bit stream decodes unambiguously left-to-right without delimiters.\n- Encoding `\"STATE\"`: `111` (S) + `10` (T) + `110` (A) + `10` (T) + `0` (E) = **`11110110100`** (11 bits).\n  - Decoding `11110110100`: `111`->S | `10`->T | `110`->A | `10`->T | `0`->E = `\"STATE\"`.\n  - Compression Ratio vs. 8-bit ASCII (5 * 8 = 40 bits): `11 / 40 = 0.275` (high lossless savings).\n- RLE Comparison (`*<char><count>` for runs >= 4):\n  - On `\"STATE\"` (5 chars): No run reaches length 4 -> unchanged `\"STATE\"`, Compression Ratio = `5 / 5 = 1.00` (zero savings; naive RLE encoding every single char as `S1T1A1T1E1` would even expand it to 10 chars, ratio `2.00`).\n  - On `\"WWWWWWWWWWWWBBBBBBBB\"` (12 W's + 8 B's = 20 chars): RLE outputs `*W12*B8` (7 chars) -> Compression Ratio = `7 / 20 = 0.35`.\n  - Takeaway: Huffman exploits symbol frequency skew across arbitrary text via prefix-free variable-length codes, whereas RLE requires long consecutive runs of identical symbols.\n\n【中文要点总结】\n8 位补码下 -85 = 10101011_2、-60 = 11000100_2，二者相加得 01101111_2（+111）因低于 -128 下界触发负溢出，而异号相加永不溢出；0.26 乘 2 取整前 8 位为 0.01000010_2（分母含因子 5 故二进制无限循环）；Huffman 凭借前缀性质无歧义译码，对 STATE 压缩比达 11/40 = 0.275，而 RLE 对普通英文无压缩收益（1.00），仅在长游程串（如 12W8B → *W12*B8，比值 0.35）表现优异。",
      tip: "十进制小数转二进制牢记“乘 2 取整、顺序（从上到下）排列”，与整数“除 2 取余、逆序排列”正好相反！"
    },
    {
      id: "aie-19",
      type: "简答论述",
      chapter: "Ch 5: Computing Components",
      title: "Memory Hierarchy, Cache Locality Principles, Hard Disk Access Time Calculation, and Parallel Architectures",
      prompt: "Answer the following questions on computer architecture and performance from Chapter 5:\n1) Describe the levels of the computer Memory Hierarchy from fastest/smallest to slowest/largest, explaining the fundamental trade-off among speed, capacity, and cost per bit.\n2) Explain how Cache memory bridges the CPU-RAM speed gap by exploiting Temporal Locality and Spatial Locality, illustrating each with a concrete programming example.\n3) A 7,200 RPM magnetic hard disk has an average seek time of 6.5 ms. Derive its average rotational latency and total average Access Time (`Seek Time + Latency`), and explain why SSDs eliminate both mechanical delays.\n4) Contrast three parallel computing techniques: Instruction Pipelining, SIMD (Synchronous Processing), and MIMD.",
      keywords: ["Memory Hierarchy", "Temporal vs. Spatial Locality", "Access Time = Seek + Latency (10.67 ms)", "SSD vs. HDD", "Pipelining / SIMD / MIMD"],
      answer: "[Model Answer]\n1. Memory Hierarchy & Fundamental Trade-Off:\n- Hierarchy (Fastest, Smallest, Most Expensive per bit -> Slowest, Largest, Cheapest per bit):\n  1) **CPU Registers** (inside ALU/CU, nanosecond/sub-nanosecond access, bytes).\n  2) **Cache Memory (L1 / L2 / L3 SRAM)** (very fast, KB to tens of MB, high cost).\n  3) **Main Memory (DRAM / RAM)** (moderate speed, GB range, volatile).\n  4) **Secondary Storage (SSD / Magnetic HDD / Optical / Tape)** (slowest, TB range, non-volatile, lowest cost per bit).\n- Design Goal: Give programs the illusion of a memory system that is nearly as fast as cache while nearly as large and inexpensive as secondary storage.\n\n2. Cache Memory: Temporal vs. Spatial Locality:\n- **Temporal Locality (Time)**: Data or instructions accessed recently are very likely to be accessed again soon. Example: A loop counter `i` or accumulator `sum` updated on every iteration of a `for` loop stays hot in L1 cache.\n- **Spatial Locality (Space)**: Memory locations physically adjacent to a recently accessed address are very likely to be accessed soon. Example: Sequentially scanning array elements `a[0], a[1], a[2], ...` or fetching consecutive instructions benefits when cache loads an entire contiguous cache block (line) at once.\n\n3. Magnetic Hard Disk Access Time Calculation (7,200 RPM, Seek Time = 6.5 ms):\n- Time for one full platter revolution = `60,000 ms / 7,200 rev = 8.33 ms/rev`.\n- **Average Rotational Latency** = time for half a revolution = `8.33 ms / 2 = 4.17 ms`.\n- **Average Access Time** = `Seek Time + Average Latency = 6.5 ms + 4.17 ms = 10.67 ms`.\n- Why SSDs Are Faster: Solid-State Drives store bits electronically in flash memory chips with zero spinning platters or moving read/write arms, completely eliminating mechanical seek time and rotational latency.\n\n4. Parallel Computing Architectures:\n- **Pipelining**: Overlaps distinct stages of the Fetch-Execute cycle (Fetch, Decode, Get Data, Execute) across consecutive instructions like a factory assembly line, increasing instruction throughput without duplicating full cores.\n- **SIMD (Single Instruction, Multiple Data / Synchronous Processing)**: Multiple processing units execute the exact same instruction simultaneously on different data elements in lockstep—ideal for image pixel filtering, matrix/vector math, and GPU workloads.\n- **MIMD (Multiple Instruction, Multiple Data)**: Multiple independent processors/cores execute different instruction streams on separate data streams simultaneously (either via shared memory in multicore CPUs or distributed memory in server clusters), enabling general-purpose multitasking and parallel applications.\n\n【中文要点总结】\n存储金字塔自顶向下为“寄存器→多级缓存 Cache→主存 RAM→辅存 SSD/HDD”，在速度、容量与单位成本间权衡；Cache 依赖时间局部性（循环变量复用）与空间局部性（数组顺序遍历）；7200 RPM 硬盘平均旋转延迟为半圈约 4.17 ms，加 6.5 ms 寻道得 Access Time = 10.67 ms，而 SSD 无机械部件彻底消除寻道与旋转延迟；并行技术分流水线重叠（Pipelining）、同指多数据（SIMD）与多指多数据（MIMD）。",
      tip: "计算磁盘平均旋转延迟公式必背：1 圈时间 = 60,000 ms / RPM，平均旋转延迟 = 半圈时间（30,000 / RPM），最后加 Seek Time 即得 Access Time！"
    },
    {
      id: "aie-20",
      type: "简答论述",
      chapter: "Ch 15: Computer Networks",
      title: "Packet Switching, IPv4 vs. IPv6, DNS & Firewall Defense, Cloud Computing Models, and Blockchain Properties",
      prompt: "Answer the following networking, cloud, and distributed-ledger questions from Chapter 15:\n1) Explain how Packet Switching transmits a message across the Internet, why packets from the same message may take different routes, and how reliability is restored at the receiver.\n2) Compare IPv4 and IPv6 in bit width, textual format, and address capacity. Then explain how DNS resolves a hostname (including the role of Top-Level Domains) and how a Firewall protects a local network.\n3) Define all four Cloud Computing deployment models (Public, Private, Community, Hybrid) with a suitable real-world use case for each.\n4) State and explain the two defining properties of a Blockchain ledger.",
      keywords: ["Packet Switching & Routers", "IPv4 (32-bit) vs. IPv6 (128-bit)", "DNS / TLD & Firewall", "Public/Private/Community/Hybrid Cloud", "Blockchain decentralization & immutability"],
      answer: "[Model Answer]\n1. Packet Switching:\n- Mechanism: Instead of reserving one dedicated end-to-end physical line (circuit switching), Packet Switching divides a message into fixed-size or bounded **packets**, each tagged with source/destination IP addresses and sequence numbers.\n- Dynamic Routing: **Routers** forward each packet independently based on current network congestion and link health, so packets from the same message may travel along completely different paths and arrive out of order.\n- Reassembly & Reliability: At the destination, the Transport Layer protocol (**TCP**) uses sequence numbers to reorder packets into the original message and requests retransmission of any dropped or corrupted packets.\n\n2. IPv4 vs. IPv6, DNS, and Firewall:\n- **IPv4 vs. IPv6**: IPv4 uses **32-bit** addresses written as four dot-separated decimal octets (0-255, e.g., `192.168.1.1`), supporting ~4.3 billion addresses (now exhausted). IPv6 uses **128-bit** addresses written as eight colon-separated hexadecimal groups (e.g., `2001:0db8::1`), providing `2^128` (~3.4 * 10^38) addresses to support IoT and future global growth.\n- **DNS (Domain Name System)**: A hierarchical distributed directory that translates human-friendly hostnames (e.g., `www.example.edu`) into numeric IP addresses. The rightmost label is the **Top-Level Domain (TLD)** (such as `.com`, `.edu`, `.org`, `.cn`) used to delegate authority down to domain-specific name servers.\n- **Firewall**: A hardware and/or software security barrier placed between an internal LAN and the untrusted Internet that inspects and filters incoming and outgoing network traffic according to predefined access-control rules (blocking unauthorized ports, IPs, or malicious payloads).\n\n3. Four Cloud Computing Deployment Models:\n- **Public Cloud**: Computing infrastructure owned by a third-party provider and shared over the Internet by general customers (e.g., a startup hosting its web app on pay-as-you-go cloud servers).\n- **Private Cloud**: Dedicated cloud infrastructure operated exclusively for a single organization to meet strict security or regulatory control (e.g., a bank running core transaction systems on isolated infrastructure).\n- **Community Cloud**: Shared cloud infrastructure jointly used by several organizations with common missions, policies, or compliance standards (e.g., regional hospitals sharing a compliant medical research cloud).\n- **Hybrid Cloud**: Combines Private and Public clouds bound by standardized technology, allowing organizations to keep sensitive data on-premises/private while bursting peak workloads to the public cloud (e.g., an e-commerce firm scaling checkout servers during holiday sales).\n\n4. Blockchain's Two Defining Properties:\n- **Decentralized Distributed Ledger**: Instead of relying on a single central authority, an identical synchronized copy of transaction records is maintained across a peer-to-peer network of independent nodes via consensus mechanisms.\n- **Cryptographic Immutability (Tamper-Resistance)**: Transactions are grouped into blocks, and each new block embeds the cryptographic hash of the preceding block. Altering any historical transaction changes that block's hash and breaks every subsequent link in the chain, making unauthorized tampering immediately detectable.\n\n【中文要点总结】\n分组交换将报文切包由路由器动态选路、终点按序列号重组并由 TCP 重传纠错；IPv4 为 32 位点分十进制，IPv6 为 128 位冒号十六进制；DNS 依托顶级域名（TLD）分层将域名解析为 IP，防火墙按安全策略过滤进出流量；云计算四模型为公有/私有/社区/混合云；区块链两大核心特征是“去中心化分布式账本”与“密码学哈希串联防篡改（不可变性）”。",
      tip: "作答 Blockchain 两大特征时，务必同时写清 Decentralization（去中心化多节点共识账本）与 Immutability（每个区块包含上一区块的 cryptographic hash，一处篡改全链暴露）。"
    }
  ]
};
