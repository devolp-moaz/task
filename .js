export default {
  async fetch(request, env) {
    return new Response(HTML, {
      headers: {
        "Content-Type": "text/html; charset=UTF-8"
      }
    });
  }
};

const HTML = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>إنجاز | مساحة الإنتاجية</title>

<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">

<style>
* {
  box-sizing: border-box;
}

:root {
  --bg: #0b0b16;
  --panel: #151526;
  --card: #1c1b30;
  --border: #302d49;
  --text: #f5f3ff;
  --muted: #aaa7c4;
  --primary: #8b5cf6;
  --secondary: #6366f1;
  --green: #34d399;
  --red: #fb7185;
  --orange: #fbbf24;
}

body.light {
  --bg: #f3f2fa;
  --panel: #ffffff;
  --card: #ffffff;
  --border: #dedbea;
  --text: #211a38;
  --muted: #6b6580;
}

body {
  margin: 0;
  font-family: Cairo, Tahoma, sans-serif;
  background: var(--bg);
  color: var(--text);
  min-height: 100vh;
}

button, input, select {
  font-family: inherit;
}

button {
  cursor: pointer;
  transition: .2s;
}

button:hover {
  transform: translateY(-2px);
}

button:focus-visible, input:focus-visible {
  outline: 2px solid var(--primary);
}

.app {
  display: flex;
  min-height: 100vh;
}

.sidebar {
  width: 255px;
  flex-shrink: 0;
  background: var(--panel);
  border-left: 1px solid var(--border);
  padding: 25px 16px;
  position: sticky;
  top: 0;
  height: 100vh;
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 8px 30px;
}

.logo {
  width: 49px;
  height: 49px;
  display: grid;
  place-items: center;
  border-radius: 16px;
  background: linear-gradient(135deg,#a855f7,#4f46e5);
  color: white;
  font-size: 29px;
  box-shadow: 0 0 25px #8b5cf655;
}

.brand-name {
  font-size: 30px;
  font-weight: 900;
}

.small {
  font-size: 12px;
  color: var(--muted);
}

.nav {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.nav button {
  text-align: right;
  border: 1px solid transparent;
  background: transparent;
  color: var(--muted);
  border-radius: 13px;
  padding: 13px 16px;
  font-size: 15px;
  font-weight: 700;
}

.nav button.active {
  color: white;
  background: linear-gradient(110deg,#5b21b6,#6d28d9);
  box-shadow: 0 5px 20px #6d28d933;
}

.profile {
  margin-top: 35px;
  padding: 18px;
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 18px;
}

.main {
  flex: 1;
  min-width: 0;
  padding: 30px;
  background:
    radial-gradient(ellipse at top left,#6d28d91a,transparent 45%);
}

.topbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
  margin-bottom: 25px;
}

.top-actions {
  display: flex;
  gap: 8px;
}

.icon-btn, .secondary {
  border: 1px solid var(--border);
  background: var(--card);
  color: var(--text);
  border-radius: 12px;
  padding: 10px 15px;
  font-weight: 700;
}

.primary {
  border: 0;
  border-radius: 13px;
  padding: 12px 22px;
  background: linear-gradient(120deg,#9333ea,#4f46e5);
  color: white;
  font-size: 15px;
  font-weight: 800;
  box-shadow: 0 6px 20px #7c3aed44;
}

.hero {
  position: relative;
  overflow: hidden;
  border-radius: 26px;
  padding: 32px;
  background:
    radial-gradient(circle at 12% 10%,#a855f777,transparent 36%),
    linear-gradient(120deg,#31205f,#211c43 55%,#172554);
  color: white;
  border: 1px solid #8b5cf655;
  box-shadow: 0 15px 40px #0003;
  margin-bottom: 24px;
}

.hero::after {
  content: "";
  position: absolute;
  width: 200px;
  height: 200px;
  border: 1px solid #ffffff22;
  border-radius: 50%;
  left: -45px;
  bottom: -90px;
  box-shadow: 0 0 0 25px #ffffff08,
              0 0 0 50px #ffffff06;
  pointer-events: none;
}

.hero h1 {
  margin: 8px 0;
  font-size: clamp(26px,4vw,42px);
  font-weight: 900;
}

.hero p {
  color: #ddd6fe;
  margin: 5px 0 18px;
}

.hero-tag {
  display: inline-block;
  background: #ffffff18;
  border: 1px solid #ffffff25;
  padding: 5px 14px;
  border-radius: 30px;
  font-size: 12px;
}

.stats {
  display: grid;
  grid-template-columns: repeat(4,minmax(0,1fr));
  gap: 15px;
  margin-bottom: 24px;
}

.stat, .panel {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 20px;
}

.stat {
  padding: 19px;
}

.stat-icon {
  width: 42px;
  height: 42px;
  border-radius: 13px;
  display: grid;
  place-items: center;
  font-size: 21px;
  margin-bottom: 12px;
  background: #8b5cf622;
}

.stat strong {
  display: block;
  font-size: 29px;
  font-weight: 900;
}

.panel {
  padding: 22px;
  margin-bottom: 20px;
}

.panel h2 {
  font-size: 21px;
  margin: 0 0 16px;
}

.section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 16px;
}

.section-head h2 {
  margin: 0;
}

.progress {
  height: 10px;
  border-radius: 20px;
  background: var(--border);
  overflow: hidden;
  margin: 14px 0 6px;
}

.progress-fill {
  height: 100%;
  border-radius: 20px;
  background: linear-gradient(90deg,#6366f1,#c084fc);
  transition: width .4s;
}

.task {
  display: flex;
  align-items: center;
  gap: 13px;
  padding: 16px;
  border: 1px solid var(--border);
  background: var(--panel);
  border-radius: 15px;
  margin: 10px 0;
}

.task.done .task-title {
  text-decoration: line-through;
  opacity: .6;
}

.check {
  width: 26px;
  height: 26px;
  border: 2px solid var(--primary);
  border-radius: 9px;
  background: transparent;
  color: white;
  flex-shrink: 0;
  font-size: 17px;
}

.done .check {
  background: var(--green);
  border-color: var(--green);
}

.task-body {
  flex: 1;
  min-width: 0;
}

.task-title {
  font-weight: 800;
  overflow-wrap: anywhere;
}

.task-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 7px;
  margin-top: 6px;
  font-size: 12px;
  color: var(--muted);
}

.pill {
  border-radius: 20px;
  padding: 3px 10px;
  font-size: 11px;
  font-weight: 700;
}

.high {background:#fb718522;color:#fb7185}
.medium {background:#fbbf2422;color:#d99b15}
.low {background:#34d39922;color:#10b981}

.task-actions {
  display: flex;
  gap: 5px;
}

.task-actions button {
  border: 0;
  border-radius: 9px;
  background: var(--card);
  color: var(--text);
  padding: 8px;
}

.filters {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 15px;
}

.filters button.active {
  background: var(--primary);
  color: white;
}

.empty {
  text-align: center;
  padding: 30px 12px;
  color: var(--muted);
}

.focus {
  text-align: center;
  max-width: 650px;
  margin: auto;
}

.timer-ring {
  width: 220px;
  height: 220px;
  border-radius: 50%;
  margin: 25px auto;
  display: grid;
  place-items: center;
  background: conic-gradient(#a855f7 0deg,var(--border) 0deg);
  padding: 9px;
}

.timer-inner {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: var(--card);
  display: grid;
  place-items: center;
}

#clock {
  font-size: 48px;
  font-weight: 900;
  direction: ltr;
  font-variant-numeric: tabular-nums;
}

.timer-buttons {
  display: flex;
  justify-content: center;
  gap: 10px;
  flex-wrap: wrap;
}

input, select {
  width: 100%;
  padding: 12px;
  background: var(--panel);
  border: 1px solid var(--border);
  color: var(--text);
  border-radius: 11px;
  font-size: 15px;
}

label {
  display: block;
  font-size: 14px;
  font-weight: 700;
  margin: 12px 0 6px;
}

dialog {
  width: min(440px,92vw);
  background: var(--card);
  color: var(--text);
  border: 1px solid var(--border);
  border-radius: 23px;
  padding: 24px;
}

dialog::backdrop {
  background: #0009;
  backdrop-filter: blur(5px);
}

.dialog-actions {
  display: flex;
  gap: 10px;
  margin-top: 20px;
}

#toast {
  position: fixed;
  bottom: 25px;
  left: 50%;
  transform: translateX(-50%);
  background: #6d28d9;
  color: white;
  padding: 12px 24px;
  border-radius: 14px;
  z-index: 100;
  display: none;
  box-shadow: 0 8px 30px #0005;
}

.chart {
  display: flex;
  align-items: end;
  justify-content: space-around;
  height: 200px;
  gap: 8px;
  padding-top: 20px;
}

.chart-col {
  flex: 1;
  display: flex;
  align-items: center;
  flex-direction: column;
  justify-content: end;
  height: 100%;
  gap: 6px;
}

.bar {
  width: 65%;
  border-radius: 8px 8px 2px 2px;
  background: linear-gradient(#c084fc,#6366f1);
  min-height: 3px;
}

[hidden] {
  display: none !important;
}

.mobile-nav {
  display: none;
}

@media(max-width:1100px) {
  .stats {grid-template-columns:repeat(2,1fr)}
  .sidebar {width:215px}
  .main {padding:20px}
}

@media(max-width:760px) {
  .sidebar {display:none}
  .main {padding:15px 12px 90px}
  .hero {padding:22px}
  .stat {padding:14px}
  .panel {padding:15px}
  .topbar {margin-bottom:15px}
  .mobile-nav {
    display:flex;
    position:fixed;
    bottom:0;
    right:0;
    left:0;
    background:var(--panel);
    border-top:1px solid var(--border);
    z-index:20;
    padding:8px 3px calc(8px + env(safe-area-inset-bottom));
    justify-content:space-around;
  }
  .mobile-nav button {
    background:transparent;
    border:0;
    color:var(--muted);
    font-size:11px;
    padding:5px;
  }
  .mobile-nav button.active {color:var(--primary)}
  .mobile-nav span {display:block;font-size:21px}
  .task {flex-wrap:wrap}
  .task-actions {margin-right:auto}
  .stats {gap:9px}
}
</style>
</head>

<body>
<div class="app">

<aside class="sidebar">
  <div class="brand">
    <div class="logo">✓</div>
    <div>
      <div class="brand-name">إنجاز</div>
      <div class="small">مساحة الإنتاجية</div>
    </div>
  </div>

  <nav class="nav">
    <button data-page="home" onclick="go('home')">◈ لوحة التحكم</button>
    <button data-page="tasks" onclick="go('tasks')">☑ المهام</button>
    <button data-page="focus" onclick="go('focus')">◷ التركيز</button>
    <button data-page="stats" onclick="go('stats')">▥ الإحصائيات</button>
    <button data-page="settings" onclick="go('settings')">⚙ الإعدادات</button>
  </nav>

  <div class="profile">
    <div class="small">المستوى الحالي</div>
    <h3 id="sideLevel"></h3>
    <div class="progress">
      <div class="progress-fill" id="xpBar"></div>
    </div>
    <div class="small" id="xpText"></div>
  </div>
</aside>

<main class="main">

<header class="topbar">
  <div>
    <strong style="font-size:21px">✦ إنجاز</strong>
    <div class="small" id="todayDate"></div>
  </div>
  <div class="top-actions">
    <button class="icon-btn" onclick="toggleTheme()" title="تغيير المظهر">◐</button>
    <button class="primary" onclick="openTask()">＋ مهمة</button>
  </div>
</header>

<section id="home">
  <div class="hero">
    <span class="hero-tag">✦ لوحة الإنجاز</span>
    <h1 id="welcome"></h1>
    <p>نظّم يومك، ركّز على أهدافك، وحوّل خططك إلى إنجازات.</p>
    <button class="primary" onclick="go('focus')">▶ ابدأ التركيز</button>
  </div>

  <div class="stats">
    <div class="stat">
      <div class="stat-icon">🎯</div>
      <div class="small">مهام اليوم</div>
      <strong id="total">0</strong>
    </div>
    <div class="stat">
      <div class="stat-icon">✓</div>
      <div class="small">المكتملة</div>
      <strong id="completed" style="color:var(--green)">0</strong>
    </div>
    <div class="stat">
      <div class="stat-icon">◷</div>
      <div class="small">وقت التركيز اليوم</div>
      <strong id="minutes">0</strong>
    </div>
    <div class="stat">
      <div class="stat-icon">⚡</div>
      <div class="small">نقاط الخبرة</div>
      <strong id="xp">0</strong>
    </div>
  </div>

  <div class="panel">
    <div class="section-head">
      <h2>تقدم اليوم</h2>
      <strong id="percent">0%</strong>
    </div>
    <div class="progress">
      <div class="progress-fill" id="dayBar"></div>
    </div>
    <div class="small" id="progressText"></div>
  </div>

  <div class="panel">
    <div class="section-head">
      <h2>مهام اليوم</h2>
      <button class="secondary" onclick="go('tasks')">كل المهام</button>
    </div>
    <div id="todayTasks"></div>
  </div>
</section>

<section id="tasks" hidden>
  <div class="panel">
    <div class="section-head">
      <h2>إدارة المهام</h2>
      <button class="primary" onclick="openTask()">＋ إضافة مهمة</button>
    </div>

    <div class="filters">
      <button class="secondary active" data-filter="all" onclick="filterTasks('all')">الكل</button>
      <button class="secondary" data-filter="pending" onclick="filterTasks('pending')">المتبقية</button>
      <button class="secondary" data-filter="done" onclick="filterTasks('done')">المكتملة</button>
      <button class="secondary" data-filter="today" onclick="filterTasks('today')">اليوم</button>
    </div>

    <input id="search" placeholder="ابحث عن مهمة..." oninput="renderTasks()">
    <div id="allTasks"></div>
  </div>
</section>

<section id="focus" hidden>
  <div class="panel focus">
    <h2>◷ غرفة التركيز</h2>
    <p class="small">مهمة واحدة في كل مرة.</p>
    <select id="focusTask"></select>

    <div class="timer-ring" id="timerRing">
      <div class="timer-inner">
        <div id="clock">25:00</div>
      </div>
    </div>

    <div class="filters" style="justify-content:center">
      <button class="secondary" onclick="setTimer(25)">25 دقيقة</button>
      <button class="secondary" onclick="setTimer(45)">45 دقيقة</button>
      <button class="secondary" onclick="setTimer(60)">60 دقيقة</button>
    </div>

    <div class="timer-buttons">
      <button class="primary" id="startBtn" onclick="startTimer()">▶ ابدأ</button>
      <button class="secondary" onclick="pauseTimer()">Ⅱ إيقاف مؤقت</button>
      <button class="secondary" onclick="resetTimer()">↻ إعادة</button>
    </div>
  </div>
</section>

<section id="stats" hidden>
  <div class="panel">
    <h2>📊 إحصائيات آخر 7 أيام</h2>
    <div class="small">عدد المهام المكتملة حسب يوم إنجازها</div>
    <div class="chart" id="chart"></div>
  </div>

  <div class="panel">
    <h2>🏆 إنجازاتك</h2>
    <div id="achievements"></div>
  </div>
</section>

<section id="settings" hidden>
  <div class="panel">
    <h2>⚙ إعدادات الحساب المحلي</h2>

    <label for="userName">اسم المستخدم</label>
    <input id="userName" maxlength="60">

    <label for="userGoal">اللقب أو الحلم</label>
    <input id="userGoal" maxlength="80" placeholder="مثلاً: مهندس المستقبل">

    <button class="primary" style="margin-top:15px" onclick="saveProfile()">حفظ البيانات</button>
  </div>

  <div class="panel">
    <h2>النسخ الاحتياطي</h2>
    <p class="small">احفظ نسخة من بياناتك على جهازك.</p>
    <button class="secondary" onclick="exportData()">تصدير البيانات</button>
    <button class="secondary" onclick="document.getElementById('importFile').click()">استيراد نسخة</button>
    <input type="file" id="importFile" accept=".json" hidden onchange="importData(this)">
  </div>
</section>

</main>
</div>

<nav class="mobile-nav">
  <button data-page="home" onclick="go('home')"><span>◈</span>الرئيسية</button>
  <button data-page="tasks" onclick="go('tasks')"><span>☑</span>المهام</button>
  <button data-page="focus" onclick="go('focus')"><span>◷</span>التركيز</button>
  <button data-page="stats" onclick="go('stats')"><span>▥</span>الإحصائيات</button>
  <button data-page="settings" onclick="go('settings')"><span>⚙</span>الإعدادات</button>
</nav>

<dialog id="taskDialog">
  <form id="taskForm">
    <h2 id="dialogTitle">إضافة مهمة جديدة</h2>

    <label for="taskName">اسم المهمة</label>
    <input id="taskName" required maxlength="150" placeholder="مثلاً: مراجعة الفصل الأول">

    <label for="taskDate">التاريخ</label>
    <input type="date" id="taskDate" required>

    <label for="priority">الأولوية</label>
    <select id="priority">
      <option value="high">عالية</option>
      <option value="medium" selected>متوسطة</option>
      <option value="low">عادية</option>
    </select>

    <label for="duration">المدة المتوقعة بالدقائق</label>
    <input type="number" id="duration" min="1" max="1440" value="30" required>

    <div class="dialog-actions">
      <button class="primary" type="submit">حفظ المهمة</button>
      <button class="secondary" type="button" onclick="taskDialog.close()">إلغاء</button>
    </div>
  </form>
</dialog>

<div id="toast" role="status"></div>

<script>
const $ = id => document.getElementById(id);
const taskDialog = $("taskDialog");
const KEY = "engaz_v1";

function dateKey(d = new Date()) {
  return d.getFullYear() + "-" +
    String(d.getMonth()+1).padStart(2,"0") + "-" +
    String(d.getDate()).padStart(2,"0");
}

function fresh() {
  return {
    name:"مستخدم إنجاز",
    goal:"بطل الإنجاز",
    tasks:[],
    sessions:[],
    theme:"dark"
  };
}

let data;
try {
  data = JSON.parse(localStorage.getItem(KEY)) || fresh();
  if (!Array.isArray(data.tasks) || !Array.isArray(data.sessions)) data = fresh();
} catch(e) {
  data = fresh();
}

function save() {
  try {
    localStorage.setItem(KEY,JSON.stringify(data));
  } catch(e) {
    alert("تعذر حفظ البيانات على الجهاز. صدّر نسخة احتياطية.");
  }
}

function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g,c=>({
    "&":"&amp;","<":"&lt;",">":"&gt;",
    '"':"&quot;","'":"&#39;"
  })[c]);
}

function toast(msg) {
  $("toast").textContent = msg;
  $("toast").style.display = "block";
  clearTimeout(window.toastTimeout);
  window.toastTimeout = setTimeout(()=>{
    $("toast").style.display = "none";
  },2500);
}

let page = "home";
let filter = "all";
let editing = null;

function go(p) {
  page = p;
  ["home","tasks","focus","stats","settings"].forEach(x=>{
    $(x).hidden = x !== p;
  });
  document.querySelectorAll("[data-page]").forEach(b=>{
    b.classList.toggle("active",b.dataset.page===p);
  });
  render();
  window.scrollTo(0,0);
}

function toggleTheme() {
  data.theme = data.theme === "light" ? "dark" : "light";
  save();
  applyTheme();
}

function applyTheme() {
  document.body.classList.toggle("light",data.theme==="light");
}

function openTask(id=null) {
  editing = id;
  const t = data.tasks.find(x=>x.id===id);
  $("dialogTitle").textContent = t ? "تعديل المهمة" : "إضافة مهمة جديدة";
  $("taskName").value = t ? t.name : "";
  $("taskDate").value = t ? t.date : dateKey();
  $("priority").value = t ? t.priority : "medium";
  $("duration").value = t ? t.duration : 30;
  taskDialog.showModal();
}

$("taskForm").addEventListener("submit",e=>{
  e.preventDefault();
  const name = $("taskName").value.trim();
  if (!name) return;

  const fields = {
    name,
    date:$("taskDate").value,
    priority:$("priority").value,
    duration:Number($("duration").value)
  };

  if (editing) {
    const t = data.tasks.find(x=>x.id===editing);
    if(t) Object.assign(t,fields);
  } else {
    data.tasks.push({
      id:crypto.randomUUID(),
      ...fields,
      done:false,
      doneDate:null
    });
  }

  save();
  taskDialog.close();
  render();
  toast("تم حفظ المهمة");
});

function toggleTask(id) {
  const t = data.tasks.find(x=>x.id===id);
  if(!t) return;
  t.done = !t.done;
  t.doneDate = t.done ? dateKey() : null;
  save();
  render();
  if(t.done) toast("أحسنت! تم إنجاز المهمة");
}

function deleteTask(id) {
  if(!confirm("هل تريد حذف هذه المهمة؟")) return;
  data.tasks = data.tasks.filter(t=>t.id!==id);
  save();
  render();
  toast("تم حذف المهمة");
}

function filterTasks(f) {
  filter = f;
  document.querySelectorAll("[data-filter]").forEach(b=>{
    b.classList.toggle("active",b.dataset.filter===f);
  });
  renderTasks();
}

function taskHTML(t) {
  const labels = {high:"عالية",medium:"متوسطة",low:"عادية"};
  const p = ["high","medium","low"].includes(t.priority) ? t.priority : "medium";
  const id = esc(t.id);

  return '<div class="task '+(t.done?'done':'')+'">'+
    '<button class="check" aria-label="تغيير حالة المهمة" data-action="toggle" data-id="'+id+'">'+(t.done?'✓':'')+'</button>'+
    '<div class="task-body"><div class="task-title">'+esc(t.name)+'</div>'+
    '<div class="task-meta"><span class="pill '+p+'">'+labels[p]+'</span>'+
    '<span>◷ '+esc(t.duration)+' دقيقة</span><span>'+esc(t.date)+'</span></div></div>'+
    '<div class="task-actions">'+
    '<button data-action="edit" data-id="'+id+'" title="تعديل">✎</button>'+
    '<button data-action="delete" data-id="'+id+'" title="حذف">×</button>'+
    '</div></div>';
}

document.addEventListener("click",e=>{
  const b=e.target.closest("[data-action]");
  if(!b) return;
  if(b.dataset.action==="toggle") toggleTask(b.dataset.id);
  if(b.dataset.action==="edit") openTask(b.dataset.id);
  if(b.dataset.action==="delete") deleteTask(b.dataset.id);
});

function listHTML(arr) {
  return arr.length ? arr.map(taskHTML).join("") :
    '<div class="empty">لا توجد مهام هنا حتى الآن.</div>';
}

function sortedTasks(arr) {
  const order={high:0,medium:1,low:2};
  return [...arr].sort((a,b)=>
    Number(a.done)-Number(b.done) ||
    a.date.localeCompare(b.date) ||
    order[a.priority]-order[b.priority]
  );
}

function renderTasks() {
  let arr=data.tasks;
  const q=$("search").value.trim().toLowerCase();

  if(filter==="pending") arr=arr.filter(t=>!t.done);
  if(filter==="done") arr=arr.filter(t=>t.done);
  if(filter==="today") arr=arr.filter(t=>t.date===dateKey());
  if(q) arr=arr.filter(t=>t.name.toLowerCase().includes(q));

  $("allTasks").innerHTML=listHTML(sortedTasks(arr));
}

function render() {
  const today=dateKey();
  const tasks=data.tasks.filter(t=>t.date===today);
  const done=tasks.filter(t=>t.done).length;
  const allDone=data.tasks.filter(t=>t.done).length;
  const percent=tasks.length ? Math.round(done/tasks.length*100) : 0;
  const xp=allDone*20;
  const level=Math.floor(xp/100)+1;

  $("todayDate").textContent=new Date().toLocaleDateString("ar-EG",{
    weekday:"long",year:"numeric",month:"long",day:"numeric"
  });

  $("welcome").textContent="أهلًا، "+data.name;
  $("total").textContent=tasks.length;
  $("completed").textContent=done;
  $("minutes").textContent=data.sessions
    .filter(s=>s.date===today)
    .reduce((sum,s)=>sum+Number(s.minutes||0),0)+" د";
  $("xp").textContent=xp;
  $("percent").textContent=percent+"%";
  $("dayBar").style.width=percent+"%";
  $("progressText").textContent="أنجزت "+done+" من "+tasks.length+" مهام";
  $("sideLevel").textContent="المستوى "+level;
  $("xpBar").style.width=(xp%100)+"%";
  $("xpText").textContent=(xp%100)+" / 100 XP";
  $("todayTasks").innerHTML=listHTML(sortedTasks(tasks));

  renderTasks();
  renderStats();
  renderFocusOptions();

  $("userName").value=data.name;
  $("userGoal").value=data.goal;
}

function renderStats() {
  const days=[];
  for(let i=6;i>=0;i--) {
    const d=new Date();
    d.setDate(d.getDate()-i);
    const key=dateKey(d);
    const count=data.tasks.filter(t=>t.done && t.doneDate===key).length;
    days.push({label:d.toLocaleDateString("ar-EG",{weekday:"short"}),count});
  }

  const max=Math.max(1,...days.map(d=>d.count));

  $("chart").innerHTML=days.map(d=>
    '<div class="chart-col"><strong>'+d.count+'</strong>'+
    '<div class="bar" style="height:'+Math.max(3,d.count/max*130)+'px"></div>'+
    '<span class="small">'+esc(d.label)+'</span></div>'
  ).join("");

  const n=data.tasks.filter(t=>t.done).length;
  const badges=[
    ["🌱","أول إنجاز",1],
    ["⭐","بداية قوية",5],
    ["🏅","محترف المهام",15],
    ["🏆","بطل الإنجاز",50]
  ];

  $("achievements").innerHTML=badges.map(b=>
    '<div class="task"><span style="font-size:28px">'+b[0]+'</span>'+
    '<div class="task-body"><strong>'+b[1]+'</strong>'+
    '<div class="small">'+Math.min(n,b[2])+' / '+b[2]+' مهمة</div></div>'+
    '<span class="small">'+(n>=b[2]?'مفتوح ✓':'مقفل')+'</span></div>'
  ).join("");
}

function saveProfile() {
  data.name=$("userName").value.trim() || "مستخدم إنجاز";
  data.goal=$("userGoal").value.trim() || "بطل الإنجاز";
  save();
  render();
  toast("تم حفظ الإعدادات");
}

function renderFocusOptions() {
  const old=$("focusTask").value;
  $("focusTask").innerHTML='<option value="">جلسة تركيز عامة</option>'+
    data.tasks.filter(t=>!t.done).map(t=>
      '<option value="'+esc(t.id)+'">'+esc(t.name)+'</option>'
    ).join("");
  if([...$("focusTask").options].some(o=>o.value===old)) {
    $("focusTask").value=old;
  }
}

let timerLength=25*60;
let remaining=timerLength;
let timerEnd=0;
let timerInterval=null;
let sessionTask="";

function updateClock() {
  const m=Math.floor(remaining/60);
  const s=remaining%60;
  $("clock").textContent=String(m).padStart(2,"0")+":"+String(s).padStart(2,"0");
  const angle=360*(1-remaining/timerLength);
  $("timerRing").style.background="conic-gradient(#a855f7 "+angle+"deg,var(--border) "+angle+"deg)";
  document.title=timerInterval ? $("clock").textContent+" | إنجاز" : "إنجاز | مساحة الإنتاجية";
}

function setTimer(min) {
  clearInterval(timerInterval);
  timerInterval=null;
  timerLength=min*60;
  remaining=timerLength;
  $("startBtn").textContent="▶ ابدأ";
  $("focusTask").disabled=false;
  updateClock();
}

function startTimer() {
  if(timerInterval) return;
  sessionTask=$("focusTask").value;
  timerEnd=Date.now()+remaining*1000;
  $("focusTask").disabled=true;
  $("startBtn").textContent="التركيز مستمر";
  timerInterval=setInterval(tick,250);
  updateClock();
}

function tick() {
  remaining=Math.max(0,Math.ceil((timerEnd-Date.now())/1000));
  updateClock();

  if(remaining===0) {
    clearInterval(timerInterval);
    timerInterval=null;
    data.sessions.push({
      date:dateKey(),
      minutes:timerLength/60,
      task:sessionTask
    });
    save();
    $("focusTask").disabled=false;
    $("startBtn").textContent="▶ ابدأ";
    remaining=timerLength;
    updateClock();
    render();
    toast("أحسنت! انتهت جلسة التركيز");
  }
}

function pauseTimer() {
  if(!timerInterval) return;
  remaining=Math.max(1,Math.ceil((timerEnd-Date.now())/1000));
  clearInterval(timerInterval);
  timerInterval=null;
  $("startBtn").textContent="▶ استكمال";
  updateClock();
}

function resetTimer() {
  setTimer(timerLength/60);
}

function exportData() {
  const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});
  const url=URL.createObjectURL(blob);
  const a=document.createElement("a");
  a.href=url;
  a.download="engaz-backup-"+dateKey()+".json";
  a.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}

async function importData(input) {
  try {
    const file=input.files[0];
    if(!file) return;
    const d=JSON.parse(await file.text());

    if(!Array.isArray(d.tasks) || !Array.isArray(d.sessions)) throw Error();

    const clean=fresh();
    clean.name=String(d.name||clean.name).slice(0,60);
    clean.goal=String(d.goal||clean.goal).slice(0,80);
    clean.theme=d.theme==="light"?"light":"dark";

    clean.tasks=d.tasks.map(t=>({
      id:crypto.randomUUID(),
      name:String(t.name||"مهمة").slice(0,150),
      date:/^\\d{4}-\\d{2}-\\d{2}$/.test(t.date)?t.date:dateKey(),
      priority:["high","medium","low"].includes(t.priority)?t.priority:"medium",
      duration:Math.max(1,Math.min(1440,Number(t.duration)||30)),
      done:t.done===true,
      doneDate:t.doneDate?String(t.doneDate):null
    }));

    clean.sessions=d.sessions.map(s=>({
      date:String(s.date||dateKey()),
      minutes:Math.max(0,Number(s.minutes)||0)
    }));

    if(confirm("استيراد النسخة سيستبدل البيانات الحالية. متابعة؟")) {
      resetTimer();
      data=clean;
      save();
      applyTheme();
      render();
      toast("تم استيراد النسخة");
    }
  } catch(e) {
    alert("ملف النسخة الاحتياطية غير صالح.");
  }
  input.value="";
}

applyTheme();
go("home");
updateClock();
</script>
</body>
</html>`;