/* ============================================================
   إدارة السنتر — البيانات والمنطق
   التخزين محلي على الجهاز (localStorage). مفيش سيرفر.
   ============================================================ */

const STORE_KEY = 'markaz.v1';

const DAYS = [
  { i: 6, n: 'السبت' },
  { i: 0, n: 'الأحد' },
  { i: 1, n: 'الاثنين' },
  { i: 2, n: 'الثلاثاء' },
  { i: 3, n: 'الأربعاء' },
  { i: 4, n: 'الخميس' },
  { i: 5, n: 'الجمعة' }
];

const MONTHS = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];

function blankState() {
  return {
    v: 1,
    centre: { name: '', phone: '' },
    rooms: [],
    teachers: [],
    groups: [],
    students: [],
    attendance: {},
    exams: [],
    duty: [],
    demo: false
  };
}

let S = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return blankState();
    const parsed = JSON.parse(raw);
    const base = blankState();
    return Object.assign(base, parsed, { centre: Object.assign(base.centre, parsed.centre || {}) });
  } catch (e) {
    console.warn('تعذر قراءة البيانات المحفوظة', e);
    return blankState();
  }
}

function saveState() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(S));
  } catch (e) {
    console.warn('تعذر الحفظ', e);
  }
}

function uid(p) {
  return (p || 'id') + '-' + Math.random().toString(36).slice(2, 8) + Date.now().toString(36).slice(-3);
}

/* ---------------- وقت وتواريخ ---------------- */
function mins(t) {
  if (!t) return 0;
  const [h, m] = String(t).split(':').map(Number);
  return (h || 0) * 60 + (m || 0);
}

function fmtTime(t) {
  if (!t) return '—';
  let [h, m] = String(t).split(':').map(Number);
  const suf = h < 12 ? 'ص' : 'م';
  let hh = h % 12;
  if (hh === 0) hh = 12;
  return hh + ':' + String(m || 0).padStart(2, '0') + ' ' + suf;
}

function fmtRange(a, b) {
  return fmtTime(a) + ' — ' + fmtTime(b);
}

function timeBadge(t) {
  const parts = fmtTime(t).split(' ');
  return parts[0] + '<span>' + (parts[1] || '') + '</span>';
}

function isoDate(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return y + '-' + m + '-' + day;
}

function todayISO() { return isoDate(new Date()); }

function fromISO(iso) {
  const [y, m, d] = String(iso).split('-').map(Number);
  return new Date(y, m - 1, d);
}

function dayIndex(iso) { return fromISO(iso).getDay(); }

function dayName(iso) {
  const idx = dayIndex(iso);
  const found = DAYS.find(d => d.i === idx);
  return found ? found.n : '';
}

function fmtDate(iso) {
  const d = fromISO(iso);
  return dayName(iso) + '، ' + d.getDate() + ' ' + MONTHS[d.getMonth()];
}

function addDays(iso, n) {
  const d = fromISO(iso);
  d.setDate(d.getDate() + n);
  return isoDate(d);
}

/* ---------------- استعلامات أساسية ---------------- */
function room(id) { return S.rooms.find(r => r.id === id) || null; }
function teacher(id) { return S.teachers.find(t => t.id === id) || null; }
function group(id) { return S.groups.find(g => g.id === id) || null; }
function exam(id) { return S.exams.find(e => e.id === id) || null; }

function teacherName(id) {
  const t = teacher(id);
  return t ? t.name : 'بدون مدرس';
}

function roomName(id) {
  const r = room(id);
  return r ? r.name : 'بدون قاعة';
}

function groupLabel(g) {
  if (!g) return '';
  const bits = [g.grade, g.subject].filter(Boolean);
  return g.name || bits.join(' - ') || 'مجموعة';
}

function enrolled(groupId) {
  return S.students.filter(st => (st.groupIds || []).indexOf(groupId) !== -1).length;
}

function studentsOf(groupId) {
  return S.students
    .filter(st => (st.groupIds || []).indexOf(groupId) !== -1)
    .sort((a, b) => a.name.localeCompare(b.name, 'ar'));
}

function capacityOf(g) {
  if (g && g.capacity) return Number(g.capacity);
  const r = room(g && g.roomId);
  return r ? Number(r.capacity) : 0;
}

/* الحصص: كل مجموعة بتتكرر أسبوعياً على يوم واحد */
function sessionsForDay(dayIdx) {
  return S.groups
    .filter(g => Number(g.day) === Number(dayIdx))
    .map(g => ({
      key: g.id + '|' + dayIdx,
      group: g,
      room: room(g.roomId),
      teacher: teacher(g.teacherId),
      start: g.start,
      end: g.end,
      count: enrolled(g.id),
      capacity: capacityOf(g)
    }))
    .sort((a, b) => mins(a.start) - mins(b.start));
}

function sessionsForDate(iso) {
  return sessionsForDay(dayIndex(iso)).map(s => Object.assign({}, s, { key: s.group.id + '|' + iso, date: iso }));
}

function overlap(a1, a2, b1, b2) {
  return mins(a1) < mins(b2) && mins(b1) < mins(a2);
}

/* تعارض القاعات والمدرسين في يوم معيّن */
function clashesForDay(dayIdx) {
  const list = sessionsForDay(dayIdx);
  const out = { room: [], teacher: [] };
  for (let i = 0; i < list.length; i++) {
    for (let j = i + 1; j < list.length; j++) {
      const a = list[i], b = list[j];
      if (!overlap(a.start, a.end, b.start, b.end)) continue;
      if (a.group.roomId && a.group.roomId === b.group.roomId) {
        out.room.push({ day: dayIdx, a, b });
      }
      if (a.group.teacherId && a.group.teacherId === b.group.teacherId) {
        out.teacher.push({ day: dayIdx, a, b });
      }
    }
  }
  return out;
}

function allClashes() {
  let room = [], teach = [];
  DAYS.forEach(d => {
    const c = clashesForDay(d.i);
    room = room.concat(c.room);
    teach = teach.concat(c.teacher);
  });
  return { room, teacher: teach };
}

function capacityIssues() {
  return S.groups
    .map(g => {
      const cap = capacityOf(g);
      const n = enrolled(g.id);
      return { group: g, cap, n, over: cap > 0 ? n - cap : 0 };
    })
    .filter(x => x.cap > 0 && x.n > x.cap)
    .sort((a, b) => b.over - a.over);
}

function groupsNearFull() {
  return S.groups
    .map(g => {
      const cap = capacityOf(g);
      const n = enrolled(g.id);
      return { group: g, cap, n, pct: cap ? n / cap : 0 };
    })
    .filter(x => x.cap > 0 && x.n <= x.cap && x.pct >= 0.9);
}

/* ---------------- الحضور ---------------- */
function attendanceKey(groupId, iso) { return groupId + '|' + iso; }

function attendanceOf(groupId, iso) {
  return S.attendance[attendanceKey(groupId, iso)] || null;
}

function setAttendance(groupId, iso, map) {
  S.attendance[attendanceKey(groupId, iso)] = map;
  saveState();
}

const ATT_SHORT = { present: 'ح', late: 'ت', absent: 'غ', excused: 'ع' };
const ATT_LABEL = { present: 'حاضر', late: 'متأخر', absent: 'غايب', excused: 'بعذر' };

function groupAttendanceRate(groupId) {
  const students = studentsOf(groupId).map(s => s.id);
  if (!students.length) return null;
  let present = 0, total = 0;
  Object.keys(S.attendance).forEach(k => {
    if (k.split('|')[0] !== groupId) return;
    const map = S.attendance[k] || {};
    students.forEach(id => {
      if (!map[id]) return;
      total++;
      if (map[id] === 'present' || map[id] === 'late') present++;
    });
  });
  if (!total) return null;
  return Math.round((present / total) * 100);
}

/* ---------------- المراقبة ---------------- */
function dutyForExam(examId) {
  return S.duty.filter(d => d.examId === examId);
}

function dutyConflicts(examId) {
  const rows = dutyForExam(examId);
  const seen = {};
  const out = [];
  rows.forEach(d => {
    const ids = [d.supervisorId].concat(d.invigilatorIds || []).filter(Boolean);
    ids.forEach(id => {
      if (!seen[id]) seen[id] = [];
      seen[id].push(d);
    });
  });
  Object.keys(seen).forEach(id => {
    if (seen[id].length > 1) out.push({ teacherId: id, rooms: seen[id] });
  });
  return out;
}

function examsWithoutDuty() {
  return S.exams.filter(e => dutyForExam(e.id).length === 0);
}

function teacherBusyAt(teacherId, dayIdx, start, end) {
  return S.groups.some(g =>
    g.teacherId === teacherId && Number(g.day) === Number(dayIdx) &&
    overlap(g.start, g.end, start, end)
  );
}

/* توزيع تلقائي: مراقب أول لكل قاعة + مراقب لو فيه مدرس فاضي */
function autoAssignDuty(examId) {
  const e = exam(examId);
  if (!e) return { added: 0, missing: 0 };
  const rows = dutyForExam(examId);
  const used = new Set();
  rows.forEach(d => {
    if (d.supervisorId) used.add(d.supervisorId);
    (d.invigilatorIds || []).forEach(id => used.add(id));
  });

  const dIdx = dayIndex(e.date);
  const pool = S.teachers
    .filter(t => !used.has(t.id) && !teacherBusyAt(t.id, dIdx, e.start, e.end))
    .sort((a, b) => dutyCount(a.id) - dutyCount(b.id));

  let added = 0, missing = 0;
  rows.forEach(d => {
    if (!d.supervisorId && pool.length) {
      d.supervisorId = pool.shift().id;
      used.add(d.supervisorId);
      added++;
    } else if (!d.supervisorId) {
      missing++;
    }
    if (!(d.invigilatorIds || []).length && pool.length) {
      d.invigilatorIds = [pool.shift().id];
      used.add(d.invigilatorIds[0]);
      added++;
    }
  });
  saveState();
  return { added, missing };
}

function dutyCount(teacherId) {
  let n = 0;
  S.duty.forEach(d => {
    if (d.supervisorId === teacherId) n++;
    if ((d.invigilatorIds || []).indexOf(teacherId) !== -1) n++;
  });
  return n;
}

/* ---------------- إحصائيات ---------------- */
function statsForDate(iso) {
  const list = sessionsForDate(iso);
  const students = list.reduce((sum, s) => sum + s.count, 0);
  let cap = 0, used = 0;
  list.forEach(s => {
    if (s.room) { cap += Number(s.room.capacity) || 0; used += s.count; }
  });
  return {
    sessions: list.length,
    students,
    occupancy: cap ? Math.round((used / cap) * 100) : 0,
    roomsUsed: new Set(list.filter(s => s.room).map(s => s.room.id)).size
  };
}

function roomWeekly(roomId) {
  return S.groups.filter(g => g.roomId === roomId);
}

function roomUtilisation(roomId) {
  const r = room(roomId);
  if (!r || !Number(r.capacity)) return 0;
  const gs = roomWeekly(roomId);
  if (!gs.length) return 0;
  const total = gs.reduce((s, g) => s + enrolled(g.id), 0);
  return Math.round((total / (gs.length * Number(r.capacity))) * 100);
}

function allIssues() {
  const c = allClashes();
  const issues = [];
  c.room.forEach(x => issues.push({
    kind: 'room-clash',
    level: 'bad',
    text: 'تعارض قاعة: ' + roomName(x.a.group.roomId) + ' محجوزة مرتين ' + DAYS.find(d => d.i === x.day).n + ' ' + fmtRange(x.a.start, x.a.end),
    go: '#/rooms'
  }));
  c.teacher.forEach(x => issues.push({
    kind: 'teacher-clash',
    level: 'bad',
    text: 'تعارض مدرس: ' + teacherName(x.a.group.teacherId) + ' عنده مجموعتين في نفس الوقت ' + DAYS.find(d => d.i === x.day).n,
    go: '#/schedule'
  }));
  capacityIssues().forEach(x => issues.push({
    kind: 'capacity',
    level: 'warn',
    text: groupLabel(x.group) + ': ' + x.n + ' طالب في قاعة سعتها ' + x.cap + ' (زيادة ' + x.over + ')',
    go: '#/numbers'
  }));
  examsWithoutDuty().forEach(e => issues.push({
    kind: 'duty',
    level: 'warn',
    text: 'امتحان «' + e.title + '» مش عليه مراقبة',
    go: '#/duty/' + e.id
  }));
  return issues;
}

/* ---------------- بيانات تجريبية ---------------- */
function demoState() {
  const s = blankState();
  s.demo = true;
  s.centre = { name: 'سنتر تجريبي', phone: '' };
  s.rooms = [
    { id: 'r1', name: 'قاعة 1', capacity: 30, note: 'الدور الأول' },
    { id: 'r2', name: 'قاعة 2', capacity: 24, note: 'الدور الأول' },
    { id: 'r3', name: 'قاعة 3', capacity: 40, note: 'الدور التاني' },
    { id: 'r4', name: 'القاعة الكبيرة', capacity: 60, note: 'للأعداد الكبيرة' },
    { id: 'r5', name: 'قاعة صغيرة', capacity: 15, note: 'مجموعات فردية' }
  ];
  s.teachers = [
    { id: 't1', name: 'أ. أحمد سامي', subject: 'رياضيات', phone: '' },
    { id: 't2', name: 'أ. منى فتحي', subject: 'فيزياء', phone: '' },
    { id: 't3', name: 'أ. كريم عبد الله', subject: 'كيمياء', phone: '' },
    { id: 't4', name: 'أ. هالة محمود', subject: 'أحياء', phone: '' },
    { id: 't5', name: 'أ. طارق حسن', subject: 'لغة إنجليزية', phone: '' }
  ];
  s.groups = [
    { id: 'g1', name: 'ثالثة ثانوي — رياضيات', grade: 'ثالثة ثانوي', subject: 'رياضيات', teacherId: 't1', roomId: 'r4', day: 6, start: '10:00', end: '12:00' },
    { id: 'g2', name: 'ثانية ثانوي — فيزياء', grade: 'ثانية ثانوي', subject: 'فيزياء', teacherId: 't2', roomId: 'r3', day: 6, start: '12:30', end: '14:30' },
    { id: 'g3', name: 'أولى ثانوي — كيمياء', grade: 'أولى ثانوي', subject: 'كيمياء', teacherId: 't3', roomId: 'r1', day: 6, start: '16:00', end: '18:00' },
    { id: 'g4', name: 'ثالثة إعدادي — علوم', grade: 'ثالثة إعدادي', subject: 'علوم', teacherId: 't4', roomId: 'r2', day: 0, start: '16:00', end: '17:30' },
    { id: 'g5', name: 'ثانية ثانوي — أحياء', grade: 'ثانية ثانوي', subject: 'أحياء', teacherId: 't4', roomId: 'r3', day: 0, start: '18:00', end: '20:00' },
    { id: 'g6', name: 'ثالثة ثانوي — إنجليزي', grade: 'ثالثة ثانوي', subject: 'لغة إنجليزية', teacherId: 't5', roomId: 'r1', day: 1, start: '17:00', end: '19:00' },
    { id: 'g7', name: 'أولى ثانوي — رياضيات', grade: 'أولى ثانوي', subject: 'رياضيات', teacherId: 't1', roomId: 'r2', day: 2, start: '16:00', end: '18:00' },
    { id: 'g8', name: 'ثانية إعدادي — علوم', grade: 'ثانية إعدادي', subject: 'علوم', teacherId: 't4', roomId: 'r5', day: 3, start: '15:00', end: '16:30' },
    { id: 'g9', name: 'ثالثة ثانوي — رياضيات (ب)', grade: 'ثالثة ثانوي', subject: 'رياضيات', teacherId: 't1', roomId: 'r2', day: 4, start: '18:00', end: '20:00' }
  ];
  const first = ['محمد','يوسف','عمر','أحمد','مصطفى','زياد','حسام','كريم','مريم','نور','سلمى','هبة',
    'فاطمة','جنى','ملك','رنا','آية','شهد','عبد الرحمن','طه','بسملة','رقية','مازن','ليلى'];
  const family = ['إبراهيم','خالد','شريف','عادل','ناصر','وليد','سعيد','فؤاد','عمرو','أشرف','رمضان','أنور'];
  const names = [];
  for (let i = 0; i < 120; i++) {
    names.push(first[i % first.length] + ' ' + family[Math.floor(i / first.length) % family.length]);
  }
  s.students = names.map((n, i) => ({
    id: 's' + (i + 1),
    name: n,
    grade: '',
    phone: '',
    guardianPhone: '',
    groupIds: []
  }));
  const spread = [['g1', 26], ['g2', 21], ['g3', 12], ['g4', 17], ['g5', 24], ['g6', 14], ['g7', 9], ['g8', 17], ['g9', 22]];
  let cursor = 0;
  spread.forEach(([gid, count]) => {
    for (let k = 0; k < count; k++) {
      const st = s.students[cursor % s.students.length];
      if (st.groupIds.indexOf(gid) === -1) st.groupIds.push(gid);
      cursor++;
    }
  });
  s.exams = [
    { id: 'e1', title: 'امتحان الشهر — ثالثة ثانوي', date: addDays(todayISO(), 2), start: '10:00', end: '12:00', note: 'رياضيات' },
    { id: 'e2', title: 'امتحان نصف الترم — ثانية ثانوي', date: addDays(todayISO(), 4), start: '14:00', end: '16:00', note: 'فيزياء' }
  ];
  s.duty = [
    { id: 'd1', examId: 'e1', roomId: 'r4', supervisorId: 't5', invigilatorIds: ['t2'] },
    { id: 'd2', examId: 'e1', roomId: 'r3', supervisorId: 't3', invigilatorIds: [] },
    { id: 'd3', examId: 'e1', roomId: 'r1', supervisorId: '', invigilatorIds: [] }
  ];
  return s;
}
