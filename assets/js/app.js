/* Voca English — تطبيق تعلم إنجليزي بثلاث مسارات وملفات مستقلة. */
(function () {
  "use strict";

  var KEY = "voca.english.v1";
  var DAY = 86400000;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var app = document.getElementById("app");

  /* ---------------- storage ---------------- */
  var DB = loadDB();
  function loadDB() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) {
        var d = JSON.parse(raw);
        if (d && Array.isArray(d.profiles)) return d;
      }
    } catch (e) { console.warn("load failed", e); }
    return { v: 1, profiles: [], active: null };
  }
  var saveFailed = false;
  var dirty = false;
  function save() {
    dirty = true;
    try {
      localStorage.setItem(KEY, JSON.stringify(DB));
      saveFailed = false;
    } catch (e) {
      if (!saveFailed) {
        saveFailed = true;
        toast("مش قادر أحفظ التقدم على الجهاز. جرّب تصدير نسخة احتياطية.");
      }
      console.warn("save failed", e);
    }
  }
  if (navigator.storage && navigator.storage.persist) {
    navigator.storage.persist().catch(function () {});
  }

  /* ---------------- helpers ---------------- */
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function bidi(s) {
    // Keep the line exactly as authored: CSS (unicode-bidi: plaintext) gives each
    // bullet its own base direction, so Arabic stays RTL and Latin runs stay LTR.
    return esc(s);
  }
  function dayKey(d) {
    d = d || new Date();
    var m = d.getMonth() + 1, day = d.getDate();
    return d.getFullYear() + "-" + (m < 10 ? "0" : "") + m + "-" + (day < 10 ? "0" : "") + day;
  }
  function addDays(key, n) {
    var p = key.split("-");
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    d.setDate(d.getDate() + n);
    return dayKey(d);
  }
  function today() { return dayKey(new Date()); }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function arNum(n) { return String(n); }

  var AR_MONTHS = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
  function fmtDate(key) {
    if (!key) return "—";
    if (key === today()) return "النهاردة";
    if (key === addDays(today(), 1)) return "بكرة";
    var p = key.split("-");
    return (+p[2]) + " " + (AR_MONTHS[+p[1] - 1] || "") + " " + p[0];
  }

  var toastTimer = null;
  function toast(msg) {
    var t = $("#toast");
    if (!t) {
      t = document.createElement("div");
      t.id = "toast";
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("show"); }, 3200);
  }

  /* ---------------- profiles & progress ---------------- */
  function activeProfile() {
    for (var i = 0; i < DB.profiles.length; i++) {
      if (DB.profiles[i].id === DB.active) return DB.profiles[i];
    }
    return DB.profiles[0] || null;
  }
  function newProg() {
    return { lessons: {}, srs: {}, days: {}, points: 0, settings: { rate: 0.85 }, created: today() };
  }
  function createProfile(name, trackId, emoji) {
    var p = {
      id: uid(),
      name: name,
      emoji: emoji || "🙂",
      trackId: trackId,
      kid: trackId === "kids",
      prog: newProg()
    };
    DB.profiles.push(p);
    DB.active = p.id;
    save();
    return p;
  }
  function prog() {
    var p = activeProfile();
    if (!p) return null;
    if (!p.prog) p.prog = newProg();
    if (!p.prog.lessons) p.prog.lessons = {};
    if (!p.prog.srs) p.prog.srs = {};
    if (!p.prog.days) p.prog.days = {};
    if (!p.prog.settings) p.prog.settings = { rate: 0.85 };
    return p.prog;
  }
  function track() { var p = activeProfile(); return p ? window.TRACKS[p.trackId] : null; }
  function flatLessons(t) {
    var out = [];
    t.levels.forEach(function (lv) {
      lv.lessons.forEach(function (ls) { out.push({ lesson: ls, level: lv }); });
    });
    return out;
  }
  function lessonDone(id) { var g = prog(); return !!(g && g.lessons[id] && g.lessons[id].done); }
  function nextLesson(t) {
    var fl = flatLessons(t);
    for (var i = 0; i < fl.length; i++) if (!lessonDone(fl[i].lesson.id)) return fl[i];
    return null;
  }
  function wkey(trackId, w) { return trackId + "|" + String(w).toLowerCase(); }
  function addWords(trackId, words) {
    var g = prog();
    words.forEach(function (w) {
      var k = wkey(trackId, w.w);
      if (!g.srs[k]) g.srs[k] = { w: w.w, ar: w.ar, ex: w.ex, t: trackId, b: 1, due: addDays(today(), 1), r: 0, x: 0 };
    });
    save();
  }
  function dueItems(limit) {
    var g = prog(), t = today(), out = [];
    for (var k in g.srs) {
      var it = g.srs[k];
      if (!it.due || it.due <= t) out.push({ key: k, item: it });
    }
    out.sort(function (a, b) { return (a.item.due || "").localeCompare(b.item.due || ""); });
    return limit ? out.slice(0, limit) : out;
  }
  function nextDueDate() {
    var g = prog(), best = null;
    for (var k in g.srs) {
      var d = g.srs[k].due;
      if (d && (!best || d < best)) best = d;
    }
    return best;
  }
  var BOX_DAYS = { 1: 1, 2: 3, 3: 7, 4: 16, 5: 35 };
  function gradeItem(key, ok) {
    var g = prog(), it = g.srs[key];
    if (!it) return;
    if (ok) {
      it.r = (it.r || 0) + 1;
      it.b = Math.min(5, (it.b || 1) + 1);
      it.due = addDays(today(), BOX_DAYS[it.b] || 1);
      g.points = (g.points || 0) + 2;
    } else {
      it.x = (it.x || 0) + 1;
      it.b = 1;
      it.due = today();
    }
    it.last = Date.now();
    save();
  }
  function markDay(patch) {
    var g = prog(), k = today();
    var d = g.days[k] || { l: 0, q: 0, c: 0, x: 0 };
    d.l += patch.l || 0;
    d.q += patch.q || 0;
    d.c += patch.c || 0;
    d.x += patch.x || 0;
    g.days[k] = d;
    if (patch.points) g.points = (g.points || 0) + patch.points;
    save();
  }
  function streak() {
    var g = prog(), n = 0, k = today();
    var d = g.days[k];
    if (!d || (!d.l && !d.q)) k = addDays(today(), -1);
    for (var i = 0; i < 400; i++) {
      var dd = g.days[k];
      if (dd && (dd.l || dd.q)) { n++; k = addDays(k, -1); } else break;
    }
    return n;
  }
  function stats() {
    var g = prog(), words = 0, mastered = 0, r = 0, x = 0, lessons = 0;
    for (var k in g.srs) {
      words++;
      if ((g.srs[k].b || 1) >= 4) mastered++;
      r += g.srs[k].r || 0;
      x += g.srs[k].x || 0;
    }
    for (var l in g.lessons) if (g.lessons[l].done) lessons++;
    var q = 0, c = 0;
    for (var d in g.days) { q += g.days[d].q || 0; c += g.days[d].c || 0; }
    return {
      words: words, mastered: mastered, right: r, wrong: x, lessons: lessons,
      answers: q, correct: c,
      accuracy: q ? Math.round((c / q) * 100) : 0,
      points: g.points || 0
    };
  }
  function weakWords(n) {
    var g = prog(), arr = [];
    for (var k in g.srs) if (g.srs[k].x) arr.push({ key: k, item: g.srs[k] });
    arr.sort(function (a, b) { return b.item.x - a.item.x; });
    return arr.slice(0, n || 6);
  }


  /* ---------------- inline icons ---------------- */
  var ICONS = {
    cards: '<rect x="3" y="6" width="13" height="15" rx="2.5"/><path d="M8 3h9a2 2 0 0 1 2 2v11"/>',
    type: '<path d="M4 7V5h16v2"/><line x1="12" y1="5" x2="12" y2="19"/><line x1="9" y1="19" x2="15" y2="19"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    repeat: '<polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>',
    chart: '<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1.08-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6 1.65 1.65 0 0 0 10 3.09V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.2.63.79 1.06 1.45 1.09H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
    flame: '<path fill="currentColor" stroke="none" d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
    speaker: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>',
    mic: '<path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/>',
    back: '<polyline points="9 18 15 12 9 6"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    play: '<polygon points="6 3 20 12 6 21 6 3"/>',
    slow: '<circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/>'
  };
  function ic(name, cls) {
    return '<svg class="ic' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || '') + '</svg>';
  }
  function avatarHTML(p, big) {
    var t = window.TRACKS[p.trackId] || {};
    var letter = String(p.name || '?').trim().charAt(0);
    return '<span class="avatar t-' + (t.id || 'general') + (big ? ' big' : '') + '">' + esc(letter) + '</span>';
  }

  /* ---------------- speech ---------------- */
  var voices = [];
  function loadVoices() {
    if (!window.speechSynthesis) return;
    voices = window.speechSynthesis.getVoices() || [];
  }
  if (window.speechSynthesis) {
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }
  function pickVoice() {
    if (!voices.length) loadVoices();
    var en = voices.filter(function (v) { return /^en/i.test(v.lang || ""); });
    if (!en.length) return null;
    var pref = ["Google US English", "Samantha", "Microsoft Aria", "Microsoft Zira", "Karen", "Daniel"];
    for (var i = 0; i < pref.length; i++) {
      for (var j = 0; j < en.length; j++) if (en[j].name.indexOf(pref[i]) === 0) return en[j];
    }
    return en[0];
  }
  /* ---------------- audio files (shipped with the app) ---------------- */
  var AUDIO = {};
  var audioEl = null;
  function loadAudioIndex() {
    fetch("assets/audio/index.json", { cache: "force-cache" }).then(function (r) { return r.json(); }).then(function (m) {
      AUDIO = m || {};
    }).catch(function () { AUDIO = {}; });
  }
  function playFile(url, slow) {
    if (!audioEl) audioEl = new Audio();
    try {
      audioEl.pause();
      audioEl.onended = null;
      audioEl.src = url;
      audioEl.playbackRate = slow ? 0.75 : 1;
      var p = audioEl.play();
      if (p && p.catch) p.catch(function () { toast("مش قادر أشغل الصوت، دوس تاني."); });
    } catch (e) { toast("مش قادر أشغل الصوت، دوس تاني."); }
  }
  function prefetch(texts) {
    texts.forEach(function (t) {
      var u = AUDIO[t];
      if (u) fetch(u, { cache: "force-cache" }).catch(function () {});
    });
  }
  function playLines(lines) {
    var i = 0;
    if (!audioEl) audioEl = new Audio();
    function next() {
      if (i >= lines.length) return;
      var ln = lines[i++];
      var url = AUDIO[ln.text];
      if (!url) { next(); return; }
      audioEl.pause();
      audioEl.src = url;
      audioEl.playbackRate = 1;
      audioEl.onended = next;
      var p = audioEl.play();
      if (p && p.catch) p.catch(function () { next(); });
    }
    next();
  }

  var lastSpoke = 0;
  function speak(text, slow) {
    var u = AUDIO[text];
    if (u) { playFile(u, slow); return; }
    if (!window.speechSynthesis) { toast("مفيش صوت متاح للكلمة دي على الجهاز."); return; }
    if (!hasEnglishVoice()) { toast("مفيش صوت إنجليزي على الجهاز، والصوت مش متحمّل للكلمة دي."); return; }
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = "en-US";
      var v = pickVoice();
      if (v) u.voice = v;
      var base = (prog() && prog().settings.rate) || 0.85;
      u.rate = slow ? Math.max(0.5, base - 0.25) : base;
      u.pitch = 1;
      lastSpoke = Date.now();
      window.speechSynthesis.speak(u);
    } catch (e) { console.warn(e); }
  }
  function hasEnglishVoice() {
    if (!window.speechSynthesis) return false;
    loadVoices();
    return voices.some(function (v) { return /^en/i.test(v.lang || ""); });
  }
  window.__vocaSpeak = speak;

  /* ---------------- word pools per track (for quiz options) ---------------- */
  var POOL = {};
  Object.keys(window.TRACKS).forEach(function (id) {
    var arr = [];
    window.TRACKS[id].levels.forEach(function (lv) {
      lv.lessons.forEach(function (ls) { arr = arr.concat(ls.words); });
    });
    POOL[id] = arr;
  });

  /* ---------------- shell ---------------- */
  var ui = { screen: "home", S: null };

  function header(p) {
    var t = window.TRACKS[p.trackId];
    return '<header class="top">' +
      '<button class="who" data-act="open-profiles" aria-label="تبديل المتعلم">' +
        avatarHTML(p) +
        '<span class="who-txt"><b>' + esc(p.name) + '</b><small>' + esc(t ? t.name : "") + '</small></span>' +
      '</button>' +
      '<div class="streak" title="أيام متواصلة">' + ic('flame') + '<b>' + streak() + '</b></div>' +
      '</header>';
  }
  function nav() {
    var due = dueItems().length;
    var items = [["home", "تعلّم", "book"], ["review", "مراجعة", "repeat"], ["progress", "تقدّمي", "chart"], ["settings", "الإعدادات", "gear"]];
    return '<nav class="tabs">' + items.map(function (it) {
      var active = ui.screen === it[0] ? " active" : "";
      var badge = (it[0] === "review" && due) ? '<i class="badge">' + (due > 99 ? "99+" : due) + '</i>' : "";
      return '<button class="tab' + active + '" data-act="go" data-screen="' + it[0] + '">' +
        '<span class="ico">' + ic(it[2]) + '</span><span class="lbl">' + it[1] + '</span>' + badge + '</button>';
    }).join("") + '</nav>';
  }
  function shell(inner) {
    var p = activeProfile();
    app.innerHTML = '<div class="wrap">' + header(p) + '<main class="main">' + inner + '</main>' + nav() + '</div>';
    window.scrollTo(0, 0);
  }

  /* ---------------- profiles screen ---------------- */
  function progressPct(p) {
    var t = window.TRACKS[p.trackId];
    if (!t) return 0;
    var fl = flatLessons(t), done = 0;
    fl.forEach(function (x) { if (p.prog && p.prog.lessons[x.lesson.id] && p.prog.lessons[x.lesson.id].done) done++; });
    return fl.length ? Math.round((done / fl.length) * 100) : 0;
  }
  function screenProfiles(isFirst) {
    var cards = DB.profiles.map(function (p) {
      var t = window.TRACKS[p.trackId] || { name: "", emoji: "📘" };
      var pct = progressPct(p);
      return '<button class="pcard' + (p.id === DB.active ? " sel" : "") + '" data-act="use-profile" data-id="' + p.id + '">' +
        avatarHTML(p, true) +
        '<span class="pinfo"><b>' + esc(p.name) + '</b><small>' + esc(t.name) + '</small>' +
        '<span class="bar"><i style="width:' + pct + '%"></i></span></span>' +
        '<span class="pct">' + pct + '%</span></button>';
    }).join("");

    var quick = [
      ["إيفان", "kids", "🧒", "Grade 3"],
      ["أدون", "kids", "👦", "KG2"],
      ["بيتر", "adult", "💼", "شغل ومحادثة"],
      ["ضيف", "general", "🧭", "مسار عام"]
    ].map(function (q) {
      return '<button class="chip-add" data-act="quick-add" data-name="' + q[0] + '" data-track="' + q[1] + '">' +
        '<span class="qa-ava t-' + q[1] + '">' + esc(q[0].charAt(0)) + '</span><b>' + q[0] + '</b><small>' + q[3] + '</small></button>';
    }).join("");

    app.innerHTML = '<div class="wrap">' +
      '<main class="main">' +
      (isFirst ? '<div class="hero-lite"><h1>Voca English</h1><p>إنجليزي كل يوم، خطوة بخطوة. اختار مين هيتعلم دلوقتي، وكل حد هيبقى له تقدمه لوحده.</p></div>' : '<h1 class="page">المتعلمين</h1>') +
      (cards ? '<div class="plist">' + cards + '</div>' : '') +
      '<h2 class="sec">إضافة سريعة</h2><div class="quick">' + quick + '</div>' +
      '<h2 class="sec">أو حد جديد</h2>' +
      '<form class="card form" id="new-profile">' +
        '<label>الاسم<input name="name" maxlength="24" placeholder="اكتب الاسم" required></label>' +
        '<label>المسار<select name="trackId">' +
          '<option value="kids">الأطفال · KG2 لـ Grade 3</option>' +
          '<option value="adult">للكبار · شغل ومحادثة</option>' +
          '<option value="general">المسار العام · من الصفر</option>' +
        '</select></label>' +
        '<button class="btn primary" type="submit">أضف المتعلم</button>' +
      '</form>' +
      (isFirst ? '' : '<button class="btn ghost wide" data-act="go" data-screen="home">رجوع</button>') +
      '</main></div>';
    var form = $("#new-profile");
    if (form) form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.name.value.trim();
      if (!name) return;
      var tid = form.trackId.value;
      createProfile(name, tid, tid === "kids" ? "🧒" : tid === "adult" ? "💼" : "🧭");
      ui.screen = "home";
      render();
    });
  }

  /* ---------------- home screen ---------------- */
  function screenHome() {
    var p = activeProfile(), t = track();
    var nl = nextLesson(t);
    var due = dueItems().length;
    var st = stats();

    var gt = grammarTopics().length;
    var tools = [];
    if (gt) tools.push({ act: "open-grammar", label: "قواعد اللغة", sub: gt + " موضوع", icon: "book" });
    if (t.id !== "kids") tools.push({ act: "open-placement", label: "اختبار تحديد المستوى", sub: "٢٤ سؤال", icon: "chart" });
    tools.push({ act: "open-exam", label: "امتحان المستوى", sub: (t.levels || []).length + " مستوى", icon: "chart" });
    tools.push({ act: "open-deck", label: "بطاقات الكلمات", sub: deckWords().length + " كلمة", icon: "cards" });
    tools.push({ act: "open-dict", label: "الإملاء", sub: dictationPool().length + " جملة", icon: "type" });
    if (writingList().length) tools.push({ act: "open-write", label: "تدريب الكتابة", sub: writingList().length + " مهمة", icon: "type" });
    if (phraseGroups().length) tools.push({ act: "open-phrases", label: "عبارات جاهزة", sub: phraseGroups().reduce(function (a, g) { return a + g.items.length; }, 0) + " عبارة", icon: "speak" });

    var chips = Object.keys(window.TRACKS).map(function (id) {
      var tt = window.TRACKS[id];
      var sel = id === p.trackId ? " sel" : "";
      return '<button class="chip' + sel + '" data-act="set-track" data-track="' + id + '">' +
        '<i class="dot t-' + id + '"></i>' + esc(tt.short || tt.name) + '</button>';
    }).join("");

    var hero = '<section class="hero">' +
      '<div class="chips">' + chips + '</div>' +
      '<h2>' + esc(t.tagline) + '</h2>' +
      '<div class="hero-row">' +
        '<div class="mini"><b>' + st.words + '</b><small>كلمة</small></div>' +
        '<div class="mini"><b>' + st.lessons + '</b><small>درس</small></div>' +
        '<div class="mini"><b>' + st.accuracy + '%</b><small>دقة</small></div>' +
      '</div>' +
      (nl
        ? '<button class="btn primary wide" data-act="start-lesson" data-id="' + nl.lesson.id + '">ابدأ: ' + esc(nl.lesson.title) + '</button>'
        : '<button class="btn primary wide" data-act="go" data-screen="review">كل الدروس خلصت — راجع كلماتك</button>') +
      (due ? '<button class="btn soft wide" data-act="go" data-screen="review">عندك ' + due + ' كلمة مستحقة للمراجعة</button>' : '') +
      '</section>';

    var levels = t.levels.map(function (lv) {
      var rows = lv.lessons.map(function (ls) {
        var done = lessonDone(ls.id);
        var isNext = nl && nl.lesson.id === ls.id;
        var sub = ls.words.length + " كلمات · " + ls.minutes + " دقيقة" + (ls.read ? " · قراءة" : "");
        return '<button class="lesson' + (done ? " done" : "") + (isNext ? " next" : "") + '" data-act="start-lesson" data-id="' + ls.id + '">' +
          '<span class="mark">' + (done ? ic('check') : isNext ? ic('play') : '<i class="mini-dot"></i>') + '</span>' +
          '<span class="ltxt"><b>' + esc(ls.title) + '</b><small>' + sub + '</small></span>' +
          (done ? (function (sc) { return '<span class="score' + (sc >= 70 ? " good" : sc >= 40 ? " mid" : " low") + '">' + sc + '%</span>'; })(prog().lessons[ls.id].score || 0) : '') +
          '</button>';
      }).join("");
      return '<section class="level"><div class="lvl-head"><h3>' + esc(lv.title) + '</h3><p>' + esc(lv.note) + '</p>' +
        (lv.guide ? '<button class="guide-btn" data-act="open-guide" data-id="' + lv.id + '">' + ic('book') + ' دليل الوحدة</button>' : '') +
        '</div>' + rows + '</section>';
    }).join("");

    var toolsHtml = '<h2 class="sec">أدوات الدراسة</h2><div class="tools">' + tools.map(function (x) {
      return '<button class="tool" data-act="' + x.act + '"><span class="tool-ic">' + ic(x.icon) + '</span>' +
        '<b>' + esc(x.label) + '</b><small>' + esc(x.sub) + '</small></button>';
    }).join("") + '</div>';

    shell(hero + toolsHtml + '<h2 class="sec">المستويات</h2>' + levels +
      '<p class="foot">المحتوى محفوظ على جهازك، وشغال بدون نت بعد أول فتح.</p>');
  }

  /* ---------------- lesson runner ---------------- */
  function makeListen(ls, tid) {
    var pool = POOL[tid];
    return shuffle(ls.words).slice(0, 6).map(function (w) {
      var opts = [w.ar];
      var others = shuffle(pool.filter(function (x) { return x.w.toLowerCase() !== w.w.toLowerCase(); }));
      for (var i = 0; i < others.length && opts.length < 4; i++) {
        if (opts.indexOf(others[i].ar) < 0) opts.push(others[i].ar);
      }
      var options = shuffle(opts);
      return { word: w, options: options, answer: options.indexOf(w.ar), chosen: null };
    });
  }
  function startLesson(id) {
    var t = track(), found = null;
    flatLessons(t).forEach(function (f) { if (f.lesson.id === id) found = f; });
    if (!found) return;
    var ls = found.lesson;
    var S = {
      type: "lesson", trackId: t.id, lesson: ls, level: found.level,
      steps: ["learn"].concat(ls.dialogue ? ["dialogue"] : []).concat(["listen"]),
      learnIdx: 0,
      dlgIdx: 0,
      listen: makeListen(ls, t.id), listenIdx: 0,
      quiz: ls.quiz.map(function (q) { return { q: q, chosen: null }; }), quizIdx: 0,
      read: ls.read ? { r: ls.read, idx: 0, chosen: null, correct: 0 } : null,
      speak: ls.speak ? { items: ls.speak, idx: 0 } : null,
      correct: 0, total: 0, finished: false
    };
    if (ls.read) S.steps.push("read");
    if (ls.speak) S.steps.push("speak");
    S.steps.push("quiz");
    var texts = [];
    ls.words.forEach(function (w) { texts.push(w.w); texts.push(w.ex); });
    if (ls.dialogue) ls.dialogue.lines.forEach(function (l) { texts.push(l.text); });
    if (ls.read) texts.push(ls.read.text);
    (ls.speak || []).forEach(function (x) { texts.push(x.text); });
    if (found.level && found.level.guide) (found.level.guide.phrases || []).forEach(function (p) { texts.push(p.en); });
    prefetch(texts);
    ui.S = S; ui.screen = "lesson";
    render();
  }

  function stepBar(S) {
    var names = { learn: "تعلّم", dialogue: "حوار", listen: "استماع", read: "قراءة", speak: "نطق", quiz: "اختبار" };
    var cur = S.steps[S.stepIdx || 0];
    return '<div class="stepbar">' + S.steps.map(function (s) {
      var cls = s === cur ? " on" : (S.steps.indexOf(s) < (S.stepIdx || 0) ? " past" : "");
      return '<span class="step ' + cls + '">' + names[s] + '</span>';
    }).join("") + '</div>';
  }
  function runnerHead(title, sub, backAct) {
    return '<header class="run">' +
      '<button class="icon-btn" data-act="' + (backAct || "exit-lesson") + '" aria-label="رجوع">→</button>' +
      '<div class="run-t"><b>' + esc(title) + '</b><small>' + esc(sub) + '</small></div>' +
      '</header>';
  }
  function renderLesson() {
    var S = ui.S, ls = S.lesson;
    if (S.finished) return renderLessonDone();
    var step = S.steps[S.stepIdx || 0];
    var body = "";
    if (step === "learn") body = stepLearn(S);
    else if (step === "dialogue") body = stepDialogue(S);
    else if (step === "listen") body = stepListen(S);
    else if (step === "read") body = stepRead(S);
    else if (step === "speak") body = stepSpeak(S);
    else body = stepQuiz(S);
    app.innerHTML = '<div class="wrap run-wrap">' +
      runnerHead(ls.title, S.level ? S.level.title : "", "exit-lesson") +
      stepBar(S) + '<main class="main">' + body + '</main></div>';
    window.scrollTo(0, 0);
  }
  function nextStep() {
    var S = ui.S;
    S.stepIdx = (S.stepIdx || 0) + 1;
    if (S.stepIdx >= S.steps.length) { finishLesson(); return; }
    render();
  }

  /* --- step: learn --- */
  function stepLearn(S) {
    var w = S.lesson.words[S.learnIdx];
    var n = S.lesson.words.length;
    var note = w.note ? '<p class="note">' + esc(w.note) + '</p>' : '';
    var ph = "";
    if (S.lesson.phonics) {
      var pwc = (S.lesson.phonics.words || []).map(function (x) {
        return '<button class="ph-word" data-act="say" data-text="' + esc(x) + '" dir="ltr">' + esc(x) + ' ' + ic('speaker') + '</button>';
      }).join("");
      ph = '<div class="phonics"><b>الصوت ' + esc(S.lesson.phonics.sound) + '</b><div class="ph-words">' + pwc + '</div></div>';
    }
    return '<section class="card word-card">' +
      '<div class="counter">' + (S.learnIdx + 1) + ' من ' + n + '</div>' +
      '<div class="big-word" dir="ltr">' + esc(w.w) + '</div>' +
      (w.ipa ? '<div class="ipa" dir="ltr">' + esc(w.ipa) + '</div>' : '') +
      '<div class="say-row">' +
        '<button class="btn say" data-act="say" data-text="' + esc(w.w) + '">' + ic('speaker') + ' اسمع</button>' +
        '<button class="btn say slow" data-act="say" data-slow="1" data-text="' + esc(w.w) + '">' + ic('slow') + ' بطيء</button>' +
      '</div>' +
      '<div class="meaning">' + esc(w.ar) + '</div>' + note + ph +
      '<div class="ex" dir="ltr">' + esc(w.ex) + '</div>' +
      '<button class="btn link" data-act="say" data-text="' + esc(w.ex) + '">' + ic('speaker') + ' اسمع الجملة</button>' +
      '<div class="ex-ar">' + esc(w.exAr) + '</div>' +
      '</section>' +
      '<div class="dots">' + S.lesson.words.map(function (_, i) {
        return '<i class="' + (i === S.learnIdx ? "on" : (i < S.learnIdx ? "past" : "")) + '"></i>';
      }).join("") + '</div>' +
      '<div class="actions">' +
        (S.learnIdx > 0 ? '<button class="btn ghost" data-act="learn-prev">السابق</button>' : '') +
        '<button class="btn primary grow" data-act="learn-next">' +
          (S.learnIdx === n - 1 ? "يلا نسمع" : "التالي") + '</button>' +
      '</div>';
  }

  /* --- step: dialogue (two-speaker listening) --- */
  function speakLine(text, alt) { speak(text, false); }
  function speakDialogue(lines) { playLines(lines); }
  function stepDialogue(S) {
    var d = S.lesson.dialogue;
    var lines = d.lines.map(function (ln, i) {
      var a = i % 2 === 1;
      return '<div class="dlg-line' + (a ? " b" : "") + '">' +
        '<div class="dlg-top"><span class="dlg-who">' + esc(ln.who) + '</span>' +
        '<button class="dlg-play" data-act="dlg-line" data-i="' + i + '" aria-label="اسمع">' + ic('speaker') + '</button></div>' +
        '<div class="dlg-txt" dir="ltr">' + esc(ln.text) + '</div>' +
        (ln.ar ? '<div class="dlg-ar">' + esc(ln.ar) + '</div>' : '') +
        '</div>';
    }).join("");
    return '<section class="card dlg-card">' +
      '<h3 class="q">' + esc(d.title || "اسمع الحوار") + '</h3>' +
      '<p class="small muted">اسمع الجملة، وبعدين جرّب تقول دور واحد منهم.</p>' +
      '<button class="big-say" data-act="dlg-all">' + ic('speaker', 'lg') + '<b>اسمع الحوار كله</b></button>' +
      '<div class="dlg">' + lines + '</div>' +
      '<button class="btn primary wide" data-act="dlg-next">يلا نكمل</button>' +
      '</section>';
  }

  /* --- step: listen --- */
  function stepListen(S) {
    var it = S.listen[S.listenIdx];
    var answered = it.chosen != null;
    var opts = it.options.map(function (o, i) {
      var cls = "opt";
      if (answered) {
        if (i === it.answer) cls += " correct";
        else if (i === it.chosen) cls += " wrong";
        else cls += " dim";
      }
      return '<button class="' + cls + '" data-act="listen-ans" data-i="' + i + '"' + (answered ? " disabled" : "") + '>' + esc(o) + '</button>';
    }).join("");
    return '<section class="card">' +
      '<div class="counter">' + (S.listenIdx + 1) + ' من ' + S.listen.length + '</div>' +
      '<h3 class="q">اسمع الكلمة واختار معناها</h3>' +
      '<button class="big-say" data-act="say" data-text="' + esc(it.word.w) + '">' + ic('speaker', 'lg') + '<b>اسمع تاني</b></button>' +
      '<div class="opts">' + opts + '</div>' +
      (answered ? '<div class="feedback ' + (it.chosen === it.answer ? "ok" : "no") + '">' +
        (it.chosen === it.answer ? "صح" : "الإجابة الصح: " + esc(it.word.ar)) +
        '<span dir="ltr" class="small">' + esc(it.word.w) + '</span></div>' +
        '<button class="btn primary wide" data-act="listen-next">' + (S.listenIdx === S.listen.length - 1 ? "يلا نكمل" : "التالي") + '</button>' : '') +
      '</section>';
  }

  /* --- step: read --- */
  function stepRead(S) {
    var R = S.read;
    if (!R.started) {
      return '<section class="card read-card">' +
        '<h3>' + esc(R.r.title) + '</h3>' +
        '<p class="passage" dir="ltr">' + esc(R.r.text) + '</p>' +
        '<button class="btn say" data-act="say" data-text="' + esc(R.r.text) + '">' + ic('speaker') + ' اسمع القطعة</button>' +
        '<button class="btn primary wide" data-act="read-start">جاوب على الأسئلة</button>' +
        '</section>';
    }
    var q = R.r.q[R.idx];
    var answered = R.chosen != null;
    var opts = q.o.map(function (o, i) {
      var cls = "opt";
      if (answered) {
        if (i === q.a) cls += " correct";
        else if (i === R.chosen) cls += " wrong";
        else cls += " dim";
      }
      return '<button class="' + cls + '" data-act="read-ans" data-i="' + i + '"' + (answered ? " disabled" : "") + '>' + esc(o) + '</button>';
    }).join("");
    return '<section class="card">' +
      '<div class="counter">سؤال ' + (R.idx + 1) + ' من ' + R.r.q.length + '</div>' +
      '<h3 class="q">' + esc(q.q) + '</h3>' +
      '<div class="opts">' + opts + '</div>' +
      (answered ? '<button class="btn primary wide" data-act="read-next">' + (R.idx === R.r.q.length - 1 ? "يلا نكمل" : "السؤال اللي بعده") + '</button>' : '') +
      '</section>';
  }

  /* --- step: speak (record + compare) --- */
  var rec = { state: "idle", url: null, media: null, chunks: [], err: "" };
  function resetRec() {
    if (rec.url) { URL.revokeObjectURL(rec.url); rec.url = null; }
    rec.state = "idle"; rec.chunks = []; rec.err = "";
  }
  function startRec() {
    if (!navigator.mediaDevices || !window.MediaRecorder) {
      rec.err = "المتصفح ده مش بيسجل صوت. افتح التطبيق في Chrome أو Safari.";
      render(); return;
    }
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      var m = new MediaRecorder(stream);
      rec.media = m; rec.chunks = [];
      m.ondataavailable = function (e) { if (e.data && e.data.size) rec.chunks.push(e.data); };
      m.onstop = function () {
        stream.getTracks().forEach(function (t) { t.stop(); });
        var blob = new Blob(rec.chunks, { type: m.mimeType || "audio/webm" });
        if (rec.url) URL.revokeObjectURL(rec.url);
        rec.url = URL.createObjectURL(blob);
        rec.state = "ready";
        render();
      };
      m.start();
      rec.state = "recording";
      render();
    }).catch(function (err) {
      rec.err = (err && err.name === "NotAllowedError")
        ? "محتاج توافق على إذن الميكروفون من إعدادات المتصفح."
        : "مش قادر أفتح الميكروفون على الجهاز ده.";
      rec.state = "idle";
      render();
    });
  }
  function stopRec() { if (rec.media && rec.media.state !== "inactive") rec.media.stop(); }
  function stepSpeak(S) {
    var it = S.speak.items[S.speak.idx];
    var n = S.speak.items.length;
    var controls = "";
    if (rec.state === "recording") {
      controls = '<button class="btn rec on" data-act="rec-stop"><span class="dot"></span> سجّل دلوقتي… دوس للوقف</button>';
    } else {
      controls = '<button class="btn rec" data-act="rec-start">' + ic('mic') + ' سجّل صوتك</button>';
    }
    var playback = rec.url
      ? '<div class="rec-box"><small>صوتك:</small><audio controls src="' + rec.url + '"></audio></div>'
      : "";
    return '<section class="card">' +
      '<div class="counter">' + (S.speak.idx + 1) + ' من ' + n + '</div>' +
      '<h3 class="q">اسمع الموديل، سجّل صوتك، وقارن</h3>' +
      '<div class="big-word sm" dir="ltr">' + esc(it.text) + '</div>' +
      '<div class="ex-ar">' + esc(it.ar) + '</div>' +
      '<div class="say-row">' +
        '<button class="btn say" data-act="say" data-text="' + esc(it.text) + '">' + ic('speaker') + ' الموديل</button>' +
        '<button class="btn say slow" data-act="say" data-slow="1" data-text="' + esc(it.text) + '">' + ic('slow') + ' بطيء</button>' +
      '</div>' + controls + playback +
      (rec.err ? '<p class="err">' + esc(rec.err) + '</p>' : '') +
      '<div class="actions">' +
        '<button class="btn ghost" data-act="speak-skip">تخطي</button>' +
        '<button class="btn primary grow" data-act="speak-next">' + (S.speak.idx === n - 1 ? "يلا للاختبار" : "التالي") + '</button>' +
      '</div></section>';
  }

  /* --- step: quiz --- */
  function stepQuiz(S) {
    var it = S.quiz[S.quizIdx], q = it.q;
    var answered = it.chosen != null;
    var opts = q.o.map(function (o, i) {
      var cls = "opt";
      if (answered) {
        if (i === q.a) cls += " correct";
        else if (i === it.chosen) cls += " wrong";
        else cls += " dim";
      }
      return '<button class="' + cls + '" data-act="quiz-ans" data-i="' + i + '"' + (answered ? " disabled" : "") + '>' + esc(o) + '</button>';
    }).join("");
    return '<section class="card">' +
      '<div class="counter">' + (S.quizIdx + 1) + ' من ' + S.quiz.length + '</div>' +
      '<h3 class="q">' + esc(q.q) + '</h3>' +
      '<div class="opts">' + opts + '</div>' +
      (answered ? '<div class="feedback ' + (it.chosen === q.a ? "ok" : "no") + '">' +
        (it.chosen === q.a ? "صح" : "الإجابة الصح: " + esc(q.o[q.a])) +
        (q.why ? '<span class="why">' + bidi(q.why) + '</span>' : '') + '</div>' +
        '<button class="btn primary wide" data-act="quiz-next">' + (S.quizIdx === S.quiz.length - 1 ? "خلّص الدرس" : "السؤال اللي بعده") + '</button>' : '') +
      '</section>';
  }

  function finishLesson() {
    var S = ui.S, g = prog(), ls = S.lesson;
    var pct = S.total ? Math.round((S.correct / S.total) * 100) : 100;
    var prev = g.lessons[ls.id] || {};
    g.lessons[ls.id] = { done: true, at: Date.now(), score: Math.max(prev.score || 0, pct), tries: (prev.tries || 0) + 1 };
    addWords(S.trackId, ls.words);
    markDay({ l: 1, q: S.total, c: S.correct, points: 10 + S.correct * 2 });
    save();
    S.finished = true; S.score = pct;
    render();
  }
  function renderLessonDone() {
    var S = ui.S, st = stats();
    var msg = S.score >= 80 ? "ممتاز!" : S.score >= 50 ? "كويس، وكمّل كمان شوية" : "تمام، والتكرار هو اللي هيثبّت الكلمات";
    app.innerHTML = '<div class="wrap run-wrap">' + runnerHead("خلصت الدرس", S.lesson.title, "exit-lesson") +
      '<main class="main">' +
      '<section class="card done-card">' +
        '<div class="big-score">' + S.score + '%</div>' +
        '<p class="done-msg">' + msg + '</p>' +
        '<div class="hero-row">' +
          '<div class="mini"><b>' + S.lesson.words.length + '</b><small>كلمة اتدربت</small></div>' +
          '<div class="mini"><b>' + streak() + '</b><small>يوم متواصل</small></div>' +
          '<div class="mini"><b>' + st.words + '</b><small>كلمة في رصيدك</small></div>' +
        '</div>' +
        '<p class="small muted">الكلمات دي دخلت قائمة المراجعة، وهترجعلك بعد يوم، وبعدها كل ٣ أيام لحد ما تثبت.</p>' +
        '<button class="btn primary wide" data-act="exit-lesson">رجوع للمسار</button>' +
        (dueItems().length
          ? '<button class="btn soft wide" data-act="go" data-screen="review">راجع كلماتك دلوقتي</button>'
          : (function () { var nx = nextLesson(track()); return nx ? '<button class="btn soft wide" data-act="start-lesson" data-id="' + nx.lesson.id + '">الدرس اللي بعده: ' + esc(nx.lesson.title) + '</button>' : ''; })()) +
      '</section></main></div>';
    window.scrollTo(0, 0);
  }

  /* ---------------- review runner ---------------- */
  function reviewScreen() {
    var due = dueItems(), nd = nextDueDate(), st = stats(), weak = weakWords(5);
    var body;
    if (!st.words) {
      body = '<section class="card empty"><h3>لسه مفيش كلمات</h3><p>خلّص أول درس، وكل كلمة تعدي عليها هتدخل هنا وترجعلك في ميعادها.</p>' +
        '<button class="btn primary wide" data-act="go" data-screen="home">ابدأ أول درس</button></section>';
    } else if (!due.length) {
      body = '<section class="card empty"><h3>مفيش كلمات مستحقة دلوقتي</h3>' +
        '<p>كل كلماتك محفوظة. أقرب مراجعة: <b>' + fmtDate(nd) + '</b></p>' +
        '<p class="small muted">أفضل طريقة إن الكلمات تثبت: درس جديد النهاردة، ومراجعة الكلمات القديمة بكرة.</p>' +
        '<button class="btn primary wide" data-act="go" data-screen="home">رجوع للدروس</button></section>';
    } else {
      body = '<section class="card hero-lite"><h3>عندك ' + due.length + ' كلمة مستحقة</h3>' +
        '<p>المراجعة بتجيب الكلمات اللي عدت عليها أيام، والكلمات اللي غلطت فيها بترجع أسرع.</p>' +
        '<button class="btn primary wide" data-act="start-review">ابدأ المراجعة</button></section>';
    }
    var weakHtml = weak.length ? '<h2 class="sec">كلمات محتاجة تركيز</h2><section class="card">' + weak.map(function (w) {
      return '<div class="weak-row"><span dir="ltr">' + esc(w.item.w) + '</span><small>' + esc(w.item.ar) + '</small><b>×' + w.item.x + '</b></div>';
    }).join("") + '</section>' : "";
    shell(body + weakHtml);
  }

  function startReview() {
    var due = dueItems(12);
    if (!due.length) { toast("مفيش كلمات مستحقة."); return; }
    ui.S = { type: "review", queue: due.map(function (d) { return d.key; }), idx: 0, correct: 0, total: 0, requeued: {}, finished: false, q: null };
    buildReviewQ();
    ui.screen = "review-run";
    render();
  }
  function buildReviewQ() {
    var S = ui.S, key = S.queue[S.idx], it = prog().srs[key];
    if (!it) { S.q = null; return; }
    var pool = (POOL[it.t] || []).filter(function (x) { return x.w.toLowerCase() !== String(it.w).toLowerCase(); });
    var kinds = ["en2ar", "ar2en", "audio"];
    var kind = kinds[Math.floor(Math.random() * kinds.length)];
    var opts = [], answer = 0;
    if (kind === "en2ar") {
      opts = [it.ar];
      shuffle(pool).forEach(function (x) { if (opts.length < 4 && opts.indexOf(x.ar) < 0) opts.push(x.ar); });
      opts = shuffle(opts);
      answer = opts.indexOf(it.ar);
    } else {
      opts = [it.w];
      shuffle(pool).forEach(function (x) { if (opts.length < 4 && opts.indexOf(x.w) < 0) opts.push(x.w); });
      opts = shuffle(opts);
      answer = opts.indexOf(it.w);
    }
    S.q = { key: key, kind: kind, it: it, opts: opts, answer: answer, chosen: null };
  }
  function renderReviewRun() {
    var S = ui.S;
    if (S.finished) return renderReviewDone();
    var q = S.q;
    var prompt, play = "";
    if (q.kind === "en2ar") prompt = '<div class="big-word sm" dir="ltr">' + esc(q.it.w) + '</div>';
    else if (q.kind === "ar2en") prompt = '<div class="meaning big">' + esc(q.it.ar) + '</div>';
    else {
      prompt = '<div class="meaning big">' + ic('speaker', 'lg') + ' اسمع واختار الكلمة</div>';
      play = '<button class="big-say" data-act="say" data-text="' + esc(q.it.w) + '">' + ic('speaker', 'lg') + '<b>اسمع الكلمة</b></button>';
    }
    var answered = q.chosen != null;
    var opts = q.opts.map(function (o, i) {
      var cls = "opt";
      if (answered) {
        if (i === q.answer) cls += " correct";
        else if (i === q.chosen) cls += " wrong";
        else cls += " dim";
      }
      return '<button class="' + cls + '"' + (q.kind === "en2ar" ? "" : ' dir="ltr"') +
        ' data-act="rev-ans" data-i="' + i + '"' + (answered ? " disabled" : "") + '>' + esc(o) + '</button>';
    }).join("");
    app.innerHTML = '<div class="wrap run-wrap">' + runnerHead("مراجعة الكلمات", (S.idx + 1) + " من " + S.queue.length, "exit-review") +
      '<main class="main"><section class="card">' + prompt + play + '<div class="opts">' + opts + '</div>' +
      (answered ? '<div class="feedback ' + (q.chosen === q.answer ? "ok" : "no") + '">' +
        (q.chosen === q.answer ? "صح" : "الصح: " + esc(q.kind === "en2ar" ? q.it.ar : q.it.w)) +
        '<span class="why" dir="ltr">' + esc(q.it.w) + ' — ' + esc(q.it.ar) + '</span></div>' +
        '<button class="btn primary wide" data-act="rev-next">' + (S.idx === S.queue.length - 1 ? "خلّص" : "التالي") + '</button>' : '') +
      '</section></main></div>';
    window.scrollTo(0, 0);
  }
  function renderReviewDone() {
    var S = ui.S, pct = S.total ? Math.round((S.correct / S.total) * 100) : 0;
    app.innerHTML = '<div class="wrap run-wrap">' + runnerHead("خلصت المراجعة", S.total + " سؤال", "exit-review") +
      '<main class="main"><section class="card done-card">' +
      '<div class="big-score">' + pct + '%</div>' +
      '<p class="done-msg">' + (pct >= 80 ? "ذاكرتك شغالة كويس" : "اللي غلطت فيه هيرجعلك بكرة — ده الطبيعي.") + '</p>' +
      '<div class="hero-row"><div class="mini"><b>' + S.total + '</b><small>سؤال</small></div>' +
      '<div class="mini"><b>' + S.correct + '</b><small>صح</small></div>' +
      '<div class="mini"><b>' + dueItems().length + '</b><small>مستحق بكرة</small></div></div>' +
      '<button class="btn primary wide" data-act="exit-review">تمام</button></section></main></div>';
  }

  /* ---------------- skills, badges, level ---------------- */
  function bumpSkill(name, ok) {
    var g = prog();
    if (!g.skills) g.skills = {};
    var s = g.skills[name] || { c: 0, x: 0 };
    if (ok) s.c++; else s.x++;
    g.skills[name] = s;
    save();
  }
  function skillPct(name) {
    var s = (prog().skills || {})[name];
    if (!s || !(s.c + s.x)) return null;
    return Math.round((s.c / (s.c + s.x)) * 100);
  }
  function estimateLevel() {
    var g = prog(), t = track();
    if (g.placement && g.placement.band) return g.placement.band;
    if (t.id === "kids") return null;
    var done = 0;
    t.levels.forEach(function (lv, i) {
      lv.lessons.forEach(function (ls) { if (lessonDone(ls.id)) done = Math.max(done, i + 1); });
    });
    var bands = t.id === "adult" ? ["A1", "A2", "B1", "B1+"] : ["A1", "A1+", "A2", "B1"];
    return done ? bands[Math.min(bands.length - 1, done - 1)] : bands[0];
  }
  function badges() {
    var st = stats(), g = prog(), t = track();
    var fullLevel = t.levels.some(function (lv) {
      return lv.lessons.every(function (ls) { return lessonDone(ls.id); });
    });
    var perfect = Object.keys(g.lessons).some(function (k) { return (g.lessons[k].score || 0) === 100; });
    return [
      { on: st.lessons >= 1, label: "أول درس", hint: "خلّص درس واحد" },
      { on: st.lessons >= 5, label: "٥ دروس", hint: "خلّص ٥ دروس" },
      { on: fullLevel, label: "مستوى كامل", hint: "خلّص كل دروس مستوى" },
      { on: st.words >= 50, label: "٥٠ كلمة", hint: "٥٠ كلمة في رصيدك" },
      { on: streak() >= 3, label: "٣ أيام", hint: "٣ أيام متواصلة" },
      { on: streak() >= 7, label: "أسبوع", hint: "٧ أيام متواصلة" },
      { on: perfect, label: "١٠٠٪", hint: "١٠٠٪ في درس" },
      { on: st.words >= 10 && st.accuracy >= 80, label: "ذاكرة قوية", hint: "٨٠٪ دقة على ١٠ كلمات" }
    ];
  }

  /* ---------------- generic quiz runner (placement, drills, tests) ---------------- */
  function startQuiz(cfg) {
    ui.Q = {
      kind: cfg.kind, title: cfg.title, sub: cfg.sub || "",
      items: cfg.items, idx: 0, chosen: null, correct: 0, total: 0,
      done: false, onDone: cfg.onDone || null, back: cfg.back || "exit-quiz"
    };
    ui.screen = "quiz";
    render();
  }
  function renderQuiz() {
    var Q = ui.Q;
    if (!Q) { ui.screen = "home"; render(); return; }
    if (Q.done) return renderQuizDone();
    var it = Q.items[Q.idx];
    var answered = Q.chosen != null;
    var opts = it.o.map(function (o, i) {
      var cls = "opt";
      if (answered) {
        if (i === it.a) cls += " correct";
        else if (i === Q.chosen) cls += " wrong";
        else cls += " dim";
      }
      return '<button class="' + cls + '" data-act="q-ans" data-i="' + i + '"' + (answered ? " disabled" : "") + '>' + esc(o) + '</button>';
    }).join("");
    app.innerHTML = '<div class="wrap run-wrap">' + runnerHead(Q.title, Q.sub + " · " + (Q.idx + 1) + " من " + Q.items.length, Q.back) +
      '<main class="main"><section class="card">' +
      (it.say ? '<button class="dlg-play big-play" data-act="say" data-text="' + esc(it.say) + '" aria-label="اسمع">' + ic('speaker') + '</button>' : '') +
      '<h3 class="q" dir="auto">' + esc(it.q) + '</h3>' +
      '<div class="opts">' + opts + '</div>' +
      (answered ? '<div class="feedback ' + (Q.chosen === it.a ? "ok" : "no") + '">' +
        (Q.chosen === it.a ? "صح" : "الصح: " + esc(it.o[it.a])) +
        (it.why ? '<span class="why">' + bidi(it.why) + '</span>' : '') + '</div>' +
        '<button class="btn primary wide" data-act="q-next">' + (Q.idx === Q.items.length - 1 ? "خلصت" : "التالي") + '</button>' : '') +
      '</section></main></div>';
    window.scrollTo(0, 0);
  }
  function renderQuizDone() {
    var Q = ui.Q;
    var pct = Q.total ? Math.round((Q.correct / Q.total) * 100) : 0;
    var res = Q.onDone ? Q.onDone(pct, Q.correct, Q.total) : null;
    if (res && res.html) { app.innerHTML = '<div class="wrap run-wrap">' + res.html + '</div>'; window.scrollTo(0, 0); return; }
    app.innerHTML = '<div class="wrap run-wrap">' + runnerHead("خلصت", Q.title, Q.back) +
      '<main class="main"><section class="card done-card"><div class="big-score">' + pct + '%</div>' +
      '<p class="done-msg">' + (pct >= 80 ? "ممتاز" : pct >= 50 ? "كويس، وكمّل" : "راجع الدرس تاني") + '</p>' +
      '<button class="btn primary wide" data-act="' + Q.back + '">رجوع</button></section></main></div>';
    window.scrollTo(0, 0);
  }

  /* ---------------- placement test ---------------- */
  function placementItems() {
    return (window.PLACEMENT && window.PLACEMENT.items) || [];
  }
  function screenPlacementIntro() {
    var items = placementItems();
    var g = prog();
    var last = g.placement ? '<p class="small muted">آخر نتيجة: ' + esc(g.placement.band) + ' — ' + g.placement.score + ' من ' + g.placement.total + ' (' + fmtDate(g.placement.at) + ')</p>' : '';
    app.innerHTML = '<div class="wrap run-wrap">' + runnerHead("اختبار تحديد المستوى", "قبل ما تبدأ", "exit-quiz") +
      '<main class="main"><section class="card">' +
      '<h3 class="q">' + items.length + ' سؤال، من A1 لـ B1</h3>' +
      '<p class="small muted">الأسئلة بتتقّس من السهل للصعب. جاوب من غير ما تدور على إجابة، وبعد ما تخلص هنقولك مستواك التقريبي واللي يبدأ منه.</p>' +
      last +
      '<button class="btn primary wide" data-act="start-placement">يلا نبدأ</button>' +
      '<button class="btn ghost wide" data-act="go" data-screen="home">رجوع</button>' +
      '</section></main></div>';
    window.scrollTo(0, 0);
  }
  function startPlacement() {
    var items = placementItems();
    if (!items.length) { toast("الاختبار مش متاح دلوقتي."); return; }
    startQuiz({
      kind: "placement", title: "تحديد المستوى", sub: "٢٤ سؤال", items: items, back: "exit-quiz",
      onDone: function (pct, correct, total) {
        var band = correct <= 6 ? "A1" : correct <= 12 ? "A2" : correct <= 18 ? "B1" : "B1+";
        var g = prog();
        g.placement = { band: band, score: correct, total: total, at: today() };
        save();
        var t = track();
        var recIdx = correct <= 6 ? 0 : correct <= 12 ? 1 : correct <= 18 ? 2 : 3;
        var lv = t.levels[Math.min(recIdx, t.levels.length - 1)];
        return {
          html: runnerHead("نتيجة تحديد المستوى", band, "exit-quiz") +
            '<main class="main"><section class="card done-card">' +
            '<div class="big-score">' + band + '</div>' +
            '<p class="done-msg">' + correct + ' من ' + total + ' صح — ' + pct + '%</p>' +
            '<p class="small muted">مستواك التقريبي ' + band + '. الأفضل تبدأ من «' + esc(lv.title) + '»، وتقدر تبدأ من أي حتة عايزها.</p>' +
            '<button class="btn primary wide" data-act="go" data-screen="home">ابدأ من المستوى ده</button>' +
            '<button class="btn ghost wide" data-act="start-placement">أعد الاختبار</button>' +
            '</section></main>'
        };
      }
    });
  }

  /* ---------------- grammar reference + drills ---------------- */
  function grammarTopics() {
    var t = track();
    return (window.GRAMMAR && window.GRAMMAR[t.id]) || [];
  }
  function screenGrammar() {
    var topics = grammarTopics(), t = track();
    if (!topics.length) { ui.screen = "home"; render(); return; }
    var rows = topics.map(function (g, i) {
      var drills = (g.drills || []).length;
      return '<button class="lesson" data-act="open-topic" data-id="' + g.id + '">' +
        '<span class="mark">' + (i + 1) + '</span>' +
        '<span class="ltxt"><b>' + esc(g.title) + '</b><small>' + esc(g.short || "") + ' · ' + drills + ' تدريب</small></span>' +
        '</button>';
    }).join("");
    app.innerHTML = '<div class="wrap run-wrap">' + runnerHead("قواعد اللغة", esc(t.name), "exit-quiz") +
      '<main class="main"><section class="level"><div class="lvl-head"><h3>المواضيع</h3><p>شرح بالعربي، أمثلة بالصوت، وتدريبات فورية.</p></div>' + rows + '</section></main></div>';
    window.scrollTo(0, 0);
  }
  function screenTopic(id) {
    var topic = null;
    grammarTopics().forEach(function (g) { if (g.id === id) topic = g; });
    if (!topic) { ui.screen = "grammar"; render(); return; }
    var ar = (topic.ar || []).map(function (p) {
      // A bullet with an English example renders as stacked block lines: the Arabic
      // explanation first, then the example on its own LTR line, so no sentence is
      // ever split or re-punctuated by the bidi algorithm.
      if (Object.prototype.toString.call(p) === "[object Array]") {
        return '<li dir="rtl">' + p.map(function (ln, i) {
          return '<span class="ln' + (i ? ' en' : '') + '"' + (i ? ' dir="ltr"' : '') + '>' + esc(ln) + '</span>';
        }).join("") + '</li>';
      }
      return '<li>' + bidi(p) + '</li>';
    }).join("");
    var ex = (topic.examples || []).map(function (e) {
      return '<div class="phrase"><span dir="ltr">' + esc(e.en) + '</span><small>' + esc(e.ar) + '</small>' +
        '<button class="dlg-play" data-act="say" data-text="' + esc(e.en) + '" aria-label="اسمع">' + ic('speaker') + '</button></div>';
    }).join("");
    app.innerHTML = '<div class="wrap run-wrap">' + runnerHead(topic.title, "قواعد", "exit-quiz") +
      '<main class="main">' +
      '<section class="card"><h3 class="q">الشرح</h3><ul class="guide-list">' + ar + '</ul></section>' +
      (ex ? '<section class="card"><h3 class="q">أمثلة</h3>' + ex + '</section>' : '') +
      '<button class="btn primary wide" data-act="start-drills" data-id="' + topic.id + '">يلا نتدرب (' + (topic.drills || []).length + ' سؤال)</button>' +
      '</main></div>';
    prefetch((topic.examples || []).map(function (e) { return e.en; }));
    window.scrollTo(0, 0);
  }
  function startDrills(id) {
    var topic = null;
    grammarTopics().forEach(function (g) { if (g.id === id) topic = g; });
    if (!topic || !(topic.drills || []).length) return;
    startQuiz({
      kind: "drills", title: topic.title, sub: "تدريب", items: topic.drills, back: "exit-quiz",
      onDone: function (pct, correct, total) {
        var g = prog();
        g.drills = g.drills || {};
        g.drills[topic.id] = Math.max((g.drills[topic.id] || 0), pct);
        markDay({ q: 0, c: 0, points: correct * 2 });
        save();
        return {
          html: runnerHead("خلصت التدريب", topic.title, "exit-quiz") +
            '<main class="main"><section class="card done-card"><div class="big-score">' + pct + '%</div>' +
            '<p class="done-msg">' + correct + ' من ' + total + ' صح</p>' +
            '<button class="btn primary wide" data-act="open-topic" data-id="' + topic.id + '">راجع الشرح تاني</button>' +
            '<button class="btn ghost wide" data-act="open-grammar">كل المواضيع</button>' +
            '</section></main>'
        };
      }
    });
  }

  /* ---------------- progress screen ---------------- */
  function lastDays(n) {
    var g = prog(), out = [];
    for (var i = n - 1; i >= 0; i--) {
      var k = addDays(today(), -i);
      var d = g.days[k];
      out.push({ k: k, d: d || null, on: !!(d && (d.l || d.q)) });
    }
    return out;
  }
  /* ---------------- phrasebook ---------------- */
  function phraseGroups() {
    var p = activeProfile();
    if (!p) return [];
    return (window.PHRASES && window.PHRASES[p.trackId]) || [];
  }
  function screenPhrases() {
    var groups = phraseGroups();
    if (!groups.length) { toast("مفيش عبارات للمسار ده."); return; }
    var total = groups.reduce(function (a, g) { return a + g.items.length; }, 0);
    var body = groups.map(function (g) {
      var items = g.items.map(function (it) {
        return '<div class="phrase"><span dir="ltr">' + esc(it.en) + '</span><small>' + esc(it.ar) + '</small>' +
          '<button class="dlg-play" data-act="say" data-text="' + esc(it.en) + '" aria-label="اسمع">' + ic('speaker') + '</button></div>';
      }).join("");
      return '<section class="level"><div class="lvl-head"><h3>' + esc(g.title) + '</h3><p>' + g.items.length + ' عبارة</p></div>' + items + '</section>';
    }).join("");
    app.innerHTML = '<div class="wrap run-wrap">' + runnerHead("عبارات جاهزة", total + " عبارة", "exit-quiz") +
      '<main class="main">' + body + '</main></div>';
    window.scrollTo(0, 0);
  }

  /* ---------------- writing practice ---------------- */
  function writingList() {
    var p = activeProfile();
    if (!p) return [];
    return (window.WRITING && window.WRITING[p.trackId]) || [];
  }
  function drafts() { var g = prog(); if (!g.drafts) g.drafts = {}; return g.drafts; }
  function screenWrite() {
    var list = writingList();
    if (!list.length) { toast("مفيش تدريبات كتابة للمسار ده."); return; }
    var rows = list.map(function (w) {
      var d = drafts()[w.id];
      return '<button class="lesson" data-act="open-write-task" data-id="' + w.id + '">' +
        '<span class="mark">' + ic('type') + '</span>' +
        '<span class="ltxt"><b>' + esc(w.title) + '</b><small>' + esc(w.promptAr.slice(0, 52)) + '</small></span>' +
        (d ? '<span class="score good">محفوظة</span>' : '') + '</button>';
    }).join("");
    app.innerHTML = '<div class="wrap run-wrap">' + runnerHead("تدريب الكتابة", "", "exit-quiz") +
      '<main class="main"><section class="level"><div class="lvl-head"><h3>اكتب، وبعدين قارن</h3>' +
      '<p>كل مهمة ليها إجابة نموذجية ونقط مراجعة. اكتب مسودتك الأول، وبعدين قارن.</p></div>' +
      rows + '</section></main></div>';
    window.scrollTo(0, 0);
  }
  function screenWriteTask(id) {
    var w = writingList().filter(function (x) { return x.id === id; })[0];
    if (!w) { ui.screen = "write"; render(); return; }
    var d = drafts()[id];
    var val = (ui.WD && ui.WD.id === id) ? ui.WD.val : (d && d.text) || "";
    var words = val.trim() ? val.trim().split(/\s+/).length : 0;
    var showModel = ui.WD && ui.WD.id === id && ui.WD.model;
    var tips = (w.tips || []).map(function (t) { return '<li>' + esc(t) + '</li>'; }).join("");
    app.innerHTML = '<div class="wrap run-wrap">' + runnerHead(w.title, "كتابة", "exit-quiz") +
      '<main class="main"><section class="card">' +
      '<h3 class="q">' + esc(w.promptAr) + '</h3>' +
      '<p class="task-en" dir="ltr">' + esc(w.task) + '</p>' +
      '<textarea id="wtext" class="write-area" dir="ltr" spellcheck="false" placeholder="Write here…">' + esc(val) + '</textarea>' +
      '<div class="write-meta"><span>' + words + ' كلمة</span><span>المطلوب ' + w.minWords + ' على الأقل</span></div>' +
      '<button class="btn primary wide" data-act="write-save">حفظ المسودة</button>' +
      '<button class="btn ghost wide" data-act="write-model">' + (showModel ? "اخفي الإجابة النموذجية" : "شوف الإجابة النموذجية") + '</button>' +
      (showModel ? '<div class="model-box"><h4>إجابة نموذجية</h4><div class="model-en" dir="ltr">' + esc(w.model).replace(/\n/g, "<br>") + '</div>' +
        (tips ? '<h4>نقط تراجع</h4><ul class="guide-list">' + tips + '</ul>' : '') + '</div>' : '') +
      '</section></main></div>';
    window.scrollTo(0, 0);
    var ta = $("#wtext");
    if (ta) { ta.addEventListener("input", function () { ui.WD = { id: id, val: ta.value, model: showModel }; var m = document.querySelector(".write-meta span"); if (m) m.textContent = (ta.value.trim() ? ta.value.trim().split(/\s+/).length : 0) + " كلمة"; }); }
  }

  /* ---------------- dictation ---------------- */
  function dictationPool(levelId) {
    var t = track(), out = [], seen = {};
    function add(txt, ar) {
      if (!txt || seen[txt] || !AUDIO[txt]) return;
      var words = txt.trim().split(/\s+/);
      if (words.length < 3 || words.length > 9) return;
      seen[txt] = 1;
      out.push({ text: txt, ar: ar || "" });
    }
    (t.levels || []).forEach(function (lv) {
      if (levelId && lv.id !== levelId) return;
      (lv.lessons || []).forEach(function (ls) {
        var arr = function (x) { return Object.prototype.toString.call(x) === "[object Array]" ? x : []; };
        arr(ls.words).forEach(function (w) { add(w.ex, w.exAr); });
        if (ls.dialogue) arr(ls.dialogue.lines).forEach(function (ln) { add(ln.text, ln.ar); });
        arr(ls.read).forEach(function (r) { add(r.text, r.ar); });
      });
    });
    return out;
  }
  function screenDict() {
    var t = track();
    if (!t) { ui.screen = "home"; render(); return; }
    var rows = '<button class="lesson" data-act="start-dict" data-id=""><span class="mark">' + ic('type') + '</span>' +
      '<span class="ltxt"><b>من كل المسار</b><small>' + dictationPool().length + ' جملة</small></span></button>' +
      (t.levels || []).map(function (lv) {
        return '<button class="lesson" data-act="start-dict" data-id="' + lv.id + '"><span class="mark">' + ic('type') + '</span>' +
          '<span class="ltxt"><b>' + esc(lv.title) + '</b><small>' + dictationPool(lv.id).length + ' جملة</small></span></button>';
      }).join("");
    app.innerHTML = '<div class="wrap run-wrap">' + runnerHead("الإملاء", esc(t.short || t.name), "exit-quiz") +
      '<main class="main"><section class="level"><div class="lvl-head"><h3>اسمع واكتب</h3>' +
      '<p>هتسمع جملة من محتوى المسار، تكتبها زي ما سمعتها، وبعدها نشوف الفرق كلمة بكلمة.</p></div>' +
      rows + '</section></main></div>';
    window.scrollTo(0, 0);
  }
  function startDict(levelId) {
    var pool = shuffle(dictationPool(levelId)).slice(0, 5);
    if (!pool.length) { toast("مفيش جمل بصوت في الجزء ده."); return; }
    ui.DT = { items: pool, idx: 0, val: "", res: null, right: 0, total: 0 };
    ui.screen = "dict-run";
    render();
    setTimeout(function () { speak(pool[0].text); }, 350);
  }
  function normWord(w) { return String(w || "").toLowerCase().replace(/[^a-z0-9']/g, ""); }
  function dictCheck() {
    var DT = ui.DT, it = DT.items[DT.idx];
    var want = it.text.trim().split(/\s+/), got = DT.val.trim().split(/\s+/).filter(Boolean);
    var rows = want.map(function (w, i) {
      var ok = normWord(got[i]) === normWord(w);
      return { w: w, ok: ok, got: got[i] || "" };
    });
    var extra = got.slice(want.length);
    var right = rows.filter(function (r) { return r.ok; }).length;
    DT.res = { rows: rows, extra: extra, right: right, of: want.length };
    DT.right += right; DT.total += want.length;
    render();
  }
  function renderDict() {
    var DT = ui.DT;
    if (!DT) { ui.screen = "home"; render(); return; }
    if (DT.idx >= DT.items.length) {
      var pct = DT.total ? Math.round((DT.right / DT.total) * 100) : 0;
      app.innerHTML = '<div class="wrap run-wrap">' + runnerHead("خلصت الإملاء", "", "exit-quiz") +
        '<main class="main"><section class="card done-card"><div class="big-score">' + pct + '%</div>' +
        '<p class="done-msg">' + DT.right + ' كلمة صح من ' + DT.total + '</p>' +
        '<button class="btn primary wide" data-act="open-dict">جولة تانية</button></section></main></div>';
      window.scrollTo(0, 0); return;
    }
    var it = DT.items[DT.idx];
    var diff = "";
    if (DT.res) {
      diff = '<div class="dict-diff" dir="ltr">' + DT.res.rows.map(function (r) {
        return '<span class="dw' + (r.ok ? " ok" : " no") + '">' + esc(r.w) + '</span>';
      }).join(" ") + (DT.res.extra.length ? ' <span class="dw extra">' + esc(DT.res.extra.join(" ")) + '</span>' : "") + '</div>' +
        '<p class="small muted">' + (DT.res.right === DT.res.of ? "كله صح." : "الكلمات الملوّنة بالأحمر محتاجة تركيز.") + '</p>' +
        (it.ar ? '<p class="dict-ar">' + esc(it.ar) + '</p>' : "") +
        '<button class="btn primary wide" data-act="dict-next">' + (DT.idx === DT.items.length - 1 ? "خلصت" : "اللي بعدها") + '</button>';
    } else {
      diff = '<input id="dict-in" class="deck-in" dir="ltr" autocapitalize="off" autocorrect="off" spellcheck="false" value="' + esc(DT.val) + '" placeholder="اكتب الجملة هنا">' +
        '<button class="btn primary wide" data-act="dict-check">تحقق</button>' +
        '<button class="btn ghost wide" data-act="dict-skip">مش سامعها، وريني الجملة</button>';
    }
    app.innerHTML = '<div class="wrap run-wrap">' + runnerHead("الإملاء", (DT.idx + 1) + " من " + DT.items.length, "exit-quiz") +
      '<main class="main"><section class="card">' +
      '<button class="big-say" data-act="dict-play">' + ic('speaker', 'lg') + '<b>اسمع الجملة</b></button>' +
      '<button class="btn ghost wide" data-act="dict-play-slow">اسمعها أبطأ</button>' +
      diff + '</section></main></div>';
    window.scrollTo(0, 0);
    var inp = $("#dict-in");
    if (inp) { inp.focus(); }
  }

  /* ---------------- flashcards deck ---------------- */
  function deckWords(levelId) {
    var t = track(), out = [], seen = {};
    (t.levels || []).forEach(function (lv) {
      if (levelId && lv.id !== levelId) return;
      (lv.lessons || []).forEach(function (ls) {
        (ls.words || []).forEach(function (w) {
          if (!w.w || !w.ar || seen[w.w]) return;
          seen[w.w] = 1;
          out.push({ w: w.w, ar: w.ar, ex: w.ex || "", exAr: w.exAr || "", lv: lv.id });
        });
      });
    });
    return out;
  }
  function screenDeck() {
    var t = track();
    if (!t) { ui.screen = "home"; render(); return; }
    var rows = '<button class="lesson" data-act="start-deck" data-id=""><span class="mark">' + ic('cards') + '</span>' +
      '<span class="ltxt"><b>كل كلمات المسار</b><small>' + deckWords().length + ' كلمة</small></span></button>' +
      (t.levels || []).map(function (lv) {
        return '<button class="lesson" data-act="start-deck" data-id="' + lv.id + '"><span class="mark">' + ic('cards') + '</span>' +
          '<span class="ltxt"><b>' + esc(lv.title) + '</b><small>' + deckWords(lv.id).length + ' كلمة</small></span></button>';
      }).join("");
    app.innerHTML = '<div class="wrap run-wrap">' + runnerHead("بطاقات الكلمات", esc(t.short || t.name), "exit-quiz") +
      '<main class="main"><section class="level"><div class="lvl-head"><h3>اختار الديك</h3>' +
      '<p>بطاقة قدامك: اقلبها تشوف المعنى، أو اختبر نفسك وتكتب الكلمة.</p></div>' + rows + '</section></main></div>';
    window.scrollTo(0, 0);
  }
  function startDeck(levelId) {
    var words = deckWords(levelId);
    if (!words.length) { toast("مفيش كلمات في الجزء ده."); return; }
    ui.D = { words: shuffle(words), idx: 0, shown: false, typed: false, val: "", ok: null, known: 0, again: 0 };
    ui.screen = "deck-run";
    render();
  }
  function renderDeck() {
    var D = ui.D;
    if (!D) { ui.screen = "home"; render(); return; }
    if (D.idx >= D.words.length) {
      app.innerHTML = '<div class="wrap run-wrap">' + runnerHead("خلصت البطاقات", "", "exit-quiz") +
        '<main class="main"><section class="card done-card"><div class="big-score">' + D.known + '</div>' +
        '<p class="done-msg">كلمة عرفتها من ' + D.words.length + '</p>' +
        '<p class="small muted">اللي مش عارفها، افتح الدرس بتاعها أو استنى تيجي في المراجعة.</p>' +
        '<button class="btn primary wide" data-act="open-deck">ديك تاني</button></section></main></div>';
      window.scrollTo(0, 0); return;
    }
    var it = D.words[D.idx];
    var head = '<div class="deck-top"><span>' + (D.idx + 1) + ' من ' + D.words.length + '</span><span>عرفت ' + D.known + '</span></div>';
    var card;
    if (!D.typed) {
      card = '<div class="deck-card"><div class="big-word" dir="ltr">' + esc(it.w) + '</div>' +
        '<button class="dlg-play" data-act="say" data-text="' + esc(it.w) + '" aria-label="اسمع">' + ic('speaker') + '</button>' +
        (D.shown ? '<div class="deck-back"><div class="meaning big">' + esc(it.ar) + '</div>' +
          (it.ex ? '<div class="ex-line" dir="ltr">' + esc(it.ex) + '</div>' : '') +
          (it.exAr ? '<div class="ex-ar">' + esc(it.exAr) + '</div>' : '') + '</div>' : '') +
        '</div>' +
        (D.shown
          ? '<button class="btn primary wide" data-act="deck-known">أعرفها</button>' +
            '<button class="btn ghost wide" data-act="deck-again">لسه محتاجها</button>' +
            '<button class="btn ghost wide" data-act="deck-type">اختبر نفسك بالكتابة</button>'
          : '<button class="btn primary wide" data-act="deck-flip">اقلب البطاقة</button>' +
            '<button class="btn ghost wide" data-act="deck-type">اختبر نفسك بالكتابة</button>');
    } else {
      card = '<div class="deck-card"><div class="meaning big">' + esc(it.ar) + '</div>' +
        '<p class="small muted">اكتب الكلمة بالإنجليزي</p>' +
        '<input id="deck-in" class="deck-in" dir="ltr" autocapitalize="off" autocorrect="off" spellcheck="false" value="' + esc(D.val) + '" placeholder="type the word">' +
        (D.ok === null ? '<button class="btn primary wide" data-act="deck-check">تحقق</button>'
          : '<div class="feedback ' + (D.ok ? "ok" : "no") + '">' + (D.ok ? "صح" : "الصح: " + esc(it.w)) + '</div>' +
            '<button class="btn primary wide" data-act="deck-next">' + (D.ok ? "اللي بعده" : "شوفها وكمّل") + '</button>') +
        '<button class="btn ghost wide" data-act="deck-flip">رجوع للبطاقة</button>';
    }
    app.innerHTML = '<div class="wrap run-wrap">' + runnerHead("بطاقات الكلمات", "", "exit-quiz") +
      '<main class="main">' + head + card + '</main></div>';
    window.scrollTo(0, 0);
    var inp = $("#deck-in");
    if (inp) { inp.focus(); }
  }
  function deckStep(known) {
    var D = ui.D, it = D.words[D.idx];
    if (known) D.known++; else D.again++;
    D.idx++; D.shown = false; D.typed = false; D.val = ""; D.ok = null;
    render();
  }

  /* ---------------- exam-style level tests ---------------- */
  function exams() { var g = prog(); if (!g.exams) g.exams = {}; return g.exams; }
  function mix(a, n) {
    a = a.slice();
    var x = n || 7;
    for (var i = a.length - 1; i > 0; i--) {
      x = (x * 1103515245 + 12345) % 2147483648;
      var j = Math.abs(x) % (i + 1), tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }
  function examItems(lv) {
    var words = [], quizzes = [];
    (lv.lessons || []).forEach(function (ls) {
      (ls.words || []).forEach(function (w) { if (w.w && w.ar) words.push(w); });
      (ls.quiz || []).forEach(function (q) { quizzes.push(q); });
    });
    var seed = (lv.id || "x").length * 17;
    var items = [];
    // vocabulary: Arabic meaning -> English word
    var pool = mix(words, seed);
    pool.slice(0, 5).forEach(function (w, i) {
      var others = mix(pool.filter(function (x) { return x.w !== w.w; }), seed + i);
      var opts = mix([w.w].concat(others.slice(0, 3).map(function (x) { return x.w; })), seed + i * 3);
      items.push({ q: "إيه الكلمة الإنجليزية لـ: " + w.ar, o: opts, a: opts.indexOf(w.w) });
    });
    // listening: hear the word, choose the Arabic meaning
    var listen = mix(pool.filter(function (w) { return AUDIO[w.w]; }), seed + 5);
    listen.slice(0, 3).forEach(function (w, i) {
      var others = mix(pool.filter(function (x) { return x.ar !== w.ar; }), seed + i + 2);
      var opts = mix([w.ar].concat(others.slice(0, 3).map(function (x) { return x.ar; })), seed + i + 4);
      items.push({ q: "اسمع الكلمة واختار معناها.", say: w.w, o: opts, a: opts.indexOf(w.ar) });
    });
    // grammar and usage from the level's own questions
    mix(quizzes, seed + 9).slice(0, 6).forEach(function (q) {
      items.push({ q: q.q, o: q.o.slice(), a: q.a, why: q.why });
    });
    return mix(items, seed + 11).slice(0, 12);
  }
  function screenExam() {
    var t = track(), ex = exams();
    if (!t) { ui.screen = "home"; render(); return; }
    var rows = t.levels.map(function (lv) {
      var r = ex[lv.id];
      return '<button class="lesson" data-act="start-exam" data-id="' + lv.id + '">' +
        '<span class="mark">' + ic('chart') + '</span>' +
        '<span class="ltxt"><b>' + esc(lv.title) + '</b><small>١٢ سؤال · كلمات واستماع وقواعد · النجاح ٦٠٪</small></span>' +
        (r ? '<span class="score' + (r.best >= 60 ? " good" : r.best >= 40 ? " mid" : " low") + '">' + r.best + '%</span>' : '') +
        '</button>';
    }).join("");
    app.innerHTML = '<div class="wrap run-wrap">' + runnerHead("امتحان المستوى", esc(t.short || t.name), "exit-quiz") +
      '<main class="main"><section class="level"><div class="lvl-head"><h3>اختار المستوى</h3>' +
      '<p>امتحان قصير من محتوى المستوى نفسه: كلمات، استماع، وقواعد. النتيجة بتتحفظ في تقدمك.</p></div>' +
      rows + '</section></main></div>';
    window.scrollTo(0, 0);
  }
  function startExam(levelId) {
    var t = track();
    var lv = (t.levels || []).filter(function (x) { return x.id === levelId; })[0];
    if (!lv) { ui.screen = "exam"; render(); return; }
    var items = examItems(lv);
    if (!items.length) { toast("المستوى ده لسه مفيهوش أسئلة كفاية."); return; }
    startQuiz({
      kind: "exam", title: lv.title, sub: "امتحان", items: items, back: "open-exam",
      onDone: function (pct, correct, total) {
        var prev = exams()[lv.id] || { best: 0, tries: 0 };
        var passed = pct >= 60;
        exams()[lv.id] = { best: Math.max(prev.best || 0, pct), last: pct, tries: (prev.tries || 0) + 1, passed: passed || prev.passed, at: dayKey() };
        save();
        var review = lv.lessons.map(function (ls) {
          return '<li><b>' + esc(ls.title) + '</b><small>' + esc(ls.goal || "") + '</small>' +
            '<button class="btn ghost wide" data-act="start-lesson" data-id="' + ls.id + '">افتح الدرس</button></li>';
        }).join("");
        return {
          html: runnerHead("نتيجة الامتحان", lv.title, "open-exam") +
            '<main class="main"><section class="card done-card">' +
            '<div class="big-score">' + pct + '%</div>' +
            '<p class="done-msg">' + (passed ? "ناجح — عدّيت المستوى ده." : "لسه محتاج مراجعة، جرّب تاني بعد ما تراجع.") +
            ' (' + correct + ' من ' + total + ')</p>' +
            '<p class="note">أفضل نتيجة: ' + exams()[lv.id].best + '%</p>' +
            '<button class="btn primary wide" data-act="start-exam" data-id="' + lv.id + '">جرّب تاني</button>' +
            '<button class="btn ghost wide" data-act="open-exam">امتحان مستوى تاني</button>' +
            '</section>' +
            '<section class="level"><div class="lvl-head"><h3>راجع قبل الامتحان الجاي</h3></div><ul class="review-list">' + review + '</ul></section>' +
            '</main>'
        };
      }
    });
  }

  function screenProgress() {
    var p = activeProfile(), t = track(), st = stats(), g = prog();
    var days = lastDays(14);
    var week = lastDays(7);
    var wkLessons = 0, wkQ = 0, wkC = 0;
    week.forEach(function (x) { if (x.d) { wkLessons += x.d.l || 0; wkQ += x.d.q || 0; wkC += x.d.c || 0; } });

    var levels = t.levels.map(function (lv) {
      var done = 0;
      lv.lessons.forEach(function (ls) { if (lessonDone(ls.id)) done++; });
      var pct = Math.round((done / lv.lessons.length) * 100);
      return '<div class="lvl-prog"><div class="lp-top"><span>' + esc(lv.title) + '</span><b>' + done + '/' + lv.lessons.length + '</b></div>' +
        '<span class="bar"><i style="width:' + pct + '%"></i></span></div>';
    }).join("");

    var parentPanel = "";
    var lvl = estimateLevel();
    var skillsHtml = [["vocab", "المفردات"], ["grammar", "القواعد"], ["listen", "الاستماع"], ["read", "القراءة"]].map(function (pair) {
      var pc = skillPct(pair[0]);
      return '<div class="lvl-prog"><div class="lp-top"><span>' + pair[1] + '</span><b>' + (pc == null ? "—" : pc + "%") + '</b></div>' +
        '<span class="bar"><i style="width:' + (pc || 0) + '%"></i></span></div>';
    }).join("");
    var badgesHtml = badges().map(function (bd) {
      return '<div class="badge-item' + (bd.on ? " on" : "") + '" title="' + esc(bd.hint) + '">' +
        '<span class="badge-dot">' + (bd.on ? ic('check') : '') + '</span><small>' + esc(bd.label) + '</small></div>';
    }).join("");
    if (t.id === "kids") {
      var weak = weakWords(6);
      parentPanel = '<h2 class="sec">لوحة ولي الأمر</h2><section class="card">' +
        '<div class="hero-row">' +
        '<div class="mini"><b>' + wkLessons + '</b><small>درس في ٧ أيام</small></div>' +
        '<div class="mini"><b>' + wkQ + '</b><small>سؤال</small></div>' +
        '<div class="mini"><b>' + (wkQ ? Math.round((wkC / wkQ) * 100) : 0) + '%</b><small>صح</small></div>' +
        '</div>' +
        '<p class="small muted">آخر نشاط: ' + (lastActive() ? fmtDate(lastActive()) : "لسه مفيش") + '</p>' +
        (weak.length ? '<div class="weak-title">كلمات بيتلخبط فيها:</div>' + weak.map(function (w) {
          return '<div class="weak-row"><span dir="ltr">' + esc(w.item.w) + '</span><small>' + esc(w.item.ar) + '</small><b>×' + w.item.x + '</b></div>';
        }).join("") : '<p class="small muted">مفيش كلمات متكررة الغلط لحد الآن.</p>') +
        '</section>';
    }

    shell('<h1 class="page">تقدّم ' + esc(p.name) + '</h1>' +
      (lvl ? '<section class="card level-card"><div class="lvl-badge">' + lvl + '</div><div class="lvl-txt"><b>مستواك التقريبي</b><small>' + (g.placement ? "من اختبار تحديد المستوى" : "من الدروس اللي خلّصتها") + '</small></div></section>' : '') +
      '<section class="card stat-grid">' +
        '<div class="stat"><b>' + streak() + '</b><small>يوم متواصل</small></div>' +
        '<div class="stat"><b>' + st.words + '</b><small>كلمة</small></div>' +
        '<div class="stat"><b>' + st.mastered + '</b><small>كلمة ثابتة</small></div>' +
        '<div class="stat"><b>' + st.accuracy + '%</b><small>دقة الإجابات</small></div>' +
        '<div class="stat"><b>' + st.lessons + '</b><small>درس مكتمل</small></div>' +
        '<div class="stat"><b>' + st.points + '</b><small>نقطة</small></div>' +
      '</section>' +
      '<h2 class="sec">قوة المهارات</h2><section class="card">' + skillsHtml + '</section>' +
      '<h2 class="sec">الشارات</h2><section class="card"><div class="badges">' + badgesHtml + '</div></section>' +
      '<h2 class="sec">آخر ١٤ يوم</h2><section class="card"><div class="cal">' +
        days.map(function (x) {
          return '<span class="cell' + (x.on ? " on" : "") + '" title="' + x.k + '">' + (+x.k.split("-")[2]) + '</span>';
        }).join("") + '</div><p class="small muted">كل مربع منوّر = يوم اشتغلت فيه.</p></section>' +
      '<h2 class="sec">المستويات</h2><section class="card">' + levels + '</section>' +
      parentPanel);
  }
  function lastActive() {
    var g = prog(), best = null;
    for (var k in g.days) if (!best || k > best) best = k;
    return best;
  }

  /* ---------------- unit guide ---------------- */
  function screenGuide(levelId) {
    var t = track(), lv = null;
    t.levels.forEach(function (x) { if (x.id === levelId) lv = x; });
    if (!lv || !lv.guide) { ui.screen = "home"; render(); return; }
    var g = lv.guide;
    var points = (g.points || []).map(function (p) {
      if (Object.prototype.toString.call(p) === "[object Array]") {
        return '<li dir="rtl">' + p.map(function (ln, i) {
          return '<span class="ln' + (i ? ' en' : '') + '"' + (i ? ' dir="ltr"' : '') + '>' + esc(ln) + '</span>';
        }).join("") + '</li>';
      }
      return '<li>' + bidi(p) + '</li>';
    }).join("");
    var phrases = (g.phrases || []).map(function (p) {
      return '<div class="phrase"><span dir="ltr">' + esc(p.en) + '</span><small>' + esc(p.ar) + '</small>' +
        '<button class="dlg-play" data-act="say" data-text="' + esc(p.en) + '" aria-label="اسمع">' + ic('speaker') + '</button></div>';
    }).join("");
    app.innerHTML = '<div class="wrap run-wrap">' + runnerHead(lv.title, "دليل الوحدة", "exit-guide") +
      '<main class="main">' +
      '<section class="card"><h3 class="q">' + esc(g.title || "قواعد وعبارات الوحدة") + '</h3>' +
      '<ul class="guide-list">' + points + '</ul></section>' +
      (phrases ? '<section class="card"><h3 class="q">عبارات الوحدة</h3>' + phrases + '</section>' : '') +
      '<button class="btn primary wide" data-act="go" data-screen="home">رجوع للمسار</button>' +
      '</main></div>';
    prefetch((g.phrases || []).map(function (p) { return p.en; }));
    window.scrollTo(0, 0);
  }

  /* ---------------- settings screen ---------------- */
  var installPrompt = null;
  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    installPrompt = e;
    if (ui.screen === "settings") render();
  });
  function screenSettings() {
    var p = activeProfile(), st = stats();
    shell('<h1 class="page">الإعدادات</h1>' +
      '<section class="card">' +
        '<div class="set-row"><span>الاسم</span><input id="pname" value="' + esc(p.name) + '" maxlength="24"></div>' +

        '<div class="set-row"><span>المسار</span><select id="ptrack">' +
          Object.keys(window.TRACKS).map(function (id) {
            return '<option value="' + id + '"' + (p.trackId === id ? " selected" : "") + '>' + esc(window.TRACKS[id].name) + '</option>';
          }).join("") + '</select></div>' +
        '<button class="btn primary wide" data-act="save-profile">حفظ التعديلات</button>' +
      '</section>' +
      '<h2 class="sec">الصوت</h2>' +
      '<section class="card">' +
        '<div class="set-row"><span>سرعة النطق</span><input type="range" id="rate" min="0.5" max="1.1" step="0.05" value="' + (prog().settings.rate || 0.85) + '"></div>' +
        '<button class="btn say" data-act="say" data-text="Nice to meet you.">' + ic('speaker') + ' جرّب الصوت</button>' +
        '<p class="small muted">الصوت كله جوه التطبيق (مش محتاج صوت على الموبايل)، وبينزل مع الدرس أول مرة وتقدر تسمعه من غير نت بعد كده.</p>' +
      '</section>' +
      '<h2 class="sec">التطبيق</h2>' +
      '<section class="card">' +
        (installPrompt ? '<button class="btn primary wide" data-act="install">ثبّت التطبيق على الشاشة</button>' :
          '<p class="small muted">لو التطبيق مش متثبت: من Chrome اختار القائمة (⋮) ← «إضافة إلى الشاشة الرئيسية». على الآيفون: مشاركة ← «إضافة إلى الشاشة الرئيسية».</p>') +
        '<p class="small muted">شغال بدون نت بعد أول فتح. التقدم محفوظ على الجهاز نفسه.</p>' +
        '<a class="btn ghost wide" href="apk/voca-english-1.1.apk" download>نزّل تطبيق الأندرويد (APK · 1.1)</a>' +
        '<p class="small muted">لو بتحمّل الـ APK أول مرة، الأندرويد هيسأل تسمح بالتثبيت من المصدر ده، وبعدها Play Protect ممكن تقول «تثبيت على أي حال» — ده طبيعي لتطبيق مش من المتجر.</p>' +
      '</section>' +
      '<h2 class="sec">النسخ الاحتياطي</h2>' +
      '<section class="card">' +
        '<p class="small muted">التقدم محفوظ على الجهاز. لو غيّرت الموبايل أو مسحت بيانات المتصفح، استخدم التصدير عشان تحتفظ بنسخة.</p>' +
        '<button class="btn soft wide" data-act="export">صدّر نسخة (ملف JSON)</button>' +
        '<label class="btn ghost wide file-btn">استورد نسخة<input type="file" id="importFile" accept="application/json,.json"></label>' +
        '<div class="set-row"><span>متعلمين محفوظين</span><b>' + DB.profiles.length + '</b></div>' +
        '<div class="set-row"><span>كلمات في رصيدك</span><b>' + st.words + '</b></div>' +
      '</section>' +
      '<h2 class="sec">منطقة الخطر</h2>' +
      '<section class="card">' +
        '<button class="btn ghost wide danger" data-act="reset-progress">صفّر تقدم ' + esc(p.name) + '</button>' +
        (DB.profiles.length > 1 ? '<button class="btn ghost wide danger" data-act="delete-profile">امسح المتعلم ده</button>' : '') +
      '</section>' +
      '<p class="foot">Voca English · ويب 1.0 · أندرويد 1.1 · ٢٤ درس و' + (192) + ' كلمة و' + (159) + ' سؤال.</p>');
    var nameEl = $("#pname");
    if (nameEl) nameEl.addEventListener("keydown", function (e) { if (e.key === "Enter") nameEl.blur(); });
    var rate = $("#rate");
    if (rate) rate.addEventListener("input", function () {
      prog().settings.rate = parseFloat(rate.value);
      save();
    });
    var imp = $("#importFile");
    if (imp) imp.addEventListener("change", importFile);
  }

  /* ---------------- backup ---------------- */
  function exportFile() {
    var data = JSON.stringify(DB, null, 2);
    var blob = new Blob([data], { type: "application/json" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "voca-english-backup-" + today() + ".json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
    toast("تم تصدير نسخة من التقدم.");
  }
  function importFile(e) {
    var f = e.target.files && e.target.files[0];
    if (!f) return;
    var r = new FileReader();
    r.onload = function () {
      try {
        var d = JSON.parse(String(r.result));
        if (!d || !Array.isArray(d.profiles) || !d.profiles.length) throw new Error("bad file");
        var added = 0, updated = 0;
        d.profiles.forEach(function (ip) {
          if (!ip || !ip.id || !ip.prog) return;
          var cur = null;
          DB.profiles.forEach(function (x) { if (x.id === ip.id) cur = x; });
          var ipLessons = Object.keys(ip.prog.lessons || {}).length;
          if (!cur) { DB.profiles.push(ip); added++; }
          else if (ipLessons >= Object.keys(cur.prog.lessons || {}).length) {
            cur.prog = ip.prog; cur.name = ip.name || cur.name; cur.trackId = ip.trackId || cur.trackId;
            updated++;
          }
        });
        if (!DB.active) DB.active = DB.profiles[0].id;
        save();
        toast("تم الاستيراد: " + added + " جديد، " + updated + " محدّث.");
        render();
      } catch (err) {
        toast("الملف مش نسخة صحيحة من التطبيق.");
      }
    };
    r.readAsText(f);
  }

  /* ---------------- router ---------------- */
  function render() {
    if (!DB.profiles.length) { screenProfiles(true); return; }
    if (!activeProfile()) DB.active = DB.profiles[0].id;
    if (!prog()) return;
    switch (ui.screen) {
      case "profiles": screenProfiles(false); break;
      case "lesson": renderLesson(); break;
      case "review": reviewScreen(); break;
      case "review-run": renderReviewRun(); break;
      case "progress": screenProgress(); break;
      case "settings": screenSettings(); break;
      case "guide": screenGuide(ui.guideLevel); break;
      case "quiz": renderQuiz(); break;
      case "grammar": screenGrammar(); break;
      case "topic": screenTopic(ui.topicId); break;
      case "placement": screenPlacementIntro(); break;
      case "exam": screenExam(); break;
      case "deck": screenDeck(); break;
      case "deck-run": renderDeck(); break;
      case "dict": screenDict(); break;
      case "dict-run": renderDict(); break;
      case "write": screenWrite(); break;
      case "phrases": screenPhrases(); break;
      case "write-task": screenWriteTask(ui.writeId); break;
      default: ui.screen = "home"; screenHome();
    }
  }

  /* ---------------- events ---------------- */
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-act]");
    if (!b) return;
    var act = b.getAttribute("data-act");
    var S = ui.S;

    if (act === "go") {
      ui.screen = b.getAttribute("data-screen");
      if (ui.screen !== "review-run") { ui.S = null; resetRec(); }
      render(); return;
    }
    if (act === "open-grammar") { ui.screen = "grammar"; render(); return; }
    if (act === "open-placement") { ui.screen = "placement"; render(); return; }
    if (act === "open-exam") { ui.screen = "exam"; render(); return; }
    if (act === "start-exam") { startExam(b.getAttribute("data-id")); return; }
    if (act === "open-phrases") { ui.screen = "phrases"; render(); return; }
    if (act === "open-write") { ui.WD = null; ui.screen = "write"; render(); return; }
    if (act === "open-write-task") { ui.WD = null; ui.writeId = b.getAttribute("data-id"); ui.screen = "write-task"; render(); return; }
    if (act === "write-save") {
      var wt = $("#wtext");
      drafts()[ui.writeId] = { text: wt ? wt.value : "", at: dayKey() };
      save(); toast("المسودة اتحفظت."); return;
    }
    if (act === "write-model") {
      var wt2 = $("#wtext");
      ui.WD = { id: ui.writeId, val: wt2 ? wt2.value : "", model: !(ui.WD && ui.WD.model) };
      render(); return;
    }
    if (act === "open-dict") { ui.screen = "dict"; render(); return; }
    if (act === "start-dict") { startDict(b.getAttribute("data-id")); return; }
    if (act === "dict-play") { speak(ui.DT.items[ui.DT.idx].text); return; }
    if (act === "dict-play-slow") { speak(ui.DT.items[ui.DT.idx].text, true); return; }
    if (act === "dict-check") { var di = $("#dict-in"); ui.DT.val = di ? di.value : ""; dictCheck(); return; }
    if (act === "dict-skip") { ui.DT.val = ""; dictCheck(); return; }
    if (act === "dict-next") { ui.DT.idx++; ui.DT.val = ""; ui.DT.res = null; render(); if (ui.DT.idx < ui.DT.items.length) setTimeout(function () { speak(ui.DT.items[ui.DT.idx].text); }, 300); return; }
    if (act === "open-deck") { ui.screen = "deck"; render(); return; }
    if (act === "start-deck") { startDeck(b.getAttribute("data-id")); return; }
    if (act === "deck-flip") { ui.D.shown = true; ui.D.typed = false; render(); return; }
    if (act === "deck-type") { ui.D.typed = true; ui.D.shown = false; render(); return; }
    if (act === "deck-known") { deckStep(true); return; }
    if (act === "deck-again") { deckStep(false); return; }
    if (act === "deck-check") {
      var el = $("#deck-in");
      ui.D.val = el ? el.value : "";
      ui.D.ok = ui.D.val.trim().toLowerCase() === ui.D.words[ui.D.idx].w.trim().toLowerCase();
      render(); return;
    }
    if (act === "deck-next") { deckStep(ui.D.ok === true); return; }
    if (act === "start-placement") { startPlacement(); return; }
    if (act === "open-topic") { ui.topicId = b.getAttribute("data-id"); ui.screen = "topic"; render(); return; }
    if (act === "start-drills") { startDrills(b.getAttribute("data-id")); return; }
    if (act === "exit-quiz") { ui.Q = null; ui.screen = "home"; render(); return; }
    if (act === "q-ans") {
      var Q = ui.Q;
      if (!Q || Q.chosen != null) return;
      Q.chosen = parseInt(b.getAttribute("data-i"), 10);
      Q.total++;
      if (Q.chosen === Q.items[Q.idx].a) { Q.correct++; }
      if (Q.kind === "drills") bumpSkill("grammar", Q.chosen === Q.items[Q.idx].a);
      render(); return;
    }
    if (act === "q-next") {
      var Q2 = ui.Q;
      Q2.idx++; Q2.chosen = null;
      if (Q2.idx >= Q2.items.length) { Q2.done = true; render(); }
      else render();
      return;
    }
    if (act === "open-guide") { ui.guideLevel = b.getAttribute("data-id"); ui.screen = "guide"; render(); return; }
    if (act === "exit-guide") { ui.screen = "home"; render(); return; }
    if (act === "open-profiles") { ui.screen = "profiles"; render(); return; }
    if (act === "use-profile") {
      DB.active = b.getAttribute("data-id");
      save(); ui.screen = "home"; ui.S = null; render(); return;
    }
    if (act === "quick-add") {
      createProfile(b.getAttribute("data-name"), b.getAttribute("data-track"), b.getAttribute("data-emoji"));
      ui.screen = "home"; render(); return;
    }
    if (act === "set-track") {
      var p = activeProfile();
      p.trackId = b.getAttribute("data-track");
      p.kid = p.trackId === "kids";
      save(); render(); return;
    }
    if (act === "set-emoji") {
      activeProfile().emoji = b.getAttribute("data-emoji");
      save(); render(); return;
    }
    if (act === "save-profile") {
      var nm = $("#pname"), tr = $("#ptrack");
      var pp = activeProfile();
      if (nm && nm.value.trim()) pp.name = nm.value.trim();
      if (tr) { pp.trackId = tr.value; pp.kid = pp.trackId === "kids"; }
      save(); toast("تم الحفظ."); ui.screen = "home"; render(); return;
    }
    if (act === "start-lesson") { startLesson(b.getAttribute("data-id")); return; }
    if (act === "exit-lesson") { ui.S = null; resetRec(); ui.screen = "home"; render(); return; }
    if (act === "say") {
      speak(b.getAttribute("data-text"), b.hasAttribute("data-slow"));
      return;
    }
    if (act === "dlg-all") { speakDialogue(S.lesson.dialogue.lines); return; }
    if (act === "dlg-line") {
      var di = parseInt(b.getAttribute("data-i"), 10);
      speakLine(S.lesson.dialogue.lines[di].text, di % 2 === 1);
      return;
    }
    if (act === "dlg-next") { nextStep(); return; }
    if (act === "learn-next") {
      S.learnIdx++;
      if (S.learnIdx >= S.lesson.words.length) { S.learnIdx = S.lesson.words.length - 1; nextStep(); }
      else render();
      return;
    }
    if (act === "learn-prev") { S.learnIdx = Math.max(0, S.learnIdx - 1); render(); return; }
    if (act === "listen-ans") {
      var li = S.listen[S.listenIdx];
      if (li.chosen != null) return;
      li.chosen = parseInt(b.getAttribute("data-i"), 10);
      S.total++;
      if (li.chosen === li.answer) { S.correct++; }
      bumpSkill("listen", li.chosen === li.answer);
      speak(li.word.w);
      render(); return;
    }
    if (act === "listen-next") {
      S.listenIdx++;
      if (S.listenIdx >= S.listen.length) nextStep(); else render();
      return;
    }
    if (act === "read-start") { S.read.started = true; S.read.idx = 0; S.read.chosen = null; render(); return; }
    if (act === "read-ans") {
      if (S.read.chosen != null) return;
      S.read.chosen = parseInt(b.getAttribute("data-i"), 10);
      S.total++;
      if (S.read.chosen === S.read.r.q[S.read.idx].a) { S.read.correct++; S.correct++; }
      bumpSkill("read", S.read.chosen === S.read.r.q[S.read.idx].a);
      render(); return;
    }
    if (act === "read-next") {
      S.read.idx++; S.read.chosen = null;
      if (S.read.idx >= S.read.r.q.length) nextStep(); else render();
      return;
    }
    if (act === "rec-start") { resetRec(); startRec(); return; }
    if (act === "rec-stop") { stopRec(); return; }
    if (act === "speak-next" || act === "speak-skip") {
      S.speak.idx++; resetRec();
      if (S.speak.idx >= S.speak.items.length) nextStep(); else render();
      return;
    }
    if (act === "quiz-ans") {
      var qi = S.quiz[S.quizIdx];
      if (qi.chosen != null) return;
      qi.chosen = parseInt(b.getAttribute("data-i"), 10);
      S.total++;
      if (qi.chosen === qi.q.a) S.correct++;
      bumpSkill("grammar", qi.chosen === qi.q.a);
      render(); return;
    }
    if (act === "quiz-next") {
      S.quizIdx++;
      if (S.quizIdx >= S.quiz.length) nextStep(); else render();
      return;
    }
    if (act === "start-review") { startReview(); return; }
    if (act === "exit-review") {
      ui.S = null; ui.screen = "review"; render(); return;
    }
    if (act === "rev-ans") {
      var q = S.q;
      if (q.chosen != null) return;
      q.chosen = parseInt(b.getAttribute("data-i"), 10);
      var ok = q.chosen === q.answer;
      S.total++;
      if (ok) S.correct++;
      gradeItem(q.key, ok);
      bumpSkill("vocab", ok);
      markDay({ q: 1, c: ok ? 1 : 0 });
      if (!ok && !S.requeued[q.key]) { S.requeued[q.key] = 1; S.queue.push(q.key); }
      render(); return;
    }
    if (act === "rev-next") {
      S.idx++;
      if (S.idx >= S.queue.length) { S.finished = true; render(); }
      else { buildReviewQ(); render(); }
      return;
    }
    if (act === "install") {
      if (installPrompt) {
        installPrompt.prompt();
        installPrompt.userChoice.then(function () { installPrompt = null; render(); });
      }
      return;
    }
    if (act === "export") { exportFile(); return; }
    if (act === "reset-progress") {
      if (confirm("هتمسح تقدم " + activeProfile().name + " بالكامل (الدروس والكلمات). متأكد؟")) {
        activeProfile().prog = newProg();
        save(); toast("تم تصفير التقدم."); render();
      }
      return;
    }
    if (act === "delete-profile") {
      var prof = activeProfile();
      if (confirm("هتمسح " + prof.name + " وكل تقدمه نهائيًا. متأكد؟")) {
        DB.profiles = DB.profiles.filter(function (x) { return x.id !== prof.id; });
        DB.active = DB.profiles.length ? DB.profiles[0].id : null;
        save(); ui.screen = DB.profiles.length ? "home" : "profiles"; render();
      }
      return;
    }
  });

  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "hidden" && dirty) save();
  });
  window.addEventListener("pagehide", function () { if (dirty) save(); });

  /* ---------------- service worker ---------------- */
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").catch(function (e) { console.warn("sw failed", e); });
    });
  }

  /* ---------------- boot ---------------- */
  loadAudioIndex();
  render();
})();
