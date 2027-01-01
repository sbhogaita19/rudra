'use strict';

/* Rudra. The Rudra Transformation, in his pocket.
   Local to the phone. No account, no server. */

const KASRAT = 'https://kasrat-ashen.vercel.app/#/';
const KEY = 'rudra.v1';
const DAYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
const DAYNAME = { sun: 'Sunday', mon: 'Monday', tue: 'Tuesday', wed: 'Wednesday', thu: 'Thursday', fri: 'Friday', sat: 'Saturday' };
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/* ---------- the plan, from the note "The Rudra Transformation" ---------- */

const PLAN = {
  mon: {
    title: 'Push + Pull-Ups',
    focus: 'Chest, shoulders, triceps, lats',
    items: [
      { id: 'bench', name: 'Barbell bench press', sets: 3, lo: 6, hi: 8, rest: 90, inc: 2.5, kasrat: 'barbell-bench-press',
        how: 'Lie with your eyes under the bar and your feet flat. Pull your shoulder blades back and down, then unrack. Lower the bar to the middle of your chest with your elbows about 45 degrees from your sides, then press until your arms are straight.',
        miss: 'Do not bounce the bar off your chest or lift your hips.' },
      { id: 'pullup', name: 'Pull-ups or lat pulldowns', sets: 3, lo: 6, hi: 10, rest: 90, inc: 2.5, note: 'superset with the bench',
        kasrat: 'pull-up', kasratAlt: { label: 'Lat pulldown', id: 'lat-pulldown' },
        how: 'Pull-up: hang with your palms facing away and your hands wider than your shoulders. Pull your shoulder blades down first, then drive your elbows to your ribs until your chin clears the bar, and lower all the way. Pulldown: thighs under the pad, lean back slightly and pull the bar to your upper chest with your elbows pointing down.',
        miss: 'No swinging or kicking. Do not pull the bar behind your neck.' },
      { id: 'incline-db', name: 'Incline dumbbell press', sets: 3, lo: 8, hi: 10, rest: 90, inc: 2, kasrat: 'incline-dumbbell-press',
        how: 'Set the bench to about 30 to 45 degrees. Start with the dumbbells over your upper chest, lower them to the sides of your chest, then press up and slightly in.',
        miss: 'Do not set the bench so steep that it becomes a shoulder press.' },
      { id: 'db-press-shoulder', name: 'Seated dumbbell shoulder press', sets: 3, lo: 8, hi: 10, rest: 75, inc: 2, kasrat: 'seated-dumbbell-press',
        how: 'Sit with your back against the pad and the dumbbells at ear height, forearms straight up and down. Press up until your arms are straight, then lower to ear height.',
        miss: 'Keep your lower back on the pad. Do not lower the dumbbells to your chest.' },
      { id: 'cable-lateral', name: 'Cable lateral raises', sets: 3, lo: 12, hi: 15, rest: 60, inc: 1, kasrat: 'lateral-raise',
        how: 'Stand side-on to the low pulley with the handle in the far hand. Lift your arm out to the side to shoulder height with a soft elbow, then lower slowly.',
        miss: 'No swinging, no shrugging, and no lifting above shoulder height.' },
      { id: 'pushdown', name: 'Cable triceps pushdowns', sets: 3, lo: 10, hi: 12, rest: 60, inc: 1, kasrat: 'triceps-pushdown',
        how: 'Stand close to the cable with your elbows tucked at your sides. Push the bar down until your arms are straight, then let it rise to just above level.',
        miss: 'Keep the elbows still. Do not lean your body weight onto the bar.' }
    ]
  },
  tue: {
    title: 'Pull + Core',
    focus: 'Back, biceps, rear delts, abs',
    items: [
      { id: 'row-bb', name: 'Barbell bent-over rows', sets: 3, lo: 6, hi: 8, rest: 90, inc: 2.5, kasrat: 'barbell-row',
        how: 'Hold the bar, push your hips back and lean forward with a flat back, letting the bar hang under your shoulders. Pull it to your belly button and squeeze your shoulder blades, then lower with control.',
        miss: 'Do not stand up as you pull, round your back or yank the weight.' },
      { id: 'pulldown', name: 'Cable lat pulldowns', sets: 3, lo: 8, hi: 10, rest: 90, inc: 2, kasrat: 'lat-pulldown',
        how: 'Sit with your thighs snug under the pad and grip the bar wider than your shoulders. Lean back slightly, lift your chest and pull the bar to your upper chest with your elbows pointing down, then let it rise slowly.',
        miss: 'Do not rock your whole body to move the weight.' },
      { id: 'row-1arm', name: 'Single-arm dumbbell row', sets: 3, lo: 10, hi: 12, rest: 60, inc: 2, kasrat: 'one-arm-dumbbell-row',
        how: 'Put one knee and the same hand on the bench with your back flat. Let the dumbbell hang straight down, pull it to your hip with your elbow close to your side, then lower slowly.',
        miss: 'Do not twist your body to lift more.' },
      { id: 'facepull', name: 'Cable face pulls', sets: 3, lo: 12, hi: 15, rest: 60, inc: 1, kasrat: 'face-pull',
        how: 'Set the cable at face height with a rope. Step back so your arms are straight, pull toward your eyes and spread the rope apart, finishing with your hands beside your ears.',
        miss: 'Go light. Do not let your elbows drop low.' },
      { id: 'curl-db', name: 'Dumbbell bicep curls', sets: 3, lo: 10, hi: 12, rest: 60, inc: 1, kasrat: 'dumbbell-curl',
        how: 'Stand with a dumbbell in each hand, palms forward. Curl one up, squeeze at the top and lower slowly, then switch.',
        miss: 'No leaning back, and no half reps at the bottom.' },
      { id: 'crunch-cable-2', name: 'Weighted cable crunches', sets: 2, lo: 12, hi: 15, rest: 45, inc: 2.5, kasrat: 'crunch',
        how: 'Kneel facing the cable with the rope beside your head. Curl your ribs toward your hips, breathing out as you crunch, then let them back up slowly.',
        miss: 'Your hips stay still. Do not pull with your arms.' }
    ]
  },
  wed: {
    title: 'Legs',
    focus: 'Quads, hamstrings, glutes, calves',
    items: [
      { id: 'squat', name: 'Barbell back squat', sets: 3, lo: 6, hi: 8, rest: 90, inc: 2.5, kasrat: 'barbell-back-squat',
        how: 'Rest the bar on your upper back, not your neck. Feet about shoulder width, toes slightly out. Sit down between your hips with your knees following your toes, then drive up through your whole foot.',
        miss: 'Do not let the knees cave in, the heels lift or the lower back round at the bottom.' },
      { id: 'rdl', name: 'Barbell Romanian deadlift', sets: 3, lo: 8, hi: 10, rest: 90, inc: 2.5, kasrat: 'romanian-deadlift',
        how: 'Hold the bar at your thighs with a soft bend in the knees. Push your hips straight back and slide the bar down your legs until you feel a strong stretch behind your thighs, then drive your hips forward to stand.',
        miss: 'Do not turn it into a squat, and do not round your back to reach lower.' },
      { id: 'split-squat', name: 'Bulgarian split squats', sets: 3, lo: 8, hi: 10, rest: 60, inc: 2, kasrat: 'bulgarian-split-squat',
        how: 'Stand a long step in front of the bench and rest one foot behind you on it. Lower straight down until your front thigh is level, then push through your front foot to stand. Finish one leg, then switch.',
        miss: 'Do not stand too close to the bench or put your weight on the back foot.' },
      { id: 'kb-swing', name: 'Kettlebell swings (20 kg)', sets: 3, lo: 15, hi: 15, rest: 60, inc: 0, kasrat: 'kettlebell-swing',
        how: 'Stand with your feet wide and hold the kettlebell with both hands. Push your hips back and swing it between your legs, then snap your hips forward so it floats to chest height.',
        miss: 'Do not squat it up, lift with your arms or lean back at the top.' },
      { id: 'calf', name: 'Standing calf raises', sets: 3, lo: 15, hi: 20, rest: 45, inc: 2.5, kasrat: 'standing-calf-raise',
        how: 'Stand tall with your feet hip width apart. Rise onto the balls of your feet as high as you can, hold for a second, then lower slowly. A step gives more stretch.',
        miss: 'No bouncing, and do not roll onto the outside of your feet.' }
    ]
  },
  thu: { title: 'Walk + mobility', focus: 'No lifting', items: [], note: 'Walk 35 to 40 minutes and move the joints. Nothing loaded.' },
  fri: {
    title: 'Chest, Shoulders, Arms & Core',
    focus: 'V-taper and six pack',
    items: [
      { id: 'db-bench', name: 'Dumbbell bench press', sets: 3, lo: 8, hi: 10, rest: 90, inc: 2, kasrat: 'dumbbell-bench-press',
        how: 'Sit on the end of the bench with the dumbbells on your thighs, then lie back and bring them over your chest. Plant your feet, lower the dumbbells to the sides of your chest, then press up until your arms are straight.',
        miss: 'Do not let your wrists fold back. Bring the dumbbells to your thighs to finish, do not drop them.' },
      { id: 'row-cable-fri', name: 'Seated cable rows or single-arm dumbbell row', sets: 3, lo: 10, hi: 12, rest: 60, inc: 2, note: 'superset with the dumbbell bench',
        kasrat: 'seated-cable-row', kasratAlt: { label: 'Single-arm dumbbell row', id: 'one-arm-dumbbell-row' },
        how: 'Seated row: knees slightly bent, feet on the plate, back tall and arms straight. Pull the handle to your belly with your elbows brushing your sides, squeeze your shoulder blades, then return slowly.',
        miss: 'Do not lean far back to pull, and do not round your shoulders at the start of each rep.' },
      { id: 'lateral-db', name: 'Dumbbell lateral raises', sets: 3, lo: 12, hi: 15, rest: 60, inc: 1, kasrat: 'lateral-raise',
        how: 'Stand with the dumbbells at your sides and your elbows slightly bent. Lift your arms out to the sides to shoulder height, then lower slowly. The way down matters as much as the way up.',
        miss: 'No swinging, no shrugging, nothing above shoulder height.' },
      { id: 'hammer', name: 'Hammer curls', sets: 3, lo: 10, hi: 12, rest: 60, inc: 1, kasrat: 'hammer-curl',
        how: 'Hold the dumbbells with your palms facing each other, like two hammers. Curl up without turning your wrists, then lower slowly.',
        miss: 'No swinging, and keep your elbows still.' },
      { id: 'oh-ext', name: 'Overhead cable tricep extensions', sets: 3, lo: 10, hi: 12, rest: 60, inc: 1, kasrat: 'overhead-triceps-extension',
        how: 'Hold the rope overhead with your elbows pointing up and close to your head. Straighten your arms to lift, then lower behind your head.',
        miss: 'Do not let the elbows flare wide or arch your lower back.' },
      { id: 'crunch-cable-3', name: 'Weighted cable crunches', sets: 3, lo: 12, hi: 15, rest: 60, inc: 2.5, kasrat: 'crunch',
        how: 'Kneel facing the cable with the rope beside your head. Curl your ribs toward your hips, breathing out as you crunch, then let them back up slowly.',
        miss: 'Your hips stay still. Do not pull with your arms.' },
      { id: 'knee-raise', name: 'Hanging knee raises or cable woodchoppers', sets: 3, lo: 12, hi: 15, rest: 60, inc: 2,
        kasrat: 'hanging-knee-raise', kasratAlt: { label: 'Cable woodchopper', id: '' },
        how: 'Hanging knee raise: hang from the bar with straight arms, lift your knees toward your chest and curl your hips up, then lower slowly. Woodchopper: cable high at one side, pull down and across your body, turning through your ribs, and control the way back.',
        miss: 'No swinging to get the knees up.' }
    ]
  },
  sat: { title: 'Rest', focus: 'Walk and light mobility', items: [], note: '30 to 45 minute morning walk, 8,000 to 10,000 steps. Light stretching or a dead hang. No extra push-ups or sit-ups.' },
  sun: { title: 'Rest', focus: 'Walk and light mobility', items: [], note: '30 to 45 minute morning walk, 8,000 to 10,000 steps. Light stretching or a dead hang. This is also the day for your week check-in below.' }
};

const PHASES = [
  ['Now to about August 2027', 'Cut to 65 kg at about 11%. Abs should start showing.'],
  ['August 2027 to October 2030', 'Eat a bit more and build chest, arms and back slowly, staying under about 15%.'],
  ['October 2030 to February 2031', 'Final sharpen-up for the six pack and the V. India trip: February 2031.']
];

/* ---------- state ---------- */

function blank() {
  return { v: 1, start: '2027-01-04', target: 1900, protein: 130, weights: {}, logs: {}, starts: {}, cal: [] };
}
function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return blank();
    const s = JSON.parse(raw);
    return Object.assign(blank(), s);
  } catch (e) { return blank(); }
}
let S = load();
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
}

/* ---------- dates ---------- */

function iso(d) {
  const p = n => String(n).padStart(2, '0');
  return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
}
function todayISO() { return iso(new Date()); }
function parseISO(s) { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); }
function addDays(s, n) { const d = parseISO(s); d.setDate(d.getDate() + n); return iso(d); }
function dayKey(s) { return DAYS[parseISO(s).getDay()]; }
function pretty(s) { const d = parseISO(s); return DAYNAME[dayKey(s)] + ' ' + d.getDate() + ' ' + MONTHS[d.getMonth()]; }
function shortDate(s) { const d = parseISO(s); return d.getDate() + ' ' + MONTHS[d.getMonth()].slice(0, 3); }
function kg(n) { return (Math.round(n * 10) / 10).toFixed(1); }
function kcal(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }

/* ---------- logs ---------- */

function setsFor(date, exId) {
  const day = S.logs[date];
  if (!day || !day[exId]) return null;
  return day[exId];
}
function ensureSets(date, exId, n) {
  if (!S.logs[date]) S.logs[date] = {};
  if (!S.logs[date][exId]) S.logs[date][exId] = [];
  const a = S.logs[date][exId];
  while (a.length < n) a.push({ w: null, r: null });
  return a;
}
function logged(a) {
  return !!a && a.some(s => s && typeof s.r === 'number');
}

function lastEntry(exId, beforeISO) {
  const dates = Object.keys(S.logs).filter(d => d <= beforeISO && S.logs[d][exId] && logged(S.logs[d][exId])).sort();
  if (!dates.length) return null;
  const d = dates[dates.length - 1];
  return { date: d, sets: S.logs[d][exId] };
}

function weightOf(sets) {
  const w = sets.map(s => s.w).filter(v => typeof v === 'number' && v > 0);
  return w.length ? Math.max.apply(null, w) : null;
}

/* what to lift today: last weight, plus the increment when every set hit the top */
function target(ex) {
  const last = lastEntry(ex.id, todayISO());
  const start = typeof S.starts[ex.id] === 'number' ? S.starts[ex.id] : null;
  if (!last) return { w: start, ready: false, last: null, from: start ? 'your starting weight' : null };
  const w = weightOf(last.sets);
  if (w === null) return { w: start, ready: false, last, from: start ? 'your starting weight' : null };
  const reps = last.sets.map(s => (typeof s.r === 'number' ? s.r : 0));
  const hitTop = reps.length >= ex.sets && reps.slice(0, ex.sets).every(r => r >= ex.hi);
  if (ex.inc > 0 && hitTop) return { w: w + ex.inc, ready: true, last, from: 'last time' };
  return { w, ready: false, last, from: 'last time' };
}

function lastText(ex) {
  const last = lastEntry(ex.id, todayISO());
  if (!last) return null;
  const parts = last.sets.filter(s => typeof s.r === 'number').map(s => (s.w ? s.w + ' x ' + s.r : s.r + ' reps'));
  return { date: last.date, text: parts.join(', ') };
}

/* ---------- body ---------- */

function avgRange(fromISO, toISO) {
  const vals = Object.keys(S.weights).filter(d => d >= fromISO && d <= toISO && typeof S.weights[d] === 'number');
  if (!vals.length) return null;
  return vals.reduce((t, d) => t + S.weights[d], 0) / vals.length;
}

function bodyStats() {
  const t = todayISO();
  const thisWeek = avgRange(addDays(t, -6), t);
  const lastWeek = avgRange(addDays(t, -13), addDays(t, -7));
  const delta = (thisWeek !== null && lastWeek !== null) ? thisWeek - lastWeek : null;

  const deltas = [];
  for (let i = 0; i < 6; i++) {
    const a = avgRange(addDays(t, -6 - 7 * i), addDays(t, -7 * i));
    const b = avgRange(addDays(t, -13 - 7 * i), addDays(t, -7 - 7 * i));
    if (a !== null && b !== null) deltas.push(a - b); else break;
  }
  let flatWeeks = 0;
  for (const d of deltas) { if (d > -0.2) flatWeeks++; else break; }

  const startWeight = S.weights[S.start] !== undefined ? S.weights[S.start] : 77.25;
  const now = thisWeek !== null ? thisWeek : (Object.keys(S.weights).length ? S.weights[Object.keys(S.weights).sort().pop()] : null);

  return { thisWeek, lastWeek, delta, flatWeeks, deltas, startWeight, now };
}

function calorieAdvice(st) {
  if (st.delta === null) return { kind: 'none', text: 'Log your weight daily for two weeks and this will tell you when to change your plate.' };
  const d = st.delta;
  if (d <= -0.7) return { kind: 'up', text: 'Down ' + kg(Math.abs(d)) + ' kg this week, faster than 0.7. Add a roti or some rice, about 150 kcal.', target: S.target + 150 };
  if (d <= -0.2) return { kind: 'hold', text: 'Down ' + kg(Math.abs(d)) + ' kg this week. On pace. Change nothing.' };
  if (st.flatWeeks >= 2) {
    const t = Math.max(1700, S.target - 150);
    if (t === S.target) return { kind: 'floor', text: 'Flat for ' + st.flatWeeks + ' weeks and already at the 1,700 floor. Hold it and keep the walks.' };
    return { kind: 'down', text: 'Flat for ' + st.flatWeeks + ' weeks. Take off about 150 kcal, not below 1,700.', target: t };
  }
  return { kind: 'wait', text: 'Flat this week. One week is not a stall, give it two or three before you change anything.' };
}

/* ---------- the week check-in ---------- */

function bestWeight(exId, fromISO, toISO) {
  let best = null;
  Object.keys(S.logs).forEach(d => {
    if (d < fromISO || d > toISO) return;
    const a = S.logs[d][exId];
    if (!logged(a)) return;
    const w = weightOf(a);
    if (w !== null && (best === null || w > best)) best = w;
  });
  return best;
}

function weekSummary() {
  const t = todayISO();
  const from = addDays(t, -6);
  const st = bodyStats();
  const lines = [];
  lines.push('Rudra, week to ' + pretty(t).replace(/^[A-Za-z]+ /, ''));
  if (st.thisWeek !== null) {
    let l = 'Average weight ' + kg(st.thisWeek) + ' kg';
    if (st.delta !== null) l += ', ' + (st.delta < 0 ? 'down ' : 'up ') + kg(Math.abs(st.delta)) + ' kg on last week';
    lines.push(l);
  }
  lines.push('Target ' + kcal(S.target) + ' kcal, ' + S.protein + ' g protein');
  const ups = [];
  Object.keys(PLAN).forEach(k => PLAN[k].items.forEach(ex => {
    const now = bestWeight(ex.id, from, t);
    const before = bestWeight(ex.id, addDays(from, -7), addDays(from, -1));
    if (now !== null && before !== null && now > before) ups.push(ex.name + ' ' + now + ' kg');
  }));
  lines.push(ups.length ? 'Up: ' + ups.join(', ') : 'No lift went up this week');
  return lines.join('\n');
}

/* ---------- rendering helpers ---------- */

function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
function el(id) { return document.getElementById(id); }

let TAB = 'today';
let VIEWDAY = null;      // which weekday is on screen in Today
let SHEET = null;        // exercise id open in the sheet
let TIMER = null;        // {left, total}

function viewDate() {
  const t = todayISO();
  if (!VIEWDAY && t < S.start) return S.start;
  const k = VIEWDAY || dayKey(t);
  // the date for that weekday in the current week, but never a training day before the start
  const todayDow = parseISO(t).getDay();
  const targetDow = DAYS.indexOf(k);
  let diff = targetDow - todayDow;
  let d = addDays(t, diff);
  if (d < S.start && t < S.start) d = addDays(S.start, (targetDow - parseISO(S.start).getDay() + 7) % 7);
  return d;
}

/* ---------- Today ---------- */

function renderToday() {
  const t = todayISO();
  const before = t < S.start;
  const date = viewDate();
  const k = dayKey(date);
  const day = PLAN[k];
  const isToday = date === t;

  let h = '';
  h += '<div class="between"><div class="brand">Rudra<small>' + pretty(t) + '</small></div>';
  h += '<div class="chip ' + (before ? 'soft' : '') + '">' + (before ? 'Starts Mon 4 Jan' : 'Week ' + weekNo()) + '</div></div>';

  if (before) {
    h += '<div class="card tight note">Your plan starts Monday 4 January. First session: Push + Pull-Ups. Enter your starting weights now so the first session is ready.</div>';
  }

  h += '<div class="days">';
  DAYS.slice(1).concat(['sun']).forEach(d => {
    const on = d === k ? ' on' : '';
    h += '<button data-act="day" data-day="' + d + '" class="' + on + '">' + DAYNAME[d].slice(0, 1) + '</button>';
  });
  h += '</div>';

  h += '<div class="card">';
  h += '<div class="spread"><h1>' + esc(day.title) + '</h1><span class="chip">' + (isToday ? 'today' : shortDate(date)) + '</span></div>';
  h += '<p class="muted small" style="margin-top:4px">' + esc(day.focus) + '</p>';
  if (day.items.length) {
    h += '<p class="tiny muted" style="margin:10px 0 0">' + day.items.length + ' moves, about ' + (k === 'fri' ? '50' : '45') + ' minutes from 12:00. Rest 90s on the big lifts, 60s on the rest, 45 to 60s on core.</p>';
  }
  if (day.note) h += '<p class="small" style="margin:12px 0 0">' + esc(day.note) + '</p>';
  if (!day.items.length) {
    h += '<div class="row" style="margin-top:14px"><span class="chip">Walk 35 to 40 min</span><span class="chip">10,000 steps</span></div>';
  }
  h += '</div>';

  if (day.items.length) {
    h += '<div class="card">';
    day.items.forEach((ex, i) => { h += renderExercise(ex, date, i); });
    h += '</div>';
    h += '<button class="btn wide" data-act="copy-session" data-date="' + date + '">Copy this session</button>';
  }

  h += '<h3>Every day</h3><div class="card tight"><ul class="small">' +
    '<li>Eating window 8:00 AM to 7:00 PM. ' + kcal(S.target) + ' kcal, ' + S.protein + ' g protein.</li>' +
    '<li>Walk 35 to 40 minutes, aiming for 10,000 steps, separate from the session.</li>' +
    '<li>No max lifts and no breath-holding. Leave 1 or 2 reps in the tank and breathe out on every rep.</li>' +
    '</ul></div>';

  el('app').innerHTML = h;
  paintTimer();
}

function weekNo() {
  const t = parseISO(todayISO());
  const st = parseISO(S.start);
  const n = Math.floor((t - st) / (7 * 864e5));
  return n < 0 ? '1' : String(n + 1);
}

function renderExercise(ex, date, i) {
  const tg = target(ex);
  const last = lastText(ex);
  const sets = setsFor(date, ex.id) || [];
  let h = '<div class="ex" id="ex-' + ex.id + '">';
  h += '<div class="spread"><div><div class="exname">' + esc(ex.name) + '</div>';
  h += '<div class="tiny muted" style="margin-top:3px">' + ex.sets + ' x ' + ex.lo + '-' + ex.hi + ' &middot; ' + ex.rest + 's rest' + (ex.note ? ' &middot; ' + esc(ex.note) : '') + '</div></div>';
  h += '<button class="btn sm" data-act="how" data-ex="' + ex.id + '">How it works</button></div>';

  if (ex.inc > 0) {
    if (tg.ready) h += '<div style="margin-top:9px"><span class="chip gold">Go up to ' + tg.w + ' kg</span></div>';
    else if (tg.w) h += '<div style="margin-top:9px"><span class="chip">' + tg.w + ' kg again</span> <span class="tiny muted">hit ' + ex.hi + ' reps on all ' + ex.sets + ' sets to go up</span></div>';
    else h += '<div style="margin-top:9px"><span class="chip soft">Enter your starting weight</span></div>';
  } else if (tg.w) {
    h += '<div style="margin-top:9px"><span class="chip">' + tg.w + ' kg</span></div>';
  }

  if (last) h += '<div class="tiny muted" style="margin-top:6px">Last time, ' + shortDate(last.date) + ': ' + esc(last.text) + '</div>';

  h += '<div class="sets">';
  for (let s = 0; s < ex.sets; s++) {
    const cur = sets[s] || {};
    const wv = (cur.w !== null && cur.w !== undefined) ? cur.w : (tg.w || '');
    const rv = (cur.r !== null && cur.r !== undefined) ? cur.r : '';
    const done = typeof cur.r === 'number' ? ' done' : '';
    h += '<div class="set' + done + '" id="set-' + ex.id + '-' + s + '">';
    h += '<span class="ix">' + (s + 1) + '</span>';
    h += '<input class="num" inputmode="decimal" data-set="' + ex.id + '" data-i="' + s + '" data-f="w" data-date="' + date + '" value="' + (wv === '' ? '' : wv) + '" placeholder="kg" aria-label="weight">';
    h += '<input class="num" inputmode="numeric" data-set="' + ex.id + '" data-i="' + s + '" data-f="r" data-date="' + date + '" value="' + rv + '" placeholder="' + ex.hi + '" aria-label="reps">';
    h += '<button class="tick" data-act="tick" data-ex="' + ex.id + '" data-i="' + s + '" data-date="' + date + '" data-rest="' + ex.rest + '" aria-label="set done">&#10003;</button>';
    h += '</div>';
  }
  h += '</div></div>';
  return h;
}

/* ---------- Body ---------- */

function renderBody() {
  const t = todayISO();
  const st = bodyStats();
  const adv = calorieAdvice(st);
  let h = '<div class="brand">Body<small>Weight, plate, progress</small></div>';

  h += '<div class="card">';
  h += '<h2>This morning</h2>';
  h += '<div class="row"><input class="wide num" id="weigh" inputmode="decimal" placeholder="' + (st.thisWeek ? kg(st.thisWeek) : '75.0') + '" value="' + (S.weights[t] !== undefined ? S.weights[t] : '') + '">';
  h += '<button class="btn gold" data-act="save-weight">Save</button></div>';
  h += '<p class="tiny muted" style="margin:10px 0 0">First thing, after the loo, before food or drink. Same scales, same spot. Only the weekly average counts.</p>';
  h += '</div>';

  h += '<div class="card">';
  h += '<h2>Your week</h2>';
  if (st.thisWeek !== null) {
    h += '<div class="kv"><span>7 day average</span><b class="num">' + kg(st.thisWeek) + ' kg</b></div>';
    h += '<div class="kv"><span>Week before</span><b class="num">' + (st.lastWeek !== null ? kg(st.lastWeek) + ' kg' : 'not enough yet') + '</b></div>';
    h += '<div class="kv"><span>Change</span><b class="num">' + (st.delta !== null ? (st.delta < 0 ? 'down ' : 'up ') + kg(Math.abs(st.delta)) + ' kg' : 'not yet') + '</b></div>';
    const pct = Math.max(0, Math.min(100, (77.25 - st.thisWeek) / (77.25 - 65) * 100));
    h += '<div class="bar"><i style="width:' + pct + '%"></i></div>';
    h += '<div class="tiny muted">77.25 kg at the start, 65 kg the goal. ' + (st.thisWeek > 65 ? kg(st.thisWeek - 65) + ' kg to go.' : 'Goal weight reached.') + '</div>';
  } else {
    h += '<p class="small muted">No weights logged yet. Enter this morning\'s weight above and the averages start building.</p>';
  }
  h += '</div>';

  h += '<div class="card">';
  h += '<div class="spread"><h2 style="margin:0">Your plate</h2><span class="chip soft">' + kcal(S.target) + ' kcal</span></div>';
  h += '<p class="small" style="margin:8px 0 0">' + S.protein + ' g protein, 200 g carbs, 60 g fat, 30 g fibre. Never below 1,700 kcal. Eating window 8:00 AM to 7:00 PM.</p>';
  h += '<div class="' + (adv.kind === 'hold' ? 'note' : adv.kind === 'none' || adv.kind === 'wait' ? 'note' : 'warn') + '" style="margin-top:12px">' + esc(adv.text) + '</div>';
  if (adv.target) {
    h += '<button class="btn gold wide" style="margin-top:10px" data-act="set-target" data-target="' + adv.target + '">Set ' + adv.target + ' kcal</button>';
  }
  if (S.cal.length) {
    h += '<div class="tiny muted" style="margin-top:10px">' + S.cal.slice(-3).map(c => shortDate(c.date) + ': ' + c.from + ' to ' + c.to + ' kcal').join('<br>') + '</div>';
  }
  h += '</div>';

  h += '<div class="card">';
  h += '<h2>Sunday check-in</h2>';
  h += '<p class="small muted" style="margin:0 0 10px">Every Sunday from 10 January, send your week to Instinct. This makes the message.</p>';
  h += '<div class="note" style="white-space:pre-wrap;font-size:13.5px">' + esc(weekSummary()) + '</div>';
  h += '<button class="btn wide" style="margin-top:10px" data-act="copy-week">Copy my week</button>';
  h += '</div>';

  const days = Object.keys(S.weights).sort().reverse().slice(0, 14);
  if (days.length) {
    h += '<h3>Last two weeks</h3><div class="card tight">';
    days.forEach(d => {
      h += '<div class="kv"><span>' + pretty(d) + '</span><b class="num">' + kg(S.weights[d]) + ' kg</b></div>';
    });
    h += '</div>';
  }

  h += '<h3>Starting weights</h3><div class="card tight">';
  h += '<p class="tiny muted" style="margin:0 0 10px">What you lifted on your first session. Change one any time.</p>';
  Object.keys(PLAN).forEach(k => PLAN[k].items.forEach(ex => {
    if (!ex.inc) return;
    const v = S.starts[ex.id] !== undefined ? S.starts[ex.id] : '';
    h += '<div class="kv"><span class="small">' + esc(ex.name) + '</span>';
    h += '<input class="num" inputmode="decimal" data-start="' + ex.id + '" value="' + v + '" placeholder="kg"></div>';
  }));
  h += '</div>';

  h += '<h3>Backup</h3><div class="card tight"><p class="tiny muted" style="margin:0 0 10px">Your log lives on this phone only. Clearing the browser clears it, so save a copy now and then.</p>';
  h += '<div class="row"><button class="btn sm" data-act="export">Save a copy</button><button class="btn sm" data-act="import">Load a copy</button></div>';
  h += '<input type="file" id="impfile" accept="application/json" style="display:none">';
  h += '</div>';

  el('app').innerHTML = h;
}

/* ---------- Plan ---------- */

function renderPlan() {
  let h = '<div class="brand">Plan<small>The Rudra Transformation</small></div>';

  h += '<h3>The long game, to India</h3><div class="card">';
  PHASES.forEach(p => { h += '<div class="kv" style="display:block"><b>' + esc(p[0]) + '</b><div class="small muted" style="margin-top:2px">' + esc(p[1]) + '</div></div>'; });
  h += '<div class="kv" style="display:block"><b>No crash dieting</b><div class="small muted" style="margin-top:2px">At 45 there is time. Keep losing 0.4 to 0.5 kg a week.</div></div>';
  h += '</div>';

  h += '<h3>Diet and fasting</h3><div class="card"><ul class="small">' +
    '<li><b>Daily targets:</b> ' + kcal(S.target) + ' kcal, ' + S.protein + ' g protein, 200 g carbs, 60 g fat, 30 g fibre.</li>' +
    '<li><b>Floor:</b> never below 1,700 kcal in a day.</li>' +
    '<li><b>Eating window:</b> 8:00 AM to 7:00 PM. Training at 12:00, a cup of tea before it, a high-protein meal at about 12:45.</li>' +
    '<li><b>Zero</b> sweets, biscuits, cakes and chocolate. Cut added sugar wherever possible.</li>' +
    '<li><b>Bread and rice</b> stay as measured sides: 1 to 2 wholemeal rotis, or 100 to 150 g cooked rice.</li>' +
    '<li><b>Protein at every meal,</b> 30 to 40 g a time. Build every plate around it first.</li>' +
    '</ul></div>';

  h += '<h3>The week</h3>';
  ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'].forEach(k => {
    const d = PLAN[k];
    const open = VIEWDAY === k ? ' open' : '';
    h += '<div class="day' + open + '"><button class="hd" data-act="day" data-day="' + k + '" style="width:100%;text-align:left">';
    h += '<div><div class="dname">' + DAYNAME[k] + ' &middot; ' + esc(d.title) + '</div><div class="dsub">' + esc(d.focus) + '</div></div>';
    h += '<span class="muted">' + (open ? '&minus;' : '+') + '</span></button>';
    if (open) {
      if (d.items.length) {
        d.items.forEach(ex => {
          h += '<div class="kv"><span class="small">' + esc(ex.name) + '<br><span class="tiny muted">' + ex.sets + ' x ' + ex.lo + '-' + ex.hi + '</span></span>';
          h += '<button class="btn sm" data-act="how" data-ex="' + ex.id + '">How</button></div>';
        });
      } else if (d.note) {
        h += '<p class="small muted" style="margin:10px 0 0">' + esc(d.note) + '</p>';
      }
    }
    h += '</div>';
  });

  h += '<h3>How training runs</h3><div class="card"><ul class="small">' +
    '<li>Lift 4 days a week, not 5 or 7. Muscle grows on the rest days.</li>' +
    '<li>Walk every day: 35 to 40 minutes, aiming for 10,000 steps, separate from the session.</li>' +
    '<li>Sessions run 40 to 45 minutes from 12:00, Friday up to 50.</li>' +
    '<li>Rest 90s on the main lifts, 60s on accessories, 45 to 60s on core and calves.</li>' +
    '<li>No max lifts and no breath-holding. Leave 1 or 2 reps in the tank, breathe out on every rep.</li>' +
    '<li><b>When to go up:</b> stay at the same weight until you hit the top of the rep range on all 3 sets with clean form, then add 2.5 kg to barbell lifts or 1 to 2 kg to dumbbell and cable lifts. The app does this sum for you.</li>' +
    '</ul></div>';

  h += '<h3>Before you start</h3><div class="card"><ul class="small">' +
    '<li>Tell your GP you are cutting weight, as your BP tablets may need reviewing as it drops.</li>' +
    '<li>Stop and speak to the GP if you feel dizzy or light-headed.</li>' +
    '</ul></div>';

  h += '<h3>How each move works</h3><div class="card">';
  h += '<p class="small">Every move has a <b>How it works</b> button with the cues and the usual mistakes. Tap it in Today, or on a day above.</p>';
  h += '<p class="small muted">For the full picture, each move also opens on <b>Kasrat</b>, a free site with 196 moves on a body you can turn and strip down to the muscles. Nothing to sign up for.</p>';
  h += '<a class="btn wide" href="' + KASRAT + '" target="_blank" rel="noopener">Open Kasrat</a>';
  h += '</div>';

  h += '<p class="tiny muted" style="margin-top:22px">Rudra, built for Sandeep. Your log stays on this phone.</p>';

  el('app').innerHTML = h;
}

/* ---------- the exercise sheet ---------- */

function renderSheet() {
  const ex = findEx(SHEET);
  if (!ex) return;
  const tg = target(ex);
  const last = lastText(ex);
  let h = '<div class="sheet" data-act="closesheet"><div class="inner" data-stop="1">';
  h += '<div class="grab"></div>';
  h += '<h1 style="margin-bottom:6px">' + esc(ex.name) + '</h1>';
  h += '<p class="small muted" style="margin:0 0 12px">' + ex.sets + ' sets of ' + ex.lo + ' to ' + ex.hi + ' reps, ' + ex.rest + ' seconds rest.</p>';
  h += '<h2 style="font-size:15px;margin-top:16px">How it works</h2>';
  h += '<p class="small">' + esc(ex.how) + '</p>';
  if (ex.miss) { h += '<div class="warn small" style="margin:12px 0">' + esc(ex.miss) + '</div>'; }
  if (last) h += '<div class="kv"><span>Last time, ' + shortDate(last.date) + '</span><b>' + esc(last.text) + '</b></div>';
  if (tg.ready) h += '<div class="note small" style="margin:12px 0">You hit the top of the range on every set last time. Go up to ' + tg.w + ' kg today.</div>';
  else if (tg.w && ex.inc > 0) h += '<div class="kv"><span>Today</span><b>' + tg.w + ' kg</b></div>';

  h += '<div class="row" style="margin-top:14px;flex-wrap:wrap">';
  if (ex.kasrat) h += '<a class="btn sm" href="' + KASRAT + ex.kasrat + '" target="_blank" rel="noopener">See it on Kasrat</a>';
  if (ex.kasratAlt && ex.kasratAlt.id) h += '<a class="btn sm" href="' + KASRAT + ex.kasratAlt.id + '" target="_blank" rel="noopener">' + esc(ex.kasratAlt.label) + ' on Kasrat</a>';
  h += '</div>';
  h += '<button class="btn wide" style="margin-top:14px" data-act="closesheet">Close</button>';
  h += '</div></div>';
  const d = document.createElement('div');
  d.id = 'sheet';
  d.innerHTML = h;
  document.body.appendChild(d);
}

function closeSheet() {
  const s = el('sheet');
  if (s) s.remove();
  SHEET = null;
}

function findEx(id) {
  for (const k of Object.keys(PLAN)) {
    const f = PLAN[k].items.find(e => e.id === id);
    if (f) return f;
  }
  return null;
}

/* ---------- rest timer ---------- */

function startTimer(sec) {
  TIMER = { left: sec, total: sec };
  paintTimer();
  if (startTimer.iv) clearInterval(startTimer.iv);
  startTimer.iv = setInterval(() => {
    if (!TIMER) return;
    TIMER.left -= 1;
    if (TIMER.left <= 0) { stopTimer(); toast('Rest done'); return; }
    paintTimer();
  }, 1000);
}
function stopTimer() {
  if (startTimer.iv) clearInterval(startTimer.iv);
  startTimer.iv = null;
  TIMER = null;
  const b = el('timer');
  if (b) b.remove();
}
function paintTimer() {
  if (!TIMER) return;
  let b = el('timer');
  if (!b) { b = document.createElement('div'); b.id = 'timer'; b.className = 'timer'; document.body.appendChild(b); }
  const m = Math.floor(TIMER.left / 60), s = TIMER.left % 60;
  b.innerHTML = '<span>Rest ' + m + ':' + String(s).padStart(2, '0') + '</span><span style="opacity:.7">tap to clear</span>';
  b.onclick = stopTimer;
}

function toast(msg) {
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 1800);
}

/* ---------- events ---------- */

document.addEventListener('click', e => {
  const t = e.target.closest('[data-act]');
  if (!t) return;
  const act = t.dataset.act;

  if (act === 'closesheet') {
    if (e.target.closest('[data-stop]') && !e.target.closest('button[data-act="closesheet"]')) return;
    closeSheet(); return;
  }
  if (act === 'day') {
    VIEWDAY = t.dataset.day;
    if (TAB === 'today') renderToday(); else renderPlan();
    window.scrollTo(0, 0);
    return;
  }
  if (act === 'how') { closeSheet(); SHEET = t.dataset.ex; renderSheet(); return; }
  if (act === 'tick') {
    const i = Number(t.dataset.i);
    const exId = t.dataset.ex;
    const date = t.dataset.date || todayISO();
    const sets = ensureSets(date, exId, i + 1);
    if (typeof sets[i].r !== 'number') { toast('Add the reps first'); return; }
    save();
    const row = el('set-' + exId + '-' + i);
    if (row) row.classList.add('done');
    startTimer(Number(t.dataset.rest) || 60);
    return;
  }
  if (act === 'save-weight') {
    const v = parseFloat((el('weigh') || {}).value);
    if (!v || v < 30 || v > 300) { toast('Enter a weight in kg'); return; }
    S.weights[todayISO()] = Math.round(v * 10) / 10;
    save(); renderBody(); toast('Saved ' + kg(v) + ' kg');
    return;
  }
  if (act === 'set-target') {
    const to = Number(t.dataset.target);
    S.cal.push({ date: todayISO(), from: S.target, to });
    S.target = to; save(); renderBody(); toast('Target is now ' + kcal(to) + ' kcal');
    return;
  }
  if (act === 'copy-week' || act === 'copy-session') {
    const text = act === 'copy-week' ? weekSummary() : sessionText(t.dataset.date);
    copy(text);
    return;
  }
  if (act === 'export') {
    const blob = new Blob([JSON.stringify(S, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'rudra-' + todayISO() + '.json';
    document.body.appendChild(a); a.click(); a.remove();
    toast('Saved to your downloads');
    return;
  }
  if (act === 'import') { const f = el('impfile'); if (f) f.click(); return; }
});

document.addEventListener('input', e => {
  const i = e.target;
  if (i.dataset && i.dataset.set) {
    const exId = i.dataset.set, idx = Number(i.dataset.i), f = i.dataset.f;
    const date = i.dataset.date;
    const sets = ensureSets(date, exId, idx + 1);
    const v = i.value.trim();
    const num = v === '' ? null : Number(v.replace(',', '.'));
    if (num === null || isNaN(num)) sets[idx][f] = null; else sets[idx][f] = num;
    save();
    const row = el('set-' + exId + '-' + idx);
    if (row) row.classList.toggle('done', typeof sets[idx].r === 'number');
    return;
  }
  if (i.dataset && i.dataset.start) {
    const v = i.value.trim();
    const num = v === '' ? null : Number(v.replace(',', '.'));
    if (num === null || isNaN(num)) delete S.starts[i.dataset.start];
    else S.starts[i.dataset.start] = num;
    save();
    return;
  }
});

document.addEventListener('change', e => {
  const i = e.target;
  if (i.id === 'impfile' && i.files && i.files[0]) {
    const fr = new FileReader();
    fr.onload = () => {
      try {
        const d = JSON.parse(fr.result);
        if (d && d.v) { S = Object.assign(blank(), d); save(); render(); toast('Copy loaded'); }
      } catch (err) { toast('That file did not load'); }
    };
    fr.readAsText(i.files[0]);
  }
});

function sessionText(date) {
  const k = dayKey(date);
  const day = PLAN[k];
  const lines = [pretty(date) + ', ' + day.title];
  day.items.forEach(ex => {
    const sets = setsFor(date, ex.id);
    if (logged(sets)) {
      lines.push(ex.name + ': ' + sets.filter(s => typeof s.r === 'number').map(s => (s.w ? s.w + ' x ' + s.r : s.r)).join(', '));
    } else {
      lines.push(ex.name + ': ' + ex.sets + ' x ' + ex.lo + '-' + ex.hi + ' (not logged)');
    }
  });
  return lines.join('\n');
}

function copy(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => toast('Copied'), () => fallbackCopy(text));
  } else fallbackCopy(text);
}
function fallbackCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text; document.body.appendChild(ta); ta.select();
  try { document.execCommand('copy'); toast('Copied'); } catch (e) { toast('Select and copy it by hand'); }
  ta.remove();
}

document.getElementById('tabs').addEventListener('click', e => {
  const b = e.target.closest('button[data-tab]');
  if (!b) return;
  TAB = b.dataset.tab;
  Array.from(document.querySelectorAll('#tabs button')).forEach(x => x.classList.toggle('on', x === b));
  render();
  window.scrollTo(0, 0);
});

/* ---------- boot ---------- */

function render() {
  if (TAB === 'today') renderToday();
  else if (TAB === 'body') renderBody();
  else renderPlan();
}

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').then(r => {
      r.update().catch(() => {});
    }).catch(() => {});
    let refreshed = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (refreshed) return; refreshed = true;
      window.location.reload();
    });
  });
}

render();
