(() => {
  "use strict";

  const STORAGE_KEY = "ncu_finals_hub_v1";
  const COURSE_ORDER = ["c_lang", "calculus", "digital_logic", "ai_intro", "xigai", "intercultural", "biology"];

  /* ================= State & Persistence ================= */
  const defaultState = {
    theme: "paper",
    themeV2: true,
    profileName: "通用期末冲刺",
    profileGoal: "目标 GPA ≥ 3.6",
    examDates: {},
    starredSheets: {},
    sheetMastery: {},     // { [sheetId]: 0 | 1 | 2 } (未看 / 模糊 / 已吃透)
    pointMastery: {},     // { [`${sheetId}::${idx}`]: 0 | 1 | 2 } (Anki单条知识点掌握度)
    essayMastery: {},     // { [essayId]: 0 | 1 | 2 } (未掌握 / 写漏几点 / 稳拿满分)
    essayDrafts: {},      // { [essayId]: string }
    answered: {},         // { [qId]: { chosen, correct, attempts } }
    mistakes: {},         // { [qId]: { count, note, updatedAt } }
    customSheets: [],     // user-added cheat sheets
    customQuestions: [],  // user-added quiz questions
    customEssays: [],     // user-added subjective/essay questions
    customCourses: [],    // user-imported full course packs (AI / JSON)
    studyDays: {},        // { "YYYY-MM-DD": count }
    paperRecords: {},     // { [paperId]: { bestScore, lastScore, mcqScore, essayScore, updatedAt } }
  };

  function cloneDefaultState() {
    return JSON.parse(JSON.stringify(defaultState));
  }

  let state = loadState();
  let currentView = "dashboard";
  let sheetCourse = "biology";   // 默认直达最早闭卷科(1月7日大学生物)，告别48张卡信息墙
  let sheetViewMode = "outline"; // "outline" | "flashcard" | "mask"
  let sheetStatusFilter = "all"; // "all" | "unmastered" | "starred" | "done"
  let sheetSearchKw = "";
  let collapsedSheets = new Set();
  let ankiDeck = [];
  let ankiDeckKey = "";
  let ankiIdx = 0;
  let ankiFlipped = false;
  let ankiOnlyUnmastered = true;
  let ankiShowCode = false;
  let quizCourse = "all";
  let quizChapter = "all";
  let quizContextInfo = null; // { label, backSheetId?, backCourseId? }
  let quizQueue = [];
  let quizIndex = 0;
  let quizDotsPage = 0;
  let quizSessionAnswers = {};
  let quizMultiDraft = {};       // { [qId]: number[] } for multi-choice in-progress picks
  const pointHtmlCache = new Map();
  const relatedItemsCache = new Map();
  let saveDebounceTimer = null;
  let mistakeCourse = "all";
  let essayCourse = "all";
  let essayType = "all";
  let essayWeakOnly = false;
  let essayRevealSet = new Set();
  let essayShuffleOrder = null;  // null or Map<essayId, rank>

  // Final Mock Papers State (21 curated 100-point exam papers + random generator)
  let paperCourse = "all";
  let activePaper = null;        // current paper object or null
  let paperMcqPicks = {};        // { [qId]: chosenIdx | number[] }
  let paperEssayScores = {};     // { [eId]: number }
  let paperSubmitted = false;
  let paperRemainSec = 60 * 60;
  let paperTimer = null;
  let randomPaperSeq = 0;

  function isMultiQ(q) {
    return !!(q && (q.qType === "multi" || (Array.isArray(q.answers) && q.answers.length > 1)));
  }
  function getCorrectAnswers(q) {
    if (isMultiQ(q)) return [...q.answers].map(Number).sort((a, b) => a - b);
    return [Number(q.answer)];
  }
  function isPickCorrect(q, pick) {
    if (pick === undefined || pick === null) return false;
    if (isMultiQ(q)) {
      if (!Array.isArray(pick) || !pick.length) return false;
      const ans = getCorrectAnswers(q);
      const sorted = [...new Set(pick.map(Number))].sort((a, b) => a - b);
      return sorted.length === ans.length && sorted.every((v, i) => v === ans[i]);
    }
    return Number(pick) === Number(q.answer);
  }
  function formatAnswerLetters(q) {
    return getCorrectAnswers(q).map(i => "ABCDEFGH"[i] || String(i)).join("");
  }

  // Timed Mock Exam State
  let examMode = false;
  let examSubmitted = false;
  let examRemainSec = 20 * 60;
  let examTotalSec = 20 * 60;
  let examTimer = null;

  function todayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function recordStudyActivity(weight = 1) {
    const k = todayKey();
    state.studyDays[k] = (state.studyDays[k] || 0) + weight;
  }

  function getStudyStreak() {
    let streak = 0;
    const d = new Date();
    for (let i = 0; i < 60; i++) {
      const k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      if (state.studyDays[k]) streak++;
      else if (i > 0) break;
      d.setDate(d.getDate() - 1);
    }
    return streak;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return cloneDefaultState();
      const parsed = { ...cloneDefaultState(), ...JSON.parse(raw) };
      if (!parsed.themeV2) {
        parsed.theme = "paper";
        parsed.themeV2 = true;
      } else if (parsed.theme === "dark") {
        parsed.theme = "aurora";
      } else if (parsed.theme === "light") {
        parsed.theme = "paper";
      }
      return parsed;
    } catch {
      return cloneDefaultState();
    }
  }

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
    updateBadges();
  }

  function saveStateDebounced() {
    clearTimeout(saveDebounceTimer);
    saveDebounceTimer = setTimeout(() => {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
    }, 350);
  }

  function clearDataCaches() {
    relatedItemsCache.clear();
  }

  function getCourses() {
    const data = window.NCU_DATA || {};
    const builtIn = COURSE_ORDER.map(id => data[id]).filter(Boolean);
    const extra = Array.isArray(state.customCourses) ? state.customCourses : [];
    return [...builtIn, ...extra].map(base => {
      const id = base.id;
      const cSheets = (state.customSheets || []).filter(s => s.courseId === id);
      const cQs = (state.customQuestions || []).filter(q => q.courseId === id);
      const cEs = (state.customEssays || []).filter(e => e.courseId === id);
      return {
        ...base,
        cheatSheets: [...cSheets, ...(base.cheatSheets || [])],
        questions: [...cQs, ...(base.questions || [])],
        essays: [...cEs, ...(base.essays || [])],
      };
    });
  }

  function getAllQuestions() {
    return getCourses().flatMap(c => c.questions.map(q => ({ ...q, courseId: c.id, courseName: c.shortName, accent: c.accent })));
  }

  function getAllSheets() {
    return getCourses().flatMap(c => c.cheatSheets.map(s => ({ ...s, courseId: c.id, courseName: c.shortName, accent: c.accent })));
  }

  function getAllEssays() {
    return getCourses().flatMap(c => (c.essays || []).map(e => ({ ...e, courseId: c.id, courseName: c.shortName, accent: c.accent })));
  }

  function escHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function closeMobileDrawer() {
    document.getElementById("appSidebar")?.classList.remove("open");
    document.getElementById("drawerBackdrop")?.classList.add("hidden");
  }

  function renderProfile() {
    const name = (state.profileName || "通用期末冲刺").trim();
    const goal = (state.profileGoal || "目标 GPA ≥ 3.6").trim();
    const sub = document.getElementById("sidebarProfileSub");
    if (sub) sub.textContent = name === "通用期末冲刺" ? "高校期末全科冲刺站" : name;
    const lbl = document.getElementById("profileLabel");
    if (lbl) lbl.textContent = `${name} · ${goal}`;
    const pSpan = document.getElementById("printProfileSpan");
    if (pSpan) pSpan.textContent = `${name}（${goal}）`;
  }

  /* ================= Navigation & Theme ================= */
  function switchView(view) {
    currentView = view;
    closeMobileDrawer();
    document.querySelectorAll(".view").forEach(v => v.classList.toggle("active", v.id === `view-${view}`));
    document.querySelectorAll(".nav-item").forEach(b => b.classList.toggle("active", b.dataset.view === view));
    if (view === "dashboard") renderDashboard();
    if (view === "cheatsheet") renderCheatSheets();
    if (view === "quiz") {
      syncQuizChapterOptions();
      if (!quizQueue.length) buildQuizQueue();
      renderQuiz();
    }
    if (view === "essay") renderEssays();
    if (view === "papers") renderPapersView();
    if (view === "mistakes") renderMistakes();
    if (view === "logiclab") {
      const activeLab = document.querySelector(".lab-tab.active")?.dataset.lab || "kmap";
      if (activeLab === "kmap") renderKmap();
      else if (activeLab === "radix") renderRadix();
      else if (activeLab === "chips") { renderLS138(); renderLS194(); }
      else if (activeLab === "struct") renderStructLab();
      else if (activeLab === "calcplot") renderCalcPlot();
      else if (activeLab === "culture") renderCultureLab();
      else if (activeLab === "bio") renderBioLab();
    }
  }

  function applyTheme() {
    const valid = ["paper", "aurora", "forest"];
    const t = valid.includes(state.theme) ? state.theme : "paper";
    state.theme = t;
    document.body.classList.remove("dark", "light", "theme-paper", "theme-aurora", "theme-forest");
    document.body.classList.add(`theme-${t}`);
    document.querySelectorAll("[data-theme]").forEach(b => {
      b.classList.toggle("active", b.dataset.theme === t);
    });
  }

  function updateBadges() {
    document.getElementById("mistakeCountBadge").textContent = Object.keys(state.mistakes).length;
    const allE = getAllEssays();
    const doneE = allE.filter(e => (state.essayMastery || {})[e.id] === 2).length;
    const eb = document.getElementById("essayCountBadge");
    if (eb) eb.textContent = `${doneE}/${allE.length}`;
    const pb = document.getElementById("paperCountBadge");
    if (pb) pb.textContent = `${getCourses().length * 3}套`;
    renderCourseQuickList();
  }

  function getCourseStats(course) {
    const total = course.questions.length;
    let done = 0, right = 0, wrongActive = 0;
    for (const q of course.questions) {
      const rec = state.answered[q.id];
      if (rec) { done++; if (rec.correct) right++; }
      if (state.mistakes[q.id]) wrongActive++;
    }
    const sheetsDone = course.cheatSheets.filter(s => state.sheetMastery[s.id] === 2).length;
    const essaysTotal = (course.essays || []).length;
    const essaysDone = (course.essays || []).filter(e => (state.essayMastery || {})[e.id] === 2).length;
    const qPct = total ? (right / total) : 0;
    const sPct = course.cheatSheets.length ? (sheetsDone / course.cheatSheets.length) : 0;
    const ePct = essaysTotal ? (essaysDone / essaysTotal) : sPct;
    const pct = Math.round((qPct * 0.6 + sPct * 0.25 + ePct * 0.15) * 100);
    return { total, done, right, wrongActive, sheetsDone, sheetTotal: course.cheatSheets.length, essaysDone, essaysTotal, pct };
  }

  function renderCourseQuickList() {
    const wrap = document.getElementById("courseQuickList");
    wrap.innerHTML = getCourses().map(c => {
      const st = getCourseStats(c);
      return `<button class="course-quick-btn" data-jump-course="${c.id}">
        <span class="course-dot" style="background:${c.accent}"></span>
        <span>${escHtml(c.shortName)}</span>
        <span class="course-pct">${st.pct}%</span>
      </button>`;
    }).join("");
    wrap.querySelectorAll("[data-jump-course]").forEach(btn => {
      btn.onclick = () => { sheetCourse = btn.dataset.jumpCourse; switchView("cheatsheet"); };
    });
  }

  /* ================= 1. Dashboard ================= */
  function daysUntil(dateStr) {
    if (!dateStr) return null;
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const target = new Date(dateStr + "T00:00:00");
    return Math.ceil((target - today) / 86400000);
  }

  function renderDashboard() {
    const allQ = getAllQuestions();
    const allS = getAllSheets();
    const doneIds = Object.keys(state.answered).filter(id => allQ.some(q => q.id === id));
    const rightCount = doneIds.filter(id => state.answered[id]?.correct).length;
    const acc = doneIds.length ? Math.round((rightCount / doneIds.length) * 100) : 0;
    const mCount = Object.keys(state.mistakes).length;
    const sheetsMastered = allS.filter(s => state.sheetMastery[s.id] === 2).length;
    const todayCnt = state.studyDays[todayKey()] || 0;
    const streak = getStudyStreak();

    document.getElementById("streakBadge").textContent =
      streak > 0 ? `🔥 连续冲刺 ${streak} 天 · 今日完成 ${todayCnt} 项` : `🔥 今日冲刺已就绪`;

    document.getElementById("kpiGrid").innerHTML = `
      <div class="kpi-card">
        <div class="kpi-label">累计刷题进度</div>
        <div class="kpi-val">${doneIds.length} <span style="font-size:15px;color:var(--muted)">/ ${allQ.length}</span></div>
        <div class="kpi-sub">含自定义录入 ${(state.customQuestions || []).length} 题</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">历史刷题正确率</div>
        <div class="kpi-val" style="color:var(--good)">${acc}%</div>
        <div class="kpi-sub">已攻克 ${rightCount} 道高频考点题</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">待消灭错题</div>
        <div class="kpi-val" style="color:${mCount ? "var(--bad)" : "var(--good)"}">${mCount}</div>
        <div class="kpi-sub">${mCount ? "考前把这里清零最提分" : "当前零错题，保持状态！"}</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">速记卡吃透度</div>
        <div class="kpi-val" style="color:var(--warn)">${sheetsMastered} <span style="font-size:15px;color:var(--muted)">/ ${allS.length}</span></div>
        <div class="kpi-sub">支持「模糊 / 已吃透」三态打卡</div>
      </div>
    `;

    const courses = getCourses();
    document.getElementById("courseDashboardGrid").innerHTML = courses.map(c => {
      const st = getCourseStats(c);
      const dt = state.examDates[c.id] || c.defaultExamDate;
      const d = daysUntil(dt);
      const isUrgent = d !== null && d >= 0 && d <= 14;
      const dayLabel = d === null ? "未设" : (d > 0 ? `${isUrgent ? "🔥 " : ""}还剩 ${d} 天` : (d === 0 ? "🔥 就是今天!" : "已结束"));
      return `<div class="course-card" style="--card-accent:${c.accent}">
        <div class="course-top">
          <div class="course-icon">${escHtml(c.icon)}</div>
          <div>
            <div class="course-name">${escHtml(c.name)}</div>
            <div class="muted">${st.sheetTotal} 速记卡 · ${st.total} 客观题 · ${st.essaysTotal} 大题</div>
          </div>
        </div>
        <div class="course-summary">${escHtml(c.summary)}</div>
        <div class="exam-row">
          <input type="date" class="exam-date-input" data-exam-course="${c.id}" value="${escHtml(dt)}" />
          <span class="days-left ${isUrgent ? "urgent" : ""}">${dayLabel}</span>
        </div>
        <div>
          <div class="course-meta-row">
            <span>综合掌握度 ${st.pct}%</span>
            <span>已做 ${st.done}/${st.total} · 错题 ${st.wrongActive}</span>
          </div>
          <div class="progress-track" style="margin-top:6px;">
            <div class="progress-fill" style="width:${st.pct}%"></div>
          </div>
        </div>
        <div class="course-actions">
          <button class="btn-mini" data-open-sheet="${c.id}">⚡ 考点</button>
          <button class="btn-mini primary" data-open-quiz="${c.id}">📝 刷题</button>
          <button class="btn-mini" data-open-essay="${c.id}">✍️ 大题</button>
        </div>
      </div>`;
    }).join("");

    document.querySelectorAll("[data-exam-course]").forEach(inp => {
      inp.onchange = () => { state.examDates[inp.dataset.examCourse] = inp.value; saveState(); renderDashboard(); };
    });
    document.querySelectorAll("[data-open-sheet]").forEach(btn => {
      btn.onclick = () => { sheetCourse = btn.dataset.openSheet; switchView("cheatsheet"); };
    });
    document.querySelectorAll("[data-open-quiz]").forEach(btn => {
      btn.onclick = () => {
        quizCourse = btn.dataset.openQuiz;
        quizChapter = "all";
        document.getElementById("quizModeSelect").value = "all";
        syncQuizChapterOptions();
        buildQuizQueue();
        switchView("quiz");
      };
    });
    document.querySelectorAll("[data-open-essay]").forEach(btn => {
      btn.onclick = () => {
        essayCourse = btn.dataset.openEssay;
        essayType = "all";
        switchView("essay");
      };
    });

    const sorted = [...courses].sort((a, b) => getCourseStats(a).pct - getCourseStats(b).pct);
    const weakest = sorted[0];
    const fuzzyCount = allS.filter(s => state.sheetMastery[s.id] === 1).length;
    const allE = getAllEssays();
    const essayMastered = allE.filter(e => (state.essayMastery || {})[e.id] === 2).length;
    document.getElementById("sprintTips").innerHTML = `
      <div class="tip-card">
        <b>🎯 当前最需补强：${escHtml(weakest ? weakest.name : "大学生物（2）")}</b>
        综合掌握度 ${weakest ? getCourseStats(weakest).pct : 0}%。建议先用「背诵遮罩」扫一遍考点卡，再按章节精准刷客观题 + 大题采分点自测。
      </div>
      <div class="tip-card">
        <b>🧬 7 科全满血实验室 & ✍️ ${allE.length} 道主观大题</b>
        涵盖 <b>大学生物（2）</b>（14 大现代生命科学案例 + 中心法则/CRISPR 实验室）与 <b>跨文化国际传播</b>（《传播中国》+ 霍夫斯泰德对比实验室）等 7 门课，当前主观大题已吃透 <b>${essayMastered}/${allE.length}</b> 道！
      </div>
      <div class="tip-card">
        <b>🖨️ 考前急救技巧</b>
        当前标记为「模糊」的考点卡有 <b>${fuzzyCount}</b> 张、待消灭错题 <b>${mCount}</b> 道。考点速记、主观大题和错题本均支持「一键打印 A4 考前速览单」！
      </div>
    `;
  }

  /* ================= 2. Cheat Sheets ================= */
  function renderCourseTabs(containerId, activeId, onPick) {
    const tabs = [{ id: "all", label: "全部科目" }, ...getCourses().map(c => ({ id: c.id, label: c.shortName }))];
    const el = document.getElementById(containerId);
    el.innerHTML = tabs.map(t => `<button class="tab-pill ${t.id === activeId ? "active" : ""}" data-tab="${t.id}">${escHtml(t.label)}</button>`).join("");
    el.querySelectorAll("[data-tab]").forEach(b => { b.onclick = () => onPick(b.dataset.tab); });
  }

  function formatPointHtml(raw) {
    const cached = pointHtmlCache.get(raw);
    if (cached !== undefined) return cached;
    let s = escHtml(raw);
    // Highlight quoted key terms (“...” / 「...」)
    s = s.replace(/(“[^”]{1,28}”|「[^」]{1,28}」)/g, `<mark class="hl-term">$1</mark>`);
    // Highlight key numeric formulas / ratios / big-O / percentages / PAM
    s = s.replace(/(\bO\([^)]+\)|5&#39;-[A-Z]+-3&#39;|5'-[A-Z]+-3'|[≥≤≈±]\s*\d+(?:\.\d+)?%?(?:\s*[A-Za-z]+)?|\d+(?:\.\d+)?%|\b2\^\d+\b|\b[A-Z]{2,6}-\d+\b)/g, `<span class="hl-num">$1</span>`);
    // Clean visual line breaks before numbered bullets ② ③ ④ ⑤
    s = s.replace(/([；。！？])\s*([②③④⑤⑥])/g, `$1<br><span class="hl-bullet">$2</span>`);
    s = s.replace(/(①)/g, `<span class="hl-bullet">$1</span>`);
    pointHtmlCache.set(raw, s);
    return s;
  }

  const XIGAI_SHEET_CHAPTERS = {
    "x-1": ["导论"],
    "x-2": ["第一章", "第二章"],
    "x-3": ["第三章", "第四章"],
    "x-4": ["第五章", "第六章"],
    "x-5": ["第七章", "第八章", "第九章"],
    "x-6": ["第十章", "第十一章", "第十二章"],
    "x-7": ["第十三章", "第十四章", "第十五章"],
    "x-8": ["第十六章", "第十七章", "结语"],
    "x-9": ["第五章"],
    "x-10": ["第六章"],
    "x-11": ["第八章", "第九章"],
    "x-12": ["第十章", "第十一章"],
    "x-13": ["第十二章", "第十三章", "第十四章"],
    "x-14": ["导论", "第一章", "第二章", "第三章", "第五章", "第六章"],
  };

  function findRelatedItems(sheet) {
    const cacheKey = `${sheet.courseId}::${sheet.id}`;
    if (relatedItemsCache.has(cacheKey)) return relatedItemsCache.get(cacheKey);
    const course = getCourses().find(c => c.id === sheet.courseId);
    if (!course) return { qs: [], essays: [] };

    if (XIGAI_SHEET_CHAPTERS[sheet.id]) {
      const chaps = XIGAI_SHEET_CHAPTERS[sheet.id];
      const qs = course.questions
        .filter(q => chaps.some(ch => q.chapter.includes(ch)))
        .map(q => ({ ...q, courseId: course.id, courseName: course.shortName, accent: course.accent }));
      const essays = (course.essays || []).filter(e => chaps.some(ch => (e.chapter || "").includes(ch)));
      if (qs.length) {
        const res = { qs, essays: essays.length ? essays : (course.essays || []).slice(0, 2) };
        relatedItemsCache.set(cacheKey, res);
        return res;
      }
    }

    const stopWords = new Set(["概念", "基础", "原理", "方法", "应用", "必考", "核心", "高频", "特点", "区别", "分类", "发展", "中国", "问题", "系统", "技术", "理论", "结构", "分析", "综合", "现代", "生命", "科学", "特色", "社会", "主义", "时代", "全面", "推进", "坚持", "建设", "主要", "基本", "设计"]);
    const extractTokens = txt => [...new Set(
      (String(txt || "").match(/案例\d+|第[一二三四五六七八九十\d]+章|Unit\s*\d+|74LS\d+|Pep\/9|IEEE\s*754|[A-Za-z0-9#/_-]{2,}|[\u4e00-\u9fa5]{2,4}/gi) || [])
        .filter(t => !stopWords.has(t))
    )];

    const titleTokens = extractTokens(sheet.title);
    const pointTokens = extractTokens(sheet.points.map(p => p.k).join(" "));

    const hasToken = (text, tk) => {
      const low = String(text || "").toLowerCase();
      const t = tk.toLowerCase();
      // Guard numeric tokens like "案例1" or "Unit 1" so they don't match "案例10"
      if (/\d$/.test(t)) {
        const re = new RegExp(t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?!\\d)", "i");
        return re.test(low);
      }
      return low.includes(t);
    };

    const scoreItem = (chapText, mainText) => {
      let sc = 0;
      for (const tk of titleTokens) {
        if (hasToken(chapText, tk)) sc += 6;
        else if (hasToken(mainText, tk)) sc += 3;
      }
      for (const tk of pointTokens) {
        if (hasToken(chapText, tk)) sc += 3;
        else if (hasToken(mainText, tk)) sc += 1;
      }
      return sc;
    };

    const scoredQ = course.questions
      .map(q => ({ q: { ...q, courseId: course.id, courseName: course.shortName, accent: course.accent }, sc: scoreItem(q.chapter, q.stem) }))
      .filter(x => x.sc > 0)
      .sort((a, b) => b.sc - a.sc);
    const maxQSc = scoredQ[0]?.sc || 0;
    const tightQ = maxQSc >= 4 ? scoredQ.filter(x => x.sc >= Math.max(3, Math.floor(maxQSc * 0.45))) : scoredQ;
    const qs = tightQ.length
      ? tightQ.slice(0, 6).map(x => x.q)
      : course.questions.slice(0, 5).map(q => ({ ...q, courseId: course.id, courseName: course.shortName, accent: course.accent }));

    const scoredE = (course.essays || [])
      .map(e => ({ e, sc: scoreItem(e.chapter + " " + e.title, (e.keywords || []).join(" ")) }))
      .filter(x => x.sc > 0)
      .sort((a, b) => b.sc - a.sc);
    const maxESc = scoredE[0]?.sc || 0;
    const tightE = maxESc >= 4 ? scoredE.filter(x => x.sc >= Math.max(3, Math.floor(maxESc * 0.4))) : scoredE;
    const essays = tightE.length ? tightE.slice(0, 3).map(x => x.e) : (course.essays || []).slice(0, 2);
    const res = { qs, essays };
    relatedItemsCache.set(cacheKey, res);
    return res;
  }

  function getFilteredSheets() {
    let list = getAllSheets();
    if (sheetCourse !== "all") list = list.filter(s => s.courseId === sheetCourse);
    if (sheetStatusFilter === "unmastered") list = list.filter(s => (state.sheetMastery[s.id] || 0) < 2);
    if (sheetStatusFilter === "starred") list = list.filter(s => !!state.starredSheets[s.id]);
    if (sheetStatusFilter === "done") list = list.filter(s => state.sheetMastery[s.id] === 2);
    const kw = sheetSearchKw.trim().toLowerCase();
    if (kw) {
      list = list.filter(s => {
        const hay = [s.title, s.courseName, s.code, ...s.points.map(p => `${p.k} ${p.v} ${p.tip}`)].join(" ").toLowerCase();
        return hay.includes(kw);
      });
    }
    return list;
  }

  function buildAnkiDeck(shuffle = false) {
    const sheets = getFilteredSheets();
    let cards = [];
    for (const s of sheets) {
      s.points.forEach((p, idx) => {
        const cardId = `${s.id}::${idx}`;
        const pm = (state.pointMastery || {})[cardId] ?? (state.sheetMastery[s.id] === 2 ? 2 : 0);
        if (ankiOnlyUnmastered && pm === 2) return;
        cards.push({
          cardId, sheetId: s.id, courseId: s.courseId, courseName: s.courseName,
          accent: s.accent, sheetTitle: s.title, k: p.k, v: p.v, tip: p.tip, code: s.code,
        });
      });
    }
    if (shuffle) cards = shuffleArr(cards);
    ankiDeck = cards;
    ankiIdx = 0;
    ankiFlipped = false;
    ankiShowCode = false;
  }

  function rateAnkiCard(level) {
    if (!ankiDeck.length) return;
    const card = ankiDeck[ankiIdx];
    state.pointMastery = state.pointMastery || {};
    state.pointMastery[card.cardId] = level;

    // Auto-sync parent sheet mastery if all points in that sheet are mastered
    const parentSheet = getAllSheets().find(s => s.id === card.sheetId);
    if (parentSheet) {
      const vals = parentSheet.points.map((_, idx) => state.pointMastery[`${parentSheet.id}::${idx}`] || 0);
      if (vals.every(v => v === 2)) state.sheetMastery[parentSheet.id] = 2;
      else if (vals.some(v => v > 0) && (state.sheetMastery[parentSheet.id] || 0) === 0) state.sheetMastery[parentSheet.id] = 1;
    }

    if (level === 2) {
      recordStudyActivity(1);
      ankiDeck.splice(ankiIdx, 1);
      if (ankiIdx >= ankiDeck.length) ankiIdx = 0;
    } else if (level === 0) {
      // Re-insert 3 cards ahead for immediate spaced repetition
      const [item] = ankiDeck.splice(ankiIdx, 1);
      const insertAt = Math.min(ankiDeck.length, ankiIdx + 3);
      ankiDeck.splice(insertAt, 0, item);
      if (ankiIdx >= ankiDeck.length) ankiIdx = 0;
    } else {
      ankiIdx = (ankiIdx + 1) % ankiDeck.length;
    }
    ankiFlipped = false;
    ankiShowCode = false;
    saveState();
    renderAnkiStage();
  }

  function renderAnkiStage() {
    const stage = document.getElementById("ankiStage");
    const sheets = getFilteredSheets();
    const totalPts = sheets.reduce((sum, s) => sum + s.points.length, 0);
    const donePts = sheets.reduce((sum, s) => sum + s.points.filter((_, i) => ((state.pointMastery || {})[`${s.id}::${i}`] ?? (state.sheetMastery[s.id] === 2 ? 2 : 0)) === 2).length, 0);

    const topHtml = `
      <div class="anki-topbar">
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
          <b>🃏 当前背诵牌组</b>
          <span class="tag-chip">剩余 ${ankiDeck.length} 张</span>
          <span class="muted">本范围已吃透 <b style="color:var(--good)">${donePts} / ${totalPts}</b> 条知识点</span>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn-mini ${ankiOnlyUnmastered ? "primary" : ""}" id="ankiFilterUnmBtn">${ankiOnlyUnmastered ? "✓ 仅背未吃透" : "背全部卡片"}</button>
          <button class="btn-mini" id="ankiShuffleBtn">🔀 洗牌</button>
          <button class="btn-mini" id="ankiResetBtn">↻ 重载牌组</button>
        </div>
      </div>
    `;

    if (!ankiDeck.length) {
      stage.innerHTML = topHtml + `
        <div class="empty-state">
          🎉 当前科目/筛选范围下的所有知识点闪卡都已吃透！<br>
          <button class="btn primary" style="margin-top:14px;" id="ankiPracticeAllBtn">切回全部卡片再复习一轮</button>
        </div>`;
      bindAnkiToolbar();
      document.getElementById("ankiPracticeAllBtn")?.addEventListener("click", () => {
        ankiOnlyUnmastered = false; buildAnkiDeck(true); renderAnkiStage();
      });
      return;
    }

    const card = ankiDeck[ankiIdx];
    const pm = (state.pointMastery || {})[card.cardId] || 0;
    const pct = totalPts ? Math.round((donePts / totalPts) * 100) : 0;

    stage.innerHTML = topHtml + `
      <div class="progress-track"><div class="progress-fill" style="width:${pct}%;background:${card.accent}"></div></div>
      <div class="anki-card ${ankiFlipped ? "flipped" : ""}" id="ankiCardBox">
        <div class="q-meta">
          <span class="tag-chip" style="color:${card.accent}">${escHtml(card.courseName)}</span>
          <span class="tag-chip">${escHtml(card.sheetTitle)}</span>
          <span class="muted" style="margin-left:auto">第 ${ankiIdx + 1} / ${ankiDeck.length} 张 · ${pm === 1 ? "🟡 之前模糊" : (pm === 2 ? "🟢 已吃透" : "⚪ 待攻克")}</span>
        </div>
        <div class="anki-front-prompt">${escHtml(card.k)}</div>
        ${ankiFlipped ? `
          <div class="anki-back-body">
            <div>${formatPointHtml(card.v)}</div>
            ${card.tip ? `<div class="point-tip" style="margin-top:10px;">💡 ${escHtml(card.tip)}</div>` : ""}
            ${card.code ? `
              <div style="margin-top:10px;">
                <button class="btn-mini" id="ankiToggleCodeBtn">${ankiShowCode ? "🙈 收起附带公式/代码表" : "📋 查看本节速查表 / 代码"}</button>
                ${ankiShowCode ? `<pre class="code-block" style="margin-top:8px;">${escHtml(card.code)}</pre>` : ""}
              </div>` : ""}
          </div>
        ` : `<div class="anki-flip-hint">先在脑子里回忆一遍核心结论，然后 <b>点击卡片</b> 或按 <kbd>Space</kbd> 键翻面核对</div>`}
      </div>
      ${ankiFlipped ? `
        <div class="anki-rate-bar">
          <button class="anki-rate-btn r0" data-arate="0"><span>😵 没记住 <kbd>1</kbd></span><small>3 张后马上再次考你</small></button>
          <button class="anki-rate-btn r1" data-arate="1"><span>🟡 有点模糊 <kbd>2</kbd></span><small>保留在待复习池里</small></button>
          <button class="anki-rate-btn r2" data-arate="2"><span>🟢 已吃透 <kbd>3</kbd></span><small>移出本轮，越背越薄！</small></button>
        </div>
      ` : `
        <div style="display:flex;justify-content:space-between;gap:10px;">
          <button class="btn ghost" id="ankiPrevBtn" ${ankiIdx === 0 ? "disabled" : ""}>← 上一张</button>
          <button class="btn primary" id="ankiFlipBtn">🔄 翻面看答案 (Space)</button>
          <button class="btn ghost" id="ankiNextBtn" ${ankiIdx >= ankiDeck.length - 1 ? "disabled" : ""}>跳过 →</button>
        </div>
      `}
    `;

    bindAnkiToolbar();
    document.getElementById("ankiCardBox").onclick = e => {
      if (e.target.closest("button")) return;
      if (!ankiFlipped) { ankiFlipped = true; renderAnkiStage(); }
    };
    document.getElementById("ankiFlipBtn")?.addEventListener("click", () => { ankiFlipped = true; renderAnkiStage(); });
    document.getElementById("ankiPrevBtn")?.addEventListener("click", () => { if (ankiIdx > 0) { ankiIdx--; ankiFlipped = false; renderAnkiStage(); } });
    document.getElementById("ankiNextBtn")?.addEventListener("click", () => { if (ankiIdx < ankiDeck.length - 1) { ankiIdx++; ankiFlipped = false; renderAnkiStage(); } });
    document.getElementById("ankiToggleCodeBtn")?.addEventListener("click", e => {
      e.stopPropagation(); ankiShowCode = !ankiShowCode; renderAnkiStage();
    });
    stage.querySelectorAll("[data-arate]").forEach(b => {
      b.onclick = () => rateAnkiCard(Number(b.dataset.arate));
    });
  }

  function bindAnkiToolbar() {
    document.getElementById("ankiFilterUnmBtn")?.addEventListener("click", () => {
      ankiOnlyUnmastered = !ankiOnlyUnmastered; buildAnkiDeck(false); renderAnkiStage();
    });
    document.getElementById("ankiShuffleBtn")?.addEventListener("click", () => {
      buildAnkiDeck(true); renderAnkiStage();
    });
    document.getElementById("ankiResetBtn")?.addEventListener("click", () => {
      buildAnkiDeck(false); renderAnkiStage();
    });
  }

  function renderCheatSheets() {
    renderCourseTabs("sheetCourseTabs", sheetCourse, id => {
      sheetCourse = id;
      if (sheetViewMode === "flashcard") buildAnkiDeck(false);
      renderCheatSheets();
    });

    document.querySelectorAll("[data-smode]").forEach(b => b.classList.toggle("active", b.dataset.smode === sheetViewMode));
    document.getElementById("toggleFoldAllBtn").classList.toggle("hidden", sheetViewMode !== "outline");
    document.getElementById("revealAllMaskBtn").classList.toggle("hidden", sheetViewMode !== "mask");

    const layout = document.getElementById("sheetOutlineLayout");
    const ankiStage = document.getElementById("ankiStage");
    if (sheetViewMode === "flashcard") {
      layout.classList.add("hidden");
      ankiStage.classList.remove("hidden");
      const key = `${sheetCourse}|${sheetStatusFilter}|${sheetSearchKw}`;
      if (ankiDeckKey !== key) { ankiDeckKey = key; buildAnkiDeck(false); }
      renderAnkiStage();
      return;
    }

    layout.classList.remove("hidden");
    ankiStage.classList.add("hidden");
    const isMask = sheetViewMode === "mask";
    layout.classList.toggle("mask-grid-mode", isMask);

    const list = getFilteredSheets();
    const wrap = document.getElementById("sheetContainer");
    const toc = document.getElementById("sheetToc");
    wrap.classList.toggle("mask-on", isMask);

    if (!list.length) {
      toc.innerHTML = `<div class="toc-head"><span>章节目录</span><span>0</span></div>`;
      wrap.innerHTML = `<div class="empty-state">暂无匹配的考点卡（可放宽筛选条件，或点右上角「➕ 录重点」补充老师划的重点）。</div>`;
      return;
    }

    const masteryMeta = [
      { cls: "", label: "未看" },
      { cls: "m-fuzzy", label: "模糊" },
      { cls: "m-done", label: "已吃透" },
    ];

    // Render sticky chapter TOC
    const doneCnt = list.filter(s => state.sheetMastery[s.id] === 2).length;
    toc.innerHTML = `
      <div class="toc-head">
        <span>📑 章节目录 (${list.length})</span>
        <span style="color:var(--good)">${doneCnt} 吃透</span>
      </div>
      ${list.map((s, idx) => {
        const mv = state.sheetMastery[s.id] || 0;
        return `<button class="toc-item" data-toc-jump="${escHtml(s.id)}">
          <span class="toc-dot m${mv}"></span>
          <span>${idx + 1}. ${escHtml(s.title)}</span>
          <span class="toc-cnt">${s.points.length}条</span>
        </button>`;
      }).join("")}
    `;
    toc.querySelectorAll("[data-toc-jump]").forEach(btn => {
      btn.onclick = () => {
        const sid = btn.dataset.tocJump;
        collapsedSheets.delete(sid);
        const card = document.getElementById(`sheet-${sid}`);
        if (card) {
          card.classList.remove("collapsed");
          card.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      };
    });

    wrap.innerHTML = list.map(s => {
      const starred = !!state.starredSheets[s.id];
      const mVal = state.sheetMastery[s.id] || 0;
      const mm = masteryMeta[mVal];
      const isCollapsed = !isMask && collapsedSheets.has(s.id);
      const rel = findRelatedItems(s);
      return `<article class="sheet-card ${isCollapsed ? "collapsed" : ""}" id="sheet-${escHtml(s.id)}">
        <div class="sheet-head">
          <div class="sheet-head-left" data-fold-sheet="${escHtml(s.id)}" title="点击折叠/展开本节">
            ${!isMask ? `<span class="sheet-fold-ico">▼</span>` : ""}
            <div>
              <div class="muted" style="font-size:11.5px;color:${s.accent};font-weight:700">${escHtml(s.courseName)}${s.isCustom ? " · 自定义" : ""} · ${s.points.length} 条考点</div>
              <div class="sheet-title">${escHtml(s.title)}</div>
            </div>
          </div>
          <div class="sheet-badges">
            <button class="mastery-btn ${mm.cls}" data-mastery="${escHtml(s.id)}" title="点击切换掌握状态：未看→模糊→已吃透">${mm.label}</button>
            <span class="tag-chip ${s.tag === "高频易错" ? "warn" : ""}">${escHtml(s.tag)}</span>
            <button class="star-btn ${starred ? "starred" : ""}" data-star="${escHtml(s.id)}" title="标星重点">${starred ? "★" : "☆"}</button>
            ${s.isCustom ? `<button class="del-custom-btn" data-del-sheet="${escHtml(s.id)}">删</button>` : ""}
          </div>
        </div>
        <div class="sheet-body">
          <div class="point-list">
            ${s.points.map(p => `<div class="point-item">
              <div class="point-k">${escHtml(p.k)}</div>
              <div class="point-v ${isMask ? "masked" : ""}">${formatPointHtml(p.v)}</div>
              ${p.tip ? `<div class="point-tip">💡 ${escHtml(p.tip)}</div>` : ""}
            </div>`).join("")}
          </div>
          ${s.code ? `<pre class="code-block">${escHtml(s.code)}</pre>` : ""}
          <div class="sheet-foot-actions">
            <button class="btn-mini primary" data-practice-sheet-q="${escHtml(s.id)}">📝 顺手练本节客观题 (${rel.qs.length}道)</button>
            ${rel.essays.length ? `<button class="btn-mini" data-practice-sheet-e="${escHtml(s.id)}">✍️ 练本节大题 (${rel.essays.length}道)</button>` : ""}
            <button class="btn-mini" data-anki-sheet="${escHtml(s.id)}" style="margin-left:auto">🃏 仅背本节闪卡</button>
          </div>
        </div>
      </article>`;
    }).join("");

    wrap.querySelectorAll("[data-fold-sheet]").forEach(el => {
      el.onclick = () => {
        if (isMask) return;
        const id = el.dataset.foldSheet;
        const card = document.getElementById(`sheet-${id}`);
        if (collapsedSheets.has(id)) { collapsedSheets.delete(id); card?.classList.remove("collapsed"); }
        else { collapsedSheets.add(id); card?.classList.add("collapsed"); }
      };
    });

    wrap.querySelectorAll("[data-mastery]").forEach(btn => {
      btn.onclick = () => {
        const id = btn.dataset.mastery;
        const next = ((state.sheetMastery[id] || 0) + 1) % 3;
        state.sheetMastery[id] = next;
        if (next === 2) recordStudyActivity(1);
        saveState();
        if (sheetStatusFilter === "unmastered" || sheetStatusFilter === "done") {
          renderCheatSheets();
          return;
        }
        const mm = masteryMeta[next];
        btn.className = `mastery-btn ${mm.cls}`;
        btn.textContent = mm.label;
        const tocBtn = toc.querySelector(`[data-toc-jump="${id}"] .toc-dot`);
        if (tocBtn) tocBtn.className = `toc-dot m${next}`;
        const newDone = list.filter(s => state.sheetMastery[s.id] === 2).length;
        const doneEl = toc.querySelector(".toc-head span:last-child");
        if (doneEl) doneEl.textContent = `${newDone} 吃透`;
      };
    });

    wrap.querySelectorAll("[data-star]").forEach(btn => {
      btn.onclick = () => {
        const id = btn.dataset.star;
        state.starredSheets[id] = !state.starredSheets[id];
        if (!state.starredSheets[id]) delete state.starredSheets[id];
        saveState();
        if (sheetStatusFilter === "starred") {
          renderCheatSheets();
          return;
        }
        const on = !!state.starredSheets[id];
        btn.classList.toggle("starred", on);
        btn.textContent = on ? "★" : "☆";
      };
    });

    wrap.querySelectorAll("[data-del-sheet]").forEach(btn => {
      btn.onclick = () => {
        state.customSheets = (state.customSheets || []).filter(x => x.id !== btn.dataset.delSheet);
        clearDataCaches();
        saveState();
        renderCheatSheets();
      };
    });

    wrap.querySelectorAll("[data-practice-sheet-q]").forEach(btn => {
      btn.onclick = () => {
        const s = getAllSheets().find(x => x.id === btn.dataset.practiceSheetQ);
        if (!s) return;
        const rel = findRelatedItems(s);
        quizCourse = s.courseId; quizChapter = "all";
        document.getElementById("quizModeSelect").value = "all";
        syncQuizChapterOptions();
        buildQuizQueue(rel.qs, false, { label: `《${s.title}》关联客观题 (${rel.qs.length}道)`, backSheetId: s.id, backCourseId: s.courseId });
        switchView("quiz");
      };
    });

    wrap.querySelectorAll("[data-practice-sheet-e]").forEach(btn => {
      btn.onclick = () => {
        const s = getAllSheets().find(x => x.id === btn.dataset.practiceSheetE);
        if (!s) return;
        const rel = findRelatedItems(s);
        essayCourse = s.courseId; essayType = "all"; essayWeakOnly = false;
        switchView("essay");
        if (rel.essays[0]) {
          setTimeout(() => document.getElementById(`essay-${rel.essays[0].id}`)?.scrollIntoView({ behavior: "smooth", block: "center" }), 60);
        }
      };
    });

    wrap.querySelectorAll("[data-anki-sheet]").forEach(btn => {
      btn.onclick = () => {
        const s = getAllSheets().find(x => x.id === btn.dataset.ankiSheet);
        if (!s) return;
        sheetViewMode = "flashcard";
        ankiOnlyUnmastered = false;
        ankiDeckKey = `${sheetCourse}|${sheetStatusFilter}|${sheetSearchKw}`;
        ankiDeck = s.points.map((p, idx) => ({
          cardId: `${s.id}::${idx}`, sheetId: s.id, courseId: s.courseId,
          courseName: s.courseName, accent: s.accent, sheetTitle: s.title,
          k: p.k, v: p.v, tip: p.tip, code: s.code,
        }));
        ankiIdx = 0; ankiFlipped = false; ankiShowCode = false;
        renderCheatSheets();
      };
    });

    wrap.querySelectorAll(".point-v.masked").forEach(el => {
      el.onclick = () => el.classList.toggle("masked");
    });
  }

  /* ================= 3. Quiz & Real Timed Mock Exam ================= */
  function shuffleArr(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function stopExamTimer() {
    if (examTimer) { clearInterval(examTimer); examTimer = null; }
  }

  function updateExamClock() {
    const m = String(Math.floor(examRemainSec / 60)).padStart(2, "0");
    const s = String(examRemainSec % 60).padStart(2, "0");
    document.getElementById("examClockDisplay").textContent = `${m}:${s}`;
  }

  function submitMockExam() {
    if (!examMode || examSubmitted) return;
    stopExamTimer();
    examSubmitted = true;

    let right = 0, wrong = 0, blank = 0;
    const byCourse = {};
    for (const q of quizQueue) {
      if (!byCourse[q.courseName]) byCourse[q.courseName] = { right: 0, total: 0 };
      byCourse[q.courseName].total++;
      const p = quizSessionAnswers[q.id];
      const isBlank = p === undefined || (Array.isArray(p) && p.length === 0);
      if (isBlank) {
        blank++;
        const m = state.mistakes[q.id] || { count: 0, note: "" };
        state.mistakes[q.id] = { count: m.count + 1, note: m.note, updatedAt: Date.now() };
      } else {
        const ok = isPickCorrect(q, p);
        const prev = state.answered[q.id];
        state.answered[q.id] = { chosen: p, correct: ok, attempts: (prev?.attempts || 0) + 1 };
        if (ok) { right++; byCourse[q.courseName].right++; }
        else {
          wrong++;
          const m = state.mistakes[q.id] || { count: 0, note: "" };
          state.mistakes[q.id] = { count: m.count + 1, note: m.note, updatedAt: Date.now() };
        }
      }
    }
    recordStudyActivity(quizQueue.length);
    saveState();
    chimeDone();

    const score = quizQueue.length ? Math.round((right / quizQueue.length) * 100) : 0;
    const usedSec = examTotalSec - examRemainSec;
    const usedStr = `${Math.floor(usedSec / 60)}分${usedSec % 60}秒`;
    const verdict = score >= 90 ? "🏆 稳冲满绩！" : (score >= 75 ? "💪 发挥不错，消灭错题稳拿 3.6+！" : "⚠️ 还有薄弱点，错题已自动收进错题本！");

    const report = document.getElementById("examReport");
    report.classList.remove("hidden");
    report.innerHTML = `
      <div class="exam-score-head">
        <div>
          <div class="muted">仿真模考成绩单（用时 ${usedStr}）</div>
          <div style="font-size:16px;font-weight:800;margin-top:4px;">${verdict}</div>
        </div>
        <div class="exam-score-big">${score}<span style="font-size:16px;color:var(--muted)"> / 100</span></div>
      </div>
      <div class="exam-breakdown">
        <div class="exam-bd-pill">答对 <b style="color:var(--good)">${right}</b> / ${quizQueue.length}</div>
        <div class="exam-bd-pill">答错 <b style="color:var(--bad)">${wrong}</b> · 未答 <b>${blank}</b></div>
        ${Object.entries(byCourse).map(([cn, v]) => `<div class="exam-bd-pill">${escHtml(cn)}：<b>${v.right}/${v.total}</b></div>`).join("")}
      </div>
      <div class="star-nudge-bar">
        <span>✨ 纯前端免费无广告！如果 Finals Hub 帮你省下了期末复习时间，去 GitHub 点颗免费的 Star 鼓励一下吧</span>
        <a href="https://github.com/hhhp25534-wq/finals-hub" target="_blank" rel="noopener noreferrer">⭐ 去 GitHub 点星 ↗</a>
      </div>
    `;
    renderQuiz();
  }

  function syncQuizChapterOptions() {
    const sel = document.getElementById("quizChapterSelect");
    if (!sel) return;
    let pool = getAllQuestions();
    if (quizCourse !== "all") pool = pool.filter(q => q.courseId === quizCourse);
    const chaps = [...new Set(pool.map(q => q.chapter))];
    if (quizChapter !== "all" && !chaps.includes(quizChapter)) quizChapter = "all";
    sel.innerHTML = `<option value="all">全部章节 (${pool.length}题)</option>` +
      chaps.map(ch => {
        const cnt = pool.filter(q => q.chapter === ch).length;
        return `<option value="${escHtml(ch)}" ${ch === quizChapter ? "selected" : ""}>${escHtml(ch)} (${cnt})</option>`;
      }).join("");
  }

  function buildQuizQueue(customList = null, forceMock = false, contextInfo = null) {
    stopExamTimer();
    quizContextInfo = customList ? contextInfo : null;
    let pool = customList ? [...customList] : getAllQuestions();
    if (!customList && quizCourse !== "all") pool = pool.filter(q => q.courseId === quizCourse);
    if (!customList && quizChapter !== "all") pool = pool.filter(q => q.chapter === quizChapter);

    const mode = forceMock ? "mock15" : document.getElementById("quizModeSelect").value;
    examMode = mode === "mock15" || mode === "mock20";
    examSubmitted = false;
    document.getElementById("examReport").classList.add("hidden");

    if (!customList) {
      if (mode === "multi") pool = pool.filter(q => isMultiQ(q));
      if (mode === "unsolved") pool = pool.filter(q => !state.answered[q.id]);
      if (mode === "shuffle") pool = shuffleArr(pool);
      if (mode === "mock15") pool = shuffleArr(pool).slice(0, 15);
      if (mode === "mock20") pool = shuffleArr(pool).slice(0, 20);
    }

    quizQueue = pool;
    quizIndex = 0;
    quizSessionAnswers = {};
    quizMultiDraft = {};

    if (examMode && quizQueue.length) {
      examTotalSec = mode === "mock20" ? 25 * 60 : 20 * 60;
      examRemainSec = examTotalSec;
      updateExamClock();
      examTimer = setInterval(() => {
        if (examRemainSec > 0) { examRemainSec--; updateExamClock(); }
        else { submitMockExam(); }
      }, 1000);
    }
  }

  function renderQuiz() {
    renderCourseTabs("quizCourseTabs", quizCourse, id => {
      quizCourse = id;
      quizChapter = "all";
      syncQuizChapterOptions();
      buildQuizQueue();
      renderQuiz();
    });

    document.getElementById("examBar").classList.toggle("hidden", !(examMode && !examSubmitted && quizQueue.length));

    const ctxBar = document.getElementById("quizContextBar");
    if (quizContextInfo) {
      ctxBar.classList.remove("hidden");
      ctxBar.innerHTML = `
        <span>🎯 当前专项练习：<b>${escHtml(quizContextInfo.label)}</b></span>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          ${quizContextInfo.backSheetId ? `<button class="btn-mini" id="backToSheetBtn">← 返回该节考点</button>` : ""}
          <button class="btn-mini primary" id="exitCustomQuizBtn">切回完整题库</button>
        </div>
      `;
      document.getElementById("backToSheetBtn")?.addEventListener("click", () => {
        sheetCourse = quizContextInfo.backCourseId; sheetViewMode = "outline";
        collapsedSheets.delete(quizContextInfo.backSheetId);
        switchView("cheatsheet");
        setTimeout(() => document.getElementById(`sheet-${quizContextInfo.backSheetId}`)?.scrollIntoView({ behavior: "smooth", block: "start" }), 40);
      });
      document.getElementById("exitCustomQuizBtn")?.addEventListener("click", () => {
        quizContextInfo = null; buildQuizQueue(); renderQuiz();
      });
    } else {
      ctxBar.classList.add("hidden");
    }

    const stage = document.getElementById("quizStage");
    const dots = document.getElementById("quizDots");
    const prog = document.getElementById("quizProgressText");
    const mini = document.getElementById("quizMiniStats");

    if (!quizQueue.length) {
      stage.innerHTML = `<div class="empty-state">当前筛选下没有题目啦！（如果你选了“仅刷未做”，说明这一科已经全部刷完 🎉）</div>`;
      dots.innerHTML = ""; prog.textContent = "0 / 0"; mini.textContent = "";
      return;
    }

    const q = quizQueue[quizIndex];
    const multi = isMultiQ(q);
    const ansSet = new Set(getCorrectAnswers(q));
    const picked = quizSessionAnswers[q.id];
    const draftArr = multi ? (inLiveExam => inLiveExam ? (Array.isArray(picked) ? picked : []) : (quizMultiDraft[q.id] || []))(examMode && !examSubmitted) : [];
    const inLiveExam = examMode && !examSubmitted;
    const reveal = inLiveExam ? false : (picked !== undefined || (examMode && examSubmitted));
    const isCorrect = reveal && isPickCorrect(q, picked);

    const hist = state.answered[q.id];
    const mist = state.mistakes[q.id];
    const histBadge = mist
      ? `<span class="tag-chip warn">📕 错题本 ×${mist.count}</span>`
      : (hist?.correct ? `<span class="tag-chip" style="background:var(--good-soft);color:var(--good)">✓ 历史已对</span>` : "");

    const pickedSet = new Set(Array.isArray(picked) ? picked : (picked !== undefined ? [picked] : []));
    const draftSet = new Set(draftArr);

    stage.innerHTML = `
      <div class="q-meta">
        <span class="tag-chip" style="color:${q.accent}">${escHtml(q.courseName)}</span>
        <span class="tag-chip">${escHtml(q.chapter)}</span>
        ${multi ? `<span class="tag-chip multi-chip">多选题</span>` : ""}
        <span class="tag-chip ${q.difficulty === "难题" ? "warn" : ""}">${escHtml(q.difficulty)}</span>
        ${histBadge}
        ${q.isCustom ? `<button class="del-custom-btn" id="delCustomQBtn">删除此题</button>` : ""}
        <span class="muted" style="margin-left:auto">第 ${quizIndex + 1} / ${quizQueue.length} 题</span>
      </div>
      <div class="q-stem">${escHtml(q.stem)}</div>
      ${q.code ? `<pre class="code-block">${escHtml(q.code)}</pre>` : ""}
      <div class="options-list">
        ${q.options.map((opt, idx) => {
          let cls = "";
          if (inLiveExam) {
            if (multi ? pickedSet.has(idx) : idx === picked) cls = "selected";
          } else if (reveal) {
            if (ansSet.has(idx)) cls = "correct";
            else if (pickedSet.has(idx)) cls = "wrong";
          } else if (multi && draftSet.has(idx)) {
            cls = "selected";
          }
          const checkMark = multi ? `<span class="opt-check">${(reveal ? pickedSet.has(idx) : (inLiveExam ? pickedSet.has(idx) : draftSet.has(idx))) ? "☑" : "☐"}</span>` : "";
          return `<button class="opt-btn ${cls}" data-opt="${idx}" ${reveal ? "disabled" : ""}>${checkMark}${escHtml(opt)}</button>`;
        }).join("")}
      </div>
      ${multi && !reveal && !inLiveExam ? `
        <div class="multi-submit-row">
          <button class="btn primary" id="submitMultiBtn" ${draftArr.length ? "" : "disabled"}>✓ 确认提交多选（已选 ${draftArr.map(i => "ABCDEFGH"[i]).join("") || "无"}）</button>
          <span class="muted" style="font-size:12px">多选规则：全对得分，少选/多选/错选不得分（快捷键 1-4 勾选，Enter 提交）</span>
        </div>
      ` : ""}
      ${reveal ? `
        <div class="explain-box ${isCorrect ? "ok" : "err"}">
          <b>${isCorrect ? "✅ 回答正确！" : (picked === undefined || (Array.isArray(picked) && !picked.length) ? `⚪ 未作答，正确答案是 ${formatAnswerLetters(q)}` : `❌ 答错了，正确答案是 ${formatAnswerLetters(q)}`)}</b>
          <div style="margin-top:6px;">${escHtml(q.explanation)}</div>
          <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap;">
            ${isCorrect && state.mistakes[q.id] ? `<button class="btn-mini primary" id="clearThisMistakeBtn">✓ 彻底掌握，移出错题本</button>` : ""}
            ${isCorrect && !state.mistakes[q.id] ? `<button class="btn-mini" id="bookmarkGuessBtn">⭐ 蒙对的，收进错题本巩固</button>` : ""}
          </div>
        </div>
      ` : ""}
      <div class="quiz-foot">
        <button class="btn ghost" id="prevQBtn" ${quizIndex === 0 ? "disabled" : ""}>← 上一题</button>
        ${inLiveExam && quizIndex === quizQueue.length - 1
          ? `<button class="btn primary" id="footSubmitExamBtn">📩 交卷判分</button>`
          : `<button class="btn primary" id="nextQBtn" ${quizIndex >= quizQueue.length - 1 ? "disabled" : ""}>下一题 →</button>`}
      </div>
    `;

    stage.querySelectorAll("[data-opt]").forEach(btn => {
      btn.onclick = () => submitAnswer(q, Number(btn.dataset.opt));
    });
    const subMultiBtn = document.getElementById("submitMultiBtn");
    if (subMultiBtn) subMultiBtn.onclick = () => commitMultiAnswer(q);

    const delBtn = document.getElementById("delCustomQBtn");
    if (delBtn) {
      delBtn.onclick = () => {
        state.customQuestions = (state.customQuestions || []).filter(x => x.id !== q.id);
        delete state.mistakes[q.id];
        saveState();
        buildQuizQueue();
        renderQuiz();
      };
    }

    const clearBtn = document.getElementById("clearThisMistakeBtn");
    if (clearBtn) clearBtn.onclick = () => { delete state.mistakes[q.id]; saveState(); renderQuiz(); };

    const guessBtn = document.getElementById("bookmarkGuessBtn");
    if (guessBtn) {
      guessBtn.onclick = () => {
        state.mistakes[q.id] = { count: 1, note: "蒙对的题，考前再看一遍！", updatedAt: Date.now() };
        saveState();
        renderQuiz();
      };
    }

    document.getElementById("prevQBtn").onclick = () => { if (quizIndex > 0) { quizIndex--; renderQuiz(); } };
    const nextBtn = document.getElementById("nextQBtn");
    if (nextBtn) nextBtn.onclick = () => { if (quizIndex < quizQueue.length - 1) { quizIndex++; renderQuiz(); } };
    const footSub = document.getElementById("footSubmitExamBtn");
    if (footSub) footSub.onclick = submitMockExam;

    // 答题卡（超过50题自动按50题分页，避免手机端一次渲染数百个按钮引发重排卡顿）
    let sDone = 0, sRight = 0;
    for (let i = 0; i < quizQueue.length; i++) {
      const p = quizSessionAnswers[quizQueue[i].id];
      const hasPick = p !== undefined && (!Array.isArray(p) || p.length > 0);
      if (hasPick) {
        sDone++;
        if (!inLiveExam && isPickCorrect(quizQueue[i], p)) sRight++;
      }
    }

    const PAGE_SIZE = 50;
    const totalPages = Math.max(1, Math.ceil(quizQueue.length / PAGE_SIZE));
    quizDotsPage = Math.floor(quizIndex / PAGE_SIZE);
    const renderDotsPage = () => {
      const start = quizDotsPage * PAGE_SIZE;
      const end = Math.min(quizQueue.length, start + PAGE_SIZE);
      const pagerEl = document.getElementById("quizDotsPager");
      if (pagerEl) {
        if (totalPages > 1) {
          pagerEl.classList.remove("hidden");
          const prevBtn = document.getElementById("qPagePrev");
          const nextBtn = document.getElementById("qPageNext");
          const rangeEl = document.getElementById("qPageRange");
          if (rangeEl) rangeEl.textContent = `${start + 1}-${end} / ${quizQueue.length}`;
          if (prevBtn) { prevBtn.disabled = quizDotsPage === 0; prevBtn.onclick = () => { if (quizDotsPage > 0) { quizDotsPage--; renderDotsPage(); } }; }
          if (nextBtn) { nextBtn.disabled = quizDotsPage >= totalPages - 1; nextBtn.onclick = () => { if (quizDotsPage < totalPages - 1) { quizDotsPage++; renderDotsPage(); } }; }
        } else {
          pagerEl.classList.add("hidden");
        }
      }

      const parts = [];
      for (let idx = start; idx < end; idx++) {
        const item = quizQueue[idx];
        const p = quizSessionAnswers[item.id];
        const hasPick = p !== undefined && (!Array.isArray(p) || p.length > 0);
        let cls = idx === quizIndex ? "current" : "";
        if (hasPick) {
          if (inLiveExam) cls += " picked";
          else if (isPickCorrect(item, p)) cls += " right";
          else cls += " wrong";
        } else if (examMode && examSubmitted) {
          cls += " wrong";
        }
        parts.push(`<button class="q-dot ${cls}" data-dot="${idx}">${idx + 1}</button>`);
      }
      dots.innerHTML = parts.join("");
    };
    renderDotsPage();
    dots.onclick = e => {
      const b = e.target.closest("[data-dot]");
      if (!b) return;
      quizIndex = Number(b.dataset.dot);
      renderQuiz();
    };

    prog.textContent = `${sDone} / ${quizQueue.length}`;
    mini.innerHTML = inLiveExam
      ? `<span>已填涂：<b>${sDone}</b> 题</span><span>剩余：<b>${quizQueue.length - sDone}</b> 题</span>`
      : `<span>本轮答对：<b>${sRight}</b></span><span>正确率：<b>${sDone ? Math.round((sRight / sDone) * 100) : 0}%</b></span>`;
  }

  function commitMultiAnswer(q) {
    if (quizSessionAnswers[q.id] !== undefined) return;
    const arr = (quizMultiDraft[q.id] || []).slice().sort((a, b) => a - b);
    if (!arr.length) return;
    const correct = isPickCorrect(q, arr);
    quizSessionAnswers[q.id] = arr;
    delete quizMultiDraft[q.id];

    const prev = state.answered[q.id];
    state.answered[q.id] = { chosen: arr, correct, attempts: (prev?.attempts || 0) + 1 };
    if (!correct) {
      const m = state.mistakes[q.id] || { count: 0, note: "" };
      state.mistakes[q.id] = { count: m.count + 1, note: m.note, updatedAt: Date.now() };
    }
    recordStudyActivity(1);
    saveState();
    renderQuiz();
  }

  function submitAnswer(q, choiceIdx) {
    if (isMultiQ(q)) {
      if (examMode && !examSubmitted) {
        const cur = new Set(Array.isArray(quizSessionAnswers[q.id]) ? quizSessionAnswers[q.id] : []);
        if (cur.has(choiceIdx)) cur.delete(choiceIdx); else cur.add(choiceIdx);
        quizSessionAnswers[q.id] = [...cur].sort((a, b) => a - b);
        renderQuiz();
        return;
      }
      if (quizSessionAnswers[q.id] !== undefined) return;
      const cur = new Set(quizMultiDraft[q.id] || []);
      if (cur.has(choiceIdx)) cur.delete(choiceIdx); else cur.add(choiceIdx);
      quizMultiDraft[q.id] = [...cur].sort((a, b) => a - b);
      renderQuiz();
      return;
    }

    if (examMode && !examSubmitted) {
      quizSessionAnswers[q.id] = choiceIdx;
      renderQuiz();
      return;
    }
    if (quizSessionAnswers[q.id] !== undefined) return;
    const correct = choiceIdx === q.answer;
    quizSessionAnswers[q.id] = choiceIdx;

    const prev = state.answered[q.id];
    state.answered[q.id] = { chosen: choiceIdx, correct, attempts: (prev?.attempts || 0) + 1 };
    if (!correct) {
      const m = state.mistakes[q.id] || { count: 0, note: "" };
      state.mistakes[q.id] = { count: m.count + 1, note: m.note, updatedAt: Date.now() };
    }
    recordStudyActivity(1);
    saveState();
    renderQuiz();
  }

  /* ================= 3.5. Subjective / Essay Practice ================= */
  function renderEssays() {
    renderCourseTabs("essayCourseTabs", essayCourse, id => { essayCourse = id; renderEssays(); });

    const typeTabs = ["all", "名词解释", "简答论述", "材料分析", "计算证明", "代码与设计", "中英翻译"];
    const typeWrap = document.getElementById("essayTypeTabs");
    typeWrap.innerHTML = typeTabs.map(t => `<button class="tab-pill ${t === essayType ? "active" : ""}" data-etype="${t}">${t === "all" ? "全部题型" : t}</button>`).join("");
    typeWrap.querySelectorAll("[data-etype]").forEach(b => { b.onclick = () => { essayType = b.dataset.etype; renderEssays(); }; });

    document.getElementById("onlyWeakEssayBtn").classList.toggle("active-state", essayWeakOnly);

    let list = getAllEssays();
    if (essayCourse !== "all") list = list.filter(e => e.courseId === essayCourse);
    if (essayType !== "all") list = list.filter(e => e.type === essayType);
    if (essayWeakOnly) list = list.filter(e => ((state.essayMastery || {})[e.id] || 0) < 2);
    if (essayShuffleOrder) {
      list = [...list].sort((a, b) => (essayShuffleOrder.get(a.id) ?? 99999) - (essayShuffleOrder.get(b.id) ?? 99999));
    }

    const wrap = document.getElementById("essayContainer");
    if (!list.length) {
      wrap.innerHTML = `<div class="empty-state">当前筛选下没有待练大题啦 🎉（切换科目或题型继续冲刺）</div>`;
      return;
    }

    const rateMeta = [
      { cls: "", label: "未掌握" },
      { cls: "m-fuzzy", label: "写漏几点" },
      { cls: "m-done", label: "稳拿满分" },
    ];

    wrap.innerHTML = list.map(e => {
      const mVal = (state.essayMastery || {})[e.id] || 0;
      const draft = (state.essayDrafts || {})[e.id] || "";
      const isOpen = essayRevealSet.has(e.id);
      return `<article class="essay-card" id="essay-${escHtml(e.id)}">
        <div class="q-meta">
          <span class="tag-chip" style="color:${e.accent}">${escHtml(e.courseName)}</span>
          <span class="tag-chip">${escHtml(e.type)}</span>
          <span class="tag-chip">${escHtml(e.chapter)}</span>
          ${e.isCustom ? `<button class="del-custom-btn" data-del-essay="${escHtml(e.id)}">删</button>` : ""}
          <button class="mastery-btn ${rateMeta[mVal].cls}" style="margin-left:auto" data-essay-rate="${escHtml(e.id)}" title="点击切换自评状态">${rateMeta[mVal].label}</button>
        </div>
        <div class="essay-title">${escHtml(e.title)}</div>
        <div class="essay-prompt">${escHtml(e.prompt)}</div>
        <textarea class="mistake-note" data-essay-draft="${escHtml(e.id)}" placeholder="先默写你的核心思路 / 关键采分点 / 译文或伪代码（自动保存在本地）...">${escHtml(draft)}</textarea>
        <div class="essay-actions">
          <button class="btn-mini primary" data-essay-toggle="${escHtml(e.id)}">${isOpen ? "🙈 收起标准答案" : "👁️ 展开标准答案 & 采分点"}</button>
          <button class="btn-mini ${mVal === 1 ? "active-state" : ""}" data-essay-set="${escHtml(e.id)}:1">🟡 写漏几点</button>
          <button class="btn-mini ${mVal === 2 ? "active-state" : ""}" data-essay-set="${escHtml(e.id)}:2">🟢 稳拿满分</button>
        </div>
        <div class="essay-ans-box ${isOpen ? "" : "hidden"}">
          <div style="font-weight:800;color:var(--good);margin-bottom:6px;">✅ 核心采分关键词：</div>
          <div class="essay-keywords">${(e.keywords || []).map(k => `<span class="kw-pill">${escHtml(k)}</span>`).join("")}</div>
          <div style="margin-top:6px;">${escHtml(e.answer)}</div>
          ${e.tip ? `<div class="point-tip" style="margin-top:8px;">💡 得分提醒：${escHtml(e.tip)}</div>` : ""}
        </div>
      </article>`;
    }).join("");

    const updateEssayCardUI = (id, mVal) => {
      const card = document.getElementById(`essay-${id}`);
      if (!card) return;
      const rateBtn = card.querySelector(`[data-essay-rate="${id}"]`);
      if (rateBtn) {
        rateBtn.className = `mastery-btn ${rateMeta[mVal].cls}`;
        rateBtn.textContent = rateMeta[mVal].label;
      }
      card.querySelectorAll("[data-essay-set]").forEach(b => {
        const v = Number(b.dataset.essaySet.split(":")[1]);
        b.classList.toggle("active-state", mVal === v);
      });
    };

    wrap.querySelectorAll("[data-essay-toggle]").forEach(btn => {
      btn.onclick = () => {
        const id = btn.dataset.essayToggle;
        const card = document.getElementById(`essay-${id}`);
        const box = card?.querySelector(".essay-ans-box");
        if (essayRevealSet.has(id)) {
          essayRevealSet.delete(id);
          box?.classList.add("hidden");
          btn.textContent = "👁️ 展开标准答案 & 采分点";
        } else {
          essayRevealSet.add(id);
          box?.classList.remove("hidden");
          btn.textContent = "🙈 收起标准答案";
        }
      };
    });
    wrap.querySelectorAll("[data-essay-rate]").forEach(btn => {
      btn.onclick = () => {
        const id = btn.dataset.essayRate;
        state.essayMastery = state.essayMastery || {};
        const next = ((state.essayMastery[id] || 0) + 1) % 3;
        state.essayMastery[id] = next;
        if (next === 2) recordStudyActivity(2);
        saveState();
        if (essayWeakOnly && next === 2) renderEssays();
        else updateEssayCardUI(id, next);
      };
    });
    wrap.querySelectorAll("[data-essay-set]").forEach(btn => {
      btn.onclick = () => {
        const [id, v] = btn.dataset.essaySet.split(":");
        const nv = Number(v);
        state.essayMastery = state.essayMastery || {};
        state.essayMastery[id] = nv;
        if (nv === 2) recordStudyActivity(2);
        saveState();
        if (essayWeakOnly && nv === 2) renderEssays();
        else updateEssayCardUI(id, nv);
      };
    });
    wrap.querySelectorAll("[data-del-essay]").forEach(btn => {
      btn.onclick = () => {
        state.customEssays = (state.customEssays || []).filter(x => x.id !== btn.dataset.delEssay);
        clearDataCaches();
        saveState(); renderEssays();
      };
    });
    wrap.querySelectorAll("[data-essay-draft]").forEach(ta => {
      ta.oninput = () => {
        state.essayDrafts = state.essayDrafts || {};
        state.essayDrafts[ta.dataset.essayDraft] = ta.value;
        saveStateDebounced();
      };
    });
  }

  /* ================= 3.8. 期末模拟真卷 (7科 × 3套 + 随机组卷 · 习概严格 4 题型闭卷 100 分) ================= */
  function buildRandomPaper(course) {
    randomPaperSeq++;
    const allQs = course.questions || [];
    const singleQs = allQs.filter(q => !isMultiQ(q));
    const multiQs = allQs.filter(q => isMultiQ(q));
    const allEs = course.essays || [];
    const analysisEs = allEs.filter(e => e.type === "材料分析");
    const shortEs = allEs.filter(e => e.type !== "材料分析");

    if (multiQs.length >= 10 && analysisEs.length >= 2 && shortEs.length >= 3) {
      const pickedS = shuffleArr(singleQs).slice(0, 10);
      const pickedM = shuffleArr(multiQs).slice(0, 10);
      const pickedShort = shuffleArr(shortEs).slice(0, 3).map(e => ({ ...e, pts: 10 }));
      const pickedAna = shuffleArr(analysisEs).slice(0, 2).map(e => ({ ...e, pts: 15 }));
      return {
        id: `${course.id}-random-${randomPaperSeq}`,
        courseId: course.id,
        courseName: course.shortName,
        courseFullName: course.name,
        accent: course.accent,
        code: "随机",
        isFourPart: true,
        title: `${course.shortName} · 🎲 随机闭卷真卷 #${randomPaperSeq}`,
        tag: "10单选×2 + 10多选×2 + 3简答×10 + 2材料分析×15 = 100分",
        mins: 90,
        mcqPts: 2,
        multiPts: 2,
        singleTotal: pickedS.length * 2,
        multiTotal: pickedM.length * 2,
        mcqTotal: (pickedS.length + pickedM.length) * 2,
        singleQuestions: pickedS,
        multiQuestions: pickedM,
        questions: [...pickedS, ...pickedM],
        shortEssays: pickedShort,
        analysisEssays: pickedAna,
        essays: [...pickedShort, ...pickedAna],
      };
    }

    const isLarge = singleQs.length >= 120;
    const mcqCount = isLarge ? 25 : Math.min(20, allQs.length);
    const mcqPts = isLarge ? 2 : 3;
    const essayCount = isLarge ? Math.min(5, allEs.length) : Math.min(4, allEs.length);
    const pickedQ = shuffleArr(singleQs.length >= mcqCount ? singleQs : allQs).slice(0, mcqCount);
    const pickedE = shuffleArr(allEs).slice(0, essayCount);
    const mcqTotal = pickedQ.length * mcqPts;
    const baseEPts = essayCount ? Math.round((100 - mcqTotal) / essayCount) : 0;
    const essaysWithPts = pickedE.map((e, idx) => ({
      ...e,
      pts: idx === pickedE.length - 1 ? (100 - mcqTotal - baseEPts * (pickedE.length - 1)) : baseEPts,
    }));
    return {
      id: `${course.id}-random-${randomPaperSeq}`,
      courseId: course.id,
      courseName: course.shortName,
      courseFullName: course.name,
      accent: course.accent,
      code: "随机",
      isFourPart: false,
      title: `${course.shortName} · 🎲 随机全真模拟卷 #${randomPaperSeq}`,
      tag: "全题库随机打乱抽题 · 每次都是新卷",
      mins: isLarge ? 60 : 50,
      mcqPts,
      multiPts: 0,
      singleTotal: mcqTotal,
      multiTotal: 0,
      mcqTotal,
      singleQuestions: pickedQ,
      multiQuestions: [],
      questions: pickedQ,
      shortEssays: essaysWithPts,
      analysisEssays: [],
      essays: essaysWithPts,
    };
  }

  function buildCoursePapers(course) {
    const allQs = course.questions || [];
    const singleQs = allQs.filter(q => !isMultiQ(q));
    const multiQs = allQs.filter(q => isMultiQ(q));
    const es = course.essays || [];
    const analysisEs = es.filter(e => e.type === "材料分析");
    const shortEs = es.filter(e => e.type !== "材料分析");

    const takeSpaced = (pool, count, offset, usedSet) => {
      const avail = pool.filter(x => !usedSet.has(x.id));
      if (!avail.length || count <= 0) return [];
      const out = [];
      const step = Math.max(1, avail.length / count);
      for (let i = 0; i < count && out.length < avail.length; i++) {
        const idx = Math.floor((i * step + offset) % avail.length);
        const item = avail[idx];
        if (!usedSet.has(item.id)) { usedSet.add(item.id); out.push(item); }
      }
      for (const item of avail) {
        if (out.length >= count) break;
        if (!usedSet.has(item.id)) { usedSet.add(item.id); out.push(item); }
      }
      return out;
    };

    // Special 4-part closed-book exam blueprint (e.g. Xigai: 10 single×2 + 10 multi×2 + 3 short×10 + 2 analysis×15 = 100 pts)
    if (multiQs.length >= 10 && analysisEs.length >= 2 && shortEs.length >= 3) {
      const usedS = new Set(), usedM = new Set(), usedSh = new Set(), usedAn = new Set();
      const specs4 = [
        { code: "A", name: "A 卷 · 闭卷基础通关卷", tag: "10单选×2 + 10多选×2 + 3简答×10 + 2分析×15 = 100分", mins: 90 },
        { code: "B", name: "B 卷 · 闭卷高分进阶卷", tag: "10单选×2 + 10多选×2 + 3简答×10 + 2分析×15 = 100分", mins: 90 },
        { code: "C", name: "C 卷 · 闭卷压轴冲刺卷", tag: "10单选×2 + 10多选×2 + 3简答×10 + 2分析×15 = 100分", mins: 90 },
      ];
      return specs4.map((sp, sIdx) => {
        const locS = new Set(), locM = new Set(), locSh = new Set(), locAn = new Set();
        const freshS = singleQs.filter(x => !usedS.has(x.id));
        const freshM = multiQs.filter(x => !usedM.has(x.id));
        const freshSh = shortEs.filter(x => !usedSh.has(x.id));
        const freshAn = analysisEs.filter(x => !usedAn.has(x.id));
        const pS = takeSpaced(freshS.length >= 10 ? freshS : singleQs, 10, sIdx * 7, locS);
        const pM = takeSpaced(freshM.length >= 10 ? freshM : multiQs, 10, sIdx * 3, locM);
        const pSh = takeSpaced(freshSh.length >= 3 ? freshSh : shortEs, 3, sIdx * 3, locSh).map(e => ({ ...e, pts: 10 }));
        const pAn = takeSpaced(freshAn.length >= 2 ? freshAn : analysisEs, 2, sIdx * 2, locAn).map(e => ({ ...e, pts: 15 }));
        pS.forEach(x => usedS.add(x.id)); pM.forEach(x => usedM.add(x.id));
        pSh.forEach(x => usedSh.add(x.id)); pAn.forEach(x => usedAn.add(x.id));
        return {
          id: `${course.id}-paper-${sp.code}`,
          courseId: course.id,
          courseName: course.shortName,
          courseFullName: course.name,
          accent: course.accent,
          code: sp.code,
          isFourPart: true,
          title: `${course.shortName} · ${sp.name}`,
          tag: sp.tag,
          mins: sp.mins,
          mcqPts: 2,
          multiPts: 2,
          singleTotal: pS.length * 2,
          multiTotal: pM.length * 2,
          mcqTotal: (pS.length + pM.length) * 2,
          singleQuestions: pS,
          multiQuestions: pM,
          questions: [...pS, ...pM],
          shortEssays: pSh,
          analysisEssays: pAn,
          essays: [...pSh, ...pAn],
        };
      });
    }

    const qs = singleQs.length ? singleQs : allQs;
    const isLarge = qs.length >= 120;
    const mcqCount = isLarge ? 25 : Math.min(20, qs.length);
    const mcqPts = isLarge ? 2 : 3;
    const essayCount = isLarge ? Math.min(5, es.length) : Math.min(4, es.length);
    const essayPts = essayCount ? Math.round((100 - mcqCount * mcqPts) / essayCount) : 0;

    const byDiff = { 基础: [], 中等: [], 难题: [] };
    qs.forEach(q => {
      if (q.difficulty === "基础") byDiff["基础"].push(q);
      else if (q.difficulty === "难题") byDiff["难题"].push(q);
      else byDiff["中等"].push(q);
    });

    const specs = [
      { code: "A", name: "A 卷 · 基础通关模拟卷", tag: "夯实基础 · 必拿及格与良好", mins: isLarge ? 60 : 45, ratio: [0.55, 0.35, 0.10], eOffset: 0 },
      { code: "B", name: "B 卷 · 高分进阶模拟卷", tag: "高频易错 · 冲刺 85+ 高分", mins: isLarge ? 60 : 50, ratio: [0.25, 0.50, 0.25], eOffset: Math.floor(es.length / 3) },
      { code: "C", name: "C 卷 · 压轴冲刺密卷", tag: "难题拉分 · 考前全真极限压测", mins: isLarge ? 65 : 55, ratio: [0.15, 0.40, 0.45], eOffset: Math.floor((es.length * 2) / 3) },
    ];

    const usedGlobal = new Set();
    return specs.map((sp, sIdx) => {
      const localUsed = new Set();
      const pickPool = (arr) => {
        const fresh = arr.filter(x => !usedGlobal.has(x.id));
        return fresh.length >= Math.ceil(mcqCount * 0.3) ? fresh : arr;
      };
      const nBasic = Math.round(mcqCount * sp.ratio[0]);
      const nMid = Math.round(mcqCount * sp.ratio[1]);
      const nHard = Math.max(0, mcqCount - nBasic - nMid);

      let pickedQ = [
        ...takeSpaced(pickPool(byDiff["基础"]), nBasic, sIdx * 3, localUsed),
        ...takeSpaced(pickPool(byDiff["中等"]), nMid, sIdx * 5, localUsed),
        ...takeSpaced(pickPool(byDiff["难题"]), nHard, sIdx * 7, localUsed),
      ];
      if (pickedQ.length < mcqCount) {
        pickedQ = [...pickedQ, ...takeSpaced(qs, mcqCount - pickedQ.length, sIdx * 11, localUsed)];
      }
      pickedQ.forEach(q => usedGlobal.add(q.id));

      const pickedE = [];
      for (let i = 0; i < essayCount && i < es.length; i++) {
        pickedE.push(es[(sp.eOffset + i * 2) % es.length]);
      }
      const seenE = new Set();
      const uniqueE = [];
      for (const e of [...pickedE, ...es]) {
        if (!seenE.has(e.id) && uniqueE.length < essayCount) {
          seenE.add(e.id);
          uniqueE.push(e);
        }
      }

      const mcqTotal = pickedQ.length * mcqPts;
      const essayPerPts = uniqueE.map((_, idx) =>
        idx === uniqueE.length - 1 ? (100 - mcqTotal - essayPts * (uniqueE.length - 1)) : essayPts
      );
      const essaysWithPts = uniqueE.map((e, idx) => ({ ...e, pts: essayPerPts[idx] }));

      return {
        id: `${course.id}-paper-${sp.code}`,
        courseId: course.id,
        courseName: course.shortName,
        courseFullName: course.name,
        accent: course.accent,
        code: sp.code,
        isFourPart: false,
        title: `${course.shortName} · ${sp.name}`,
        tag: sp.tag,
        mins: sp.mins,
        mcqPts,
        multiPts: 0,
        singleTotal: mcqTotal,
        multiTotal: 0,
        mcqTotal,
        singleQuestions: pickedQ,
        multiQuestions: [],
        questions: pickedQ,
        shortEssays: essaysWithPts,
        analysisEssays: [],
        essays: essaysWithPts,
      };
    });
  }

  function stopPaperTimer() {
    if (paperTimer) { clearInterval(paperTimer); paperTimer = null; }
  }

  function renderPapersView() {
    const backBtn = document.getElementById("backToPaperListBtn");
    const printBtn = document.getElementById("printPaperBtn");
    const randBtn = document.getElementById("randomPaperBtn");
    const catalog = document.getElementById("paperCatalog");
    const stage = document.getElementById("paperStage");
    const tabsEl = document.getElementById("paperCourseTabs");

    if (activePaper) {
      backBtn?.classList.remove("hidden");
      printBtn?.classList.remove("hidden");
      randBtn?.classList.add("hidden");
      tabsEl?.classList.add("hidden");
      catalog?.classList.add("hidden");
      stage?.classList.remove("hidden");
      renderActivePaper();
      return;
    }

    stopPaperTimer();
    backBtn?.classList.add("hidden");
    printBtn?.classList.add("hidden");
    randBtn?.classList.remove("hidden");
    tabsEl?.classList.remove("hidden");
    catalog?.classList.remove("hidden");
    stage?.classList.add("hidden");

    renderCourseTabs("paperCourseTabs", paperCourse, id => { paperCourse = id; renderPapersView(); });

    const courses = paperCourse === "all" ? getCourses() : getCourses().filter(c => c.id === paperCourse);
    const allPapers = courses.flatMap(c => buildCoursePapers(c));
    const records = state.paperRecords || {};

    catalog.innerHTML = allPapers.map(p => {
      const rec = records[p.id];
      const metaDesc = p.isFourPart
        ? `<span>📝 单选 ${p.singleQuestions.length}(${p.singleTotal}分) · 多选 ${p.multiQuestions.length}(${p.multiTotal}分)</span><span>✍️ 简答 ${p.shortEssays.length}(30分) · 分析 ${p.analysisEssays.length}(30分)</span>`
        : `<span>📝 选择 ${p.questions.length} 题（${p.mcqTotal}分）</span><span>✍️ 大题 ${p.essays.length} 题（${100 - p.mcqTotal}分）</span>`;
      return `<article class="paper-card" style="--card-accent:${p.accent}">
        <div class="q-meta" style="margin-bottom:0">
          <span class="tag-chip" style="color:${p.accent}">${escHtml(p.courseName)}</span>
          <span class="tag-chip">${p.mins} 分钟 · 100 分</span>
          <span class="tag-chip ${p.code === "C" ? "warn" : ""}">${p.code} 卷</span>
        </div>
        <div class="paper-card-title">${escHtml(p.title)}</div>
        <div class="muted" style="font-size:12.5px">${escHtml(p.tag)}</div>
        <div class="paper-meta-line">${metaDesc}</div>
        ${rec ? `<div class="paper-best-pill">🏆 历史最高：${rec.bestScore} / 100 分（客观 ${rec.mcqScore} + 主观 ${rec.essayScore}）</div>` : `<div class="muted" style="font-size:12px">尚未作答</div>`}
        <div style="display:flex;gap:8px;margin-top:auto">
          <button class="btn primary" style="flex:1" data-open-paper="${escHtml(p.id)}">${rec ? "↻ 重新作答" : "▶ 开始限时作答"}</button>
          <button class="btn" data-random-course="${escHtml(p.courseId)}" title="按该科真实题型随机重抽一套新卷">🎲 随机卷</button>
        </div>
      </article>`;
    }).join("");

    catalog.onclick = e => {
      const rbtn = e.target.closest("[data-random-course]");
      if (rbtn) {
        const c = getCourses().find(x => x.id === rbtn.dataset.randomCourse);
        if (c) openMockPaper(buildRandomPaper(c));
        return;
      }
      const btn = e.target.closest("[data-open-paper]");
      if (!btn) return;
      const found = allPapers.find(x => x.id === btn.dataset.openPaper);
      if (found) openMockPaper(found);
    };
  }

  function openMockPaper(paper) {
    stopPaperTimer();
    activePaper = paper;
    paperMcqPicks = {};
    paperEssayScores = {};
    paperSubmitted = false;
    paperRemainSec = paper.mins * 60;
    paperTimer = setInterval(() => {
      if (paperSubmitted || !activePaper) { stopPaperTimer(); return; }
      paperRemainSec--;
      const clk = document.querySelector("#paperClockDisplay");
      if (clk) {
        const m = String(Math.floor(Math.max(0, paperRemainSec) / 60)).padStart(2, "0");
        const s = String(Math.max(0, paperRemainSec) % 60).padStart(2, "0");
        clk.textContent = `${m}:${s}`;
      }
      if (paperRemainSec <= 0) submitMockPaper();
    }, 1000);
    renderPapersView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function computePaperTotals() {
    if (!activePaper) return { singleScore: 0, singleRight: 0, multiScore: 0, multiRight: 0, mcqScore: 0, mcqRight: 0, essayScore: 0, total: 0 };
    let singleRight = 0, multiRight = 0;
    (activePaper.singleQuestions || activePaper.questions).forEach(q => {
      if (isPickCorrect(q, paperMcqPicks[q.id])) singleRight++;
    });
    (activePaper.multiQuestions || []).forEach(q => {
      if (isPickCorrect(q, paperMcqPicks[q.id])) multiRight++;
    });
    const singleScore = singleRight * activePaper.mcqPts;
    const multiScore = multiRight * (activePaper.multiPts || activePaper.mcqPts);
    const mcqRight = singleRight + multiRight;
    const mcqScore = singleScore + multiScore;
    let essayScore = 0;
    activePaper.essays.forEach(e => {
      essayScore += Number(paperEssayScores[e.id] || 0);
    });
    return { singleScore, singleRight, multiScore, multiRight, mcqScore, mcqRight, essayScore, total: mcqScore + essayScore };
  }

  function savePaperRecord() {
    if (!activePaper || !paperSubmitted) return;
    const t = computePaperTotals();
    state.paperRecords = state.paperRecords || {};
    const prev = state.paperRecords[activePaper.id];
    state.paperRecords[activePaper.id] = {
      bestScore: Math.max(t.total, prev?.bestScore || 0),
      lastScore: t.total,
      mcqScore: t.mcqScore,
      essayScore: t.essayScore,
      updatedAt: Date.now(),
    };
    saveState();
  }

  function submitMockPaper() {
    if (!activePaper || paperSubmitted) return;
    stopPaperTimer();
    paperSubmitted = true;

    activePaper.questions.forEach(q => {
      const picked = paperMcqPicks[q.id];
      const hasPick = picked !== undefined && (!Array.isArray(picked) || picked.length > 0);
      const correct = isPickCorrect(q, picked);
      if (hasPick) {
        const prev = state.answered[q.id];
        state.answered[q.id] = { chosen: picked, correct, attempts: (prev?.attempts || 0) + 1 };
      }
      if (!correct) {
        const m = state.mistakes[q.id] || { count: 0, note: "" };
        state.mistakes[q.id] = { count: m.count + 1, note: m.note, updatedAt: Date.now() };
      }
    });
    activePaper.essays.forEach(e => {
      if (paperEssayScores[e.id] === undefined) paperEssayScores[e.id] = Math.round(e.pts * 0.6);
    });
    recordStudyActivity(8);
    savePaperRecord();
    renderActivePaper();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderActivePaper() {
    const stage = document.getElementById("paperStage");
    if (!stage || !activePaper) return;
    const p = activePaper;
    const m = String(Math.floor(Math.max(0, paperRemainSec) / 60)).padStart(2, "0");
    const s = String(Math.max(0, paperRemainSec) % 60).padStart(2, "0");
    const countAnswered = () => p.questions.filter(q => {
      const v = paperMcqPicks[q.id];
      return v !== undefined && (!Array.isArray(v) || v.length > 0);
    }).length;
    const answeredCnt = countAnswered();
    const totals = computePaperTotals();
    const grade = totals.total >= 85 ? "🏆 优秀（稳拿高绩点）" : totals.total >= 75 ? "✅ 良好（再补几处细节冲优秀）" : totals.total >= 60 ? "🟡 及格（重点复盘红色错题）" : "🔥 需加强（错题已自动收进错题本）";

    const renderMcqCard = (q, idx, pts, multi) => {
      const picked = paperMcqPicks[q.id];
      const pickedSet = new Set(Array.isArray(picked) ? picked : (picked !== undefined ? [picked] : []));
      const ansSet = new Set(getCorrectAnswers(q));
      const isRight = paperSubmitted && isPickCorrect(q, picked);
      return `<div class="paper-q-item" data-pq-id="${escHtml(q.id)}">
        <div class="q-meta">
          <span class="tag-chip">第 ${idx + 1} 题 · ${pts} 分</span>
          ${multi ? `<span class="tag-chip multi-chip">多选题</span>` : ""}
          <span class="tag-chip">${escHtml(q.chapter)}</span>
          <span class="tag-chip ${q.difficulty === "难题" ? "warn" : ""}">${escHtml(q.difficulty)}</span>
        </div>
        <div class="q-stem" style="font-size:15px">${escHtml(q.stem)}</div>
        ${q.code ? `<pre class="code-block">${escHtml(q.code)}</pre>` : ""}
        <div class="options-list">
          ${q.options.map((opt, oIdx) => {
            let cls = "";
            if (!paperSubmitted) {
              if (pickedSet.has(oIdx)) cls = "selected";
            } else {
              if (ansSet.has(oIdx)) cls = "correct";
              else if (pickedSet.has(oIdx)) cls = "wrong";
            }
            const checkMark = multi ? `<span class="opt-check">${pickedSet.has(oIdx) ? "☑" : "☐"}</span>` : "";
            return `<button class="opt-btn ${cls}" data-pq="${escHtml(q.id)}" data-po="${oIdx}" data-pmulti="${multi ? "1" : "0"}" ${paperSubmitted ? "disabled" : ""}>${checkMark}${escHtml(opt)}</button>`;
          }).join("")}
        </div>
        ${paperSubmitted ? `
          <div class="explain-box ${isRight ? "ok" : "err"}">
            <b>${isRight ? "✅ 正确" : `❌ 正确答案：${formatAnswerLetters(q)}`}</b>
            <div style="margin-top:4px">${escHtml(q.explanation)}</div>
          </div>
        ` : ""}
      </div>`;
    };

    const renderEssayCard = (e, idx, labelPrefix) => {
      const draft = (state.essayDrafts || {})[e.id] || "";
      const curScore = paperEssayScores[e.id] ?? 0;
      const steps = e.pts === 15 ? [0, 6, 9, 12, 15] : [0, Math.round(e.pts * 0.4), Math.round(e.pts * 0.6), Math.round(e.pts * 0.8), e.pts];
      return `<div class="paper-q-item">
        <div class="q-meta">
          <span class="tag-chip">${labelPrefix} ${idx + 1} · ${e.pts} 分</span>
          <span class="tag-chip">${escHtml(e.type)}</span>
          <span class="tag-chip">${escHtml(e.chapter)}</span>
        </div>
        <div class="essay-title">${escHtml(e.title)}</div>
        <div class="essay-prompt">${escHtml(e.prompt)}</div>
        <textarea class="mistake-note" data-pe-draft="${escHtml(e.id)}" placeholder="在此作答或列核心步骤与采分点（自动保存在本地）...">${escHtml(draft)}</textarea>
        ${paperSubmitted ? `
          <div class="essay-ans-box">
            <div style="font-weight:800;color:var(--good);margin-bottom:6px">✅ 标准答案与采分点：</div>
            <div class="essay-keywords">${(e.keywords || []).map(k => `<span class="kw-pill">${escHtml(k)}</span>`).join("")}</div>
            <div style="margin-top:6px">${escHtml(e.answer)}</div>
          </div>
          <div class="paper-score-row">
            <span>对照采分点自评得分（满分 ${e.pts} 分）：</span>
            ${steps.map(v => `<button class="btn-mini ${curScore === v ? "primary" : ""}" data-pe-score="${escHtml(e.id)}" data-pe-val="${v}">${v} 分</button>`).join("")}
          </div>
        ` : ""}
      </div>`;
    };

    stage.innerHTML = `
      <div class="paper-topbar">
        <div>
          <div style="font-weight:800;font-size:15px">${escHtml(p.title)}</div>
          <div class="muted" style="font-size:12px" id="paperAnsweredHint">客观题已答 ${answeredCnt} / ${p.questions.length} 题 · 共 100 分</div>
        </div>
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
          ${!paperSubmitted ? `<span class="exam-clock" id="paperClockDisplay">${m}:${s}</span><button class="btn primary" id="submitPaperNowBtn">📩 交卷判分</button>` : `<button class="btn" id="newRandomPaperBtn">🎲 换一套随机卷</button><button class="btn primary" id="retryPaperBtn">↻ 再做一遍</button>`}
        </div>
      </div>

      ${paperSubmitted ? `
        <div class="paper-total-banner" id="paperTotalBanner">
          <div class="exam-score-head">
            <div>
              <div class="muted">本套模拟卷总分（选择题自动判分 + 主观大题自评，可在下方点击给分实时更新）</div>
              <div class="exam-score-big" id="paperTotalScoreText">${totals.total} <span style="font-size:18px;font-weight:700">/ 100 分</span></div>
              <div style="font-size:13.5px;margin-top:4px" id="paperGradeText">${grade}</div>
            </div>
            <div style="display:flex;flex-direction:column;gap:6px;font-size:13px">
              ${p.isFourPart
                ? `<span>📝 单选：<b>${totals.singleScore} / ${p.singleTotal}</b> 分（对 ${totals.singleRight}/${p.singleQuestions.length}） · 多选：<b>${totals.multiScore} / ${p.multiTotal}</b> 分（对 ${totals.multiRight}/${p.multiQuestions.length}）</span>`
                : `<span>📝 客观选择：<b>${totals.mcqScore} / ${p.mcqTotal}</b> 分（对 ${totals.mcqRight}/${p.questions.length} 题）</span>`}
              <span>✍️ 主观大题：<b id="paperEssayScoreText">${totals.essayScore}</b> / ${100 - p.mcqTotal} 分</span>
            </div>
          </div>
          <div class="star-nudge-bar">
            <span>🎉 刚做完一套 100 分制期末真卷！开源免费维护不易，觉得好用欢迎给项目点颗星收藏备用</span>
            <a href="https://github.com/hhhp25534-wq/finals-hub" target="_blank" rel="noopener noreferrer">⭐ GitHub 点星收藏 ↗</a>
          </div>
        </div>
      ` : ""}

      <div id="paperMcqList">
        <div class="paper-sec-title">一、单项选择题（共 ${p.singleQuestions.length} 题，每题 ${p.mcqPts} 分，共 ${p.singleTotal} 分）</div>
        ${p.singleQuestions.map((q, idx) => renderMcqCard(q, idx, p.mcqPts, false)).join("")}
        ${p.isFourPart ? `
          <div class="paper-sec-title">二、多项选择题（共 ${p.multiQuestions.length} 题，每题 ${p.multiPts} 分，共 ${p.multiTotal} 分；少选、多选、错选均不得分）</div>
          ${p.multiQuestions.map((q, idx) => renderMcqCard(q, idx, p.multiPts, true)).join("")}
        ` : ""}
      </div>

      <div id="paperEssayList">
        ${p.isFourPart ? `
          <div class="paper-sec-title">三、简答题（共 ${p.shortEssays.length} 题，每题 10 分，共 30 分）</div>
          ${p.shortEssays.map((e, idx) => renderEssayCard(e, idx, "简答题")).join("")}
          <div class="paper-sec-title">四、材料分析题（共 ${p.analysisEssays.length} 题，每题 15 分，共 30 分）</div>
          ${p.analysisEssays.map((e, idx) => renderEssayCard(e, idx, "分析题")).join("")}
        ` : `
          <div class="paper-sec-title">二、主观综合大题（共 ${p.essays.length} 题，共 ${100 - p.mcqTotal} 分）</div>
          ${p.essays.map((e, idx) => renderEssayCard(e, idx, "大题")).join("")}
        `}
      </div>

      ${!paperSubmitted ? `<div style="display:flex;justify-content:center;margin:20px 0"><button class="btn primary" id="submitPaperBottomBtn" style="padding:12px 28px;font-size:15px">📩 全部答完，立即交卷判分</button></div>` : ""}
    `;

    // Event delegation for both single & multi-choice MCQs (zero full re-render on tap!)
    stage.querySelector("#paperMcqList")?.addEventListener("click", e => {
      if (paperSubmitted) return;
      const btn = e.target.closest("[data-pq]");
      if (!btn) return;
      const qid = btn.dataset.pq;
      const oIdx = Number(btn.dataset.po);
      const multi = btn.dataset.pmulti === "1";
      const card = btn.closest(".paper-q-item");
      if (multi) {
        const cur = new Set(Array.isArray(paperMcqPicks[qid]) ? paperMcqPicks[qid] : []);
        if (cur.has(oIdx)) cur.delete(oIdx); else cur.add(oIdx);
        paperMcqPicks[qid] = [...cur].sort((a, b) => a - b);
        card?.querySelectorAll(".opt-btn").forEach(b => {
          const on = cur.has(Number(b.dataset.po));
          b.classList.toggle("selected", on);
          const ck = b.querySelector(".opt-check");
          if (ck) ck.textContent = on ? "☑" : "☐";
        });
      } else {
        paperMcqPicks[qid] = oIdx;
        card?.querySelectorAll(".opt-btn").forEach(b => b.classList.toggle("selected", Number(b.dataset.po) === oIdx));
      }
      const hint = stage.querySelector("#paperAnsweredHint");
      if (hint) hint.textContent = `客观题已答 ${countAnswered()} / ${p.questions.length} 题 · 共 100 分`;
    });

    const eList = stage.querySelector("#paperEssayList");
    eList?.addEventListener("input", e => {
      const ta = e.target.closest("[data-pe-draft]");
      if (!ta) return;
      state.essayDrafts = state.essayDrafts || {};
      state.essayDrafts[ta.dataset.peDraft] = ta.value;
      saveStateDebounced();
    });
    eList?.addEventListener("click", e => {
      const btn = e.target.closest("[data-pe-score]");
      if (!btn) return;
      const eid = btn.dataset.peScore;
      const val = Number(btn.dataset.peVal);
      paperEssayScores[eid] = val;
      btn.parentNode.querySelectorAll("[data-pe-score]").forEach(b => b.classList.toggle("primary", Number(b.dataset.peVal) === val));
      const t = computePaperTotals();
      const totEl = stage.querySelector("#paperTotalScoreText");
      if (totEl) totEl.innerHTML = `${t.total} <span style="font-size:18px;font-weight:700">/ 100 分</span>`;
      const esEl = stage.querySelector("#paperEssayScoreText");
      if (esEl) esEl.textContent = String(t.essayScore);
      const grEl = stage.querySelector("#paperGradeText");
      if (grEl) grEl.textContent = t.total >= 85 ? "🏆 优秀（稳拿高绩点）" : t.total >= 75 ? "✅ 良好（再补几处细节冲优秀）" : t.total >= 60 ? "🟡 及格（重点复盘红色错题）" : "🔥 需加强（错题已自动收进错题本）";
      savePaperRecord();
    });

    stage.querySelector("#submitPaperNowBtn")?.addEventListener("click", submitMockPaper);
    stage.querySelector("#submitPaperBottomBtn")?.addEventListener("click", submitMockPaper);
    stage.querySelector("#retryPaperBtn")?.addEventListener("click", () => openMockPaper(activePaper));
    stage.querySelector("#newRandomPaperBtn")?.addEventListener("click", () => {
      const c = getCourses().find(x => x.id === p.courseId);
      if (c) openMockPaper(buildRandomPaper(c));
    });
  }

  /* ================= 4. Mistakes Vault ================= */
  function renderMistakes() {
    renderCourseTabs("mistakeCourseTabs", mistakeCourse, id => { mistakeCourse = id; renderMistakes(); });
    const allQMap = Object.fromEntries(getAllQuestions().map(q => [q.id, q]));
    let list = Object.entries(state.mistakes).map(([id, info]) => ({ q: allQMap[id], info })).filter(x => x.q);
    if (mistakeCourse !== "all") list = list.filter(x => x.q.courseId === mistakeCourse);
    list.sort((a, b) => (b.info.updatedAt || 0) - (a.info.updatedAt || 0));

    const wrap = document.getElementById("mistakesContainer");
    if (!list.length) {
      wrap.innerHTML = `<div class="empty-state">🎉 错题本是空的！去「高频刷题」或「仿真模考」检验掌握度，答错会自动收录到这里。</div>`;
      return;
    }

    wrap.innerHTML = list.map(({ q, info }) => `
      <div class="mistake-card">
        <div class="q-meta">
          <span class="tag-chip" style="color:${q.accent}">${escHtml(q.courseName)}</span>
          <span class="tag-chip">${escHtml(q.chapter)}</span>
          <span class="tag-chip warn">错 ${info.count} 次</span>
          <button class="btn-mini" style="margin-left:auto" data-remove-m="${escHtml(q.id)}">✓ 已掌握移出</button>
        </div>
        <div class="q-stem" style="font-size:15px">${escHtml(q.stem)}</div>
        ${q.code ? `<pre class="code-block">${escHtml(q.code)}</pre>` : ""}
        <div style="margin-top:8px;font-size:13.5px;color:var(--good);font-weight:700">正确答案：${isMultiQ(q) ? `${formatAnswerLetters(q)}（${getCorrectAnswers(q).map(i => escHtml(q.options[i])).join("；")}）` : escHtml(q.options[q.answer])}</div>
        <div class="muted" style="margin-top:5px;line-height:1.65">${escHtml(q.explanation)}</div>
        <textarea class="mistake-note" data-note-m="${escHtml(q.id)}" placeholder="写一句你自己的防踩坑复盘笔记（自动保存）...">${escHtml(info.note || "")}</textarea>
      </div>
    `).join("");

    wrap.querySelectorAll("[data-remove-m]").forEach(btn => {
      btn.onclick = () => { delete state.mistakes[btn.dataset.removeM]; saveState(); renderMistakes(); };
    });
    wrap.querySelectorAll("[data-note-m]").forEach(ta => {
      ta.oninput = () => {
        const id = ta.dataset.noteM;
        if (state.mistakes[id]) { state.mistakes[id].note = ta.value; saveStateDebounced(); }
      };
    });
  }

  /* ================= 5A. Lab: Exact K-Map Solver ================= */
  let kVars = 4;
  let kValues = new Array(16).fill(0);
  const GRAY2 = [0, 1, 3, 2];
  const GRAY2_STR = ["00", "01", "11", "10"];

  function solveQuineMcCluskey(numVars, vals) {
    const total = 1 << numVars;
    const ones = [], dcs = [];
    for (let i = 0; i < total; i++) {
      if (vals[i] === 1) ones.push(i);
      else if (vals[i] === 2) dcs.push(i);
    }
    if (!ones.length) return { expr: "0", groups: [], ones, dcs };
    if (ones.length + dcs.length === total) {
      return { expr: "1", groups: [{ term: "1", cells: [...ones, ...dcs] }], ones, dcs };
    }

    const allTerms = [...ones, ...dcs].map(m => ({ bits: m, mask: 0, cells: [m] }));
    let current = allTerms;
    const primes = new Map();

    while (current.length) {
      const used = new Set();
      const nextMap = new Map();
      for (let i = 0; i < current.length; i++) {
        for (let j = i + 1; j < current.length; j++) {
          const a = current[i], b = current[j];
          if (a.mask !== b.mask) continue;
          const diff = (a.bits ^ b.bits) & ~a.mask;
          if (diff && (diff & (diff - 1)) === 0) {
            used.add(i); used.add(j);
            const nMask = a.mask | diff;
            const nBits = a.bits & ~nMask;
            const key = `${nBits}_${nMask}`;
            if (!nextMap.has(key)) {
              nextMap.set(key, {
                bits: nBits, mask: nMask,
                cells: [...new Set([...a.cells, ...b.cells])].sort((x, y) => x - y)
              });
            }
          }
        }
      }
      current.forEach((t, idx) => {
        if (!used.has(idx)) {
          const key = `${t.bits}_${t.mask}`;
          if (!primes.has(key)) primes.set(key, t);
        }
      });
      current = [...nextMap.values()];
    }

    const varNames = numVars === 4 ? ["A", "B", "C", "D"] : ["A", "B", "C"];
    const piList = [...primes.values()].map(p => {
      let term = "", litCount = 0;
      for (let b = numVars - 1; b >= 0; b--) {
        if (p.mask & (1 << b)) continue;
        litCount++;
        const vName = varNames[numVars - 1 - b];
        term += (p.bits & (1 << b)) ? vName : `${vName}'`;
      }
      const coveredOnes = p.cells.filter(c => vals[c] === 1);
      return { ...p, term: term || "1", litCount, coveredOnes };
    }).filter(p => p.coveredOnes.length > 0);

    const chosen = [];
    const uncovered = new Set(ones);
    let progress = true;
    while (progress && uncovered.size) {
      progress = false;
      for (const m of [...uncovered]) {
        const covering = piList.filter(p => p.coveredOnes.includes(m));
        if (covering.length === 1) {
          const epi = covering[0];
          if (!chosen.includes(epi)) {
            chosen.push(epi);
            epi.coveredOnes.forEach(c => uncovered.delete(c));
            progress = true;
          }
        }
      }
    }

    let bestExtra = null;
    if (uncovered.size) {
      const remList = piList.filter(p => !chosen.includes(p) && p.coveredOnes.some(c => uncovered.has(c)));
      const dfs = (remUncovered, picked) => {
        if (bestExtra && picked.length > bestExtra.length) return;
        if (!remUncovered.size) {
          const lits = arr => arr.reduce((s, p) => s + p.litCount, 0);
          if (!bestExtra || picked.length < bestExtra.length || (picked.length === bestExtra.length && lits(picked) < lits(bestExtra))) {
            bestExtra = [...picked];
          }
          return;
        }
        const target = [...remUncovered][0];
        for (let i = 0; i < remList.length; i++) {
          const p = remList[i];
          if (!p.coveredOnes.includes(target)) continue;
          const nextUnc = new Set(remUncovered);
          p.coveredOnes.forEach(c => nextUnc.delete(c));
          picked.push(p);
          dfs(nextUnc, picked);
          picked.pop();
        }
      };
      dfs(uncovered, []);
    }

    const finalGroups = [...chosen, ...(bestExtra || [])];
    return { expr: finalGroups.map(g => g.term).join(" + ") || "0", groups: finalGroups, ones, dcs };
  }

  function renderKmap(highlightCells = null) {
    const rows = kVars === 4 ? GRAY2 : [0, 1];
    const rowLabels = kVars === 4 ? GRAY2_STR : ["0", "1"];
    const headerTitle = kVars === 4 ? "AB \\ CD" : "A \\ BC";

    let html = `<table class="kmap-table"><thead><tr><th>${headerTitle}</th>${GRAY2_STR.map(c => `<th>${c}</th>`).join("")}</tr></thead><tbody>`;
    rows.forEach((rVal, rIdx) => {
      html += `<tr><th>${rowLabels[rIdx]}</th>`;
      GRAY2.forEach(cVal => {
        const m = (rVal << 2) | cVal;
        const v = kValues[m];
        const cls = v === 1 ? "v1" : (v === 2 ? "vd" : "");
        const hl = highlightCells && highlightCells.includes(m) ? "box-shadow:inset 0 0 0 3px var(--primary);" : "";
        html += `<td class="kmap-cell ${cls}" style="${hl}" data-m="${m}"><span class="m-idx">m${m}</span><span class="m-val">${v === 2 ? "d" : v}</span></td>`;
      });
      html += `</tr>`;
    });
    html += `</tbody></table>`;
    const wrap = document.getElementById("kmapTableWrap");
    wrap.innerHTML = html;
    wrap.querySelectorAll("[data-m]").forEach(td => {
      td.onclick = () => { const m = Number(td.dataset.m); kValues[m] = (kValues[m] + 1) % 3; renderKmap(); };
    });

    const res = solveQuineMcCluskey(kVars, kValues);
    document.getElementById("kmapExpr").textContent = res.expr;
    const dStr = res.dcs.length ? ` + ∑d(${res.dcs.join(", ")})` : "";
    document.getElementById("kmapMinterms").textContent = `∑m(${res.ones.join(", ")})${dStr}`;

    const gWrap = document.getElementById("kmapGroups");
    if (!res.groups.length) {
      gWrap.innerHTML = `<span class="muted">点击左侧单元格设置 1 或 d</span>`;
    } else {
      gWrap.innerHTML = res.groups.map((g, i) => `<button class="group-badge" data-gidx="${i}" style="cursor:pointer;color:var(--text)"><b>${escHtml(g.term)}</b> (m${g.cells.join(",")})</button>`).join("");
      gWrap.querySelectorAll("[data-gidx]").forEach(b => {
        const cells = res.groups[Number(b.dataset.gidx)].cells;
        b.onmouseenter = () => renderKmap(cells);
        b.onmouseleave = () => renderKmap();
      });
    }
  }

  /* ================= 5B. Lab: Radix & IEEE-754 ================= */
  function renderRadix() {
    const base = Number(document.getElementById("radixBase").value);
    const raw = document.getElementById("radixInput").value.trim().replace(/^0[xXbBoO]/, "");
    const bits = Number(document.getElementById("radixBits").value);
    const out = document.getElementById("radixOutput");

    const parsed = parseInt(raw, base);
    if (!raw || Number.isNaN(parsed)) {
      out.innerHTML = `<div class="radix-box"><div class="rk">提示</div><div class="rv">请输入合法的 ${base} 进制整数</div></div>`;
      return;
    }

    const maxSigned = (1 << (bits - 1)) - 1;
    const minSigned = -(1 << (bits - 1));
    const inTwos = parsed >= minSigned && parsed <= maxSigned;
    const inSignMag = Math.abs(parsed) <= maxSigned;
    const padBin = (n, w) => (n >>> 0).toString(2).padStart(w, "0").slice(-w);
    const fmtGroup = s => s.replace(/(.{4})(?=.)/g, "$1 ");

    let signMag = "溢出 (超出原码范围)", onesComp = "溢出 (超出反码范围)", twosComp = "溢出 (超出补码范围)";
    if (inSignMag) {
      const mag = padBin(Math.abs(parsed), bits - 1);
      signMag = fmtGroup((parsed < 0 ? "1" : "0") + mag);
      onesComp = parsed >= 0 ? fmtGroup("0" + mag) : fmtGroup("1" + mag.split("").map(c => c === "0" ? "1" : "0").join(""));
    }
    if (inTwos) twosComp = fmtGroup(padBin(parsed & (bits === 8 ? 0xFF : 0xFFFF), bits));

    const buf = new ArrayBuffer(4), view = new DataView(buf);
    view.setFloat32(0, parsed, false);
    const u32 = view.getUint32(0, false);
    const fBin = u32.toString(2).padStart(32, "0");

    out.innerHTML = `
      <div class="radix-box"><div class="rk">十进制 (DEC)</div><div class="rv">${parsed}</div></div>
      <div class="radix-box"><div class="rk">真值二进制 / 十六进制 / 八进制</div><div class="rv">${(parsed < 0 ? "-" : "") + Math.abs(parsed).toString(2)}<br>${(parsed < 0 ? "-0x" : "0x") + Math.abs(parsed).toString(16).toUpperCase()} &nbsp;|&nbsp; ${(parsed < 0 ? "-" : "") + Math.abs(parsed).toString(8)} (OCT)</div></div>
      <div class="radix-box"><div class="rk">${bits} 位原码</div><div class="rv">${signMag}</div></div>
      <div class="radix-box"><div class="rk">${bits} 位反码</div><div class="rv">${onesComp}</div></div>
      <div class="radix-box"><div class="rk">${bits} 位补码（期末必考）</div><div class="rv" style="color:var(--good)">${twosComp}</div></div>
      <div class="radix-box"><div class="rk">IEEE 754 单精度浮点 (S|E|M)</div><div class="rv" style="font-size:13px">${fBin[0]} | ${fBin.slice(1,9)} | ${fBin.slice(9)}<br><span style="color:var(--primary)">0x${u32.toString(16).toUpperCase().padStart(8,"0")}</span></div></div>
    `;
  }

  /* ================= 5C. Lab: 74LS138 (+ Full Subtractor) & 74LS194 ================= */
  const ls138 = { G1: 1, G2A: 0, G2B: 0, C: 0, B: 1, A: 1 };
  function renderLS138() {
    const pins = [["G1","G1(高)"],["G2A","G2A'(低)"],["G2B","G2B'(低)"],["C","C(X)"],["B","B(Y)"],["A","A(Bin)"]];
    const ctrl = document.getElementById("ls138Controls");
    ctrl.innerHTML = pins.map(([k, lbl]) => `
      <button class="pin-btn ${ls138[k] ? "high" : ""}" data-p138="${k}">
        <span class="pn">${lbl}</span><span class="pv">${ls138[k]}</span>
      </button>
    `).join("");
    ctrl.querySelectorAll("[data-p138]").forEach(b => { b.onclick = () => { ls138[b.dataset.p138] ^= 1; renderLS138(); }; });

    const enabled = ls138.G1 === 1 && ls138.G2A === 0 && ls138.G2B === 0;
    const idx = (ls138.C << 2) | (ls138.B << 1) | ls138.A;
    document.getElementById("ls138Status").innerHTML = enabled
      ? `✅ 使能有效！CBA = <b>${ls138.C}${ls138.B}${ls138.A}</b> (${idx}) → <b>Y${idx}' = 0</b>（对应最小项 m${idx}'）`
      : `⛔ 芯片被禁止（需 G1=1, G2A'=0, G2B'=0）→ 全部 <b>Y0'~Y7' = 1</b>`;

    const y = Array.from({ length: 8 }, (_, i) => (enabled && i === idx ? 0 : 1));
    document.getElementById("ls138Outputs").innerHTML = y.map((val, i) =>
      `<div class="out-led ${val === 0 ? "low-active" : ""}">Y${i}' = ${val}</div>`
    ).join("");

    // 74LS138 + NAND 实现 1 位全减器联动
    const D = (y[1] && y[2] && y[4] && y[7]) ? 0 : 1;
    const Bout = (y[1] && y[2] && y[3] && y[7]) ? 0 : 1;
    document.getElementById("ls138Subtractor").innerHTML = `
      <b>🔗 1 位全减器外接与非门实时联动（X=C=${ls138.C}, Y=B=${ls138.B}, Bin=A=${ls138.A}）：</b><br>
      差值 <b>D = (Y1'·Y2'·Y4'·Y7')' = <span style="color:${D ? "var(--good)" : "var(--muted)"}">${D}</span></b>
      &nbsp;|&nbsp;
      借位 <b>Bout = (Y1'·Y2'·Y3'·Y7')' = <span style="color:${Bout ? "var(--warn)" : "var(--muted)"}">${Bout}</span></b>
      <br><span class="muted">验算：${ls138.C} - ${ls138.B} - ${ls138.A} = ${ls138.C - ls138.B - ls138.A} ${enabled ? "（输出与真值表一致 ✅）" : "（使能关闭时全输出 0）"}</span>
    `;
  }

  const ls194 = { CR: 1, S1: 0, S0: 1, SR: 1, SL: 0, D0: 1, D1: 0, D2: 1, D3: 1, Q: [0,0,0,0], log: [] };
  function clockLS194() {
    if (ls194.CR === 0) {
      ls194.Q = [0,0,0,0];
      ls194.log.unshift("CR'=0 异步清零 → Q = 0000");
    } else {
      const mode = (ls194.S1 << 1) | ls194.S0;
      const [q0, q1, q2, q3] = ls194.Q;
      if (mode === 0) ls194.log.unshift(`CP↑ [00 保持] → Q = ${ls194.Q.join("")}`);
      else if (mode === 1) {
        ls194.Q = [ls194.SR, q0, q1, q2];
        const win = `${ls194.Q[3]}${ls194.Q[2]}${ls194.Q[1]}${ls194.Q[0]}`;
        ls194.log.unshift(`CP↑ [01 右移 SR=${ls194.SR}] → Q3..Q0=${win}${win === "1011" ? " 🔥 命中 1011 (Z=1)!" : ""}`);
      } else if (mode === 2) {
        ls194.Q = [q1, q2, q3, ls194.SL];
        ls194.log.unshift(`CP↑ [10 左移 SL=${ls194.SL}] → Q0..Q3=${ls194.Q.join("")}`);
      } else {
        ls194.Q = [ls194.D0, ls194.D1, ls194.D2, ls194.D3];
        ls194.log.unshift(`CP↑ [11 并行置数] → Q0..Q3=${ls194.Q.join("")}`);
      }
    }
    ls194.log = ls194.log.slice(0, 12);
    renderLS194();
  }

  function renderLS194() {
    if (ls194.CR === 0) ls194.Q = [0,0,0,0];
    const pins = [["CR","CR'(清零)"],["S1","S1"],["S0","S0"],["SR","SR(右入)"],["SL","SL(左入)"],["D0","D0"],["D1","D1"],["D2","D2"],["D3","D3"]];
    const ctrl = document.getElementById("ls194Controls");
    ctrl.innerHTML = pins.map(([k, lbl]) => `
      <button class="pin-btn ${ls194[k] ? "high" : ""}" data-p194="${k}">
        <span class="pn">${lbl}</span><span class="pv">${ls194[k]}</span>
      </button>
    `).join("");
    ctrl.querySelectorAll("[data-p194]").forEach(b => { b.onclick = () => { ls194[b.dataset.p194] ^= 1; renderLS194(); }; });

    const modeNames = ["00 保持", "01 右移 (Q0←SR)", "10 左移 (Q3←SL)", "11 并行置数"];
    const mName = ls194.CR === 0 ? "⛔ 异步清零中 (CR'=0)" : `当前模式：<b>${modeNames[(ls194.S1 << 1) | ls194.S0]}</b>`;
    const win = `${ls194.Q[3]}${ls194.Q[2]}${ls194.Q[1]}${ls194.Q[0]}`;
    document.getElementById("ls194Status").innerHTML = `${mName} &nbsp;|&nbsp; 滑窗 Q3Q2Q1Q0 = <b>${win}</b> ${win === "1011" ? `<span style="color:var(--good);font-weight:800">✅ Z=1 命中 1011！</span>` : "(Z=0)"}`;
    document.getElementById("ls194Outputs").innerHTML = ls194.Q.map((v, i) => `<div class="out-led ${v ? "active" : ""}">Q${i} = ${v}</div>`).join("");
    document.getElementById("ls194Log").innerHTML = ls194.log.length ? ls194.log.map(l => `<div>${escHtml(l)}</div>`).join("") : "点击「触发上升沿 CP ↑」或「喂入重叠序列 1011011」查看移位记录";
  }

  /* ================= 5D. Lab: C Struct Memory Alignment Visualizer ================= */
  const FIELD_SPECS = {
    char:  { ctype: "char",    size32: 1, align32: 1, size64: 1, align64: 1, color: "#38bdf8" },
    short: { ctype: "short",   size32: 2, align32: 2, size64: 2, align64: 2, color: "#a78bfa" },
    int:   { ctype: "int",     size32: 4, align32: 4, size64: 4, align64: 4, color: "#34d399" },
    float: { ctype: "float",   size32: 4, align32: 4, size64: 4, align64: 4, color: "#2dd4bf" },
    double:{ ctype: "double",  size32: 8, align32: 8, size64: 8, align64: 8, color: "#fbbf24" },
    ptr:   { ctype: "void*",   size32: 4, align32: 4, size64: 8, align64: 8, color: "#f472b6" },
    char3: { ctype: "char[3]", size32: 3, align32: 1, size64: 3, align64: 1, color: "#60a5fa" },
    char5: { ctype: "char[5]", size32: 5, align32: 1, size64: 5, align64: 1, color: "#818cf8" },
  };

  let structFields = [
    { type: "char", name: "a" },
    { type: "double", name: "b" },
    { type: "char", name: "c" },
    { type: "int", name: "d" },
  ];

  function computeStructLayout(fields, archBits, pack) {
    const is64 = archBits === 64;
    let offset = 0, maxAlign = 1, dataBytes = 0;
    const bytes = [];
    const placed = [];

    for (const f of fields) {
      const sp = FIELD_SPECS[f.type];
      if (!sp) continue;
      const sz = is64 ? sp.size64 : sp.size32;
      const natAlign = is64 ? sp.align64 : sp.align32;
      const effAlign = pack > 0 ? Math.min(natAlign, pack) : natAlign;
      if (effAlign > maxAlign) maxAlign = effAlign;

      const pad = (effAlign - (offset % effAlign)) % effAlign;
      for (let i = 0; i < pad; i++) bytes.push({ offset: offset++, label: "PAD", pad: true, color: "" });
      placed.push({ ...f, ctype: sp.ctype, offset, size: sz, align: effAlign, color: sp.color });
      for (let i = 0; i < sz; i++) bytes.push({ offset: offset++, label: f.name, pad: false, color: sp.color });
      dataBytes += sz;
    }

    const structAlign = pack > 0 ? Math.min(maxAlign, pack) : maxAlign;
    const tailPad = offset === 0 ? 0 : (structAlign - (offset % structAlign)) % structAlign;
    for (let i = 0; i < tailPad; i++) bytes.push({ offset: offset++, label: "PAD", pad: true, color: "" });

    const totalSize = offset;
    const padBytes = totalSize - dataBytes;
    const efficiency = totalSize ? Math.round((dataBytes / totalSize) * 100) : 100;
    return { totalSize, dataBytes, padBytes, structAlign, efficiency, placed, bytes };
  }

  function renderStructLab() {
    const arch = Number(document.getElementById("structArch").value);
    const pack = Number(document.getElementById("structPack").value);
    const lay = computeStructLayout(structFields, arch, pack);

    const listEl = document.getElementById("structFieldList");
    listEl.innerHTML = structFields.map((f, i) => {
      const p = lay.placed[i];
      return `<div class="struct-field-item">
        <span class="sf-dot" style="background:${p.color}"></span>
        <span><b>${escHtml(p.ctype)}</b> ${escHtml(f.name)}</span>
        <span class="muted" style="font-size:11px">off=${p.offset}, ${p.size}B</span>
        <div class="sf-btns">
          <button class="btn-mini" data-sf-up="${i}" ${i === 0 ? "disabled" : ""}>↑</button>
          <button class="btn-mini" data-sf-dn="${i}" ${i === structFields.length - 1 ? "disabled" : ""}>↓</button>
          <button class="del-custom-btn" data-sf-del="${i}">✕</button>
        </div>
      </div>`;
    }).join("");

    listEl.querySelectorAll("[data-sf-up]").forEach(b => {
      b.onclick = () => { const i = Number(b.dataset.sfUp); [structFields[i-1], structFields[i]] = [structFields[i], structFields[i-1]]; renderStructLab(); };
    });
    listEl.querySelectorAll("[data-sf-dn]").forEach(b => {
      b.onclick = () => { const i = Number(b.dataset.sfDn); [structFields[i+1], structFields[i]] = [structFields[i], structFields[i+1]]; renderStructLab(); };
    });
    listEl.querySelectorAll("[data-sf-del]").forEach(b => {
      b.onclick = () => { structFields.splice(Number(b.dataset.sfDel), 1); renderStructLab(); };
    });

    const packLine = pack > 0 ? `#pragma pack(${pack})\n` : "";
    const bodyLines = structFields.map(f => {
      const sp = FIELD_SPECS[f.type];
      if (sp.ctype.includes("[")) {
        const [base, arr] = sp.ctype.split("[");
        return `    ${base} ${f.name}[${arr};`;
      }
      return `    ${sp.ctype} ${f.name};`;
    }).join("\n");
    document.getElementById("structCodePreview").textContent = `${packLine}struct Demo {\n${bodyLines}\n};\n// sizeof(struct Demo) == ${lay.totalSize}`;

    document.getElementById("structSummary").innerHTML = `
      <div class="struct-stat"><div class="sk">sizeof(struct)</div><div class="sv" style="color:var(--primary)">${lay.totalSize} B</div></div>
      <div class="struct-stat"><div class="sk">有效数据 / 填充 PAD</div><div class="sv">${lay.dataBytes}B / <span style="color:var(--bad)">${lay.padBytes}B</span></div></div>
      <div class="struct-stat"><div class="sk">整体对齐系数</div><div class="sv">${lay.structAlign} B</div></div>
      <div class="struct-stat"><div class="sk">空间利用率</div><div class="sv" style="color:${lay.efficiency >= 80 ? "var(--good)" : "var(--warn)"}">${lay.efficiency}%</div></div>
    `;

    document.getElementById("structByteGrid").innerHTML = lay.bytes.map(b => b.pad
      ? `<div class="byte-cell pad"><span class="boff">+${b.offset}</span><span class="blbl">PAD</span></div>`
      : `<div class="byte-cell" style="border-color:${b.color};background:${b.color}22;color:${b.color}"><span class="boff">+${b.offset}</span><span class="blbl">${escHtml(b.label)}</span></div>`
    ).join("");
  }

  /* ================= 5E. Lab: Calculus Function + Derivative + Integral Plotter ================= */
  function compileMathExpr(raw) {
    let s = String(raw || "").trim().toLowerCase().replace(/\s+/g, "");
    if (!s || /[^0-9x+\-*/^().,a-z]/.test(s)) return null;
    // Allow only safe identifiers
    const words = s.match(/[a-z]+/g) || [];
    const allowed = new Set(["x", "sin", "cos", "tan", "asin", "acos", "atan", "exp", "ln", "log", "sqrt", "abs", "pi", "e"]);
    if (words.some(w => !allowed.has(w))) return null;

    // Implicit multiplication like 2x, 3sin(x), x(x+1), )(
    s = s.replace(/(\d)(x|[a-z]+\(|\()/g, "$1*$2")
         .replace(/(x|\))(\d|\(|[a-z]+\()/g, "$1*$2")
         .replace(/\^/g, "**")
         .replace(/\bpi\b/g, "Math.PI")
         .replace(/\be\b/g, "Math.E")
         .replace(/\bln\(/g, "Math.log(")
         .replace(/\blog\(/g, "Math.log10(")
         .replace(/\b(sin|cos|tan|asin|acos|atan|exp|sqrt|abs)\(/g, "Math.$1(");
    try {
      const fn = new Function("x", `"use strict"; return (${s});`);
      fn(0.5);
      return fn;
    } catch { return null; }
  }

  function simpsonIntegrate(fn, a, b, n = 400) {
    if (a === b) return 0;
    const sign = a > b ? -1 : 1;
    const lo = Math.min(a, b), hi = Math.max(a, b);
    const h = (hi - lo) / n;
    let sum = 0;
    for (let i = 0; i <= n; i++) {
      const x = lo + i * h;
      let y = fn(x);
      if (!Number.isFinite(y)) y = fn(x + 1e-6);
      if (!Number.isFinite(y)) return NaN;
      sum += (i === 0 || i === n ? 1 : (i % 2 === 1 ? 4 : 2)) * y;
    }
    return sign * (h / 3) * sum;
  }

  function renderCalcPlot() {
    const expr = document.getElementById("calcExprInput").value;
    const x0 = Number(document.getElementById("calcX0").value);
    const a = Number(document.getElementById("calcA").value);
    const b = Number(document.getElementById("calcB").value);
    document.getElementById("calcX0Val").textContent = x0.toFixed(2);
    document.getElementById("calcAVal").textContent = a.toFixed(1);
    document.getElementById("calcBVal").textContent = b.toFixed(1);

    const canvas = document.getElementById("calcCanvas");
    const c = canvas.getContext("2d");
    const W = canvas.width, H = canvas.height;
    c.clearRect(0, 0, W, H);
    c.fillStyle = "#080d17";
    c.fillRect(0, 0, W, H);

    const fn = compileMathExpr(expr);
    const metrics = document.getElementById("calcMetrics");
    if (!fn) {
      metrics.innerHTML = `<div class="radix-box"><div class="rk">表达式错误</div><div class="rv" style="color:var(--bad)">请检查语法，例如 x^3 - 3*x 或 sin(x)/x</div></div>`;
      return;
    }

    const xMin = -5, xMax = 5, yMin = -4, yMax = 4;
    const toX = x => ((x - xMin) / (xMax - xMin)) * W;
    const toY = y => H - ((y - yMin) / (yMax - yMin)) * H;

    // Grid & axes
    c.strokeStyle = "rgba(148,163,184,0.14)";
    c.lineWidth = 1;
    for (let gx = -4; gx <= 4; gx++) {
      c.beginPath(); c.moveTo(toX(gx), 0); c.lineTo(toX(gx), H); c.stroke();
    }
    for (let gy = -3; gy <= 3; gy++) {
      c.beginPath(); c.moveTo(0, toY(gy)); c.lineTo(W, toY(gy)); c.stroke();
    }
    c.strokeStyle = "rgba(226,232,240,0.45)";
    c.lineWidth = 1.5;
    c.beginPath(); c.moveTo(0, toY(0)); c.lineTo(W, toY(0)); c.moveTo(toX(0), 0); c.lineTo(toX(0), H); c.stroke();

    // Definite integral shaded area
    const lo = Math.min(a, b), hi = Math.max(a, b);
    const steps = 160;
    for (let i = 0; i < steps; i++) {
      const x1 = lo + ((hi - lo) * i) / steps;
      const x2 = lo + ((hi - lo) * (i + 1)) / steps;
      const y = fn((x1 + x2) / 2);
      if (!Number.isFinite(y) || Math.abs(y) > 20) continue;
      c.fillStyle = y >= 0 ? "rgba(52,211,153,0.28)" : "rgba(251,113,133,0.28)";
      const px1 = toX(x1), px2 = toX(x2), py0 = toY(0), py = toY(y);
      c.fillRect(px1, Math.min(py0, py), Math.max(1, px2 - px1 + 0.5), Math.abs(py - py0));
    }

    // Function curve
    c.strokeStyle = "#38bdf8";
    c.lineWidth = 2.4;
    c.beginPath();
    let started = false;
    for (let px = 0; px <= W; px += 2) {
      const x = xMin + (px / W) * (xMax - xMin);
      const y = fn(x);
      if (!Number.isFinite(y) || Math.abs(y) > 30) { started = false; continue; }
      const py = toY(y);
      if (!started) { c.moveTo(px, py); started = true; } else c.lineTo(px, py);
    }
    c.stroke();

    // Derivative & tangent line at x0
    const h = 1e-4;
    let y0 = fn(x0);
    if (!Number.isFinite(y0)) y0 = fn(x0 + 1e-6);
    const yp = (fn(x0 + h) - fn(x0 - h)) / (2 * h);
    const ypp = (fn(x0 + h) - 2 * y0 + fn(x0 - h)) / (h * h);

    if (Number.isFinite(y0) && Number.isFinite(yp)) {
      c.save();
      c.strokeStyle = "#fbbf24";
      c.lineWidth = 1.8;
      c.setLineDash([6, 4]);
      c.beginPath();
      c.moveTo(toX(x0 - 2.2), toY(y0 - 2.2 * yp));
      c.lineTo(toX(x0 + 2.2), toY(y0 + 2.2 * yp));
      c.stroke();
      c.restore();

      c.fillStyle = "#fbbf24";
      c.beginPath(); c.arc(toX(x0), toY(y0), 5.5, 0, Math.PI * 2); c.fill();
    }

    const area = simpsonIntegrate(fn, a, b, 400);
    const mono = !Number.isFinite(yp) ? "不可导" : (Math.abs(yp) < 0.03 ? "驻点 (极值候选)" : (yp > 0 ? "严格递增 ↗" : "严格递减 ↘"));
    const conc = !Number.isFinite(ypp) ? "—" : (Math.abs(ypp) < 0.05 ? "疑似拐点" : (ypp > 0 ? "凹函数 (f''>0 ∪)" : "凸函数 (f''<0 ∩)"));

    metrics.innerHTML = `
      <div class="radix-box"><div class="rk">函数值 f(${x0.toFixed(2)})</div><div class="rv">${Number.isFinite(y0) ? y0.toFixed(4) : "无定义"}</div></div>
      <div class="radix-box"><div class="rk">切线斜率 f'(${x0.toFixed(2)})</div><div class="rv" style="color:var(--warn)">${Number.isFinite(yp) ? yp.toFixed(4) : "—"}<div class="muted">${mono}</div></div></div>
      <div class="radix-box"><div class="rk">二阶导 f''(${x0.toFixed(2)})</div><div class="rv">${Number.isFinite(ypp) ? ypp.toFixed(4) : "—"}<div class="muted">${conc}</div></div></div>
      <div class="radix-box"><div class="rk">定积分 ∫[${a.toFixed(1)}, ${b.toFixed(1)}] f(x)dx</div><div class="rv" style="color:var(--good)">${Number.isFinite(area) ? area.toFixed(5) : "发散/不可积"}</div></div>
    `;
  }

  /* ================= 5F. Lab: Intercultural Hofstede & Bilingual Vocab ================= */
  const HOF_COUNTRIES = {
    china:   { name: "中国 (China)",   scores: [80, 20, 66, 30, 87, 24], hall: "高语境 (High-Context) · 兼顾单/多向时间 · 关系与面子优先" },
    usa:     { name: "美国 (USA)",     scores: [40, 91, 62, 46, 26, 68], hall: "低语境 (Low-Context) · 强单向时间 (M-Time) · 直接契约优先" },
    japan:   { name: "日本 (Japan)",   scores: [54, 46, 95, 92, 88, 42], hall: "极高语境 (High-Context) · 强守时与规避风险 · 追求极致细节" },
    germany: { name: "德国 (Germany)", scores: [35, 67, 66, 65, 83, 40], hall: "极低语境 (Low-Context) · 严格单向时间 · 规则与逻辑严密" },
    sweden:  { name: "瑞典 (Sweden)",  scores: [31, 71, 5,  29, 53, 78], hall: "低语境 · 极强女性化维度 (MAS=5，重平等、共识与生活质量)" },
    india:   { name: "印度 (India)",   scores: [77, 48, 56, 40, 51, 26], hall: "高语境 · 强多向时间 (P-Time) · 高权力距离与等级传统" },
  };
  const HOF_DIMS = [
    "PDI 权力距离", "IDV 个人主义", "MAS 男性化(竞争)",
    "UAI 不确定性规避", "LTO 长期导向", "IVR 纵容vs克制"
  ];
  const CHINA_VOCAB = [
    { zh: "人类命运共同体", en: "a community with a shared future for mankind", ex: "China is committed to building a community with a shared future for mankind." },
    { zh: "绿水青山就是金山银山", en: "Lucid waters and lush mountains are invaluable assets", ex: "Unit 3 Beautiful China 核心生态环保金句。" },
    { zh: "新质生产力", en: "new quality productive forces", ex: "Innovation-driven development accelerates new quality productive forces." },
    { zh: "高质量发展", en: "high-quality development", ex: "High-quality development is the primary task in building a modern socialist country." },
    { zh: "全过程人民民主", en: "whole-process people's democracy", ex: "Whole-process people's democracy is the defining feature of socialist democracy." },
    { zh: "讲好中国故事", en: "tell China's stories well", ex: "Cross-cultural competence helps young people tell China's stories well to the world." },
    { zh: "和而不同", en: "harmony without uniformity", ex: "Intercultural dialogue upholds harmony without uniformity rather than assimilation." },
    { zh: "依法治国", en: "law-based governance / the rule of law", ex: "Unit 6 The Rule of Law 核心高频词。" },
    { zh: "科教兴国战略", en: "the strategy of invigorating China through science and education", ex: "Unit 5 Science, Technology and Education 核心词组。" },
    { zh: "文化自信", en: "cultural confidence", ex: "Cultural confidence is a more fundamental, broader, and deeper form of confidence." },
    { zh: "碳达峰、碳中和", en: "carbon peaking and carbon neutrality", ex: "China strives to achieve carbon peaking before 2030 and carbon neutrality before 2060." },
    { zh: "文化折扣", en: "cultural discount", ex: "Cultural discount occurs when media products lose appeal across cultural boundaries." },
  ];
  let vocabIdx = 0, vocabRevealed = false, vocabStreak = 0;

  function renderCultureLab() {
    const selA = document.getElementById("cultureCountryA");
    const selB = document.getElementById("cultureCountryB");
    if (!selA || !selB) return;
    if (!selA.options.length) {
      const opts = Object.entries(HOF_COUNTRIES).map(([k, v]) => `<option value="${k}">${escHtml(v.name)}</option>`).join("");
      selA.innerHTML = opts; selB.innerHTML = opts;
      selA.value = "china"; selB.value = "usa";
    }
    const cA = HOF_COUNTRIES[selA.value] || HOF_COUNTRIES.china;
    const cB = HOF_COUNTRIES[selB.value] || HOF_COUNTRIES.usa;

    document.getElementById("hofstedeBars").innerHTML = HOF_DIMS.map((d, i) => {
      const va = cA.scores[i], vb = cB.scores[i];
      return `<div class="hof-row">
        <div class="hof-head"><span>${d}</span><span class="muted">差值 ${Math.abs(va - vb)}</span></div>
        <div class="hof-track">
          <div class="hof-bar-wrap"><span style="width:46px;color:#ec4899">A ${va}</span><div class="hof-bar" style="width:${va}%;background:#ec4899"></div></div>
          <div class="hof-bar-wrap"><span style="width:46px;color:#38bdf8">B ${vb}</span><div class="hof-bar" style="width:${vb}%;background:#38bdf8"></div></div>
        </div>
      </div>`;
    }).join("");

    document.getElementById("cultureCompareNote").innerHTML = `
      <div><b style="color:#ec4899">A · ${escHtml(cA.name)}</b>：${escHtml(cA.hall)}</div>
      <div style="margin-top:4px;"><b style="color:#38bdf8">B · ${escHtml(cB.name)}</b>：${escHtml(cB.hall)}</div>
    `;
    renderCultureVocab();
  }

  function renderCultureVocab() {
    const box = document.getElementById("cultureVocabBox");
    if (!box) return;
    const item = CHINA_VOCAB[vocabIdx % CHINA_VOCAB.length];
    document.getElementById("vocabScoreTag").textContent = `连对 ${vocabStreak} 题 (${vocabIdx + 1}/${CHINA_VOCAB.length})`;
    box.innerHTML = `
      <div class="muted">请写出以下《传播中国》高频术语的英文权威表达：</div>
      <div class="vocab-zh">${escHtml(item.zh)}</div>
      <input id="vocabTryInput" class="input-ui" placeholder="输入你的英文译法（大小写不敏感，回车核对）..." autocomplete="off" />
      <div id="vocabFeedback" class="${vocabRevealed ? "" : "hidden"}">
        <div class="vocab-en">✅ ${escHtml(item.en)}</div>
        <div class="muted" style="margin-top:4px;">例句/出处：${escHtml(item.ex)}</div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:4px;">
        <button class="btn-mini primary" id="vocabCheckBtn">核对 / 揭晓答案</button>
        <button class="btn-mini" id="vocabNextBtn">下一词 →</button>
      </div>
    `;
    const check = () => {
      const val = (document.getElementById("vocabTryInput")?.value || "").trim().toLowerCase();
      const target = item.en.toLowerCase();
      vocabRevealed = true;
      if (val && (target.includes(val) || val.includes(target.split("/")[0].trim())) && val.length >= 6) {
        vocabStreak++;
        recordStudyActivity(1);
        saveState();
      } else if (val) {
        vocabStreak = 0;
      }
      renderCultureVocab();
    };
    document.getElementById("vocabCheckBtn").onclick = check;
    document.getElementById("vocabTryInput").onkeydown = e => { if (e.key === "Enter") check(); };
    document.getElementById("vocabNextBtn").onclick = () => {
      vocabIdx = (vocabIdx + 1) % CHINA_VOCAB.length;
      vocabRevealed = false;
      renderCultureVocab();
    };
  }

  /* ================= 5G. Lab: Biology Central Dogma & CRISPR PAM Scanner ================= */
  const CODON_TABLE = {
    UUU:"Phe",UUC:"Phe",UUA:"Leu",UUG:"Leu",CUU:"Leu",CUC:"Leu",CUA:"Leu",CUG:"Leu",
    AUU:"Ile",AUC:"Ile",AUA:"Ile",AUG:"Met(起始)",GUU:"Val",GUC:"Val",GUA:"Val",GUG:"Val",
    UCU:"Ser",UCC:"Ser",UCA:"Ser",UCG:"Ser",CCU:"Pro",CCC:"Pro",CCA:"Pro",CCG:"Pro",
    ACU:"Thr",ACC:"Thr",ACA:"Thr",ACG:"Thr",GCU:"Ala",GCC:"Ala",GCA:"Ala",GCG:"Ala",
    UAU:"Tyr",UAC:"Tyr",UAA:"STOP(终止)",UAG:"STOP(终止)",CAU:"His",CAC:"His",CAA:"Gln",CAG:"Gln",
    AAU:"Asn",AAC:"Asn",AAA:"Lys",AAG:"Lys",GAU:"Asp",GAC:"Asp",GAA:"Glu",GAG:"Glu",
    UGU:"Cys",UGC:"Cys",UGA:"STOP(终止)",UGG:"Trp",CGU:"Arg",CGC:"Arg",CGA:"Arg",CGG:"Arg",
    AGU:"Ser",AGC:"Ser",AGA:"Arg",AGG:"Arg",GGU:"Gly",GGC:"Gly",GGA:"Gly",GGG:"Gly",
  };

  function analyzeBioSequence(raw) {
    const template = String(raw || "").toUpperCase().replace(/[^ATCG]/g, "");
    const compDna = { A: "T", T: "A", C: "G", G: "C" };
    const compRna = { A: "U", T: "A", C: "G", G: "C" };
    const coding = template.split("").map(b => compDna[b]).join("");
    const mrna = template.split("").map(b => compRna[b]).join("");

    const codons = [];
    const peptide = [];
    let stopped = false;
    for (let i = 0; i + 3 <= mrna.length; i += 3) {
      const c = mrna.slice(i, i + 3);
      const aa = CODON_TABLE[c] || "???";
      codons.push({ codon: c, aa, afterStop: stopped });
      if (!stopped) {
        if (aa.startsWith("STOP")) stopped = true;
        else peptide.push(aa.replace("(起始)", ""));
      }
    }
    const pamSites = [];
    for (let i = 0; i + 2 <= coding.length; i++) {
      if (coding[i + 1] === "G" && coding[i + 2] === "G") {
        pamSites.push({ pos: i, pam: coding.slice(i, i + 3), cutPos: Math.max(0, i - 3) });
      }
    }
    return { template, coding, mrna, codons, peptide, pamSites };
  }

  function renderBioLab() {
    const inp = document.getElementById("bioDnaInput");
    if (!inp) return;
    const res = analyzeBioSequence(inp.value);
    const out = document.getElementById("bioCentralDogmaOut");
    const crisprOut = document.getElementById("bioCrisprOut");
    if (!res.template.length) {
      out.innerHTML = `<div class="muted">请输入含 A / T / C / G 的 DNA 模板链碱基序列（如 TACCCCGAGCTTACT）。</div>`;
      crisprOut.innerHTML = "";
      return;
    }

    const grp3 = s => s.replace(/(.{3})(?=.)/g, "$1 ");
    out.innerHTML = `
      <div class="bio-strand-row">
        <div class="rk">① DNA 模板链 (3' → 5') & 编码链 (5' → 3')</div>
        <div style="font-family:Consolas,monospace;font-size:14px;margin-top:6px;line-height:1.8;">
          <div>3'- <b>${escHtml(grp3(res.template))}</b> -5' <span class="muted">（模板链 Template）</span></div>
          <div>5'- <b style="color:var(--primary)">${escHtml(grp3(res.coding))}</b> -3' <span class="muted">（编码链 Coding，与 mRNA 仅 T↔U 不同）</span></div>
          <div>5'- <b style="color:var(--good)">${escHtml(grp3(res.mrna))}</b> -3' <span class="muted">（转录产物 mRNA）</span></div>
        </div>
      </div>
      <div class="bio-strand-row">
        <div class="rk">② 核糖体按三联体密码子翻译多肽链（共 ${res.peptide.length} 个氨基酸）</div>
        <div class="bio-codon-strip">
          ${res.codons.map(item => {
            const cls = item.codon === "AUG" ? "start" : (item.aa.startsWith("STOP") ? "stop" : "");
            return `<div class="codon-chip ${cls}" style="${item.afterStop ? "opacity:0.4" : ""}">
              <span>${item.codon}</span><span class="aa">${escHtml(item.aa)}</span>
            </div>`;
          }).join("")}
        </div>
        <div class="muted" style="margin-top:8px;">有效多肽序列：<b>${res.peptide.length ? res.peptide.join(" - ") : "（未翻译出氨基酸）"}</b></div>
      </div>
    `;

    crisprOut.innerHTML = `
      <b>✂️ CRISPR-Cas9（SpCas9）PAM 序列 <code>5'-NGG-3'</code> 靶点扫描（在编码链 5'→3' 上识别）：</b><br>
      ${res.pamSites.length
        ? `共检测到 <b style="color:var(--warn)">${res.pamSites.length}</b> 个有效 PAM 位点：` +
          res.pamSites.slice(0, 6).map(p => `<span class="pam-hi">第 ${p.pos + 1} 位 [${p.pam}]</span>（Cas9 在 PAM 上游 3bp 即第 ${p.cutPos + 1} 位制造双链断裂 DSB）`).join(" · ")
        : `当前编码链未检测到 <code>NGG</code> PAM 序列（在序列中加入 <code>CC</code> 到模板链，编码链就会出现 <code>GG</code> PAM 位点）。`}
    `;
  }

  /* ================= 6. Custom Content Manager & AI Course Pack Importer ================= */
  let customType = "sheet";
  function syncCustomCourseSelect() {
    const sel = document.getElementById("cfCourse");
    if (!sel) return;
    const prev = sel.value;
    sel.innerHTML = getCourses().map(c => `<option value="${escHtml(c.id)}">${escHtml(c.name)}</option>`).join("");
    if (prev && [...sel.options].some(o => o.value === prev)) sel.value = prev;
  }
  function openCustomModal(type = "sheet") {
    customType = type;
    syncCustomCourseSelect();
    document.getElementById("customModal").classList.remove("hidden");
    document.querySelectorAll("[data-ctype]").forEach(b => b.classList.toggle("active", b.dataset.ctype === type));
    document.getElementById("cfSheetFields").classList.toggle("hidden", type !== "sheet");
    document.getElementById("cfQuestionFields").classList.toggle("hidden", type !== "question");
    document.getElementById("cfEssayFields").classList.toggle("hidden", type !== "essay");
  }
  function closeCustomModal() {
    document.getElementById("customModal").classList.add("hidden");
  }

  function buildAiCoursePrompt(courseName) {
    const cn = (courseName || "线性代数").trim();
    return `请根据我提供给你的《${cn}》复习资料/PPT/大纲，严格按照下方 JSON 结构生成一份可直接导入 Finals Hub 的课程题库包（只输出纯 JSON，不要多余解释）：

{
  "id": "custom_${Date.now().toString(36)}",
  "name": "${cn}",
  "shortName": "${cn.slice(0, 6)}",
  "icon": "${cn.slice(0, 1).toUpperCase()}",
  "accent": "#8b5cf6",
  "defaultExamDate": "2027-01-18",
  "summary": "一句话概括《${cn}》期末高频重难点。",
  "cheatSheets": [
    {
      "id": "cs-1",
      "title": "第1章核心知识点标题",
      "tag": "必考核心",
      "points": [
        { "k": "考点名称", "v": "精炼必背结论/公式（支持用“双引号”高亮核心词）", "tip": "避坑口诀或考试提醒" }
      ],
      "code": ""
    }
  ],
  "questions": [
    {
      "id": "cq-1",
      "chapter": "第1章",
      "difficulty": "基础",
      "stem": "题干内容（ ）",
      "code": "",
      "options": ["A. 选项1", "B. 选项2", "C. 选项3", "D. 选项4"],
      "answer": 0,
      "explanation": "清晰解析为什么选该项，以及其他干扰项错在哪里。"
    }
  ],
  "essays": [
    {
      "id": "ce-1",
      "type": "计算证明",
      "chapter": "第1章",
      "title": "大题标题",
      "prompt": "完整题目要求",
      "keywords": ["采分关键词1", "采分关键词2"],
      "answer": "分步骤标准参考答案",
      "tip": "阅卷给分点提醒"
    }
  ]
}

要求：
1. 生成 3~5 张 cheatSheets（每张 4~6 条考点）、15~30 道高质量单选 questions（answer 为 0/1/2/3 且分布均衡）、4~6 道经典 essays；
2. 保证所有 id 在本 JSON 内唯一，JSON 语法 100% 合法可被 JSON.parse 解析。`;
  }

  const DEMO_LINEAR_ALGEBRA_PACK = {
    id: "custom_linalg_demo",
    name: "线性代数（AI 导入示例包）",
    shortName: "线性代数",
    icon: "M",
    accent: "#8b5cf6",
    defaultExamDate: "2027-01-18",
    summary: "示例课程包：覆盖行列式、矩阵逆与秩、线性方程组解结构、特征值与实对称矩阵对角化。",
    isCustomCourse: true,
    cheatSheets: [
      {
        id: "la-s1",
        title: "行列式计算、伴随矩阵与矩阵的秩",
        tag: "必考核心",
        points: [
          { k: "伴随矩阵核心恒等式", v: "AA* = A*A = |A|E；当 |A| ≠ 0 时，A⁻¹ = A*/|A|，|A*| = |A|^(n-1)，|kA| = k^n |A|。", tip: "数乘提公因子是 k^n 不是 k！" },
          { k: "矩阵乘积与转置秩结论", v: "r(AB) ≤ min(r(A), r(B))；左乘或右乘“可逆矩阵”不改变矩阵的秩；r(A^T A) = r(A)。", tip: "满秩分解与方程组同解必用。" },
          { k: "克莱姆法则与齐次方程非零解", v: "n 元齐次方程 Ax=0 有非零解 ⇔ |A| = 0 ⇔ r(A) < n ⇔ A 的列向量组线性相关。", tip: "期末第一道选择/填空常客。" }
        ],
        code: ""
      },
      {
        id: "la-s2",
        title: "特征值、相似对角化与二次型正定",
        tag: "高频易错",
        points: [
          { k: "特征值两大不变量", v: "所有特征值之和等于迹 tr(A) = Σaᵢᵢ；所有特征值之积等于行列式 |A|。", tip: "算完特征值务必用迹和行列式验算！" },
          { k: "实对称矩阵三大黄金性质", v: "① 特征值全为实数；② 不同特征值的特征向量必“正交”；③ 一定能用“正交矩阵”相似对角化（Q^T A Q = Λ）。", tip: "重特征值的特征向量需用施密特正交化 + 单位化。" },
          { k: "正定二次型充要条件", v: "对称矩阵 A 正定 ⇔ 全部特征值 λᵢ > 0 ⇔ 各阶“顺序主子式”全 > 0 ⇔ 正惯性指数 p = n。", tip: "注意是对称矩阵，且必须严格大于 0。" }
        ],
        code: ""
      }
    ],
    questions: [
      { id: "la-q1", chapter: "行列式与矩阵", difficulty: "基础", stem: "设 A 为 3 阶方阵，且 |A| = 2，则行列式 |3A⁻¹| 的值为（ ）。", code: "", options: ["A. 3/2", "B. 9/2", "C. 27/2", "D. 54"], answer: 2, explanation: "由 |kB| = k^n |B| 与 |A⁻¹| = 1/|A|，得 |3A⁻¹| = 3³ × (1/2) = 27/2。" },
      { id: "la-q2", chapter: "行列式与矩阵", difficulty: "基础", stem: "设 A 为 4 阶可逆矩阵，且 |A| = -2，则伴随矩阵行列式 |A*| 等于（ ）。", code: "", options: ["A. -8", "B. 8", "C. -16", "D. 16"], answer: 0, explanation: "|A*| = |A|^(n-1) = (-2)³ = -8。" },
      { id: "la-q3", chapter: "线性方程组", difficulty: "中等", stem: "设 A 为 4×5 矩阵且 r(A) = 3，则齐次线性方程组 Ax = 0 的基础解系所含解向量的个数为（ ）。", code: "", options: ["A. 1", "B. 2", "C. 3", "D. 4"], answer: 1, explanation: "基础解系向量个数 = 未知数个数 n - r(A) = 5 - 3 = 2。" },
      { id: "la-q4", chapter: "特征值与相似", difficulty: "基础", stem: "若 3 阶矩阵 A 的特征值为 1, -2, 4，则矩阵 A² + 2E 的迹 tr(A² + 2E) 为（ ）。", code: "", options: ["A. 21", "B. 23", "C. 25", "D. 27"], answer: 3, explanation: "A²+2E 的特征值为 λ²+2，即 3, 6, 18，故迹为 3 + 6 + 18 = 27。" },
      { id: "la-q5", chapter: "特征值与相似", difficulty: "中等", stem: "关于 n 阶实对称矩阵 A，下列说法错误的是（ ）。", code: "", options: ["A. A 的特征值必为实数", "B. A 必可正交相似对角化", "C. 属于同一特征值的任意两个特征向量必正交", "D. 属于不同特征值的特征向量必正交"], answer: 2, explanation: "属于不同特征值的特征向量必正交；属于同一重特征值的线性无关特征向量不一定天然正交，需经施密特正交化。" },
      { id: "la-q6", chapter: "二次型", difficulty: "中等", stem: "实对称矩阵 A 为正定矩阵的充分必要条件中，不正确的是（ ）。", code: "", options: ["A. A 的所有特征值均大于 0", "B. A 的各阶顺序主子式均大于 0", "C. 行列式 |A| > 0", "D. 存在可逆矩阵 C 使得 A = C^T C"], answer: 2, explanation: "仅 |A| > 0 是必要非充分条件（例如对角阵 diag(-1, -1) 满足 |A|=1>0 但负定）。" }
    ],
    essays: [
      { id: "la-e1", type: "计算证明", chapter: "特征值与二次型", title: "实对称矩阵的正交相似对角化标准四步法", prompt: "请写出将 3 阶实对称矩阵 A 正交对角化（求正交矩阵 Q 使 Q^T A Q = Λ）的标准完整步骤与验算技巧。", keywords: ["特征方程 |λE-A|=0", "解齐次方程求特征向量", "重根施密特正交化", "单位化拼成 Q", "迹与行列式验算"], answer: "1. 求特征值：解 |λE - A| = 0，并用 Σλᵢ = tr(A)、Πλᵢ = |A| 验算；\n2. 求特征向量：对每个 λᵢ 解 (λᵢE - A)x = 0 求基础解系；\n3. 正交化：若某特征值有重根，对其线性无关特征向量作施密特正交化（不同特征值天然正交）；\n4. 单位化：将所有向量单位化作为列向量拼成正交矩阵 Q，对应特征值顺序构成对角阵 Λ。", tip: "Q 的列顺序必须与 Λ 对角元顺序一一对应！" },
      { id: "la-e2", type: "计算证明", chapter: "线性方程组", title: "非齐次线性方程组通解结构与含参讨论", prompt: "设非齐次线性方程组 Ax = b，简述其有唯一解、无穷多解、无解的秩判别条件及通解结构。", keywords: ["增广矩阵 r(A,b)", "r(A)=r(A,b)=n 唯一解", "r(A)=r(A,b)<n 无穷多解", "通解 = 特解 + 齐次通解"], answer: "1. 无解 ⇔ r(A) < r(A, b)；\n2. 唯一解 ⇔ r(A) = r(A, b) = n；\n3. 无穷多解 ⇔ r(A) = r(A, b) = r < n，通解为 x = η* + k₁ξ₁ + ... + kₙ₋ᵣξₙ₋ᵣ（一个特解 + 对应齐次方程基础解系的线性组合）。", tip: "切忌把非齐次解直接当齐次解叠加：两个特解之差才是齐次解！" }
    ]
  };

  function switchAiCourseTab(tab) {
    document.querySelectorAll("[data-aitab]").forEach(b => b.classList.toggle("active", b.dataset.aitab === tab));
    document.getElementById("aiPromptPanel")?.classList.toggle("hidden", tab !== "prompt");
    document.getElementById("aiImportPanel")?.classList.toggle("hidden", tab !== "import");
    if (tab === "import") renderCustomCourseList();
  }

  function openAiCourseModal(tab = "prompt") {
    const inp = document.getElementById("aiTargetCourseName");
    const box = document.getElementById("aiPromptBox");
    if (box) box.value = buildAiCoursePrompt(inp?.value || "线性代数");
    const msg = document.getElementById("aiImportMsg");
    if (msg) msg.textContent = "";
    switchAiCourseTab(tab);
    document.getElementById("aiCourseModal")?.classList.remove("hidden");
  }

  function closeAiCourseModal() {
    document.getElementById("aiCourseModal")?.classList.add("hidden");
  }

  function renderCustomCourseList() {
    const wrap = document.getElementById("customCourseList");
    if (!wrap) return;
    const list = state.customCourses || [];
    if (!list.length) {
      wrap.innerHTML = `<div class="muted" style="font-size:12.5px">还没有导入自定义课程（可点击上方「⚡ 导入《线性代数》示例」体验效果）。</div>`;
      return;
    }
    wrap.innerHTML = list.map(c => `
      <div class="custom-course-row">
        <div>
          <b style="color:${escHtml(c.accent || "var(--primary)")}">${escHtml(c.name)}</b>
          <span class="muted" style="margin-left:6px;font-size:12px">${(c.cheatSheets || []).length} 卡 · ${(c.questions || []).length} 选择 · ${(c.essays || []).length} 大题</span>
        </div>
        <div style="display:flex;gap:6px">
          <button type="button" class="btn-mini" data-export-cc="${escHtml(c.id)}">导出 JSON</button>
          <button type="button" class="del-custom-btn" data-del-cc="${escHtml(c.id)}">删除</button>
        </div>
      </div>
    `).join("");

    wrap.onclick = e => {
      const del = e.target.closest("[data-del-cc]");
      if (del) {
        const cid = del.dataset.delCc;
        state.customCourses = (state.customCourses || []).filter(x => x.id !== cid);
        clearDataCaches();
        saveState();
        renderCustomCourseList();
        switchView(currentView);
        return;
      }
      const exp = e.target.closest("[data-export-cc]");
      if (exp) {
        const found = (state.customCourses || []).find(x => x.id === exp.dataset.exportCc);
        if (!found) return;
        const blob = new Blob([JSON.stringify(found, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url; a.download = `${found.id}.json`; a.click();
        setTimeout(() => URL.revokeObjectURL(url), 2500);
      }
    };
  }

  function importCoursePackObject(rawObj) {
    if (!rawObj || typeof rawObj !== "object" || !rawObj.name) {
      throw new Error("JSON 缺少课程名称字段 name");
    }
    const safeId = String(rawObj.id || ("custom_" + Date.now().toString(36))).replace(/[^a-zA-Z0-9_-]/g, "_");
    const cid = COURSE_ORDER.includes(safeId) ? `custom_${safeId}_${Date.now().toString(36)}` : safeId;
    const sheets = Array.isArray(rawObj.cheatSheets) ? rawObj.cheatSheets.map((s, idx) => ({
      id: `${cid}-s-${idx + 1}`,
      title: String(s.title || `考点 ${idx + 1}`),
      tag: String(s.tag || "必考核心"),
      points: Array.isArray(s.points) ? s.points.map(p => ({ k: String(p.k || "要点"), v: String(p.v || ""), tip: String(p.tip || "") })) : [],
      code: String(s.code || ""),
    })) : [];
    const questions = Array.isArray(rawObj.questions) ? rawObj.questions
      .filter(q => q && q.stem && Array.isArray(q.options) && q.options.length >= 2)
      .map((q, idx) => ({
        id: `${cid}-q-${idx + 1}`,
        chapter: String(q.chapter || "综合章节"),
        difficulty: ["基础", "中等", "难题"].includes(q.difficulty) ? q.difficulty : "中等",
        stem: String(q.stem),
        code: String(q.code || ""),
        options: q.options.map(String),
        answer: Math.max(0, Math.min(q.options.length - 1, Number(q.answer) || 0)),
        explanation: String(q.explanation || "参考对应章节核心知识点。"),
      })) : [];
    const essays = Array.isArray(rawObj.essays) ? rawObj.essays
      .filter(e => e && (e.title || e.prompt))
      .map((e, idx) => ({
        id: `${cid}-e-${idx + 1}`,
        type: String(e.type || "简答论述"),
        chapter: String(e.chapter || "综合章节"),
        title: String(e.title || `大题 ${idx + 1}`),
        prompt: String(e.prompt || e.title || ""),
        keywords: Array.isArray(e.keywords) ? e.keywords.map(String) : [],
        answer: String(e.answer || ""),
        tip: String(e.tip || ""),
      })) : [];

    if (!sheets.length && !questions.length && !essays.length) {
      throw new Error("课程包内至少需要包含 cheatSheets / questions / essays 之一");
    }
    const normalized = {
      id: cid,
      name: String(rawObj.name),
      shortName: String(rawObj.shortName || String(rawObj.name).slice(0, 6)),
      icon: String(rawObj.icon || String(rawObj.name).slice(0, 1)).slice(0, 2),
      accent: String(rawObj.accent || "#8b5cf6"),
      defaultExamDate: String(rawObj.defaultExamDate || "2027-01-18"),
      summary: String(rawObj.summary || `自定义导入课程：${rawObj.name}`),
      isCustomCourse: true,
      cheatSheets: sheets,
      questions,
      essays,
    };

    state.customCourses = (state.customCourses || []).filter(c => c.id !== cid);
    state.customCourses.push(normalized);
    clearDataCaches();
    saveState();
    return normalized;
  }

  function parseLooseJson(rawText) {
    let cleaned = String(rawText || "").trim();
    cleaned = cleaned.replace(/^```(?:json|javascript|js)?\s*/i, "").replace(/\s*```$/i, "").trim();
    const firstBrace = cleaned.indexOf("{");
    const lastBrace = cleaned.lastIndexOf("}");
    if (firstBrace >= 0 && lastBrace > firstBrace) cleaned = cleaned.slice(firstBrace, lastBrace + 1);
    return JSON.parse(cleaned);
  }

  /* ================= 7. Pomodoro Timer ================= */
  const POMO_MODES = [{ label: "冲刺 25m", sec: 25*60 }, { label: "深度 50m", sec: 50*60 }, { label: "休息 5m", sec: 5*60 }];
  let pomoModeIdx = 0, pomoSec = POMO_MODES[0].sec, pomoTimer = null;

  function renderPomo() {
    const m = String(Math.floor(pomoSec / 60)).padStart(2, "0");
    const s = String(pomoSec % 60).padStart(2, "0");
    document.getElementById("pomoDisplay").textContent = `${m}:${s}`;
    document.getElementById("pomoModeLabel").textContent = POMO_MODES[pomoModeIdx].label;
    document.getElementById("pomoStartBtn").textContent = pomoTimer ? "暂停" : "开始";
  }

  function chimeDone() {
    try {
      const ac = new (window.AudioContext || window.webkitAudioContext)();
      [523.25, 659.25, 783.99].forEach((f, i) => {
        const o = ac.createOscillator(), g = ac.createGain();
        o.type = "sine"; o.frequency.value = f;
        g.gain.setValueAtTime(0.08, ac.currentTime + i * 0.14);
        g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + i * 0.14 + 0.45);
        o.connect(g).connect(ac.destination);
        o.start(ac.currentTime + i * 0.14); o.stop(ac.currentTime + i * 0.14 + 0.5);
      });
    } catch {}
  }

  /* ================= 8. Global Search (Ctrl+K) ================= */
  function openSearch() {
    document.getElementById("searchModal").classList.remove("hidden");
    const inp = document.getElementById("globalSearchInput");
    inp.value = ""; inp.focus();
    renderSearchResults("");
  }
  function closeSearch() { document.getElementById("searchModal").classList.add("hidden"); }

  function renderSearchResults(kw) {
    const q = kw.trim().toLowerCase();
    const res = document.getElementById("searchResults");
    if (!q) {
      res.innerHTML = `<div class="muted" style="padding:14px">试试搜索：<b>指针</b>、<b>Pep/9</b>、<b>洛必达</b>、<b>74LS194</b>、<b>CRISPR</b>、<b>CAR-T</b>、<b>霍夫斯泰德</b>、<b>高语境</b>、<b>两个结合</b></div>`;
      return;
    }
    const hits = [];
    for (const s of getAllSheets()) {
      const text = [s.title, s.code, ...s.points.map(p => `${p.k} ${p.v} ${p.tip}`)].join(" ").toLowerCase();
      if (text.includes(q)) hits.push({ type: "sheet", item: s });
    }
    for (const item of getAllQuestions()) {
      const text = [item.chapter, item.stem, item.code, item.explanation, ...item.options].join(" ").toLowerCase();
      if (text.includes(q)) hits.push({ type: "quiz", item });
    }
    for (const e of getAllEssays()) {
      const text = [e.type, e.chapter, e.title, e.prompt, e.answer, ...(e.keywords || [])].join(" ").toLowerCase();
      if (text.includes(q)) hits.push({ type: "essay", item: e });
    }
    if (!hits.length) {
      res.innerHTML = `<div class="muted" style="padding:14px">未找到包含「${escHtml(kw)}」的考点、真题或主观大题</div>`;
      return;
    }
    res.innerHTML = hits.slice(0, 16).map((h, i) => `
      <div class="search-hit" data-hit="${i}">
        <div class="search-hit-head">
          <span>${h.type === "sheet" ? "⚡ 考点卡" : (h.type === "quiz" ? "📝 客观题" : "✍️ 主观大题")} · ${escHtml(h.type === "quiz" ? h.item.chapter : h.item.title)}</span>
          <span style="color:${h.item.accent}">${escHtml(h.item.courseName)}</span>
        </div>
        <div class="search-hit-sub">${escHtml(h.type === "sheet" ? h.item.points[0]?.v : (h.type === "quiz" ? h.item.stem : h.item.prompt))}</div>
      </div>
    `).join("");

    res.querySelectorAll("[data-hit]").forEach(el => {
      el.onclick = () => {
        const h = hits[Number(el.dataset.hit)];
        closeSearch();
        if (h.type === "sheet") {
          sheetCourse = h.item.courseId; sheetStatusFilter = "all"; sheetSearchKw = "";
          sheetViewMode = "outline"; collapsedSheets.delete(h.item.id);
          const si = document.getElementById("sheetSearchInput"); if (si) si.value = "";
          const sf = document.getElementById("sheetStatusFilter"); if (sf) sf.value = "all";
          switchView("cheatsheet");
          setTimeout(() => document.getElementById(`sheet-${h.item.id}`)?.scrollIntoView({ behavior: "smooth", block: "center" }), 60);
        } else if (h.type === "quiz") {
          quizCourse = h.item.courseId; quizChapter = "all";
          document.getElementById("quizModeSelect").value = "all";
          syncQuizChapterOptions();
          buildQuizQueue([h.item]);
          switchView("quiz");
        } else {
          essayCourse = h.item.courseId; essayType = "all"; essayWeakOnly = false;
          essayRevealSet.add(h.item.id);
          switchView("essay");
          setTimeout(() => document.getElementById(`essay-${h.item.id}`)?.scrollIntoView({ behavior: "smooth", block: "center" }), 60);
        }
      };
    });
  }

  /* ================= Bindings & Init ================= */
  function bindEvents() {
    document.querySelectorAll(".nav-item").forEach(b => { b.onclick = () => switchView(b.dataset.view); });
    document.querySelectorAll("[data-theme]").forEach(b => {
      b.onclick = () => {
        state.theme = b.dataset.theme;
        state.themeV2 = true;
        applyTheme();
        saveState();
      };
    });

    document.getElementById("quickMockBtn").onclick = () => {
      quizCourse = "all";
      document.getElementById("quizModeSelect").value = "mock15";
      buildQuizQueue(null, true);
      switchView("quiz");
    };
    document.getElementById("gotoLabBtn").onclick = () => switchView("logiclab");
    document.getElementById("gotoPapersBtn")?.addEventListener("click", () => { activePaper = null; switchView("papers"); });
    document.getElementById("backToPaperListBtn")?.addEventListener("click", () => { activePaper = null; renderPapersView(); });
    document.getElementById("printPaperBtn")?.addEventListener("click", () => window.print());
    document.getElementById("randomPaperBtn")?.addEventListener("click", () => {
      const target = paperCourse === "all"
        ? (getCourses().find(c => c.id === "xigai") || getCourses()[0])
        : getCourses().find(c => c.id === paperCourse);
      if (target) openMockPaper(buildRandomPaper(target));
    });
    document.getElementById("shuffleQuizBtn")?.addEventListener("click", () => {
      if (!quizQueue.length) buildQuizQueue();
      stopExamTimer();
      examMode = false;
      examSubmitted = false;
      document.getElementById("examReport")?.classList.add("hidden");
      quizQueue = shuffleArr(quizQueue);
      quizIndex = 0;
      quizSessionAnswers = {};
      quizMultiDraft = {};
      renderQuiz();
    });
    document.getElementById("shuffleEssaysBtn")?.addEventListener("click", () => {
      const shuffled = shuffleArr(getAllEssays());
      essayShuffleOrder = new Map(shuffled.map((e, i) => [e.id, i]));
      renderEssays();
    });
    document.getElementById("openAiCourseBtn")?.addEventListener("click", () => openAiCourseModal("prompt"));
    document.getElementById("sidebarAiCourseBtn")?.addEventListener("click", () => openAiCourseModal("prompt"));
    document.getElementById("closeAiCourseModalBtn")?.addEventListener("click", closeAiCourseModal);
    document.getElementById("aiCourseModal")?.addEventListener("click", e => { if (e.target.id === "aiCourseModal") closeAiCourseModal(); });
    document.querySelectorAll("[data-aitab]").forEach(b => { b.onclick = () => switchAiCourseTab(b.dataset.aitab); });
    document.getElementById("aiTargetCourseName")?.addEventListener("input", e => {
      const box = document.getElementById("aiPromptBox");
      if (box) box.value = buildAiCoursePrompt(e.target.value);
    });
    document.getElementById("copyAiPromptBtn")?.addEventListener("click", () => {
      const box = document.getElementById("aiPromptBox");
      const btn = document.getElementById("copyAiPromptBtn");
      if (!box) return;
      const done = () => {
        if (!btn) return;
        const old = btn.textContent;
        btn.textContent = "✓ 已复制！去粘贴给 AI 吧";
        setTimeout(() => { btn.textContent = old; }, 2200);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(box.value).then(done).catch(() => { box.select(); document.execCommand("copy"); done(); });
      } else {
        box.select(); document.execCommand("copy"); done();
      }
    });
    document.getElementById("gotoAiImportTabBtn")?.addEventListener("click", () => switchAiCourseTab("import"));
    const runDemoImport = () => {
      const imported = importCoursePackObject(DEMO_LINEAR_ALGEBRA_PACK);
      renderCustomCourseList();
      const msg = document.getElementById("aiImportMsg");
      if (msg) { msg.style.color = "var(--good)"; msg.textContent = `✅ 已成功导入《${imported.name}》（${imported.cheatSheets.length} 考点卡 · ${imported.questions.length} 选择题 · ${imported.essays.length} 大题，并已自动生成 3 套模拟真卷）！`; }
      switchAiCourseTab("import");
      switchView("dashboard");
    };
    document.getElementById("loadDemoCourseBtn")?.addEventListener("click", runDemoImport);
    document.getElementById("loadDemoCourseBtn2")?.addEventListener("click", runDemoImport);
    document.getElementById("confirmAiImportBtn")?.addEventListener("click", () => {
      const inp = document.getElementById("aiJsonInput");
      const msg = document.getElementById("aiImportMsg");
      try {
        const parsed = parseLooseJson(inp?.value || "");
        const imported = importCoursePackObject(parsed);
        if (inp) inp.value = "";
        if (msg) { msg.style.color = "var(--good)"; msg.textContent = `✅ 成功导入《${imported.name}》（${imported.cheatSheets.length} 卡 · ${imported.questions.length} 选择 · ${imported.essays.length} 大题 + 3 套期末真卷）！`; }
        renderCustomCourseList();
        switchView("dashboard");
      } catch (err) {
        if (msg) { msg.style.color = "var(--bad)"; msg.textContent = `❌ 导入失败：${err.message || "JSON 格式有误，请确认完整复制了 AI 输出"}`; }
      }
    });
    document.getElementById("pickAiJsonFileBtn")?.addEventListener("click", () => document.getElementById("aiJsonFileInput")?.click());
    document.getElementById("aiJsonFileInput")?.addEventListener("change", e => {
      const f = e.target.files?.[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onload = () => {
        const inp = document.getElementById("aiJsonInput");
        if (inp) inp.value = String(reader.result || "");
        document.getElementById("confirmAiImportBtn")?.click();
      };
      reader.readAsText(f);
      e.target.value = "";
    });
    document.getElementById("openCustomFromDashBtn").onclick = () => openCustomModal("sheet");
    document.getElementById("addCustomSheetBtn").onclick = () => openCustomModal("sheet");
    document.getElementById("addCustomQBtn").onclick = () => openCustomModal("question");
    document.getElementById("addCustomEssayBtn").onclick = () => openCustomModal("essay");

    document.getElementById("printSheetBtn").onclick = () => {
      const wasFlash = sheetViewMode === "flashcard";
      if (wasFlash) {
        sheetViewMode = "outline";
        renderCheatSheets();
      }
      window.print();
      if (wasFlash) {
        sheetViewMode = "flashcard";
        renderCheatSheets();
      }
    };
    document.getElementById("printMistakesBtn").onclick = () => window.print();
    document.getElementById("printEssayBtn").onclick = () => window.print();

    document.getElementById("onlyWeakEssayBtn").onclick = () => { essayWeakOnly = !essayWeakOnly; renderEssays(); };
    document.getElementById("toggleAllEssayAnsBtn").onclick = () => {
      const list = getAllEssays();
      if (essayRevealSet.size >= list.length) essayRevealSet.clear();
      else list.forEach(e => essayRevealSet.add(e.id));
      renderEssays();
    };

    document.querySelectorAll("[data-smode]").forEach(b => {
      b.onclick = () => {
        sheetViewMode = b.dataset.smode;
        if (sheetViewMode === "flashcard") buildAnkiDeck(false);
        renderCheatSheets();
      };
    });
    let sheetSearchTimer = null;
    document.getElementById("sheetSearchInput").oninput = e => {
      sheetSearchKw = e.target.value;
      clearTimeout(sheetSearchTimer);
      sheetSearchTimer = setTimeout(() => {
        if (sheetViewMode === "flashcard") buildAnkiDeck(false);
        renderCheatSheets();
      }, 180);
    };
    document.getElementById("sheetStatusFilter").onchange = e => {
      sheetStatusFilter = e.target.value;
      if (sheetViewMode === "flashcard") buildAnkiDeck(false);
      renderCheatSheets();
    };
    document.getElementById("toggleFoldAllBtn").onclick = () => {
      const list = getFilteredSheets();
      const anyOpen = list.some(s => !collapsedSheets.has(s.id));
      list.forEach(s => {
        const card = document.getElementById(`sheet-${s.id}`);
        if (anyOpen) { collapsedSheets.add(s.id); card?.classList.add("collapsed"); }
        else { collapsedSheets.delete(s.id); card?.classList.remove("collapsed"); }
      });
    };
    document.getElementById("revealAllMaskBtn").onclick = () => {
      const cells = [...document.querySelectorAll("#sheetContainer .point-v")];
      const anyMasked = cells.some(c => c.classList.contains("masked"));
      cells.forEach(c => c.classList.toggle("masked", !anyMasked));
    };

    document.getElementById("restartQuizBtn").onclick = () => { buildQuizQueue(); renderQuiz(); };
    document.getElementById("quizModeSelect").onchange = () => { buildQuizQueue(); renderQuiz(); };
    document.getElementById("quizChapterSelect").onchange = e => { quizChapter = e.target.value; buildQuizQueue(); renderQuiz(); };
    document.getElementById("submitExamBtn").onclick = submitMockExam;

    document.getElementById("drillMistakesBtn").onclick = () => {
      const map = Object.fromEntries(getAllQuestions().map(q => [q.id, q]));
      const list = Object.keys(state.mistakes).map(id => map[id]).filter(Boolean);
      if (!list.length) return;
      document.getElementById("quizModeSelect").value = "all";
      buildQuizQueue(shuffleArr(list), false, { label: `错题本专项消灭 (${list.length}道)` });
      switchView("quiz");
    };

    // Custom Modal
    document.querySelectorAll("[data-ctype]").forEach(b => { b.onclick = () => openCustomModal(b.dataset.ctype); });
    document.getElementById("closeCustomModalBtn").onclick = closeCustomModal;
    document.getElementById("cancelCustomBtn").onclick = closeCustomModal;
    document.getElementById("customModal").onclick = e => { if (e.target.id === "customModal") closeCustomModal(); };
    document.getElementById("customForm").onsubmit = e => {
      e.preventDefault();
      const courseId = document.getElementById("cfCourse").value;
      if (customType === "sheet") {
        const title = document.getElementById("cfSheetTitle").value.trim();
        const val = document.getElementById("cfSheetVal").value.trim();
        if (!title || !val) { alert("请填写考点标题和核心内容"); return; }
        state.customSheets.unshift({
          id: "cs-" + Date.now(), courseId, isCustom: true, title, tag: "老师重点",
          points: [{ k: title, v: val, tip: document.getElementById("cfSheetTip").value.trim() }],
          code: document.getElementById("cfSheetCode").value.trim(),
        });
        saveState(); closeCustomModal();
        e.target.reset();
        sheetCourse = courseId; switchView("cheatsheet");
      } else if (customType === "question") {
        const stem = document.getElementById("cfQStem").value.trim();
        const oa = document.getElementById("cfOptA").value.trim();
        const ob = document.getElementById("cfOptB").value.trim();
        const oc = document.getElementById("cfOptC").value.trim();
        const od = document.getElementById("cfOptD").value.trim();
        if (!stem || !oa || !ob || !oc || !od) { alert("请填写题干与 A~D 四个选项"); return; }
        const newQ = {
          id: "cq-u-" + Date.now(), courseId, isCustom: true,
          chapter: document.getElementById("cfQChapter").value.trim() || "自定义真题",
          difficulty: "中等", stem,
          code: document.getElementById("cfQCode").value.trim(),
          options: [`A. ${oa}`, `B. ${ob}`, `C. ${oc}`, `D. ${od}`],
          answer: Number(document.getElementById("cfQAnswer").value),
          explanation: document.getElementById("cfQExp").value.trim() || "自定义录入真题",
        };
        state.customQuestions.unshift(newQ);
        clearDataCaches();
        saveState(); closeCustomModal();
        e.target.reset();
        quizCourse = courseId;
        document.getElementById("quizModeSelect").value = "all";
        buildQuizQueue(); switchView("quiz");
      } else if (customType === "essay") {
        const title = document.getElementById("cfETitle").value.trim();
        const prompt = document.getElementById("cfEPrompt").value.trim();
        const answer = document.getElementById("cfEAnswer").value.trim();
        if (!title || !prompt || !answer) { alert("请填写大题名称、题干和参考答案"); return; }
        const kwRaw = document.getElementById("cfEKeywords").value.trim();
        const keywords = kwRaw ? kwRaw.split(/[,，、;；]+/).map(x => x.trim()).filter(Boolean) : [title];
        state.customEssays = state.customEssays || [];
        state.customEssays.unshift({
          id: "ce-u-" + Date.now(), courseId, isCustom: true,
          type: document.getElementById("cfEType").value,
          chapter: document.getElementById("cfEChapter").value.trim() || "老师重点",
          title, prompt, keywords, answer, tip: "自定义录入主观大题",
        });
        clearDataCaches();
        saveState(); closeCustomModal();
        e.target.reset();
        essayCourse = courseId; essayType = "all"; essayWeakOnly = false;
        switchView("essay");
      }
    };

    // Labs
    document.querySelectorAll(".lab-tab").forEach(b => {
      b.onclick = () => {
        document.querySelectorAll(".lab-tab").forEach(x => x.classList.toggle("active", x === b));
        document.querySelectorAll(".lab-panel").forEach(p => p.classList.toggle("active", p.id === `lab-${b.dataset.lab}`));
        if (b.dataset.lab === "kmap") renderKmap();
        if (b.dataset.lab === "radix") renderRadix();
        if (b.dataset.lab === "chips") { renderLS138(); renderLS194(); }
        if (b.dataset.lab === "struct") renderStructLab();
        if (b.dataset.lab === "calcplot") renderCalcPlot();
        if (b.dataset.lab === "culture") renderCultureLab();
        if (b.dataset.lab === "bio") renderBioLab();
      };
    });

    ["cultureCountryA", "cultureCountryB"].forEach(id => {
      document.getElementById(id)?.addEventListener("change", renderCultureLab);
    });
    document.getElementById("bioDnaInput")?.addEventListener("input", renderBioLab);
    document.querySelectorAll("[data-dna-preset]").forEach(b => {
      b.onclick = () => {
        const inp = document.getElementById("bioDnaInput");
        if (inp) { inp.value = b.dataset.dnaPreset; renderBioLab(); }
      };
    });

    document.querySelectorAll("[data-vars]").forEach(b => {
      b.onclick = () => {
        kVars = Number(b.dataset.vars); kValues = new Array(16).fill(0);
        document.querySelectorAll("[data-vars]").forEach(x => x.classList.toggle("active", x === b));
        renderKmap();
      };
    });
    document.getElementById("kmapClearBtn").onclick = () => { kValues = new Array(16).fill(0); renderKmap(); };
    document.getElementById("kmapExampleBtn").onclick = () => {
      kValues = new Array(16).fill(0);
      if (kVars === 4) { [0,2,5,7,8,10].forEach(i => kValues[i] = 1); [13,15].forEach(i => kValues[i] = 2); }
      else { [1,3,5,7].forEach(i => kValues[i] = 1); [2].forEach(i => kValues[i] = 2); }
      renderKmap();
    };

    ["radixBase", "radixInput", "radixBits"].forEach(id => {
      document.getElementById(id).addEventListener("input", renderRadix);
      document.getElementById(id).addEventListener("change", renderRadix);
    });

    document.getElementById("ls194ClockBtn").onclick = clockLS194;
    document.getElementById("ls194DemoBtn").onclick = () => {
      ls194.CR = 1; ls194.S1 = 0; ls194.S0 = 1; ls194.Q = [0,0,0,0]; ls194.log = ["--- 喂入重叠序列 1011011 ---"];
      [1,0,1,1,0,1,1].forEach(bit => { ls194.SR = bit; clockLS194(); });
    };

    // Struct Lab
    ["structArch", "structPack"].forEach(id => document.getElementById(id).addEventListener("change", renderStructLab));
    document.getElementById("addStructFieldBtn").onclick = () => {
      const type = document.getElementById("newFieldType").value;
      const name = document.getElementById("newFieldName").value.trim() || `f${structFields.length + 1}`;
      structFields.push({ type, name });
      document.getElementById("newFieldName").value = "";
      renderStructLab();
    };
    document.getElementById("structPresetBad").onclick = () => {
      structFields = [{ type:"char", name:"a" }, { type:"double", name:"b" }, { type:"char", name:"c" }, { type:"int", name:"d" }];
      renderStructLab();
    };
    document.getElementById("structPresetOpt").onclick = () => {
      structFields = [{ type:"double", name:"b" }, { type:"int", name:"d" }, { type:"char", name:"a" }, { type:"char", name:"c" }];
      renderStructLab();
    };
    document.getElementById("structAutoOptBtn").onclick = () => {
      const arch = Number(document.getElementById("structArch").value);
      structFields.sort((a, b) => {
        const sa = FIELD_SPECS[a.type], sb = FIELD_SPECS[b.type];
        const aa = arch === 64 ? sa.align64 : sa.align32;
        const ab = arch === 64 ? sb.align64 : sb.align32;
        if (ab !== aa) return ab - aa;
        return (arch === 64 ? sb.size64 : sb.size32) - (arch === 64 ? sa.size64 : sa.size32);
      });
      renderStructLab();
    };

    // Calculus Lab
    document.getElementById("calcPresetSelect").onchange = e => {
      document.getElementById("calcExprInput").value = e.target.value;
      renderCalcPlot();
    };
    ["calcExprInput", "calcX0", "calcA", "calcB"].forEach(id => {
      document.getElementById(id).addEventListener("input", renderCalcPlot);
    });

    // Pomodoro
    document.getElementById("pomoStartBtn").onclick = () => {
      if (pomoTimer) { clearInterval(pomoTimer); pomoTimer = null; renderPomo(); return; }
      pomoTimer = setInterval(() => {
        if (pomoSec > 0) { pomoSec--; renderPomo(); }
        else { clearInterval(pomoTimer); pomoTimer = null; chimeDone(); renderPomo(); }
      }, 1000);
      renderPomo();
    };
    document.getElementById("pomoResetBtn").onclick = () => { clearInterval(pomoTimer); pomoTimer = null; pomoSec = POMO_MODES[pomoModeIdx].sec; renderPomo(); };
    document.getElementById("pomoSwitchBtn").onclick = () => { clearInterval(pomoTimer); pomoTimer = null; pomoModeIdx = (pomoModeIdx + 1) % POMO_MODES.length; pomoSec = POMO_MODES[pomoModeIdx].sec; renderPomo(); };

    document.getElementById("mobileMenuBtn")?.addEventListener("click", () => {
      document.getElementById("appSidebar")?.classList.toggle("open");
      document.getElementById("drawerBackdrop")?.classList.toggle("hidden");
    });
    document.getElementById("drawerCloseBtn")?.addEventListener("click", closeMobileDrawer);
    document.getElementById("drawerBackdrop")?.addEventListener("click", closeMobileDrawer);
    document.getElementById("mobileSearchBtn")?.addEventListener("click", openSearch);
    document.getElementById("mobileThemeBtn")?.addEventListener("click", () => {
      const order = ["paper", "aurora", "forest"];
      const next = order[(order.indexOf(state.theme) + 1) % order.length];
      state.theme = next; state.themeV2 = true; applyTheme(); saveState();
    });
    document.getElementById("editProfileBtn")?.addEventListener("click", () => {
      const n = prompt("输入你的学校 / 专业或昵称（仅保存在你本地浏览器）：", state.profileName || "通用期末冲刺");
      if (n === null) return;
      const g = prompt("输入你的期末目标（如 目标 GPA ≥ 3.8 / 全科 90+）：", state.profileGoal || "目标 GPA ≥ 3.6");
      if (g === null) return;
      state.profileName = n.trim() || "通用期末冲刺";
      state.profileGoal = g.trim() || "目标 GPA ≥ 3.6";
      saveState(); renderProfile();
    });

    // Backup Export/Import
    document.getElementById("exportBtn").onclick = () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url; a.download = `finals-hub-backup-${todayKey()}.json`; a.click();
      setTimeout(() => URL.revokeObjectURL(url), 3000);
    };
    document.getElementById("importBtn").onclick = () => document.getElementById("importFile").click();
    document.getElementById("importFile").onchange = e => {
      const f = e.target.files?.[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          state = { ...cloneDefaultState(), ...JSON.parse(reader.result) };
          saveState(); applyTheme(); switchView(currentView);
        } catch { alert("备份文件格式不正确"); }
      };
      reader.readAsText(f);
    };

    // Search & Shortcuts
    document.getElementById("openSearchBtn").onclick = openSearch;
    document.getElementById("searchModal").onclick = e => { if (e.target.id === "searchModal") closeSearch(); };
    let globalSearchTimer = null;
    document.getElementById("globalSearchInput").oninput = e => {
      const v = e.target.value;
      clearTimeout(globalSearchTimer);
      globalSearchTimer = setTimeout(() => renderSearchResults(v), 160);
    };

    window.addEventListener("keydown", e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openSearch(); return; }
      if (e.key === "Escape") { closeSearch(); closeCustomModal(); closeAiCourseModal(); return; }
      if (!document.getElementById("searchModal").classList.contains("hidden")) return;
      if (!document.getElementById("customModal").classList.contains("hidden")) return;
      if (!document.getElementById("aiCourseModal").classList.contains("hidden")) return;
      if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) return;

      if (currentView === "quiz" && quizQueue.length) {
        const curQ = quizQueue[quizIndex];
        if (["1", "2", "3", "4"].includes(e.key)) submitAnswer(curQ, Number(e.key) - 1);
        else if (e.key === "ArrowRight" && quizIndex < quizQueue.length - 1) { quizIndex++; renderQuiz(); }
        else if (e.key === "ArrowLeft" && quizIndex > 0) { quizIndex--; renderQuiz(); }
        else if (e.key === "Enter" && isMultiQ(curQ) && !(examMode && !examSubmitted) && quizSessionAnswers[curQ.id] === undefined && (quizMultiDraft[curQ.id] || []).length) {
          e.preventDefault(); commitMultiAnswer(curQ);
        }
        else if ((e.key === "Enter" || e.code === "Space") && quizSessionAnswers[curQ.id] !== undefined && quizIndex < quizQueue.length - 1) {
          e.preventDefault(); quizIndex++; renderQuiz();
        }
      } else if (currentView === "cheatsheet" && sheetViewMode === "flashcard" && ankiDeck.length) {
        if (e.code === "Space") { e.preventDefault(); ankiFlipped = !ankiFlipped; renderAnkiStage(); }
        else if (ankiFlipped && ["1", "2", "3"].includes(e.key)) { rateAnkiCard(Number(e.key) - 1); }
        else if (!ankiFlipped && e.key === "ArrowRight" && ankiIdx < ankiDeck.length - 1) { ankiIdx++; renderAnkiStage(); }
        else if (!ankiFlipped && e.key === "ArrowLeft" && ankiIdx > 0) { ankiIdx--; renderAnkiStage(); }
      }
    });
  }

  applyTheme();
  renderProfile();
  bindEvents();
  updateBadges();
  renderPomo();
  renderDashboard();
  window.__FH_BOOTED = true;
})();
