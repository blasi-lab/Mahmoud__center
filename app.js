/* ============================================================
   إدارة السنتر — الواجهة
   ============================================================ */

const ICON = {
  home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5.5 9.5V21h13V9.5"/><path d="M9.5 21v-6h5v6"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M8 3v4M16 3v4M3 10h18"/>',
  door: '<path d="M4 21h16"/><path d="M6.5 21V4.5A1.5 1.5 0 0 1 8 3h8a1.5 1.5 0 0 1 1.5 1.5V21"/><circle cx="14.5" cy="12" r="1"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  shield: '<path d="M12 3l7.5 3v5.5c0 4.6-3.1 8.2-7.5 9.5-4.4-1.3-7.5-4.9-7.5-9.5V6z"/><path d="m9 12 2 2 4-4"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  chev: '<path d="m15 6-6 6 6 6"/>',
  edit: '<path d="M4 20h4l10-10a2.5 2.5 0 0 0-3.5-3.5L4.5 16.5z"/>',
  trash: '<path d="M4 7h16M9 7V4.5h6V7M6 7l1 13h10l1-13"/>',
  users: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><path d="M16.5 11a3 3 0 1 0 0-6"/><path d="M18 20c0-2.6-1.2-4.4-3-5.2"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  print: '<path d="M7 9V3.5h10V9"/><rect x="4" y="9" width="16" height="8" rx="2"/><path d="M7 17v3.5h10V17"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M12 3v2.5M12 18.5V21M4.2 7.5l2.2 1.3M17.6 15.2l2.2 1.3M4.2 16.5l2.2-1.3M17.6 8.8l2.2-1.3"/>',
  book: '<path d="M4 5.5A2 2 0 0 1 6 3.5h13V20H6a2 2 0 0 0-2 2z"/><path d="M4 18.5V5.5"/>',
  alert: '<path d="M12 4 2.5 20h19z"/><path d="M12 10v4.5M12 17.2v.1"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  download: '<path d="M12 3v11M8 11l4 4 4-4"/><path d="M4 20h16"/>',
  upload: '<path d="M12 15V4M8 7l4-4 4 4"/><path d="M4 20h16"/>',
  sparkle: '<path d="M12 3.5 13.8 9l5.5 1.8-5.5 1.8L12 18l-1.8-5.4L4.7 10.8 10.2 9z"/>'
};

function icon(name, cls) {
  return '<svg class="' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true">' + (ICON[name] || '') + '</svg>';
}

function esc(v) {
  return String(v == null ? '' : v)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

const view = document.getElementById('view');
const tabbar = document.getElementById('tabbar');
const brandName = document.getElementById('brandName');
const brandSub = document.getElementById('brandSub');

let toastTimer = null;
function toast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('on'), 2400);
}

/* ---------------- الشيت (نموذج منزلق) ---------------- */
const sheet = document.getElementById('sheet');
const sheetBackdrop = document.getElementById('sheetBackdrop');
const sheetTitle = document.getElementById('sheetTitle');
const sheetBody = document.getElementById('sheetBody');

function openSheet(title, html) {
  sheetTitle.textContent = title;
  sheetBody.innerHTML = html;
  sheet.hidden = false;
  sheetBackdrop.hidden = false;
  sheetBody.scrollTop = 0;
}

function closeSheet() {
  sheet.hidden = true;
  sheetBackdrop.hidden = true;
  sheetBody.innerHTML = '';
}

document.getElementById('sheetClose').addEventListener('click', closeSheet);
sheetBackdrop.addEventListener('click', closeSheet);
document.getElementById('menuBtn').addEventListener('click', openMenu);

function openMenu() {
  const items = [
    ['#/groups', 'book', 'المجموعات', S.groups.length + ' مجموعة'],
    ['#/students', 'users', 'الطلاب', S.students.length + ' طالب'],
    ['#/attendance', 'check', 'الحضور والغياب', 'تحضير حصة'],
    ['#/settings', 'settings', 'الإعدادات', 'الاسم والمدرسين والنسخ الاحتياطي']
  ];
  openSheet('المزيد', '<div class="tlist menu-list">' + items.map(([href, ic, title, sub]) =>
    '<a class="trow" href="' + href + '" onclick="closeSheet()" style="text-decoration:none;color:inherit">' +
    icon(ic) +
    '<div class="t-name">' + title + '<div class="t-sub">' + esc(sub) + '</div></div>' +
    '<span class="chev">' + icon('chev') + '</span></a>'
  ).join('') + '</div>');
}

/* ---------------- التبويبات ---------------- */
const TABS = [
  ['#/', 'home', 'الرئيسية'],
  ['#/schedule', 'calendar', 'الجدول'],
  ['#/rooms', 'door', 'القاعات'],
  ['#/numbers', 'chart', 'الأعداد'],
  ['#/duty', 'shield', 'المراقبة']
];

function renderTabs(active) {
  tabbar.innerHTML = TABS.map(([href, ic, label]) => {
    const on = href === active || (href !== '#/' && active.indexOf(href) === 0);
    return '<a class="tab' + (on ? ' on' : '') + '" href="' + href + '" style="text-decoration:none">' + icon(ic) + '<span>' + label + '</span></a>';
  }).join('');
}

/* ---------------- الراوتر ---------------- */
let currentDay = DAYS.find(d => d.i === new Date().getDay()).i;

function route() {
  const hash = location.hash || '#/';
  const parts = hash.replace(/^#\/?/, '').split('/');
  const root = parts[0] || 'home';
  brandName.textContent = S.centre.name || 'إدارة السنتر';
  brandSub.textContent = S.centre.name ? 'القاعات والأعداد والمراقبة' : 'ابدأ بإعداد السنتر';

  let tab = '';
  if (root === 'schedule') { tab = '#/schedule'; viewSchedule(); }
  else if (root === 'rooms') { tab = '#/rooms'; viewRooms(parts[1]); }
  else if (root === 'numbers') { tab = '#/numbers'; viewNumbers(); }
  else if (root === 'duty') { tab = '#/duty'; viewDuty(parts[1]); }
  else if (root === 'groups') { viewGroups(); }
  else if (root === 'students') { viewStudents(); }
  else if (root === 'attendance') { viewAttendance(parts[1], parts[2]); }
  else if (root === 'settings') { viewSettings(); }
  else { tab = '#/'; viewHome(); }

  renderTabs(tab);
  view.scrollTop = 0;
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);

/* ---------------- الرئيسية ---------------- */
function viewHome() {
  const iso = todayISO();
  const st = statsForDate(iso);
  const list = sessionsForDate(iso);
  const issues = allIssues();
  const isEmpty = !S.rooms.length && !S.groups.length && !S.teachers.length;

  const statCards = [
    ['حصص النهاردة', st.sessions, st.sessions ? 'حصة' : 'حصة', 'accent'],
    ['طلاب متوقّعين', st.students, 'طالب', ''],
    ['إشغال القاعات', st.occupancy, '%', st.occupancy > 100 ? 'bad' : ''],
    ['تنبيهات', issues.length, 'تنبيه', issues.length ? 'warn' : '']
  ];

  let html = '<div class="page-head"><div><div class="page-title">أهلاً</div>' +
    '<div class="page-sub">' + fmtDate(iso) + '</div></div></div>';

  html += '<div class="stats">' + statCards.map(([k, v, u, cls]) =>
    '<div class="stat ' + cls + '"><div class="stat-k">' + k + '</div><div class="stat-v">' + v +
    (v ? '<small> ' + u + '</small>' : '') + '</div></div>'
  ).join('') + '</div>';

  if (isEmpty) {
    html += '<div class="section"><div class="card">' +
      '<div class="empty" style="border:0;padding:6px 0">' +
      '<div class="empty-ico">' + icon('sparkle') + '</div>' +
      '<h3>لسه السنتر فاضي</h3>' +
      '<p>ابدأ بالأربع خطوات دول، وبعدها الجدول والأعداد والمراقبة هيشتغلوا لوحدهم.</p>' +
      '</div>' +
      '<div class="steps">' +
      stepRow(1, 'ضيف القاعات وسعتها', '#/rooms', S.rooms.length) +
      stepRow(2, 'ضيف المدرسين', '#/settings', S.teachers.length) +
      stepRow(3, 'اعمل المجموعات ومواعيدها', '#/groups', S.groups.length) +
      stepRow(4, 'ضيف الطلاب على المجموعات', '#/students', S.students.length) +
      '</div>' +
      '<button class="btn soft block mt16" data-act="demo">شوف شكل السيستم ببيانات تجريبية</button>' +
      '<div class="hint center mt8">البيانات التجريبية للعرض بس، وتتمسح بضغطة من الإعدادات.</div>' +
      '</div></div>';
    view.innerHTML = html;
    return;
  }

  html += '<div class="section"><div class="section-head"><div class="section-title">حصص النهاردة</div>' +
    '<a class="linkbtn" href="#/schedule">الجدول كله</a></div>';
  if (!list.length) {
    html += '<div class="empty"><div class="empty-ico">' + icon('calendar') + '</div>' +
      '<h3>مفيش حصص النهاردة</h3><p>يوم ' + dayName(iso) + ' مفيهوش مجموعات على الجدول.</p></div>';
  } else {
    html += list.map(s => {
      const att = attendanceOf(s.group.id, iso);
      const done = att && Object.keys(att).length;
      const over = s.capacity && s.count > s.capacity;
      return '<div class="row" data-act="open-att" data-group="' + s.group.id + '" data-date="' + iso + '" style="cursor:pointer">' +
        '<div class="time-badge">' + timeBadge(s.start) + '</div>' +
        '<div class="row-main"><div class="row-title">' + esc(groupLabel(s.group)) + '</div>' +
        '<div class="row-sub"><span class="chip brand">' + esc(roomName(s.group.roomId)) + '</span>' +
        '<span>' + esc(teacherName(s.group.teacherId)) + '</span>' +
        '<span class="chip ' + (over ? 'bad' : '') + '">' + s.count + '/' + (s.capacity || '—') + '</span>' +
        (done ? '<span class="chip ok">تم التحضير</span>' : '') +
        '</div></div>' + icon('chev', 'chev') + '</div>';
    }).join('');
  }
  html += '</div>';

  if (issues.length) {
    html += '<div class="section"><div class="section-head"><div class="section-title">تنبيهات</div>' +
      '<span class="chip warn">' + issues.length + '</span></div>' +
      issues.slice(0, 4).map(i =>
        '<a href="' + i.go + '" class="alert ' + i.level + '" style="text-decoration:none">' +
        icon('alert') + '<span>' + esc(i.text) + '</span></a>').join('') +
      (issues.length > 4 ? '<a class="linkbtn" href="#/numbers">باقي التنبيهات</a>' : '') +
      '</div>';
  }

  const soon = S.exams.slice().sort((a, b) => a.date.localeCompare(b.date))[0];
  if (soon) {
    html += '<div class="section"><div class="section-head"><div class="section-title">أقرب امتحان</div>' +
      '<a class="linkbtn" href="#/duty">المراقبة</a></div>' +
      examCard(soon) + '</div>';
  }

  view.innerHTML = html;
}

function stepRow(n, label, href, done) {
  return '<a href="' + href + '" class="step' + (done ? ' done' : '') + '" style="text-decoration:none;color:inherit">' +
    '<span class="step-n">' + (done ? '✓' : n) + '</span><span class="step-t">' + label + '</span>' + icon('chev', 'chev') + '</a>';
}

function examCard(e) {
  const rows = dutyForExam(e.id);
  const d = fromISO(e.date);
  return '<a href="#/duty/' + e.id + '" class="card" style="display:flex;gap:12px;align-items:center;text-decoration:none;color:inherit">' +
    '<div class="date-badge"><b>' + d.getDate() + '</b><span>' + MONTHS[d.getMonth()] + '</span></div>' +
    '<div style="flex:1;min-width:0"><div class="row-title">' + esc(e.title) + '</div>' +
    '<div class="row-sub"><span>' + fmtDate(e.date) + '</span><span>' + fmtRange(e.start, e.end) + '</span>' +
    '<span class="chip ' + (rows.length ? 'ok' : 'warn') + '">' + (rows.length ? rows.length + ' قاعة' : 'مفيش مراقبة') + '</span></div></div>' +
    icon('chev', 'chev') + '</a>';
}

/* ---------------- الجدول الأسبوعي ---------------- */
function viewSchedule() {
  const dayIdx = currentDay;
  const list = sessionsForDay(dayIdx);
  const clashes = clashesForDay(dayIdx);
  const clashKeys = new Set();
  clashes.room.forEach(c => { clashKeys.add(c.a.group.id); clashKeys.add(c.b.group.id); });
  clashes.teacher.forEach(c => { clashKeys.add(c.a.group.id); clashKeys.add(c.b.group.id); });

  let html = '<div class="page-head"><div><div class="page-title">الجدول الأسبوعي</div>' +
    '<div class="page-sub">' + (S.groups.length ? S.groups.length + ' مجموعة على ' + DAYS.filter(d => sessionsForDay(d.i).length).length + ' أيام' : 'مفيش مجموعات لسه') + '</div></div>' +
    '<button class="btn sm" data-act="new-group">' + icon('plus') + 'مجموعة</button></div>';

  html += '<div class="pills">' + DAYS.map(d => {
    const n = sessionsForDay(d.i).length;
    return '<button class="pill' + (d.i === dayIdx ? ' on' : '') + '" data-act="pick-day" data-day="' + d.i + '">' +
      d.n + (n ? '<b>' + n + '</b>' : '') + '</button>';
  }).join('') + '</div>';

  if (!list.length) {
    html += '<div class="empty"><div class="empty-ico">' + icon('calendar') + '</div>' +
      '<h3>مفيش حصص يوم ' + DAYS.find(d => d.i === dayIdx).n + '</h3>' +
      '<p>ضيف مجموعة وحدد لها يوم ووقت وقاعة، وهتظهر هنا.</p>' +
      '<button class="btn" data-act="new-group">' + icon('plus') + 'ضيف مجموعة</button></div>';
    view.innerHTML = html;
    return;
  }

  html += '<div class="mt8">' + list.map(s => {
    const over = s.capacity && s.count > s.capacity;
    const clash = clashKeys.has(s.group.id);
    return '<div class="row" data-act="edit-group" data-id="' + s.group.id + '" style="cursor:pointer">' +
      '<div class="time-badge">' + timeBadge(s.start) + '</div>' +
      '<div class="row-main"><div class="row-title">' + esc(groupLabel(s.group)) + '</div>' +
      '<div class="row-sub">' +
      '<span class="chip brand">' + esc(roomName(s.group.roomId)) + '</span>' +
      '<span>' + esc(teacherName(s.group.teacherId)) + '</span>' +
      '<span class="chip ' + (over ? 'bad' : '') + '">' + s.count + '/' + (s.capacity || '—') + ' طالب</span>' +
      (clash ? '<span class="chip bad">تعارض</span>' : '') +
      '</div></div>' + icon('chev', 'chev') + '</div>';
  }).join('') + '</div>';

  const roomsToday = {};
  list.forEach(s => { if (s.room) roomsToday[s.room.id] = (roomsToday[s.room.id] || 0) + 1; });
  const roomIds = Object.keys(roomsToday);
  if (roomIds.length) {
    html += '<div class="section"><div class="section-head"><div class="section-title">قاعات اليوم</div></div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
      roomIds.map(id => '<span class="chip brand">' + esc(roomName(id)) + ' · ' + roomsToday[id] + ' حصة</span>').join('') +
      '</div></div>';
  }

  if (clashes.room.length || clashes.teacher.length) {
    html += '<div class="section">' + clashes.room.map(c =>
      '<div class="alert bad">' + icon('alert') + '<span>قاعة مكررة: ' + esc(roomName(c.a.group.roomId)) + ' — «' +
      esc(groupLabel(c.a.group)) + '» و«' + esc(groupLabel(c.b.group)) + '» في نفس الوقت</span></div>').join('') +
      clashes.teacher.map(c =>
        '<div class="alert bad">' + icon('alert') + '<span>مدرس مكرر: ' + esc(teacherName(c.a.group.teacherId)) +
        ' عنده مجموعتين في نفس الوقت</span></div>').join('') + '</div>';
  }

  view.innerHTML = html;
}

/* ---------------- القاعات ---------------- */
function viewRooms(roomId) {
  if (roomId) return viewRoomDetail(roomId);

  let html = '<div class="page-head"><div><div class="page-title">القاعات</div>' +
    '<div class="page-sub">' + (S.rooms.length ? S.rooms.length + ' قاعة · إجمالي السعة ' + S.rooms.reduce((a, r) => a + (Number(r.capacity) || 0), 0) + ' طالب' : 'ضيف قاعات السنتر وسعتها') + '</div></div>' +
    '<button class="btn sm" data-act="new-room">' + icon('plus') + 'قاعة</button></div>';

  if (!S.rooms.length) {
    html += '<div class="empty"><div class="empty-ico">' + icon('door') + '</div>' +
      '<h3>مفيش قاعات</h3><p>ضيف كل قاعة واسمها وسعتها، والسيستم هيحسب الإشغال والأعداد لوحده.</p>' +
      '<button class="btn" data-act="new-room">' + icon('plus') + 'ضيف قاعة</button></div>';
    view.innerHTML = html;
    return;
  }

  html += S.rooms.map(r => {
    const gs = roomWeekly(r.id);
    const util = roomUtilisation(r.id);
    const totalStudents = gs.reduce((a, g) => a + enrolled(g.id), 0);
    const cls = util > 100 ? 'bad' : util >= 85 ? 'warn' : '';
    return '<div class="card room-card" data-act="room-detail" data-id="' + r.id + '">' +
      '<div class="room-top"><div><div class="room-name">' + esc(r.name) + '</div>' +
      '<div class="room-meta">' + (r.note ? esc(r.note) + ' · ' : '') + 'سعة ' + (r.capacity || 0) + ' طالب</div></div>' +
      '<div style="text-align:left"><div class="big-num">' + util + '%</div><div class="room-meta">إشغال</div></div></div>' +
      '<div class="bar ' + cls + '"><i style="width:' + Math.min(100, util) + '%"></i></div>' +
      '<div class="kv"><div>حصص الأسبوع<b>' + gs.length + '</b></div>' +
      '<div>طلاب مسجلين<b>' + totalStudents + '</b></div>' +
      '<div>متوسط الحصة<b>' + (gs.length ? Math.round(totalStudents / gs.length) : 0) + '</b></div></div>' +
      '</div>';
  }).join('');

  view.innerHTML = html;
}

function viewRoomDetail(id) {
  const r = room(id);
  if (!r) { location.hash = '#/rooms'; return; }
  const gs = roomWeekly(id).sort((a, b) => Number(a.day) - Number(b.day) || mins(a.start) - mins(b.start));

  let html = '<div class="page-head"><div><div class="page-title">' + esc(r.name) + '</div>' +
    '<div class="page-sub">سعة ' + (r.capacity || 0) + ' طالب' + (r.note ? ' · ' + esc(r.note) : '') + '</div></div>' +
    '<button class="btn sm ghost" data-act="edit-room" data-id="' + r.id + '">' + icon('edit') + 'تعديل</button></div>';

  if (!gs.length) {
    html += '<div class="empty"><div class="empty-ico">' + icon('calendar') + '</div><h3>مفيش حصص في القاعة دي</h3>' +
      '<p>لما تحدد القاعة دي لمجموعة، مواعيدها هتظهر هنا.</p></div>';
  } else {
    const byDay = {};
    gs.forEach(g => { (byDay[g.day] = byDay[g.day] || []).push(g); });
    DAYS.forEach(d => {
      if (!byDay[d.i]) return;
      html += '<div class="section"><div class="section-head"><div class="section-title">' + d.n + '</div>' +
        '<span class="chip">' + byDay[d.i].length + ' حصة</span></div>' +
        byDay[d.i].map(g => {
          const n = enrolled(g.id);
          const over = Number(r.capacity) && n > Number(r.capacity);
          return '<div class="row" data-act="edit-group" data-id="' + g.id + '" style="cursor:pointer">' +
            '<div class="time-badge">' + timeBadge(g.start) + '</div>' +
            '<div class="row-main"><div class="row-title">' + esc(groupLabel(g)) + '</div>' +
            '<div class="row-sub"><span>' + esc(teacherName(g.teacherId)) + '</span>' +
            '<span class="chip ' + (over ? 'bad' : '') + '">' + n + '/' + (r.capacity || '—') + '</span></div></div>' +
            icon('chev', 'chev') + '</div>';
        }).join('') + '</div>';
    });
  }
  html += '<div class="section"><button class="btn danger block" data-act="del-room" data-id="' + r.id + '">' +
    icon('trash') + 'حذف القاعة</button></div>';
  view.innerHTML = html;
}

/* ---------------- الأعداد والسعات ---------------- */
function viewNumbers() {
  const totalStudents = S.students.length;
  const totalGroups = S.groups.length;
  const totalCap = S.rooms.reduce((a, r) => a + (Number(r.capacity) || 0), 0);
  const seats = S.groups.reduce((a, g) => a + capacityOf(g), 0);
  const taken = S.groups.reduce((a, g) => a + enrolled(g.id), 0);
  const fill = seats ? Math.round((taken / seats) * 100) : 0;
  const issues = capacityIssues();

  let html = '<div class="page-head"><div><div class="page-title">الأعداد والسعات</div>' +
    '<div class="page-sub">كل مجموعة وقاعتها وسعتها والفاضي فيها</div></div></div>';

  html += '<div class="stats">' +
    '<div class="stat accent"><div class="stat-k">طلاب مسجلين</div><div class="stat-v">' + totalStudents + '<small>طالب</small></div></div>' +
    '<div class="stat"><div class="stat-k">مجموعات</div><div class="stat-v">' + totalGroups + '<small>مجموعة</small></div></div>' +
    '<div class="stat"><div class="stat-k">مقاعد على الجدول</div><div class="stat-v">' + seats + '<small>مقعد</small></div></div>' +
    '<div class="stat ' + (fill > 100 ? 'bad' : fill >= 85 ? 'warn' : '') + '"><div class="stat-k">نسبة الملء</div><div class="stat-v">' + fill + '<small>%</small></div></div>' +
    '</div>';

  if (issues.length) {
    html += '<div class="section">' + issues.map(x =>
      '<div class="alert bad">' + icon('alert') + '<span>' + esc(groupLabel(x.group)) + ' فيها ' + x.n +
      ' طالب والقاعة سعتها ' + x.cap + ' — لازم قاعة أكبر أو مجموعة تانية</span></div>').join('') + '</div>';
  }

  html += '<div class="section"><div class="section-head"><div class="section-title">المجموعات</div>' +
    '<a class="linkbtn" href="#/groups">إدارة المجموعات</a></div>';

  if (!S.groups.length) {
    html += '<div class="empty"><div class="empty-ico">' + icon('chart') + '</div><h3>مفيش مجموعات</h3>' +
      '<p>لما تضيف مجموعات وتحدد لها قاعات، الأعداد هتتحسب هنا.</p></div>';
  } else {
    html += '<div class="tlist">' + S.groups.map(g => {
      const cap = capacityOf(g);
      const n = enrolled(g.id);
      const left = cap ? cap - n : 0;
      const cls = cap && n > cap ? 'bad' : cap && n / cap >= 0.9 ? 'warn' : 'ok';
      const label = cap && n > cap ? 'فوق السعة' : cap && n / cap >= 0.9 ? 'قرب يمتلي' : 'تمام';
      return '<div class="trow"><div class="t-name">' + esc(groupLabel(g)) +
        '<div class="t-sub">' + esc(roomName(g.roomId)) + ' · ' + DAYS.find(d => d.i === Number(g.day)).n + ' · ' + fmtTime(g.start) + '</div></div>' +
        '<div class="t-num">' + n + '<small>من ' + (cap || '—') + '</small></div>' +
        '<div class="t-num" style="min-width:52px">' + (left > 0 ? left : 0) + '<small>فاضي</small></div>' +
        '<span class="chip ' + cls + '">' + label + '</span></div>';
    }).join('') + '</div>';
  }
  html += '</div>';

  if (S.rooms.length) {
    html += '<div class="section"><div class="section-head"><div class="section-title">إشغال القاعات</div>' +
      '<span class="chip">' + totalCap + ' مقعد إجمالي</span></div>' + S.rooms.map(r => {
        const util = roomUtilisation(r.id);
        const cls = util > 100 ? 'bad' : util >= 85 ? 'warn' : '';
        return '<div class="card"><div class="room-top"><div class="room-name">' + esc(r.name) + '</div>' +
          '<div class="big-num">' + util + '%</div></div>' +
          '<div class="bar ' + cls + '"><i style="width:' + Math.min(100, util) + '%"></i></div>' +
          '<div class="room-meta mt8">' + roomWeekly(r.id).length + ' حصة · سعة ' + (r.capacity || 0) + ' طالب</div></div>';
      }).join('') + '</div>';
  }

  if (S.groups.length) {
    html += '<div class="section"><div class="section-head"><div class="section-title">توزيع الأسبوع</div></div>' +
      '<div class="tlist">' + DAYS.map(d => {
        const list = sessionsForDay(d.i);
        const n = list.reduce((a, s) => a + s.count, 0);
        return '<div class="trow"><div class="t-name">' + d.n + '</div>' +
          '<div class="t-num">' + list.length + '<small>حصة</small></div>' +
          '<div class="t-num">' + n + '<small>طالب</small></div></div>';
      }).join('') + '</div></div>';
  }

  view.innerHTML = html;
}

/* ---------------- المجموعات ---------------- */
const GRADES = ['أولى إعدادي', 'ثانية إعدادي', 'ثالثة إعدادي', 'أولى ثانوي', 'ثانية ثانوي', 'ثالثة ثانوي'];

function viewGroups() {
  let html = '<div class="page-head"><div><div class="page-title">المجموعات</div>' +
    '<div class="page-sub">' + (S.groups.length ? S.groups.length + ' مجموعة' : 'مادة · مرحلة · مدرس · قاعة · ميعاد') + '</div></div>' +
    '<button class="btn sm" data-act="new-group">' + icon('plus') + 'مجموعة</button></div>';

  if (!S.groups.length) {
    html += '<div class="empty"><div class="empty-ico">' + icon('book') + '</div><h3>مفيش مجموعات</h3>' +
      '<p>المجموعة هي اللي بتربط المدرس بالقاعة والميعاد والطلاب.</p>' +
      '<button class="btn" data-act="new-group">' + icon('plus') + 'ضيف مجموعة</button></div>';
    view.innerHTML = html;
    return;
  }

  html += S.groups.slice().sort((a, b) => Number(a.day) - Number(b.day) || mins(a.start) - mins(b.start)).map(g => {
    const cap = capacityOf(g);
    const n = enrolled(g.id);
    const over = cap && n > cap;
    return '<div class="card room-card" data-act="edit-group" data-id="' + g.id + '">' +
      '<div class="room-top"><div><div class="room-name">' + esc(groupLabel(g)) + '</div>' +
      '<div class="room-meta">' + esc(teacherName(g.teacherId)) + ' · ' + esc(roomName(g.roomId)) + '</div></div>' +
      '<div style="text-align:left"><div class="big-num">' + n + '</div><div class="room-meta">من ' + (cap || '—') + '</div></div></div>' +
      '<div class="row-sub mt8"><span class="chip brand">' + DAYS.find(d => d.i === Number(g.day)).n + '</span>' +
      '<span class="chip">' + fmtRange(g.start, g.end) + '</span>' +
      (over ? '<span class="chip bad">فوق السعة بـ ' + (n - cap) + '</span>' : '') + '</div></div>';
  }).join('');

  view.innerHTML = html;
}

function groupForm(g) {
  const isNew = !g;
  g = g || { id: '', name: '', grade: '', subject: '', teacherId: '', roomId: '', day: 6, start: '16:00', end: '18:00', capacity: '' };
  const tOpts = '<option value="">— اختار مدرس —</option>' + S.teachers.map(t =>
    '<option value="' + t.id + '"' + (t.id === g.teacherId ? ' selected' : '') + '>' + esc(t.name) + (t.subject ? ' — ' + esc(t.subject) : '') + '</option>').join('');
  const rOpts = '<option value="">— اختار قاعة —</option>' + S.rooms.map(r =>
    '<option value="' + r.id + '"' + (r.id === g.roomId ? ' selected' : '') + '>' + esc(r.name) + ' (سعة ' + (r.capacity || 0) + ')</option>').join('');
  const dOpts = DAYS.map(d => '<option value="' + d.i + '"' + (Number(d.i) === Number(g.day) ? ' selected' : '') + '>' + d.n + '</option>').join('');
  const gOpts = '<option value="">— المرحلة —</option>' + GRADES.map(x =>
    '<option' + (x === g.grade ? ' selected' : '') + '>' + x + '</option>').join('');

  return '<div class="field"><label>اسم المجموعة</label>' +
    '<input id="f-name" value="' + esc(g.name) + '" placeholder="مثال: ثالثة ثانوي — رياضيات"></div>' +
    '<div class="grid2"><div class="field"><label>المرحلة</label><select id="f-grade">' + gOpts + '</select></div>' +
    '<div class="field"><label>المادة</label><input id="f-subject" value="' + esc(g.subject) + '" placeholder="رياضيات"></div></div>' +
    '<div class="field"><label>المدرس</label><select id="f-teacher">' + tOpts + '</select></div>' +
    '<div class="field"><label>القاعة</label><select id="f-room">' + rOpts + '</select></div>' +
    '<div class="grid2"><div class="field"><label>اليوم</label><select id="f-day">' + dOpts + '</select></div>' +
    '<div class="field"><label>سعة المجموعة (اختياري)</label><input id="f-capacity" type="number" inputmode="numeric" min="0" value="' + (g.capacity || '') + '" placeholder="سعة القاعة"></div></div>' +
    '<div class="grid2"><div class="field"><label>من</label><input id="f-start" type="time" value="' + g.start + '"></div>' +
    '<div class="field"><label>إلى</label><input id="f-end" type="time" value="' + g.end + '"></div></div>' +
    '<div class="hint">لو سيبت السعة فاضية، السيستم هياخد سعة القاعة.</div>' +
    '<div class="form-actions"><button class="btn" data-act="save-group" data-id="' + g.id + '">' + (isNew ? 'إضافة المجموعة' : 'حفظ التعديل') + '</button>' +
    (isNew ? '' : '<button class="btn danger" data-act="del-group" data-id="' + g.id + '">حذف</button>') + '</div>';
}

function openGroupForm(id) {
  const g = id ? group(id) : null;
  openSheet(g ? 'تعديل مجموعة' : 'مجموعة جديدة', groupForm(g));
}

function saveGroup(id) {
  const val = k => { const el = document.getElementById('f-' + k); return el ? el.value.trim() : ''; };
  const data = {
    name: val('name'),
    grade: val('grade'),
    subject: val('subject'),
    teacherId: val('teacher'),
    roomId: val('room'),
    day: Number(val('day')),
    start: val('start'),
    end: val('end'),
    capacity: val('capacity') ? Number(val('capacity')) : ''
  };
  if (!data.name && !data.subject) return toast('اكتب اسم المجموعة أو المادة');
  if (mins(data.end) <= mins(data.start)) return toast('وقت النهاية لازم يكون بعد البداية');

  if (id) {
    const g = group(id);
    Object.assign(g, data);
  } else {
    S.groups.push(Object.assign({ id: uid('g') }, data));
  }
  saveState();
  closeSheet();
  route();
  toast(id ? 'تم الحفظ' : 'تمت إضافة المجموعة');
}

/* ---------------- الطلاب ---------------- */
let studentQuery = '';

function viewStudents() {
  const q = studentQuery.trim();
  const list = S.students
    .filter(st => !q || st.name.indexOf(q) !== -1 || (st.phone || '').indexOf(q) !== -1 || (st.guardianPhone || '').indexOf(q) !== -1)
    .sort((a, b) => a.name.localeCompare(b.name, 'ar'));

  let html = '<div class="page-head"><div><div class="page-title">الطلاب</div>' +
    '<div class="page-sub">' + S.students.length + ' طالب مسجل</div></div>' +
    '<button class="btn sm" data-act="new-student">' + icon('plus') + 'طالب</button></div>';

  if (!S.students.length) {
    html += '<div class="empty"><div class="empty-ico">' + icon('users') + '</div><h3>مفيش طلاب</h3>' +
      '<p>ضيف الطلاب وحدد كل واحد في أي مجموعة، والأعداد هتتحسب لوحدها.</p>' +
      '<button class="btn" data-act="new-student">' + icon('plus') + 'ضيف طالب</button></div>';
    view.innerHTML = html;
    return;
  }

  html += '<div class="field" style="margin-bottom:12px"><input id="student-search" value="' + esc(studentQuery) + '" placeholder="ابحث بالاسم أو الموبايل" autocomplete="off"></div>';

  if (!list.length) {
    html += '<div class="empty"><div class="empty-ico">' + icon('users') + '</div><h3>مفيش نتايج</h3><p>جرّب اسم تاني.</p></div>';
  } else {
    html += '<div class="tlist">' + list.slice(0, 200).map(st => {
      const gs = (st.groupIds || []).map(gid => group(gid)).filter(Boolean);
      return '<div class="trow" data-act="edit-student" data-id="' + st.id + '" style="cursor:pointer">' +
        '<div class="t-name">' + esc(st.name) +
        '<div class="t-sub">' + (gs.length ? esc(groupLabel(gs[0])) + (gs.length > 1 ? ' +' + (gs.length - 1) : '') : 'مش في مجموعة') + '</div></div>' +
        '<span class="chip ' + (gs.length ? 'brand' : 'warn') + '">' + (gs.length ? gs.length + ' مجموعة' : 'بدون') + '</span>' +
        icon('chev', 'chev') + '</div>';
    }).join('') + '</div>';
    if (list.length > 200) html += '<div class="hint center mt8">بيظهر أول 200 نتيجة. استخدم البحث.</div>';
  }
  view.innerHTML = html;

  const search = document.getElementById('student-search');
  if (search) {
    search.addEventListener('input', e => {
      studentQuery = e.target.value;
      const pos = e.target.selectionStart;
      viewStudents();
      const s2 = document.getElementById('student-search');
      if (s2) { s2.focus(); s2.setSelectionRange(pos, pos); }
    });
  }
}

function studentForm(st) {
  const isNew = !st;
  st = st || { id: '', name: '', grade: '', phone: '', guardianPhone: '', groupIds: [] };
  const gOpts = S.groups.slice().sort((a, b) => Number(a.day) - Number(b.day)).map(g => {
    const on = (st.groupIds || []).indexOf(g.id) !== -1;
    return '<label class="step" style="cursor:pointer;margin-bottom:6px">' +
      '<input type="checkbox" class="f-group" value="' + g.id + '"' + (on ? ' checked' : '') + ' style="width:18px;height:18px;accent-color:#0f766e">' +
      '<span class="step-t">' + esc(groupLabel(g)) + '<div class="t-sub">' + DAYS.find(d => d.i === Number(g.day)).n + ' · ' + fmtTime(g.start) + ' · ' + esc(roomName(g.roomId)) + '</div></span></label>';
  }).join('');

  return '<div class="field"><label>اسم الطالب</label><input id="f-name" value="' + esc(st.name) + '"></div>' +
    '<div class="grid2"><div class="field"><label>المرحلة</label><select id="f-grade"><option value="">—</option>' +
    GRADES.map(x => '<option' + (x === st.grade ? ' selected' : '') + '>' + x + '</option>').join('') + '</select></div>' +
    '<div class="field"><label>موبايل الطالب</label><input id="f-phone" inputmode="tel" value="' + esc(st.phone) + '"></div></div>' +
    '<div class="field"><label>موبايل ولي الأمر</label><input id="f-guardian" inputmode="tel" value="' + esc(st.guardianPhone) + '"></div>' +
    '<div class="field"><label>المجموعات</label>' + (gOpts || '<div class="hint">مفيش مجموعات لسه. اعمل مجموعة الأول.</div>') + '</div>' +
    '<div class="form-actions"><button class="btn" data-act="save-student" data-id="' + st.id + '">' + (isNew ? 'إضافة الطالب' : 'حفظ') + '</button>' +
    (isNew ? '' : '<button class="btn danger" data-act="del-student" data-id="' + st.id + '">حذف</button>') + '</div>';
}

function openStudentForm(id) {
  const st = id ? S.students.find(s => s.id === id) : null;
  openSheet(st ? 'تعديل طالب' : 'طالب جديد', studentForm(st));
}

function saveStudent(id) {
  const val = k => { const el = document.getElementById('f-' + k); return el ? el.value.trim() : ''; };
  const groups = Array.from(document.querySelectorAll('.f-group:checked')).map(el => el.value);
  const data = { name: val('name'), grade: val('grade'), phone: val('phone'), guardianPhone: val('guardian'), groupIds: groups };
  if (!data.name) return toast('اكتب اسم الطالب');
  if (id) Object.assign(S.students.find(s => s.id === id), data);
  else S.students.push(Object.assign({ id: uid('s') }, data));
  saveState();
  closeSheet();
  route();
  toast(id ? 'تم الحفظ' : 'تمت إضافة الطالب');
}

/* ---------------- الحضور ---------------- */
function viewAttendance(groupId, date) {
  if (!groupId) return viewAttendancePicker();
  const g = group(groupId);
  if (!g) { location.hash = '#/attendance'; return; }
  const iso = date || todayISO();
  const students = studentsOf(g.id);
  const map = attendanceOf(g.id, iso) || {};

  let html = '<div class="page-head"><div><div class="page-title">تحضير</div>' +
    '<div class="page-sub">' + esc(groupLabel(g)) + ' · ' + fmtDate(iso) + '</div></div>' +
    '<button class="btn sm ghost" data-act="pick-date" data-group="' + g.id + '" data-date="' + iso + '">تغيير اليوم</button></div>';

  if (!students.length) {
    html += '<div class="empty"><div class="empty-ico">' + icon('users') + '</div><h3>مفيش طلاب في المجموعة دي</h3>' +
      '<p>ضيف طلاب من صفحة الطلاب وحددهم على المجموعة.</p>' +
      '<a class="btn" href="#/students" style="text-decoration:none">الطلاب</a></div>';
    view.innerHTML = html;
    return;
  }

  const counts = { present: 0, late: 0, absent: 0, excused: 0 };
  students.forEach(s => { if (map[s.id]) counts[map[s.id]]++; });

  html += '<div class="stats" style="grid-template-columns:1fr 1fr 1fr 1fr;gap:8px">' +
    ['present', 'late', 'absent', 'excused'].map(k =>
      '<div class="stat" style="padding:10px 8px;text-align:center"><div class="stat-k" style="font-size:10.5px">' + ATT_LABEL[k] + '</div>' +
      '<div class="stat-v" style="font-size:19px">' + counts[k] + '</div></div>').join('') + '</div>';

  html += '<div class="mt12" style="display:flex;gap:8px">' +
    '<button class="btn soft" style="flex:1" data-act="all-present" data-group="' + g.id + '" data-date="' + iso + '">' + icon('check') + 'الكل حاضر</button>' +
    '<button class="btn ghost" style="flex:1" data-act="clear-att" data-group="' + g.id + '" data-date="' + iso + '">مسح التحضير</button></div>';

  html += '<div class="tlist mt12">' + students.map(s => {
    const st = map[s.id] || '';
    return '<div class="att-row"><div class="att-name">' + esc(s.name) + '</div><div class="att-btns">' +
      ['present', 'late', 'absent', 'excused'].map(k =>
        '<button class="st' + (st === k ? ' on' : '') + '" data-s="' + k + '" data-act="mark" data-group="' + g.id +
        '" data-date="' + iso + '" data-student="' + s.id + '" data-state="' + k + '" title="' + ATT_LABEL[k] + '">' +
        ATT_SHORT[k] + '</button>').join('') +
      '</div></div>';
  }).join('') + '</div>';

  html += '<div class="hint center mt12">التحضير بيتحفظ لوحده مع كل ضغطة.</div>';
  view.innerHTML = html;
}

function viewAttendancePicker() {
  const iso = todayISO();
  const list = sessionsForDate(iso);
  let html = '<div class="page-head"><div><div class="page-title">الحضور</div>' +
    '<div class="page-sub">' + fmtDate(iso) + '</div></div></div>';

  html += '<div class="section" style="margin-top:0"><div class="section-head"><div class="section-title">حصص النهاردة</div>' +
    '<span class="chip">' + list.length + '</span></div>';
  if (!list.length) {
    html += '<div class="empty"><div class="empty-ico">' + icon('check') + '</div><h3>مفيش حصص النهاردة</h3>' +
      '<p>اختار يوم من الجدول وحضّر من صفحة الحصة.</p><a class="btn" href="#/schedule" style="text-decoration:none">الجدول</a></div>';
  } else {
    html += list.map(s => {
      const att = attendanceOf(s.group.id, iso);
      const n = att ? Object.keys(att).length : 0;
      return '<div class="row" data-act="open-att" data-group="' + s.group.id + '" data-date="' + iso + '" style="cursor:pointer">' +
        '<div class="time-badge">' + timeBadge(s.start) + '</div>' +
        '<div class="row-main"><div class="row-title">' + esc(groupLabel(s.group)) + '</div>' +
        '<div class="row-sub"><span>' + esc(roomName(s.group.roomId)) + '</span>' +
        '<span class="chip ' + (n ? 'ok' : '') + '">' + (n ? 'اتحضّر ' + n + ' طالب' : 'لسه') + '</span></div></div>' +
        icon('chev', 'chev') + '</div>';
    }).join('');
  }
  html += '</div>';
  view.innerHTML = html;
}

/* ---------------- المراقبة ---------------- */
function viewDuty(examId) {
  if (examId) return viewExam(examId);

  let html = '<div class="page-head"><div><div class="page-title">المراقبة</div>' +
    '<div class="page-sub">' + (S.exams.length ? S.exams.length + ' امتحان · توزيع القاعات والمراقبين' : 'امتحانات السنتر وتوزيع المراقبة') + '</div></div>' +
    '<button class="btn sm" data-act="new-exam">' + icon('plus') + 'امتحان</button></div>';

  if (!S.exams.length) {
    html += '<div class="empty"><div class="empty-ico">' + icon('shield') + '</div><h3>مفيش امتحانات</h3>' +
      '<p>ضيف الامتحان بتاريخه ووقته، وبعدها وزّع القاعات والمراقبين بضغطة.</p>' +
      '<button class="btn" data-act="new-exam">' + icon('plus') + 'ضيف امتحان</button></div>';
    view.innerHTML = html;
    return;
  }

  const sorted = S.exams.slice().sort((a, b) => a.date.localeCompare(b.date));
  html += sorted.map(e => examCard(e)).join('');
  html += '<div class="section"><div class="alert ok">' + icon('check') +
    '<span>السيستم بيمنع تكرار المراقب في أكتر من قاعة في نفس الامتحان، وبيحذّرك لو المراقب عنده حصة في نفس الوقت.</span></div></div>';
  view.innerHTML = html;
}

function viewExam(id) {
  const e = exam(id);
  if (!e) { location.hash = '#/duty'; return; }
  const rows = dutyForExam(id);
  const conflicts = dutyConflicts(id);
  const d = fromISO(e.date);

  let html = '<div class="page-head"><div><div class="page-title">' + esc(e.title) + '</div>' +
    '<div class="page-sub">' + fmtDate(e.date) + ' · ' + fmtRange(e.start, e.end) + (e.note ? ' · ' + esc(e.note) : '') + '</div></div>' +
    '<button class="btn sm ghost" data-act="edit-exam" data-id="' + e.id + '">' + icon('edit') + 'تعديل</button></div>';

  html += '<div class="stats">' +
    '<div class="stat accent"><div class="stat-k">قاعات</div><div class="stat-v">' + rows.length + '</div></div>' +
    '<div class="stat"><div class="stat-k">مراقبين</div><div class="stat-v">' +
    new Set(rows.reduce((a, r) => a.concat([r.supervisorId], r.invigilatorIds || []).filter(Boolean), [])).size + '</div></div>' +
    '<div class="stat ' + (conflicts.length ? 'bad' : '') + '"><div class="stat-k">تعارضات</div><div class="stat-v">' + conflicts.length + '</div></div>' +
    '<div class="stat ' + (rows.some(r => !r.supervisorId) ? 'warn' : '') + '"><div class="stat-k">قاعات من غير مراقب</div>' +
    '<div class="stat-v">' + rows.filter(r => !r.supervisorId).length + '</div></div>' +
    '</div>';

  conflicts.forEach(c => {
    html += '<div class="alert bad mt12">' + icon('alert') + '<span>' + esc(teacherName(c.teacherId)) +
      ' متسجل في ' + c.rooms.length + ' قاعات في نفس الامتحان</span></div>';
  });

  html += '<div class="section"><div class="section-head"><div class="section-title">توزيع القاعات</div>' +
    '<button class="linkbtn" data-act="add-duty" data-exam="' + e.id + '">+ إضافة قاعة</button></div>';

  if (!rows.length) {
    html += '<div class="empty"><div class="empty-ico">' + icon('door') + '</div><h3>مفيش قاعات على الامتحان</h3>' +
      '<p>ضيف القاعات اللي الامتحان فيها، وبعدها وزّع المراقبين.</p>' +
      '<button class="btn" data-act="add-duty" data-exam="' + e.id + '">' + icon('plus') + 'إضافة قاعة</button></div>';
  } else {
    rows.forEach(r => {
      const rm = room(r.roomId);
      const tOpts = sel => '<option value="">—</option>' + S.teachers.map(t =>
        '<option value="' + t.id + '"' + (t.id === sel ? ' selected' : '') + '>' + esc(t.name) + '</option>').join('');
      const inv = (r.invigilatorIds || [])[0] || '';
      html += '<div class="card"><div class="room-top"><div><div class="room-name">' + esc(rm ? rm.name : 'قاعة محذوفة') + '</div>' +
        '<div class="room-meta">سعة ' + (rm ? rm.capacity : '—') + ' طالب</div></div>' +
        '<button class="iconbtn ghost" data-act="del-duty" data-id="' + r.id + '" aria-label="حذف">' + icon('trash') + '</button></div>' +
        '<div class="grid2 mt12"><div class="field" style="margin:0"><label>رئيس اللجنة</label>' +
        '<select data-act="set-duty" data-id="' + r.id + '" data-role="supervisor">' + tOpts(r.supervisorId) + '</select></div>' +
        '<div class="field" style="margin:0"><label>مراقب</label>' +
        '<select data-act="set-duty" data-id="' + r.id + '" data-role="invigilator">' + tOpts(inv) + '</select></div></div>' +
        (!r.supervisorId ? '<div class="hint" style="color:#9a5c0b">القاعة دي لسه من غير رئيس لجنة</div>' : '') +
        '</div>';
    });
  }

  html += '<div class="mt12" style="display:flex;gap:8px">' +
    '<button class="btn soft" style="flex:1" data-act="auto-duty" data-exam="' + e.id + '">' + icon('sparkle') + 'توزيع تلقائي</button>' +
    '<button class="btn ghost" style="flex:1" data-act="print-duty" data-exam="' + e.id + '">' + icon('print') + 'طباعة الكشف</button></div>';

  html += '<div class="hint center mt12">التوزيع التلقائي بيختار المدرسين الفاضيين في وقت الامتحان، وبيحاول ما يكررش نفس المراقب.</div>';
  html += '</div>';

  html += '<div class="section"><button class="btn danger block" data-act="del-exam" data-id="' + e.id + '">' + icon('trash') + 'حذف الامتحان</button></div>';

  view.innerHTML = html;
}

function examForm(e) {
  const isNew = !e;
  e = e || { id: '', title: '', date: todayISO(), start: '10:00', end: '12:00', note: '' };
  return '<div class="field"><label>اسم الامتحان</label><input id="f-title" value="' + esc(e.title) + '" placeholder="امتحان الشهر — ثالثة ثانوي"></div>' +
    '<div class="field"><label>التاريخ</label><input id="f-date" type="date" value="' + e.date + '"></div>' +
    '<div class="grid2"><div class="field"><label>من</label><input id="f-start" type="time" value="' + e.start + '"></div>' +
    '<div class="field"><label>إلى</label><input id="f-end" type="time" value="' + e.end + '"></div></div>' +
    '<div class="field"><label>ملاحظة (اختياري)</label><input id="f-note" value="' + esc(e.note) + '" placeholder="المادة أو الصف"></div>' +
    '<div class="form-actions"><button class="btn" data-act="save-exam" data-id="' + e.id + '">' + (isNew ? 'إضافة الامتحان' : 'حفظ') + '</button></div>';
}

function openExamForm(id) {
  const e = id ? exam(id) : null;
  openSheet(e ? 'تعديل امتحان' : 'امتحان جديد', examForm(e));
}

function saveExam(id) {
  const val = k => { const el = document.getElementById('f-' + k); return el ? el.value.trim() : ''; };
  const data = { title: val('title'), date: val('date'), start: val('start'), end: val('end'), note: val('note') };
  if (!data.title) return toast('اكتب اسم الامتحان');
  if (!data.date) return toast('اختار التاريخ');
  if (id) Object.assign(exam(id), data);
  else S.exams.push(Object.assign({ id: uid('e') }, data));
  saveState();
  closeSheet();
  if (!id) location.hash = '#/duty/' + S.exams[S.exams.length - 1].id;
  else route();
  toast('تم الحفظ');
}

function printDuty(id) {
  const e = exam(id);
  const rows = dutyForExam(id);
  const div = document.createElement('div');
  div.className = 'print-sheet';
  div.innerHTML = '<div style="padding:18px;font-family:Cairo,Tahoma,sans-serif;direction:rtl">' +
    '<h1 style="font-size:20px;margin:0 0 4px">' + esc(S.centre.name || 'كشف مراقبة') + '</h1>' +
    '<h2 style="font-size:16px;margin:0 0 2px">' + esc(e.title) + '</h2>' +
    '<p style="font-size:13px;margin:0 0 14px;color:#444">' + fmtDate(e.date) + ' · ' + fmtRange(e.start, e.end) + '</p>' +
    '<table style="width:100%;border-collapse:collapse;font-size:13px">' +
    '<thead><tr>' +
    ['القاعة', 'السعة', 'رئيس اللجنة', 'مراقب'].map(h =>
      '<th style="border:1px solid #999;padding:7px;background:#eee;text-align:right">' + h + '</th>').join('') +
    '</tr></thead><tbody>' + rows.map(r => {
      const rm = room(r.roomId);
      return '<tr>' +
        '<td style="border:1px solid #999;padding:7px">' + esc(rm ? rm.name : '—') + '</td>' +
        '<td style="border:1px solid #999;padding:7px">' + (rm ? rm.capacity : '—') + '</td>' +
        '<td style="border:1px solid #999;padding:7px">' + esc(teacherName(r.supervisorId)) + '</td>' +
        '<td style="border:1px solid #999;padding:7px">' + esc(((r.invigilatorIds || [])[0] ? teacherName(r.invigilatorIds[0]) : '—')) + '</td></tr>';
    }).join('') + '</tbody></table>' +
    '<p style="margin-top:22px;font-size:12px;color:#444">توقيع الإدارة: ____________________</p></div>';
  document.body.appendChild(div);
  window.print();
  setTimeout(() => div.remove(), 800);
}

/* ---------------- الإعدادات ---------------- */
function viewSettings() {
  const c = S.centre;
  let html = '<div class="page-head"><div><div class="page-title">الإعدادات</div>' +
    '<div class="page-sub">اسم السنتر · المدرسين · النسخ الاحتياطي</div></div></div>';

  html += '<div class="section" style="margin-top:0"><div class="section-head"><div class="section-title">بيانات السنتر</div></div>' +
    '<div class="card"><div class="field"><label>اسم السنتر</label><input id="f-centre-name" value="' + esc(c.name) + '" placeholder="مثال: سنتر الأمل"></div>' +
    '<div class="field" style="margin-bottom:0"><label>تليفون السنتر</label><input id="f-centre-phone" inputmode="tel" value="' + esc(c.phone) + '"></div>' +
    '<button class="btn block mt12" data-act="save-centre">حفظ</button></div></div>';

  html += '<div class="section"><div class="section-head"><div class="section-title">المدرسين</div>' +
    '<button class="linkbtn" data-act="new-teacher">+ إضافة مدرس</button></div>';
  if (!S.teachers.length) {
    html += '<div class="empty" style="padding:18px"><div class="empty-ico">' + icon('users') + '</div>' +
      '<h3>مفيش مدرسين</h3><p>ضيف المدرسين علشان تربطهم بالمجموعات والمراقبة.</p>' +
      '<button class="btn" data-act="new-teacher">' + icon('plus') + 'ضيف مدرس</button></div>';
  } else {
    html += '<div class="tlist">' + S.teachers.map(t =>
      '<div class="trow" data-act="edit-teacher" data-id="' + t.id + '" style="cursor:pointer">' +
      '<div class="t-name">' + esc(t.name) + '<div class="t-sub">' + esc(t.subject || 'مدرس') +
      (dutyCount(t.id) ? ' · ' + dutyCount(t.id) + ' مراقبة' : '') + '</div></div>' + icon('chev', 'chev') + '</div>').join('') + '</div>';
  }
  html += '</div>';

  html += '<div class="section"><div class="section-head"><div class="section-title">البيانات</div></div>' +
    '<div class="tlist menu-list">' +
    '<div class="trow" data-act="export" style="cursor:pointer">' + icon('download') +
    '<div class="t-name">نسخة احتياطية<div class="t-sub">تنزيل كل البيانات ملف على الجهاز</div></div></div>' +
    '<div class="trow" data-act="import" style="cursor:pointer">' + icon('upload') +
    '<div class="t-name">استرجاع نسخة<div class="t-sub">تحميل ملف نسخة احتياطية</div></div></div>' +
    (S.demo
      ? '<div class="trow" data-act="clear-demo" style="cursor:pointer">' + icon('trash') +
        '<div class="t-name">امسح البيانات التجريبية<div class="t-sub">يرجّع السيستم فاضي لبياناتك الحقيقية</div></div></div>'
      : '<div class="trow" data-act="demo" style="cursor:pointer">' + icon('sparkle') +
        '<div class="t-name">بيانات تجريبية<div class="t-sub">للعرض بس، تتبدل ببياناتك في أي وقت</div></div></div>') +
    '</div>';
  if (S.demo) html += '<div class="alert warn mt8">' + icon('alert') + '<span>البيانات اللي على السيستم دلوقتي تجريبية للعرض، مش بيانات سنترك.</span></div>';
  html += '<div class="section-head mt16"><div class="section-title">منطقة الخطر</div></div>' +
    '<button class="btn danger block" data-act="clear-all">' + icon('trash') + 'امسح كل البيانات</button>' +
    '<div class="hint center mt8">البيانات محفوظة على الجهاز ده بس. اعمل نسخة احتياطية كل فترة.</div></div>';

  html += '<div class="section"><div class="section-head"><div class="section-title">تثبيت على الموبايل</div></div>' +
    '<div class="card"><div style="font-size:13px;line-height:1.7">' +
    'على أندرويد (كروم): من قائمة المتصفح ⋮ اختار «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».<br>' +
    'على آيفون (سفاري): زرار المشاركة ثم «إضافة إلى الشاشة الرئيسية».<br>' +
    'بعدها هيفتح زي التطبيق، ويشتغل حتى لو النت فصل.</div></div></div>';

  html += '<div class="hint center" style="margin-top:22px">إدارة السنتر · الإصدار 1.0</div>';
  view.innerHTML = html;
}

function teacherForm(t) {
  const isNew = !t;
  t = t || { id: '', name: '', subject: '', phone: '' };
  return '<div class="field"><label>اسم المدرس</label><input id="f-name" value="' + esc(t.name) + '" placeholder="أ. محمد عبد الله"></div>' +
    '<div class="field"><label>المادة</label><input id="f-subject" value="' + esc(t.subject) + '" placeholder="رياضيات"></div>' +
    '<div class="field"><label>الموبايل</label><input id="f-phone" inputmode="tel" value="' + esc(t.phone) + '"></div>' +
    '<div class="form-actions"><button class="btn" data-act="save-teacher" data-id="' + t.id + '">' + (isNew ? 'إضافة' : 'حفظ') + '</button>' +
    (isNew ? '' : '<button class="btn danger" data-act="del-teacher" data-id="' + t.id + '">حذف</button>') + '</div>';
}

function openTeacherForm(id) {
  const t = id ? teacher(id) : null;
  openSheet(t ? 'تعديل مدرس' : 'مدرس جديد', teacherForm(t));
}

function saveTeacher(id) {
  const val = k => { const el = document.getElementById('f-' + k); return el ? el.value.trim() : ''; };
  const data = { name: val('name'), subject: val('subject'), phone: val('phone') };
  if (!data.name) return toast('اكتب اسم المدرس');
  if (id) Object.assign(teacher(id), data);
  else S.teachers.push(Object.assign({ id: uid('t') }, data));
  saveState();
  closeSheet();
  route();
  toast('تم الحفظ');
}

function roomForm(r) {
  const isNew = !r;
  r = r || { id: '', name: '', capacity: '', note: '' };
  return '<div class="field"><label>اسم القاعة</label><input id="f-name" value="' + esc(r.name) + '" placeholder="قاعة 1"></div>' +
    '<div class="field"><label>السعة (عدد الطلاب)</label><input id="f-capacity" type="number" inputmode="numeric" min="0" value="' + (r.capacity || '') + '" placeholder="30"></div>' +
    '<div class="field"><label>ملاحظة (اختياري)</label><input id="f-note" value="' + esc(r.note) + '" placeholder="الدور الأول"></div>' +
    '<div class="form-actions"><button class="btn" data-act="save-room" data-id="' + r.id + '">' + (isNew ? 'إضافة القاعة' : 'حفظ') + '</button>' +
    (isNew ? '' : '<button class="btn danger" data-act="del-room" data-id="' + r.id + '">حذف</button>') + '</div>';
}

function openRoomForm(id) {
  const r = id ? room(id) : null;
  openSheet(r ? 'تعديل قاعة' : 'قاعة جديدة', roomForm(r));
}

function saveRoom(id) {
  const val = k => { const el = document.getElementById('f-' + k); return el ? el.value.trim() : ''; };
  const data = { name: val('name'), capacity: Number(val('capacity')) || 0, note: val('note') };
  if (!data.name) return toast('اكتب اسم القاعة');
  if (!data.capacity) return toast('اكتب سعة القاعة');
  if (id) Object.assign(room(id), data);
  else S.rooms.push(Object.assign({ id: uid('r') }, data));
  saveState();
  closeSheet();
  route();
  toast('تم الحفظ');
}

/* ---------------- النسخ الاحتياطي ---------------- */
function exportData() {
  const blob = new Blob([JSON.stringify(S, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'markaz-backup-' + todayISO() + '.json';
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  toast('تم تنزيل النسخة');
}

function importData() {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = 'application/json,.json';
  input.addEventListener('change', () => {
    const f = input.files && input.files[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result));
        if (!data || typeof data !== 'object' || !Array.isArray(data.groups)) throw new Error('ملف غير صالح');
        S = Object.assign(blankState(), data);
        saveState();
        route();
        toast('تم استرجاع البيانات');
      } catch (err) {
        toast('الملف مش نسخة صالحة');
      }
    };
    reader.readAsText(f);
  });
  input.click();
}

/* ---------------- الأحداث ---------------- */
document.addEventListener('click', ev => {
  const el = ev.target.closest('[data-act]');
  if (!el) return;
  const act = el.dataset.act;
  const id = el.dataset.id || '';
  const groupId = el.dataset.group || '';
  const date = el.dataset.date || '';

  switch (act) {
    case 'pick-day':
      currentDay = Number(el.dataset.day);
      viewSchedule(); renderTabs('#/schedule');
      break;

    case 'new-group': openGroupForm(); break;
    case 'edit-group': openGroupForm(id); break;
    case 'save-group': saveGroup(id); break;
    case 'del-group':
      if (confirm('تحذف المجموعة دي؟')) {
        S.groups = S.groups.filter(g => g.id !== id);
        S.students.forEach(s => { s.groupIds = (s.groupIds || []).filter(g => g !== id); });
        saveState(); closeSheet(); route(); toast('تم الحذف');
      }
      break;

    case 'new-room': openRoomForm(); break;
    case 'edit-room': openRoomForm(id); break;
    case 'save-room': saveRoom(id); break;
    case 'del-room':
      if (confirm('تحذف القاعة دي؟ المجموعات اللي فيها هتفضل من غير قاعة.')) {
        S.rooms = S.rooms.filter(r => r.id !== id);
        S.groups.forEach(g => { if (g.roomId === id) g.roomId = ''; });
        saveState(); location.hash = '#/rooms'; route(); toast('تم الحذف');
      }
      break;
    case 'room-detail': location.hash = '#/rooms/' + id; break;

    case 'new-student': openStudentForm(); break;
    case 'edit-student': openStudentForm(id); break;
    case 'save-student': saveStudent(id); break;
    case 'del-student':
      if (confirm('تحذف الطالب؟')) {
        S.students = S.students.filter(s => s.id !== id);
        saveState(); closeSheet(); route(); toast('تم الحذف');
      }
      break;

    case 'open-att': location.hash = '#/attendance/' + groupId + '/' + date; break;
    case 'pick-date':
      openSheet('اختار يوم التحضير', '<div class="field"><label>اليوم</label>' +
        '<input id="f-date" type="date" value="' + date + '"></div>' +
        '<button class="btn block" data-act="goto-att" data-group="' + groupId + '">فتح</button>');
      break;
    case 'goto-att': {
      const d = document.getElementById('f-date');
      const v = d ? d.value : todayISO();
      closeSheet();
      location.hash = '#/attendance/' + groupId + '/' + v;
      break;
    }
    case 'mark': {
      const map = Object.assign({}, attendanceOf(groupId, date) || {});
      const st = el.dataset.student;
      const state = el.dataset.state;
      if (map[st] === state) delete map[st]; else map[st] = state;
      setAttendance(groupId, date, map);
      viewAttendance(groupId, date); renderTabs('#/attendance');
      break;
    }
    case 'all-present': {
      const map = {};
      studentsOf(groupId).forEach(s => { map[s.id] = 'present'; });
      setAttendance(groupId, date, map);
      viewAttendance(groupId, date);
      toast('اتسجل الكل حاضر');
      break;
    }
    case 'clear-att':
      if (confirm('تمسح تحضير اليوم ده؟')) {
        delete S.attendance[attendanceKey(groupId, date)];
        saveState();
        viewAttendance(groupId, date);
        toast('اتمسح');
      }
      break;

    case 'new-exam': openExamForm(); break;
    case 'edit-exam': openExamForm(id); break;
    case 'save-exam': saveExam(id); break;
    case 'del-exam':
      if (confirm('تحذف الامتحان وتوزيع المراقبة بتاعه؟')) {
        S.exams = S.exams.filter(e => e.id !== id);
        S.duty = S.duty.filter(d => d.examId !== id);
        saveState(); location.hash = '#/duty'; route(); toast('تم الحذف');
      }
      break;
    case 'add-duty': {
      const eid = el.dataset.exam;
      const taken = dutyForExam(eid).map(d => d.roomId);
      const free = S.rooms.filter(r => taken.indexOf(r.id) === -1);
      openSheet('إضافة قاعة للامتحان', free.length
        ? '<div class="tlist menu-list">' + free.map(r =>
            '<div class="trow" data-act="pick-duty-room" data-exam="' + eid + '" data-room="' + r.id + '" style="cursor:pointer">' +
            icon('door') + '<div class="t-name">' + esc(r.name) + '<div class="t-sub">سعة ' + (r.capacity || 0) + '</div></div>' +
            icon('plus', 'chev') + '</div>').join('') + '</div>'
        : '<div class="empty" style="border:0"><h3>كل القاعات مضافة</h3><p>أو مفيش قاعات لسه. ضيف قاعات الأول.</p></div>');
      break;
    }
    case 'pick-duty-room':
      S.duty.push({ id: uid('d'), examId: el.dataset.exam, roomId: el.dataset.room, supervisorId: '', invigilatorIds: [] });
      saveState(); closeSheet(); route();
      break;
    case 'del-duty':
      S.duty = S.duty.filter(d => d.id !== id);
      saveState(); route();
      break;
    case 'auto-duty': {
      const res = autoAssignDuty(el.dataset.exam);
      route();
      toast(res.added ? 'اتوزع ' + res.added + ' مراقب' : 'مفيش مدرسين فاضيين للتوزيع');
      break;
    }
    case 'print-duty': printDuty(el.dataset.exam); break;

    case 'new-teacher': openTeacherForm(); break;
    case 'edit-teacher': openTeacherForm(id); break;
    case 'save-teacher': saveTeacher(id); break;
    case 'del-teacher':
      if (confirm('تحذف المدرس؟')) {
        S.teachers = S.teachers.filter(t => t.id !== id);
        S.groups.forEach(g => { if (g.teacherId === id) g.teacherId = ''; });
        S.duty.forEach(d => {
          if (d.supervisorId === id) d.supervisorId = '';
          d.invigilatorIds = (d.invigilatorIds || []).filter(x => x !== id);
        });
        saveState(); closeSheet(); route(); toast('تم الحذف');
      }
      break;

    case 'save-centre': {
      const n = document.getElementById('f-centre-name');
      const p = document.getElementById('f-centre-phone');
      S.centre.name = n ? n.value.trim() : '';
      S.centre.phone = p ? p.value.trim() : '';
      saveState();
      brandName.textContent = S.centre.name || 'إدارة السنتر';
      toast('تم الحفظ');
      break;
    }
    case 'export': exportData(); break;
    case 'import': importData(); break;
    case 'demo':
      if (S.rooms.length || S.groups.length || S.students.length) {
        if (!confirm('البيانات التجريبية هتستبدل اللي على السيستم دلوقتي. نكمل؟')) break;
      }
      S = demoState();
      saveState(); closeSheet(); location.hash = '#/'; route();
      toast('اتحمّلت بيانات تجريبية');
      break;
    case 'clear-demo':
      if (confirm('نمسح البيانات التجريبية ونرجّع السيستم فاضي؟')) {
        S = blankState();
        saveState(); route(); toast('السيستم فاضي دلوقتي');
      }
      break;
    case 'clear-all':
      if (confirm('ده هيمسح كل حاجة على الجهاز: القاعات والمدرسين والمجموعات والطلاب والحضور والامتحانات. متأكد؟')) {
        if (confirm('آخر تأكيد: امسح كل البيانات؟')) {
          S = blankState();
          saveState(); route(); toast('اتمسح كله');
        }
      }
      break;
  }
});

document.addEventListener('change', ev => {
  const el = ev.target.closest('[data-act="set-duty"]');
  if (!el) return;
  const d = S.duty.find(x => x.id === el.dataset.id);
  if (!d) return;
  const val = el.value;
  if (el.dataset.role === 'supervisor') {
    const dup = S.duty.some(x => x.examId === d.examId && x.id !== d.id && x.supervisorId === val && val);
    if (dup) toast('المدرس ده متسجل في قاعة تانية في نفس الامتحان');
    d.supervisorId = val;
  } else {
    d.invigilatorIds = val ? [val] : [];
  }
  saveState();
  route();
});

/* ---------------- بدء التشغيل ---------------- */
route();

if ('serviceWorker' in navigator && location.protocol === 'https:') {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  });
}
