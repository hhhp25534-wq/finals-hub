# 参与贡献 · Contributing to Finals Hub

非常欢迎来自全国高校的同学一起完善 **Finals Hub**！无论你会不会写代码，都可以为这个开源期末复习站添砖加瓦。

## 一、不会写代码也能贡献（推荐）

如果你发现了题目解析笔误，或者想补充你们专业的高频考点/新科目（例如：线性代数、概率论、大学物理、数据结构、马原、近代史纲要等）：

1. 点击仓库顶部的 **[Issues](https://github.com/hhhp25534-wq/finals-hub/issues/new/choose)**；
2. 选择对应的表单模板：
   - **「📚 投稿新题目 / 申请新增科目」**：直接填题干、选项、答案和解析；
   - **「🐛 题目纠错 / 功能 Bug 反馈」**：贴上题号或截图，维护者核实后会第一时间修复！

---

## 二、用 Pull Request 在 5 分钟内加题或加新课

Finals Hub 采用**零构建、纯静态原生 JS** 架构，不需要 `npm install`，也不需要任何打包工具！

### 1. 向现有科目补充题目

打开 `data/` 目录下对应的科目文件（例如 `data/c_lang.js`、`data/calculus.js`、`data/xigai.js`），按如下标准结构追加即可：

```js
// 客观选择题格式（添加到 questions 数组末尾）
{
  id: "cq-201",               // 全站唯一 ID，顺序递增
  chapter: "指针与内存布局",     // 章节名，用于按章节筛选与智能关联考点
  difficulty: "中等",          // "基础" | "中等" | "难题"
  stem: "以下关于 C 语言指针的说法中，正确的是（ ）。",
  code: "",                   // 可选：代码题填代码字符串，非代码题留空 ""
  options: [
    "A. 选项一",
    "B. 选项二",
    "C. 选项三",
    "D. 选项四"
  ],
  answer: 0,                  // 正确选项索引：0=A, 1=B, 2=C, 3=D
  explanation: "简明扼要地讲清为什么选该项，以及常见干扰项错在哪里。"
}
```

```js
// 主观大题格式（添加到 essays 数组末尾）
{
  id: "ce-17",
  type: "代码与设计",          // "名词解释" | "简答论述" | "计算证明" | "代码与设计" | "中英翻译"
  chapter: "链表与动态内存",
  title: "单链表就地反转",
  prompt: "请使用 C 语言实现单链表就地反转函数，并分析时间与空间复杂度。",
  keywords: ["三指针 prev/curr/next", "O(n)", "O(1) 原地反转"],
  answer: "核心思路与参考代码...",
  tip: "注意处理空链表与单节点边界条件。"
}
```

### 2. 新增一门全新科目（仅需 3 步）

1. 在 `data/` 下新建 `data/linear_algebra.js`，将课程对象挂载到 `window.NCU_DATA.linear_algebra = { id: "linear_algebra", name: "线性代数", shortName: "线代", icon: "M", accent: "#a78bfa", defaultExamDate: "2027-01-10", summary: "...", cheatSheets: [...], questions: [...], essays: [...] };`；
2. 在 `index.html` 底部引入 `<script src="./data/linear_algebra.js"></script>`；
3. 在 `app.js` 顶部的 `COURSE_ORDER` 数组中加入 `"linear_algebra"`，保存后直接双击 `index.html` 即可看到新课程生效，且会自动生成该科的 **3 套 100 分制期末模拟真卷**！

---

## 三、提交前自检规范（重要）

为了保证公开题库高质量且合规，请务必满足以下 4 点：

1. **学术准确**：代码题请务必经过编译器（如 `gcc -std=c11`）实测，数学题请仔细验算，政治类表述请以最新官方统编教材为准；
2. **隐私与版权合规**：严禁上传任何学校未公开的涉密原卷、个人姓名/学号/班级或任课教师真实姓名，请贡献通用的大学知识点与原创解析；
3. **语法无报错**：如果你电脑装了 Node.js，提交前可以运行 `node --check app.js` 和 `node --check data/你的文件.js` 检查语法；
4. **答案分布均衡**：批量贡献选择题时，请尽量让 A/B/C/D 四个正确答案的分布保持均衡。

感谢你的每一次 Star、Issue 与 PR！🌟
