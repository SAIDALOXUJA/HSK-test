/* ==================== OFFICIAL HSK 3.0 EXAMINATION STUDIO ENGINE ==================== */
(() => {
  "use strict";

  // 1. Build unified vocabulary database strictly from official HSK 3.0 syllabus
  const HSK1 = (typeof HSK1_WORDS !== "undefined") ? HSK1_WORDS.map(w => ({ ...w, level: 1, uid: `hsk1-${w.id}` })) : [];
  const HSK2 = (typeof HSK2_WORDS !== "undefined") ? HSK2_WORDS.map(w => ({ ...w, level: 2, uid: `hsk2-${w.id}` })) : [];
  const HSK3 = (typeof HSK3_WORDS !== "undefined") ? HSK3_WORDS.map(w => ({ ...w, level: 3, uid: `hsk3-${w.id}` })) : [];
  const HSK4 = (typeof HSK4_WORDS !== "undefined") ? HSK4_WORDS.map(w => ({ ...w, level: 4, uid: `hsk4-${w.id}` })) : [];

  const ALL_WORDS = [...HSK1, ...HSK2, ...HSK3, ...HSK4];
  const WORD_MAP = new Map(ALL_WORDS.map(w => [w.uid, w]));

  const STORAGE_KEY = "hsk30_official_exam_state_v2";

  const DEFAULT_STATE = {
    theme: window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light",
    voice: { rate: 1.0, autoPlay: true, voiceURI: "" },
    stats: {
      totalAnswered: 0,
      totalCorrect: 0,
      byLevel: {
        1: { a: 0, c: 0 },
        2: { a: 0, c: 0 },
        3: { a: 0, c: 0 },
        4: { a: 0, c: 0 }
      },
      byPos: {},
      bySection: {},
      streak: 0,
      lastStudyDate: null
    },
    mistakes: {}, // uid -> { wrongCount: number, lastWrongAt: number, lastUserAnswer: string, word: object }
    mastered: {}  // uid -> boolean (true if mastered)
  };

  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(DEFAULT_STATE),
        ...parsed,
        voice: { ...DEFAULT_STATE.voice, ...(parsed.voice || {}) },
        stats: {
          ...DEFAULT_STATE.stats,
          ...(parsed.stats || {}),
          byLevel: { ...DEFAULT_STATE.stats.byLevel, ...(parsed.stats?.byLevel || {}) },
          byPos: { ...(parsed.stats?.byPos || {}) },
          bySection: { ...(parsed.stats?.bySection || {}) }
        },
        mistakes: parsed.mistakes || {},
        mastered: parsed.mastered || {}
      };
    } catch {
      return structuredClone(DEFAULT_STATE);
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    updateMistakeBadges();
  }

  // ==================== THEME (DARK MODE) ====================
  const themeToggleBtn = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    themeIcon.textContent = theme === "dark" ? "☀️" : "🌙";
    state.theme = theme;
  }

  applyTheme(state.theme);

  themeToggleBtn.addEventListener("click", () => {
    applyTheme(state.theme === "dark" ? "light" : "dark");
    saveState();
  });

  // ==================== SPEECH SYNTHESIS (VOICE READING) ====================
  const voiceModal = document.getElementById("voice-modal");
  const voiceSelect = document.getElementById("voice-select");
  const voiceRateInput = document.getElementById("voice-rate");
  const voiceRateLabel = document.getElementById("voice-rate-label");
  const autoPlayToggle = document.getElementById("auto-play-toggle");
  const voiceStatusText = document.getElementById("voice-status-text");

  let zhVoices = [];

  function populateVoices() {
    if (!("speechSynthesis" in window)) {
      voiceStatusText.textContent = "Speech synthesis is not supported in this browser.";
      return;
    }
    const allVoices = speechSynthesis.getVoices();
    zhVoices = allVoices.filter(v => v.lang.toLowerCase().startsWith("zh"));
    voiceSelect.innerHTML = "";

    if (zhVoices.length === 0) {
      const opt = document.createElement("option");
      opt.value = "";
      opt.textContent = "Default Chinese (zh-CN)";
      voiceSelect.appendChild(opt);
      voiceStatusText.textContent = "No dedicated Mandarin voice detected; using system default.";
    } else {
      zhVoices.forEach(v => {
        const opt = document.createElement("option");
        opt.value = v.voiceURI;
        opt.textContent = `${v.name} (${v.lang})`;
        if (state.voice.voiceURI === v.voiceURI) opt.selected = true;
        voiceSelect.appendChild(opt);
      });
      voiceStatusText.textContent = `${zhVoices.length} Mandarin voice(s) available.`;
    }
  }

  if ("speechSynthesis" in window) {
    populateVoices();
    speechSynthesis.onvoiceschanged = populateVoices;
  }

  voiceRateInput.value = state.voice.rate;
  voiceRateLabel.textContent = `${state.voice.rate.toFixed(1)}x`;
  autoPlayToggle.checked = state.voice.autoPlay;

  function speakChinese(text) {
    if (!("speechSynthesis" in window) || !text) return;
    speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "zh-CN";
    utter.rate = state.voice.rate;
    if (state.voice.voiceURI) {
      const chosen = zhVoices.find(v => v.voiceURI === state.voice.voiceURI);
      if (chosen) utter.voice = chosen;
    } else if (zhVoices.length > 0) {
      const preferred = zhVoices.find(v => v.lang === "zh-CN") || zhVoices[0];
      utter.voice = preferred;
    }
    speechSynthesis.speak(utter);
  }

  document.getElementById("voice-settings-btn").addEventListener("click", () => {
    voiceModal.classList.remove("hidden");
  });
  document.getElementById("close-voice-modal").addEventListener("click", () => {
    voiceModal.classList.add("hidden");
  });
  document.getElementById("voice-modal-backdrop").addEventListener("click", () => {
    voiceModal.classList.add("hidden");
  });

  voiceSelect.addEventListener("change", () => {
    state.voice.voiceURI = voiceSelect.value;
    saveState();
  });
  voiceRateInput.addEventListener("input", () => {
    state.voice.rate = parseFloat(voiceRateInput.value);
    voiceRateLabel.textContent = `${state.voice.rate.toFixed(1)}x`;
    saveState();
  });
  autoPlayToggle.addEventListener("change", () => {
    state.voice.autoPlay = autoPlayToggle.checked;
    saveState();
  });
  document.getElementById("test-voice-btn").addEventListener("click", () => {
    speakChinese("你好，欢迎参加新版HSK考试！");
  });

  // ==================== NAVIGATION TABS ====================
  const navTabs = document.querySelectorAll(".nav-tab");
  const tabPanels = document.querySelectorAll(".tab-panel");

  function switchTab(tabName) {
    navTabs.forEach(t => {
      const active = t.dataset.tab === tabName;
      t.classList.toggle("active", active);
      t.setAttribute("aria-selected", active ? "true" : "false");
    });
    tabPanels.forEach(p => {
      p.classList.toggle("active", p.id === `tab-${tabName}`);
    });
    if (tabName === "analytics") renderAnalytics();
    if (tabName === "vocab") renderVocabBrowser();
    if (tabName === "flashcards") loadFlashcardDeck();
  }

  navTabs.forEach(tab => {
    tab.addEventListener("click", () => switchTab(tab.dataset.tab));
  });

  function updateMistakeBadges() {
    const count = Object.keys(state.mistakes).length;
    document.getElementById("nav-mistake-count").textContent = count;
    document.getElementById("setup-mistake-count").textContent = count;
    document.getElementById("stat-streak").textContent = state.stats.streak;
  }

  function touchStudyStreak() {
    const today = new Date().toISOString().slice(0, 10);
    if (state.stats.lastStudyDate === today) return;
    if (state.stats.lastStudyDate) {
      const prev = new Date(state.stats.lastStudyDate);
      const curr = new Date(today);
      const diffDays = Math.round((curr - prev) / 86400000);
      state.stats.streak = diffDays === 1 ? state.stats.streak + 1 : 1;
    } else {
      state.stats.streak = 1;
    }
    state.stats.lastStudyDate = today;
  }

  // ==================== UTILITY FUNCTIONS ====================
  function shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // ==================== EXAMINATION ENGINE (SECTIONS A–F) ====================
  let selectedPreset = "hsk1";
  let selectedSection = "all";
  let showPinyin = true;

  let examSession = {
    questions: [],
    currentIndex: 0,
    correctCount: 0,
    wrongCount: 0,
    answered: false,
    sessionMistakes: [],
    byLevel: { 1: { a: 0, c: 0 }, 2: { a: 0, c: 0 }, 3: { a: 0, c: 0 }, 4: { a: 0, c: 0 } },
    byCategory: {}
  };

  // Preset Mode Selection
  const presetCards = document.querySelectorAll("#exam-mode-grid .preset-card");
  presetCards.forEach(card => {
    card.addEventListener("click", () => {
      presetCards.forEach(c => c.classList.remove("active"));
      card.classList.add("active");
      selectedPreset = card.dataset.preset;
    });
  });

  // Section Selection
  const sectionCards = document.querySelectorAll("#quiz-section-grid .mode-card");
  sectionCards.forEach(card => {
    card.addEventListener("click", () => {
      sectionCards.forEach(c => c.classList.remove("active"));
      card.classList.add("active");
      selectedSection = card.dataset.section;
    });
  });

  // Generate Questions for Sections A–F
  function buildExamQuestions(preset, sectionFilter, countLimit, rangeVal) {
    let targetLevels = [1];
    if (preset === "hsk1") targetLevels = [1];
    else if (preset === "hsk2") targetLevels = [2];
    else if (preset === "hsk3") targetLevels = [3];
    else if (preset === "hsk4") targetLevels = [4];
    else if (preset === "mixed") targetLevels = [1, 2, 3, 4];
    else if (preset === "adaptive-mistakes") targetLevels = [1, 2, 3, 4];

    // 1. Gather vocabulary pool
    let vocabPool = ALL_WORDS.filter(w => {
      if (preset === "adaptive-mistakes") {
        return !!state.mistakes[w.uid];
      }
      if (!targetLevels.includes(w.level)) return false;
      if (rangeVal !== "all") {
        const [min, max] = rangeVal.split("-").map(Number);
        return w.id >= min && w.id <= max;
      }
      return true;
    });

    if (preset === "adaptive-mistakes" && vocabPool.length === 0) {
      alert("You have no active weak words recorded yet! Take a standard examination first.");
      return null;
    }

    if (vocabPool.length === 0) {
      alert("No words match this scope! (Tip: Check your level selection and word range batch).");
      return null;
    }

    const questionList = [];
    const bank = (typeof HSK_EXAM_BANK !== "undefined") ? HSK_EXAM_BANK : { sentenceCompletion: [], dialogues: [], advancedDistinctions: [] };

    // Determine enabled sections
    const allowRecog = sectionFilter === "all" || sectionFilter === "recognition";
    const allowTrans = sectionFilter === "all" || sectionFilter === "translation";
    const allowSent = sectionFilter === "all" || sectionFilter === "completion";
    const allowDial = sectionFilter === "all" || sectionFilter === "dialogues";
    const allowDist = sectionFilter === "all" || sectionFilter === "distinctions";

    // A. Add Curated Questions if appropriate
    if (allowSent && bank.sentenceCompletion) {
      bank.sentenceCompletion.filter(q => targetLevels.includes(q.level)).forEach(q => {
        questionList.push({
          type: "sentence",
          sectionName: q.section,
          level: q.level,
          pos: "context",
          promptMain: q.sentence,
          promptSub: q.pinyinPrompt,
          promptEng: q.english,
          correct: q.correct,
          options: shuffle([...q.options]),
          explanation: q.explanation,
          wordObj: null
        });
      });
    }

    if (allowDial && bank.dialogues) {
      bank.dialogues.filter(q => targetLevels.includes(q.level)).forEach(q => {
        questionList.push({
          type: "dialogue",
          sectionName: q.section,
          level: q.level,
          pos: "scenario",
          dialogueText: q.dialogue,
          promptMain: "请根据上述对话回答问题",
          promptSub: q.pinyinPrompt,
          promptEng: q.english,
          correct: q.correct,
          options: shuffle([...q.options]),
          explanation: q.explanation,
          wordObj: null
        });
      });
    }

    if (allowDist && bank.advancedDistinctions) {
      bank.advancedDistinctions.filter(q => targetLevels.includes(q.level)).forEach(q => {
        questionList.push({
          type: "distinction",
          sectionName: q.section,
          level: q.level,
          pos: "collocation",
          promptMain: q.question,
          promptSub: q.pinyinPrompt || "",
          promptEng: q.english,
          correct: q.correct,
          options: shuffle([...q.options]),
          explanation: q.explanation,
          wordObj: null
        });
      });
    }

    // B. Generate Vocabulary Recognition (Section A) & Translation (Section B)
    const shuffledVocab = shuffle(vocabPool);
    const subTypes = [];
    if (allowRecog) {
      subTypes.push("zh-en");      // Chinese -> English
      subTypes.push("zh-py");      // Chinese -> Pinyin
      subTypes.push("py-zh");      // Pinyin -> Chinese
    }
    if (allowTrans) {
      subTypes.push("en-zh");      // English -> Chinese
    }

    if (subTypes.length > 0) {
      shuffledVocab.forEach(w => {
        const sub = subTypes[Math.floor(Math.random() * subTypes.length)];

        // Find 3 distractors from same level or overall
        let distPool = ALL_WORDS.filter(other => other.uid !== w.uid && other.level === w.level);
        if (distPool.length < 3) distPool = ALL_WORDS.filter(other => other.uid !== w.uid);
        const distractors = shuffle(distPool).slice(0, 3);

        if (sub === "zh-en") {
          questionList.push({
            type: "vocab",
            sectionName: "Section A: Recognition (汉字 → Meaning)",
            level: w.level,
            pos: w.pos,
            promptMain: w.chinese,
            promptSub: w.pinyin,
            promptEng: "",
            correct: w.english,
            options: shuffle([w.english, ...distractors.map(d => d.english)]),
            explanation: `${w.chinese} (${w.pinyin}) means "${w.english}". Part of speech: [${w.pos}].`,
            wordObj: w
          });
        } else if (sub === "zh-py") {
          questionList.push({
            type: "vocab",
            sectionName: "Section A: Recognition (汉字 → Pinyin)",
            level: w.level,
            pos: w.pos,
            promptMain: w.chinese,
            promptSub: "请选出该词的正确拼音",
            promptEng: w.english,
            correct: w.pinyin,
            options: shuffle([w.pinyin, ...distractors.map(d => d.pinyin)]),
            explanation: `${w.chinese} is pronounced ${w.pinyin} (Meaning: "${w.english}").`,
            wordObj: w
          });
        } else if (sub === "py-zh") {
          questionList.push({
            type: "vocab",
            sectionName: "Section A: Recognition (Pinyin → 汉字)",
            level: w.level,
            pos: w.pos,
            promptMain: w.pinyin,
            promptSub: `Meaning: ${w.english}`,
            promptEng: "",
            correct: w.chinese,
            options: shuffle([w.chinese, ...distractors.map(d => d.chinese)]),
            explanation: `${w.pinyin} corresponds to ${w.chinese} ("${w.english}").`,
            wordObj: w
          });
        } else if (sub === "en-zh") {
          questionList.push({
            type: "vocab",
            sectionName: "Section B: Translation (English → 汉字)",
            level: w.level,
            pos: w.pos,
            promptMain: w.english,
            promptSub: "Choose the correct Chinese translation",
            promptEng: "",
            correct: w.chinese,
            options: shuffle([w.chinese, ...distractors.map(d => d.chinese)]),
            explanation: `"${w.english}" translates to ${w.chinese} (${w.pinyin}).`,
            wordObj: w
          });
        }
      });
    }

    const finalQuestions = shuffle(questionList);
    const limit = (countLimit === "all") ? finalQuestions.length : Math.min(Number(countLimit), finalQuestions.length);
    return finalQuestions.slice(0, limit);
  }

  function startExam() {
    const countVal = document.getElementById("quiz-count").value;
    const rangeVal = document.getElementById("quiz-range").value;
    showPinyin = document.getElementById("show-pinyin-setup").checked;

    const questions = buildExamQuestions(selectedPreset, selectedSection, countVal, rangeVal);
    if (!questions || questions.length === 0) return;

    examSession = {
      questions: questions,
      currentIndex: 0,
      correctCount: 0,
      wrongCount: 0,
      answered: false,
      sessionMistakes: [],
      byLevel: { 1: { a: 0, c: 0 }, 2: { a: 0, c: 0 }, 3: { a: 0, c: 0 }, 4: { a: 0, c: 0 } },
      byCategory: {}
    };

    document.getElementById("quiz-setup").classList.add("hidden");
    document.getElementById("quiz-results").classList.add("hidden");
    document.getElementById("quiz-active").classList.remove("hidden");

    renderExamQuestion();
  }

  document.getElementById("start-quiz-btn").addEventListener("click", startExam);

  document.getElementById("quit-quiz-btn").addEventListener("click", () => {
    if (confirm("Are you sure you want to abort the current examination?")) {
      document.getElementById("quiz-active").classList.add("hidden");
      document.getElementById("quiz-setup").classList.remove("hidden");
    }
  });

  document.getElementById("toggle-pinyin-live").addEventListener("click", () => {
    showPinyin = !showPinyin;
    const pyEl = document.getElementById("q-pinyin-display");
    pyEl.classList.toggle("hidden", !showPinyin);
  });

  function renderExamQuestion() {
    const q = examSession.questions[examSession.currentIndex];
    const total = examSession.questions.length;
    examSession.answered = false;

    // Progress updates
    document.getElementById("quiz-q-counter").textContent = `Question ${examSession.currentIndex + 1} / ${total}`;
    document.getElementById("quiz-live-score").textContent = `✓ ${examSession.correctCount} • ✗ ${examSession.wrongCount}`;
    document.getElementById("quiz-progress-bar").style.width = `${(examSession.currentIndex / total) * 100}%`;

    // Badges
    document.getElementById("q-section-badge").textContent = q.sectionName;
    const levelBadge = document.getElementById("q-level-badge");
    levelBadge.textContent = `HSK ${q.level}`;
    levelBadge.className = `hsk-badge hsk-${q.level}`;
    document.getElementById("q-pos-badge").textContent = q.pos;

    // Elements
    const dialogueBox = document.getElementById("q-dialogue-box");
    const dialogueText = document.getElementById("q-dialogue-text");
    const zhEl = document.getElementById("q-chinese-display");
    const pyEl = document.getElementById("q-pinyin-display");
    const enEl = document.getElementById("q-english-display");
    const speakBtn = document.getElementById("q-speak-btn");
    const feedbackEl = document.getElementById("quiz-feedback");

    feedbackEl.classList.add("hidden");
    feedbackEl.className = "feedback-banner hidden";

    // Configure display by question type
    if (q.type === "dialogue") {
      dialogueBox.classList.remove("hidden");
      dialogueText.textContent = q.dialogueText;
      zhEl.textContent = q.promptMain;
      pyEl.textContent = q.promptSub;
      pyEl.classList.toggle("hidden", !showPinyin);
      enEl.classList.add("hidden");
      speakBtn.classList.add("hidden");
    } else {
      dialogueBox.classList.add("hidden");
      zhEl.textContent = q.promptMain;
      pyEl.textContent = q.promptSub;
      pyEl.classList.toggle("hidden", !showPinyin || !q.promptSub);
      if (q.promptEng) {
        enEl.textContent = q.promptEng;
        enEl.classList.remove("hidden");
      } else {
        enEl.classList.add("hidden");
      }

      if (q.wordObj) {
        speakBtn.classList.remove("hidden");
        if (state.voice.autoPlay) speakChinese(q.wordObj.chinese);
      } else {
        speakBtn.classList.add("hidden");
      }
    }

    renderExamOptions(q);
  }

  function renderExamOptions(q) {
    const optionsEl = document.getElementById("quiz-options");
    optionsEl.innerHTML = "";

    q.options.forEach((choice, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      if (/[\u4e00-\u9fa5]/.test(choice) && choice.length <= 4) {
        btn.classList.add("zh-option");
      }

      const keySpan = document.createElement("span");
      keySpan.className = "option-key";
      keySpan.textContent = idx + 1;

      const textSpan = document.createElement("span");
      textSpan.textContent = choice;

      btn.appendChild(keySpan);
      btn.appendChild(textSpan);
      btn.addEventListener("click", () => handleExamAnswer(choice, btn));
      optionsEl.appendChild(btn);
    });
  }

  function handleExamAnswer(selectedChoice, clickedBtn) {
    if (examSession.answered) return;
    examSession.answered = true;

    const q = examSession.questions[examSession.currentIndex];
    const isCorrect = (selectedChoice === q.correct);

    // Disable all options and highlight
    const allBtns = document.querySelectorAll("#quiz-options .option-btn");
    allBtns.forEach(b => {
      b.disabled = true;
      if (b.textContent.includes(q.correct)) b.classList.add("correct");
    });
    if (!isCorrect) clickedBtn.classList.add("wrong");

    // Track Stats
    touchStudyStreak();
    state.stats.totalAnswered += 1;
    state.stats.byLevel[q.level].a += 1;
    examSession.byLevel[q.level].a += 1;

    const catKey = q.pos || "general";
    if (!state.stats.byPos[catKey]) state.stats.byPos[catKey] = { a: 0, c: 0 };
    state.stats.byPos[catKey].a += 1;
    if (!examSession.byCategory[catKey]) examSession.byCategory[catKey] = { a: 0, c: 0 };
    examSession.byCategory[catKey].a += 1;

    if (isCorrect) {
      examSession.correctCount += 1;
      state.stats.totalCorrect += 1;
      state.stats.byLevel[q.level].c += 1;
      examSession.byLevel[q.level].c += 1;
      state.stats.byPos[catKey].c += 1;
      examSession.byCategory[catKey].c += 1;

      if (q.wordObj) {
        state.mastered[q.wordObj.uid] = true;
        // If it was in mistakes, decrement or resolve
        if (state.mistakes[q.wordObj.uid]) {
          state.mistakes[q.wordObj.uid].wrongCount -= 1;
          if (state.mistakes[q.wordObj.uid].wrongCount <= 0) {
            delete state.mistakes[q.wordObj.uid];
          }
        }
      }
    } else {
      examSession.wrongCount += 1;
      examSession.sessionMistakes.push({ question: q, userAnswer: selectedChoice });

      if (q.wordObj) {
        const uid = q.wordObj.uid;
        const prev = state.mistakes[uid];
        state.mistakes[uid] = {
          wrongCount: prev ? prev.wrongCount + 1 : 1,
          lastWrongAt: Date.now(),
          lastUserAnswer: selectedChoice,
          word: q.wordObj
        };
        delete state.mastered[uid];
      }
    }

    saveState();
    showExamFeedback(q, isCorrect, selectedChoice);
  }

  function showExamFeedback(q, isCorrect, selectedChoice) {
    const fb = document.getElementById("quiz-feedback");
    const status = document.getElementById("feedback-status");
    const detail = document.getElementById("feedback-detail");
    const explanation = document.getElementById("feedback-explanation");

    fb.className = `feedback-banner ${isCorrect ? "correct" : "wrong"}`;
    status.textContent = isCorrect ? "✓ Correct! 正确" : `✗ Incorrect (Your answer: "${selectedChoice}")`;
    detail.textContent = `Correct Answer: ${q.correct}`;
    explanation.textContent = q.explanation || "";

    document.getElementById("quiz-live-score").textContent = `✓ ${examSession.correctCount} • ✗ ${examSession.wrongCount}`;

    if (q.wordObj && state.voice.autoPlay) {
      speakChinese(q.wordObj.chinese);
    }
  }

  function advanceExamQuestion() {
    if (examSession.currentIndex + 1 < examSession.questions.length) {
      examSession.currentIndex += 1;
      renderExamQuestion();
    } else {
      finishExam();
    }
  }

  document.getElementById("next-question-btn").addEventListener("click", advanceExamQuestion);
  document.getElementById("q-speak-btn").addEventListener("click", () => {
    const q = examSession.questions[examSession.currentIndex];
    if (q && q.wordObj) speakChinese(q.wordObj.chinese);
  });

  // Global Keyboard Shortcuts (1-4 for options, Enter for next, R for voice)
  document.addEventListener("keydown", e => {
    if (!document.getElementById("tab-quiz").classList.contains("active")) return;
    if (document.getElementById("quiz-active").classList.contains("hidden")) return;

    if (e.key.toLowerCase() === "r") {
      const q = examSession.questions[examSession.currentIndex];
      if (q && q.wordObj) speakChinese(q.wordObj.chinese);
    } else if (e.key === "Enter" && examSession.answered) {
      e.preventDefault();
      advanceExamQuestion();
    } else if (["1", "2", "3", "4"].includes(e.key) && !examSession.answered) {
      const btns = document.querySelectorAll("#quiz-options .option-btn");
      const target = btns[Number(e.key) - 1];
      if (target) target.click();
    }
  });

  // Finish Examination & Generate Official Evaluation
  function finishExam() {
    document.getElementById("quiz-active").classList.add("hidden");
    document.getElementById("quiz-results").classList.remove("hidden");

    const total = examSession.questions.length;
    const pct = total ? Math.round((examSession.correctCount / total) * 100) : 0;

    document.getElementById("result-percent").textContent = `${pct}%`;
    document.getElementById("result-title").textContent =
      pct >= 90 ? "Excellent Performance! 成绩优秀！" :
      pct >= 75 ? "Well Done! 成绩良好！" :
      pct >= 60 ? "Pass with Revision Needed! 达到及格线！" : "Needs Intensive Practice! 继续加油！";

    document.getElementById("result-subtitle").textContent =
      `Official Score: ${examSession.correctCount} correct out of ${total} questions (${pct}% accuracy).`;

    // Render Performance by Level
    const evalLevelGrid = document.getElementById("eval-level-grid");
    evalLevelGrid.innerHTML = "";
    [1, 2, 3, 4].forEach(lvl => {
      const d = examSession.byLevel[lvl];
      if (d.a > 0) {
        const lvlPct = Math.round((d.c / d.a) * 100);
        evalLevelGrid.innerHTML += `
          <div class="eval-card-item">
            <div class="eval-card-header">
              <span>HSK ${lvl} Official Level</span>
              <span>${lvlPct}% (${d.c}/${d.a})</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width: ${lvlPct}%"></div>
            </div>
          </div>
        `;
      }
    });

    // Recommendations for Revision
    const recList = document.getElementById("recommendations-list");
    recList.innerHTML = "";
    if (pct >= 90) {
      recList.innerHTML += `<li>✅ Outstanding mastery of the tested syllabus. Recommend advancing to the next HSK tier or trying <strong>HSK 1–4 Mixed Comprehensive Exam</strong>.</li>`;
    } else {
      recList.innerHTML += `<li>⚠️ Target the ${examSession.sessionMistakes.length} missed items in your <strong>Adaptive Drill</strong> below to reinforce memory.</li>`;
      recList.innerHTML += `<li>📖 Review Part of Speech distinctions, especially functional words and contextual collocations.</li>`;
      recList.innerHTML += `<li>🎧 Practice pronunciation listening via audio button <kbd>R</kbd> to build acoustic familiarity.</li>`;
    }

    // Session Mistakes List
    const mistakesSection = document.getElementById("session-mistakes-section");
    const drillBtn = document.getElementById("practice-session-mistakes-btn");
    const list = document.getElementById("session-mistakes-list");

    if (examSession.sessionMistakes.length > 0) {
      mistakesSection.classList.remove("hidden");
      drillBtn.classList.remove("hidden");
      document.getElementById("session-mistake-count").textContent = examSession.sessionMistakes.length;
      list.innerHTML = "";

      examSession.sessionMistakes.forEach(item => {
        const div = document.createElement("div");
        div.className = "mistake-mini-item";
        const w = item.question.wordObj;
        div.innerHTML = `
          <div>
            <strong>${w ? w.chinese : item.question.promptMain}</strong>
            <span class="muted">(${w ? w.pinyin : item.question.promptSub})</span>
            — ${w ? w.english : item.question.correct}
            <div class="mistake-wrong-ans">Your answer: "${escapeHtml(item.userAnswer)}"</div>
          </div>
          ${w ? `<button class="icon-btn speak-mini" title="Pronounce">🔊</button>` : ""}
        `;
        if (w) {
          div.querySelector(".speak-mini").addEventListener("click", () => speakChinese(w.chinese));
        }
        list.appendChild(div);
      });
    } else {
      mistakesSection.classList.add("hidden");
      drillBtn.classList.add("hidden");
    }
  }

  document.getElementById("retry-quiz-btn").addEventListener("click", () => {
    document.getElementById("quiz-results").classList.add("hidden");
    document.getElementById("quiz-setup").classList.remove("hidden");
  });

  document.getElementById("practice-session-mistakes-btn").addEventListener("click", () => {
    const words = examSession.sessionMistakes.map(m => m.question.wordObj).filter(Boolean);
    if (words.length > 0) {
      selectedPreset = "adaptive-mistakes";
      startExam();
    } else {
      alert("All questions in this drill were context/dialogue questions without isolated word targets.");
    }
  });

  document.getElementById("view-analysis-btn").addEventListener("click", () => switchTab("analytics"));

  // ==================== FLASHCARDS ====================
  let fcDeck = [];
  let fcIndex = 0;

  const flashcardEl = document.getElementById("flashcard");
  const fcLevelSelect = document.getElementById("fc-level-select");

  function loadFlashcardDeck() {
    const val = fcLevelSelect.value;
    if (val === "mistakes") {
      fcDeck = Object.keys(state.mistakes).map(uid => WORD_MAP.get(uid)).filter(Boolean);
    } else {
      fcDeck = ALL_WORDS.filter(w => w.level === Number(val));
    }
    fcIndex = 0;
    renderFlashcard();
  }

  function renderFlashcard() {
    flashcardEl.classList.remove("flipped");
    document.getElementById("fc-total").textContent = fcDeck.length;

    if (fcDeck.length === 0) {
      document.getElementById("fc-index").textContent = 0;
      document.getElementById("fc-chinese").textContent = "🎉";
      document.getElementById("fc-pinyin").textContent = "Deck Empty";
      document.getElementById("fc-english").textContent = "No weak words currently marked for review.";
      return;
    }

    const card = fcDeck[fcIndex];
    document.getElementById("fc-index").textContent = fcIndex + 1;
    const badge = document.getElementById("fc-level-badge");
    badge.textContent = `HSK ${card.level}`;
    badge.className = `hsk-badge hsk-${card.level}`;
    document.getElementById("fc-pos-badge").textContent = card.pos;
    document.getElementById("fc-chinese").textContent = card.chinese;
    document.getElementById("fc-pinyin").textContent = card.pinyin;
    document.getElementById("fc-english").textContent = card.english;

    if (state.voice.autoPlay) speakChinese(card.chinese);
  }

  // Card Flip by Click
  flashcardEl.addEventListener("click", e => {
    if (e.target.closest("button")) return;
    flashcardEl.classList.toggle("flipped");
  });

  // Touch Swipe Gestures for Flashcards (Swipe Left = Next, Swipe Right = Prev)
  let touchStartX = 0;
  let touchStartY = 0;
  flashcardEl.addEventListener("touchstart", e => {
    touchStartX = e.changedTouches[0].screenX;
    touchStartY = e.changedTouches[0].screenY;
  }, { passive: true });

  flashcardEl.addEventListener("touchend", e => {
    if (fcDeck.length === 0) return;
    const dx = e.changedTouches[0].screenX - touchStartX;
    const dy = e.changedTouches[0].screenY - touchStartY;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) {
        fcIndex = (fcIndex + 1) % fcDeck.length;
      } else {
        fcIndex = (fcIndex - 1 + fcDeck.length) % fcDeck.length;
      }
      renderFlashcard();
    }
  }, { passive: true });

  // Card Flip by Space Bar (Fixes audit item 6)
  document.addEventListener("keydown", e => {
    if (!document.getElementById("tab-flashcards").classList.contains("active")) return;
    if (e.code === "Space" && e.target.tagName !== "INPUT" && e.target.tagName !== "SELECT") {
      e.preventDefault();
      flashcardEl.classList.toggle("flipped");
    }
  });

  document.getElementById("fc-speak-btn").addEventListener("click", e => {
    e.stopPropagation();
    if (fcDeck[fcIndex]) speakChinese(fcDeck[fcIndex].chinese);
  });
  document.getElementById("fc-speak-back-btn").addEventListener("click", e => {
    e.stopPropagation();
    if (fcDeck[fcIndex]) speakChinese(fcDeck[fcIndex].chinese);
  });

  fcLevelSelect.addEventListener("change", loadFlashcardDeck);
  document.getElementById("fc-shuffle-btn").addEventListener("click", () => {
    fcDeck = shuffle(fcDeck);
    fcIndex = 0;
    renderFlashcard();
  });

  document.getElementById("fc-prev-btn").addEventListener("click", () => {
    if (fcDeck.length === 0) return;
    fcIndex = (fcIndex - 1 + fcDeck.length) % fcDeck.length;
    renderFlashcard();
  });
  document.getElementById("fc-next-btn").addEventListener("click", () => {
    if (fcDeck.length === 0) return;
    fcIndex = (fcIndex + 1) % fcDeck.length;
    renderFlashcard();
  });
  document.getElementById("fc-know-btn").addEventListener("click", () => {
    const card = fcDeck[fcIndex];
    if (card) {
      state.mastered[card.uid] = true;
      if (state.mistakes[card.uid]) delete state.mistakes[card.uid];
      saveState();
      fcIndex = (fcIndex + 1) % fcDeck.length;
      renderFlashcard();
    }
  });
  document.getElementById("fc-review-btn").addEventListener("click", () => {
    const card = fcDeck[fcIndex];
    if (card) {
      const prev = state.mistakes[card.uid];
      state.mistakes[card.uid] = {
        wrongCount: prev ? prev.wrongCount + 1 : 1,
        lastWrongAt: Date.now(),
        lastUserAnswer: "Marked for review in Flashcards",
        word: card
      };
      delete state.mastered[card.uid];
      saveState();
      fcIndex = (fcIndex + 1) % fcDeck.length;
      renderFlashcard();
    }
  });

  // ==================== MISTAKES & EVALUATION ====================
  function renderAnalytics() {
    const { totalAnswered, totalCorrect, byLevel, byPos, streak } = state.stats;
    const acc = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : null;

    document.getElementById("kpi-accuracy").textContent = acc !== null ? `${acc}%` : "—";
    document.getElementById("kpi-total-answered").textContent = `${totalAnswered} questions answered`;
    document.getElementById("kpi-active-mistakes").textContent = Object.keys(state.mistakes).length;

    // Unique mastered words count (Fixes audit item 10)
    const masteredCount = Object.keys(state.mastered).filter(k => state.mastered[k] === true).length;
    document.getElementById("kpi-mastered").textContent = masteredCount;
    document.getElementById("kpi-streak").textContent = `${streak} 🔥`;

    // Cumulative Level Breakdown
    const lvlBox = document.getElementById("level-breakdown");
    lvlBox.innerHTML = "";
    [1, 2, 3, 4].forEach(lvl => {
      const d = byLevel[lvl] || { a: 0, c: 0 };
      const pct = d.a > 0 ? Math.round((d.c / d.a) * 100) : 0;
      const countLabel = lvl === 1 ? "300 words" : lvl === 2 ? "200 new (500 total)" : lvl === 3 ? "500 new (1000 total)" : "1000 new (2000 total)";
      lvlBox.innerHTML += `
        <div class="breakdown-row">
          <div class="breakdown-meta">
            <span>HSK ${lvl} (${countLabel})</span>
            <span>${d.a > 0 ? `${pct}% (${d.c}/${d.a})` : "No data"}</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width: ${pct}%"></div>
          </div>
        </div>
      `;
    });

    // POS Breakdown
    const posBox = document.getElementById("pos-breakdown");
    const posEntries = Object.entries(byPos).sort((a, b) => b[1].a - a[1].a).slice(0, 6);
    if (posEntries.length === 0) {
      posBox.innerHTML = `<p class="muted">Answer examination questions to see accuracy by grammar category.</p>`;
    } else {
      posBox.innerHTML = "";
      posEntries.forEach(([pos, d]) => {
        const pct = d.a > 0 ? Math.round((d.c / d.a) * 100) : 0;
        posBox.innerHTML += `
          <div class="breakdown-row">
            <div class="breakdown-meta">
              <span>Category: ${pos.toUpperCase()}</span>
              <span>${pct}% (${d.c}/${d.a})</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width: ${pct}%"></div>
            </div>
          </div>
        `;
      });
    }

    renderMistakeList();
  }

  function renderMistakeList() {
    const container = document.getElementById("mistakes-list-container");
    const filterLvl = document.getElementById("mistake-filter-level").value;
    const sortBy = document.getElementById("mistake-sort").value;

    let items = Object.entries(state.mistakes)
      .map(([uid, info]) => ({ uid, word: info.word || WORD_MAP.get(uid), ...info }))
      .filter(item => item.word);

    if (filterLvl !== "all") {
      items = items.filter(item => item.word.level === Number(filterLvl));
    }

    items.sort((a, b) => sortBy === "count" ? b.wrongCount - a.wrongCount : b.lastWrongAt - a.lastWrongAt);

    if (items.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">🎉</div>
          <p>No weak words in this view! Your official vocabulary retention is strong.</p>
        </div>`;
      return;
    }

    container.innerHTML = "";
    items.forEach(item => {
      const row = document.createElement("div");
      row.className = "mistake-row";
      row.innerHTML = `
        <div class="mistake-word-info">
          <div class="mistake-zh">${item.word.chinese}</div>
          <div class="mistake-details">
            <div>
              <span class="hsk-badge hsk-${item.word.level}">HSK ${item.word.level}</span>
              <span class="pos-badge">${item.word.pos}</span>
              <span class="mistake-py">${item.word.pinyin}</span>
            </div>
            <div class="mistake-en">${escapeHtml(item.word.english)}</div>
            <div class="mistake-wrong-ans">Last missed as: "${escapeHtml(item.lastUserAnswer)}"</div>
          </div>
        </div>
        <div class="mistake-row-actions">
          <span class="miss-count-pill">Missed ${item.wrongCount}×</span>
          <button class="icon-btn speak-btn" title="Listen">🔊</button>
          <button class="btn btn-secondary btn-sm resolve-btn" title="Mark as Mastered">✓ Mastered</button>
        </div>
      `;
      row.querySelector(".speak-btn").addEventListener("click", () => speakChinese(item.word.chinese));
      row.querySelector(".resolve-btn").addEventListener("click", () => {
        delete state.mistakes[item.uid];
        state.mastered[item.uid] = true;
        saveState();
        renderAnalytics();
      });
      container.appendChild(row);
    });
  }

  document.getElementById("mistake-filter-level").addEventListener("change", renderMistakeList);
  document.getElementById("mistake-sort").addEventListener("change", renderMistakeList);

  document.getElementById("drill-all-mistakes-btn").addEventListener("click", () => {
    if (Object.keys(state.mistakes).length === 0) {
      alert("You have no active weak words to drill!");
      return;
    }
    selectedPreset = "adaptive-mistakes";
    switchTab("quiz");
    startExam();
  });

  document.getElementById("export-data-btn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `hsk30-official-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  });

  document.getElementById("clear-mistakes-btn").addEventListener("click", () => {
    if (!confirm("Are you sure you want to reset all your exam scores and mistake history?")) return;
    const keepTheme = state.theme;
    const keepVoice = state.voice;
    state = structuredClone(DEFAULT_STATE);
    state.theme = keepTheme;
    state.voice = keepVoice;
    saveState();
    renderAnalytics();
  });

  // ==================== OFFICIAL SYLLABUS BROWSER ====================
  const vocabSearch = document.getElementById("vocab-search");
  const vocabLevelFilter = document.getElementById("vocab-level-filter");
  const vocabPosFilter = document.getElementById("vocab-pos-filter");
  const vocabPinyinToggle = document.getElementById("vocab-pinyin-toggle");
  const vocabLoadMoreBtn = document.getElementById("vocab-load-more-btn");
  const vocabLoadMoreWrap = document.getElementById("vocab-load-more-wrap");

  let vocabPage = 1;
  const VOCAB_PAGE_SIZE = 120;
  let currentFilteredVocab = [];

  function filterVocab() {
    const query = vocabSearch.value.trim().toLowerCase();
    const lvl = vocabLevelFilter.value;
    const pos = vocabPosFilter.value;

    currentFilteredVocab = ALL_WORDS.filter(w => {
      if (lvl !== "all" && w.level !== Number(lvl)) return false;
      if (pos !== "all" && w.pos !== pos) return false;
      if (query) {
        const matchZh = w.chinese.includes(query);
        const matchEn = w.english.toLowerCase().includes(query);
        const matchPy = w.pinyin.toLowerCase().includes(query);
        if (!matchZh && !matchEn && !matchPy) return false;
      }
      return true;
    });

    document.getElementById("vocab-showing-count").textContent = currentFilteredVocab.length;
    vocabPage = 1;
    document.getElementById("vocab-grid").innerHTML = "";
    renderVocabBatch();
  }

  function renderVocabBatch() {
    const grid = document.getElementById("vocab-grid");
    const showPy = vocabPinyinToggle.checked;
    const start = (vocabPage - 1) * VOCAB_PAGE_SIZE;
    const batch = currentFilteredVocab.slice(start, start + VOCAB_PAGE_SIZE);

    const fragment = document.createDocumentFragment();
    batch.forEach(w => {
      const card = document.createElement("div");
      card.className = "vocab-card";
      card.innerHTML = `
        <div class="vocab-card-top">
          <div>
            <span class="hsk-badge hsk-${w.level}">HSK ${w.level}</span>
            <span class="pos-badge">${w.pos}</span>
          </div>
          <button class="icon-btn speak-v" title="Pronounce ${w.chinese}">🔊</button>
        </div>
        <div class="vocab-zh">${w.chinese}</div>
        ${showPy ? `<div class="vocab-py">${w.pinyin}</div>` : ""}
        <div class="vocab-en">${escapeHtml(w.english)}</div>
      `;
      card.querySelector(".speak-v").addEventListener("click", () => speakChinese(w.chinese));
      fragment.appendChild(card);
    });

    grid.appendChild(fragment);

    // Show/hide load more button
    if (start + VOCAB_PAGE_SIZE < currentFilteredVocab.length) {
      vocabLoadMoreWrap.classList.remove("hidden");
    } else {
      vocabLoadMoreWrap.classList.add("hidden");
    }
  }

  vocabLoadMoreBtn.addEventListener("click", () => {
    vocabPage += 1;
    renderVocabBatch();
  });

  [vocabSearch, vocabLevelFilter, vocabPosFilter].forEach(el => {
    el.addEventListener("input", filterVocab);
    el.addEventListener("change", filterVocab);
  });

  vocabPinyinToggle.addEventListener("change", () => {
    document.getElementById("vocab-grid").innerHTML = "";
    vocabPage = 1;
    renderVocabBatch();
  });

  function renderVocabBrowser() {
    filterVocab();
  }

  // Initial Sync
  updateMistakeBadges();
})();
