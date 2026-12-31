<div align="center">

<img src="./docs/banner.svg" alt="Finals Hub · 大学期末全科冲刺工作台" width="100%" />

<br />

<h3>🎓 开箱即用的纯静态大学期末全科冲刺工作台 + 7 科完整复习资料库</h3>
<p><b>零依赖 · 免注册 · 手机电脑即点即刷 · 离线可用 · 附全套各科精讲文档与教材题源说明</b></p>

<p>
  <a href="https://finals-hub-2026.pages.dev/">
    <img src="https://img.shields.io/badge/🚀_立即在线使用-Cloudflare_Pages_主站-2b548a?style=for-the-badge" alt="在线使用主站" />
  </a>
  <a href="https://hhhp25534-wq.github.io/finals-hub/">
    <img src="https://img.shields.io/badge/🌐_备用镜像站-GitHub_Pages-1f6f54?style=for-the-badge" alt="GitHub Pages 镜像" />
  </a>
</p>

<p>
  <img src="https://img.shields.io/badge/版本-v6.0-38bdf8?style=flat-square" alt="v6.0" />
  <img src="https://img.shields.io/badge/核心课程-7_门_+_AI万能加课-6366f1?style=flat-square" alt="7 门核心课 + AI 万能加课" />
  <img src="https://img.shields.io/badge/校验客观题-985_道_(含多选)-15803d?style=flat-square" alt="985 道校验客观题" />
  <img src="https://img.shields.io/badge/全英专项-计导150题_+_跨文化80题-0284c7?style=flat-square" alt="全英专项" />
  <img src="https://img.shields.io/badge/简答与分析大题-150_道-0ea5e9?style=flat-square" alt="150 道主观大题" />
  <img src="https://img.shields.io/badge/期末模拟真卷-21_套_(100分制)-d97706?style=flat-square" alt="21 套期末模拟真卷" />
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-green?style=flat-square" alt="MIT License" /></a>
  <a href="https://github.com/hhhp25534-wq/finals-hub/stargazers"><img src="https://img.shields.io/github/stars/hhhp25534-wq/finals-hub?style=flat-square&color=f59e0b" alt="GitHub Stars" /></a>
</p>

<p>
  <a href="#-一3-种打开方式小白零门槛">🚀 快速打开</a> ·
  <a href="#-二各科完整复习资料与题目来源直达">📚 7 科资料与来源</a> ·
  <a href="#️-三界面与三主题实机预览">🖼️ 实机预览</a> ·
  <a href="#-四核心功能与题库全景">✨ 核心功能</a> ·
  <a href="#️-五高效键盘快捷键">⌨️ 快捷键</a> ·
  <a href="#️-六一键-fork-与项目结构">🛠️ 自部署</a>
</p>

</div>

---

## 🚀 一、3 种打开方式（小白零门槛）

### 方式 1：直接在线打开（🌟 最推荐 · 无需下载 · 手机/电脑点开即用）

| 访问通道 | 网址（直接点击） | 适用场景 |
| :--- | :--- | :--- |
| **🔥 主站（推荐）** | **https://finals-hub-2026.pages.dev/** | Cloudflare 全球 CDN 加速，手机/电脑访问最快 |
| **🌐 备用镜像站** | **https://hhhp25534-wq.github.io/finals-hub/** | GitHub Pages 托管，主站偶发波动时的备用入口 |

<details>
<summary>📱 <b>点此展开：把网页添加到手机桌面当「原生 App」使用（含微信/QQ 避坑提示）</b></summary>

- **微信 / QQ 内打开小贴士**：手机在微信/QQ 里直接点开即可使用；若加载慢或看到旧缓存，点右上角 **`···`** → **「在默认浏览器中打开」** 或 **「刷新」**。
- **iPhone（iOS Safari）添加到主屏幕**：用 Safari 打开 `https://finals-hub-2026.pages.dev/` → 点底部分享按钮 → 滑到底点 **「添加到主屏幕」** → 点右上角 **「添加」**。
- **安卓手机（Edge / Chrome / 夸克 / 系统浏览器）**：打开后点菜单 `≡` 或 `···` → **「添加到主屏幕」**（支持 PWA 离线缓存）。

</details>

### 方式 2：下载到电脑离线打开（断网 / 图书馆无网环境可用 · 零命令行）

1. 点本页面右上角绿色 **`<> Code`** → **`Download ZIP`**（或直接点右侧 **Releases** 下载最新离线包）；
2. **⚠️ 关键避坑**：右键压缩包 → 选择 **「全部解压缩」** 到独立文件夹（**切勿在压缩包预览窗口里直接双击 HTML**，否则读不到 `data/` 题库！）；
3. 打开解压后的文件夹，直接双击 **`index.html`** 即可 100% 离线刷题，**无需安装 Node.js 或任何环境**。

### 方式 3：Git 克隆到本地（开发者二次定制）

```bash
git clone https://github.com/hhhp25534-wq/finals-hub.git
cd finals-hub
# 直接双击 index.html，或运行任意静态服务：
python -m http.server 8080
```

---

## 📚 二、各科完整复习资料与题目来源直达

本仓库根目录专门内置了 **[`各科复习资料/`](./各科复习资料/)** 文件夹，涵盖全部 7 门核心课的**结构化复习文档（直接点击即可在 GitHub 在线阅读）**，同时清晰注明每科的**权威教材与题库来源**（所有公开资料均已完成通用化脱敏，保留最核心的高频考点与避坑总结）：

| 科目 | 在线阅读完整复习资料（点击直达） | 网站题库配置 | 权威参考教材与题目来源 |
| :--- | :--- | :---: | :--- |
| **💻 计算机与人工智能导论** | [📄 01_计算机与人工智能导论_全双语终极复习资料.md](./各科复习资料/01_计算机与人工智能导论_全双语终极复习资料.md) | **150 全英选择** · 20 英文大题 · 12 速记卡 | Nell Dale & John Lewis《计算机科学概论》第 7 版（*Computer Science Illuminated, 7th ed.*）第 1–9、**13（人工智能）**、15、16 章全考纲、Pep/9 汇编与平时作业高频英文题型提炼 |
| **🔧 C 语言程序设计** | [📄 02_C语言程序设计_期末高频考点与代码模板.md](./各科复习资料/02_C语言程序设计_期末高频考点与代码模板.md) | **200 选择** · 22 简答/编程 · 10 速记卡 | ISO C99/C11 标准、K&R *The C Programming Language*、全国计算机二级 C 语言及高校期末高频读程序/编程题（代码题均经 `gcc -std=c11` 实机编译校验） |
| **∫ 高等数学（上）** | [📄 03_高等数学(上)_公式定理与压轴题型大全.md](./各科复习资料/03_高等数学(上)_公式定理与压轴题型大全.md) | **200 选择** · 22 计算证明 · 10 速记卡 | 同济大学数学系《高等数学（上册）》第 7/8 版全六章核心定理与压轴题型（极限/导数/积分/微分方程计算题均经数值脚本复算） |
| **🚩 习概** | [📄 04_习近平新时代中国特色社会主义思想概论_全19节高频背诵提纲.md](./各科复习资料/04_习近平新时代中国特色社会主义思想概论_全19节高频背诵提纲.md) | **200 单选 + 40 多选** · 28 简答 + 8 材料分析 · 14 速记卡 | 2023 版马工程国家级统编教材（导论 + 第 1–17 章 + 结语）、二十大与二十届三中全会；模拟卷严格按 **10单选×2 + 10多选×2 + 3简答×10 + 2分析×15 = 100分** 闭卷制 |
| **🔌 数字逻辑** | [📄 05_数字逻辑_芯片真值表与化简设计手册.md](./各科复习资料/05_数字逻辑_芯片真值表与化简设计手册.md) | **50 选择** · 16 简答/设计 · 10 速记卡 | 阎石《数字电子技术基础》/ 康华光《电子技术基础（数字部分）》核心模块（卡诺图、补码/IEEE-754、74LS138/151/161/194 与有限状态机） |
| **🌍 跨文化国际传播** | [📄 06_跨文化国际传播_全英核心理论与传播中国热词手册.md](./各科复习资料/06_跨文化国际传播_全英核心理论与传播中国热词手册.md) | **80 全英选择** · 16 英文大题 · 10 速记卡 | Samovar *Communication Between Cultures*、Hofstede 文化六维度、Edward T. Hall 高低语境理论、《传播中国》官方双语热词与大学英语 *Language in Use* |
| **🧬 大学生物（2）** | [📄 07_大学生物(2)_14大前沿专题与中心法则速记.md](./各科复习资料/07_大学生物(2)_14大前沿专题与中心法则速记.md) | **65 选择** · 20 简答/专题 · 14 速记卡 | *Campbell Biology* 与高校《现代生命科学导论》14 大现代生物前沿案例（基因组、PCR、中心法则、干细胞、CAR-T、CRISPR-Cas9 与生态学） |
| **📊 全站合计** | **[📂 查看全部 7 份复习资料](./各科复习资料/)** | **985 客观题（含40多选）· 150 大题 · 80 速记卡 · 21 套真卷 + 随机组卷** | **全站支持「🔀 一键随机打乱」与「🤖 AI 万能加课」** |

---

## 🖼️ 三、界面与三主题实机预览

内置 **📖 暖纸书卷（默认）/ 🌌 午夜极光 / 🌿 护眼森绿** 三套护眼皮肤，支持 **PWA 离线安装** 与手机端 60fps 流畅刷题。

### 🎬 9 秒动态演示（三套护眼皮肤 · 精读大纲 · 21 套真卷 · 高数交互画板）
<div align="center">
  <img src="./docs/demo.gif" alt="Finals Hub 多皮肤与核心功能动态演示" width="92%" />
</div>

<br />

<table>
  <tr>
    <td width="50%" align="center">
      <b>📖 考点精读大纲 + 章节目录树 + 关键词高亮</b><br /><br />
      <img src="./docs/screenshots/cheatsheet-outline.png" alt="考点精读大纲与目录树" width="100%" />
      <br /><sub>支持折叠精读、Anki 沉浸式闪卡、遮罩速记与“顺手练本节对应题”</sub>
    </td>
    <td width="50%" align="center">
      <b>🌌 午夜极光暗黑模式 · 21 套 100 分制期末真卷</b><br /><br />
      <img src="./docs/screenshots/mock-papers-aurora.png" alt="21 套 100 分制期末模拟真卷" width="100%" />
      <br /><sub>每科 A/B/C 三梯度仿真试卷 · 限时交卷 · 客观自动判分 + 大题自评</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <b>🌿 护眼森绿皮肤 · 高数切线与定积分交互实验室</b><br /><br />
      <img src="./docs/screenshots/lab-calculus-forest.png" alt="高数导数切线与定积分交互画板" width="100%" />
      <br /><sub>实时拖动切点与积分上下限，直观秒懂导数、曲率与 Simpson 数值积分</sub>
    </td>
    <td width="50%" align="center">
      <b>📱 手机端自适应抽屉布局（390×844 实测）</b><br /><br />
      <img src="./docs/screenshots/mobile-dashboard.png" alt="手机端自适应界面" width="220" />
      <br /><sub>答题卡 50 题智能分页 · 微信 / Safari / 安卓浏览器顺畅直开</sub>
    </td>
  </tr>
</table>

---

## ✨ 四、核心功能与题库全景

| 模块 | 核心亮点 |
| :--- | :--- |
| **⚡ 三模式考点精读** | **📖 精读大纲**（目录树 + 折叠 + 关键词高亮 + 顺手练本节题） / **🃏 Anki 闪卡**（`Space` 翻面、`1/2/3` 间隔重复） / **🙈 遮罩速记 & A4 双列打印** |
| **📝 985 道校对题库 + 多选 + 随机打乱** | **计导 150 题 + 跨文化 80 题全英文实战**，习概原生支持 **多选题勾选判分**；刷题与大题均支持 **🔀 一键随机打乱**、50 题分页答题卡与 **📕 智能错题本** |
| **📄 21 套 100 分闭卷真卷 + 🎲 随机组卷** | 全部 7 科各配 A/B/C 卷并支持 **一键随机组一套新真卷**；习概严格还原闭卷 4 题型（**10单选×2 + 10多选×2 + 3简答×10 + 2材料分析×15 = 100分**），客观自动判分 + 大题按采分点自评出总分 |
| **🧪 7 大全科硬核交互实验室** | 卡诺图精确化简（QM 算法）、原反补码/IEEE-754、74LS138 全减器 & 74LS194 序列检测、C 结构体内存对齐地图、高数切线与定积分画板、霍夫斯泰德 6 维对比 & 热词、DNA 中心法则 & CRISPR PAM 扫描 |
| **🤖 AI 万能加课（全专业通用）** | 点一下复制内置 Prompt，把任何专业的复习 PPT/笔记丢给 DeepSeek/ChatGPT/Gemini 转成 JSON 导入，**1 分钟解锁专属题库与 3 套 100 分模拟卷**（自带《线性代数》一键试玩包） |
| **📲 PWA 离线 & 100% 本地隐私** | 无服务器、无账号、无埋点，内置番茄钟与 **💾 JSON 一键导出/导入备份**，支持添加到桌面断网刷题 |

---

## ⌨️ 五、高效键盘快捷键

| 场景 | 按键 | 功能 |
| :--- | :---: | :--- |
| **全局任意页面** | `Ctrl + K` / `⌘ + K` | 呼出全局搜索框，秒搜全站 7 科公式、芯片、知识点与题目 |
| **高频刷题页** | `1` `2` `3` `4` / `Enter` | 选 `A/B/C/D` 选项 / 秒切下一题（`←` `→` 前后切换） |
| **Anki 闪卡页** | `Space` / `1` `2` `3` | 翻面揭晓答案 / 极速掌握度打分 |

---

## 🛠️ 六、一键 Fork 与项目结构

点击右上角 **`Fork`** → 进入 `Settings` → `Pages` → Branch 选 `main` / `/ (root)` 保存，**1 分钟即可拥有你们学院/班级的免费专属 HTTPS 复习站**（也支持拖拽部署到 Cloudflare Pages / 腾讯云 EdgeOne Pages）。

```text
finals-hub/
├── 各科复习资料/            # 📚 7 门课程完整精讲复习文档（含权威教材与题源标注，GitHub 可直接在线阅读）
├── data/                   # 📝 7 门课程模块化纯 JS 题库（总计 985 选择含多选 + 150 大题 + 80 速记卡）
├── docs/                   # 🖼️ 视觉头图、9 秒演示动图、社交封面与实机截图
├── index.html              # 主页面框架（含 PWA、A4 打印与启动兜底）
├── styles.css              # 三套护眼皮肤与移动端 60fps 响应式排版
├── app.js                  # 交互引擎（精读 / Anki / 刷题 / 21 套真卷 / 7 大实验室 / AI 万能加课）
├── manifest.json & sw.js   # PWA 安装配置与网络优先离线缓存
└── LICENSE                 # MIT 开源协议
```

---

## ⭐ Star History & 免责声明

如果 **Finals Hub** 帮你期末多拿了几分、少熬了几个通宵，欢迎点右上角一颗 **Star ⭐** 收藏支持，也欢迎提 Issue 投稿新题或纠错！

<div align="center">
  <a href="https://star-history.com/#hhhp25534-wq/finals-hub&Date">
    <img src="https://api.star-history.com/svg?repos=hhhp25534-wq/finals-hub&type=Date" alt="Star History Chart" width="80%" />
  </a>
</div>

- 本项目基于 **[MIT License](./LICENSE)** 开源；资料与题库整理自高校通用教材与公开教学大纲，仅供学习交流参考，各校具体考纲与考试时间请以任课教师最新通知为准。
