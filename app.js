'use strict';

/* Rudra. The Rudra Transformation, in his pocket.
   Local to the phone. No account, no server. */

const KASRAT = 'https://kasrat-ashen.vercel.app/#/';
const KEY = 'rudra.v1';
const DAYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
const DAYNAME = { sun: 'Sunday', mon: 'Monday', tue: 'Tuesday', wed: 'Wednesday', thu: 'Thursday', fri: 'Friday', sat: 'Saturday' };
const TRISHUL = '<svg class="mark" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">' +
  '<path d="M12 22V9.6"/><path d="M7.4 9.6h9.2"/><path d="M12 9.6V2.4"/>' +
  '<path d="M8 9.6c-.8-2.9-1.4-4.3-1.2-6.9"/><path d="M16 9.6c.8-2.9 1.4-4.3 1.2-6.9"/></svg>';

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
  ['The cut', 'Lose the weight slowly, about 0.4 to 0.5 kg a week, and learn the sessions and the eating window.'],
  ['The build', 'Eat a little more and build chest, arms and back slowly while the waist stays put.'],
  ['The sharpen', 'Hold the weight, hold the strength, and let the lines come through.']
];

/* ---------- state ---------- */

function profile() {
  if (!S.profile || typeof S.profile !== 'object') S.profile = { name: '', age: '', dosha: '', diet: '', conditions: '' };
  const p = S.profile;
  const g = k => String(p[k] === undefined || p[k] === null ? '' : p[k]).trim();
  return { name: g('name'), age: g('age'), dosha: g('dosha'), diet: g('diet'), conditions: g('conditions') };
}

function blank() {
  return { v: 1, start: todayISO(), target: 2000, protein: 120, carbs: 250, fat: 70, fibre: 30, startKg: null, goalKg: null, profile: { name: '', age: '', dosha: '', diet: '', conditions: '' }, weights: {}, bodyFat: {}, logs: {}, starts: {}, cal: [], food: {}, aiModel: '', med: {}, journal: [], walks: {}, steps: {}, stepsAuto: {}, sitMin: 10, found: [], pt: [], favs: [], dishes: [], ptWt: {}, ptSwap: {}, mv: {}, plate: {}, vik: [], urge: [], snackWait: null, sleep: [], google: { worker: '', clientId: '', last: null } };
}
function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return blank();
    const s = JSON.parse(raw);
    const out = Object.assign(blank(), s);
    if (!out.food || typeof out.food !== 'object') out.food = {};
    if (!out.med || typeof out.med !== 'object') out.med = {};
    if (!Array.isArray(out.journal)) out.journal = [];
    if (!out.walks || typeof out.walks !== 'object') out.walks = {};
    if (!out.steps || typeof out.steps !== 'object') out.steps = {};
    if (!out.stepsAuto || typeof out.stepsAuto !== 'object') out.stepsAuto = {};
    if (!out.bodyFat || typeof out.bodyFat !== 'object') out.bodyFat = {};
    if (!Array.isArray(out.found)) out.found = [];
    if (!Array.isArray(out.pt)) out.pt = [];
    if (!Array.isArray(out.favs)) out.favs = [];
    if (!Array.isArray(out.dishes)) out.dishes = [];
    if (!out.mv || typeof out.mv !== 'object') out.mv = {};
    if (!out.plate || typeof out.plate !== 'object') out.plate = {};
    if (!Array.isArray(out.vik)) out.vik = [];
    if (!Array.isArray(out.urge)) out.urge = [];
    if (!Array.isArray(out.sleep)) out.sleep = [];
    if (!out.ptWt || typeof out.ptWt !== 'object') out.ptWt = {};
    if (!out.ptSwap || typeof out.ptSwap !== 'object') out.ptSwap = {};
    if (!(+out.carbs > 0)) out.carbs = 250;
    if (!(+out.fat > 0)) out.fat = 70;
    if (!(+out.fibre > 0)) out.fibre = 30;
    if (!out.profile || typeof out.profile !== 'object') out.profile = { name: '', age: '', dosha: '', diet: '', conditions: '' };
    if (!out.google || typeof out.google !== 'object') out.google = { worker: '', clientId: '', last: null };
    return out;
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
function floorKcal() { return 1700; }   // the hard floor, whatever the target does
function kg(n) { return (n === null || n === undefined || !isFinite(n)) ? '—' : (Math.round(n * 10) / 10).toFixed(1); }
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
  const set = S.ptWt && typeof S.ptWt[ex.id] === 'number' ? S.ptWt[ex.id] : null;
  const last = lastEntry(ex.id, todayISO());
  if (set) return { w: set, ready: false, last: last, from: 'your PT' };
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

function fatDays() { return Object.keys(S.bodyFat || {}).filter(d => typeof S.bodyFat[d] === 'number').sort(); }
function fatLatest() { const k = fatDays(); return k.length ? { date: k[k.length - 1], v: S.bodyFat[k[k.length - 1]] } : null; }
function fatFirst() { const k = fatDays(); return k.length ? { date: k[0], v: S.bodyFat[k[0]] } : null; }
function fatWeekAvg() {
  const t = todayISO(), from = addDays(t, -6);
  const ks = fatDays().filter(d => d >= from && d <= t);
  return ks.length ? ks.reduce((n, d) => n + S.bodyFat[d], 0) / ks.length : null;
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

  const startWeight = S.weights[S.start] !== undefined ? S.weights[S.start] : (+S.startKg > 0 ? +S.startKg : null);
  const now = thisWeek !== null ? thisWeek : (Object.keys(S.weights).length ? S.weights[Object.keys(S.weights).sort().pop()] : null);

  return { thisWeek, lastWeek, delta, flatWeeks, deltas, startWeight, now };
}

function calorieAdvice(st) {
  if (st.delta === null) return { kind: 'none', text: 'Log your weight daily for two weeks and this will tell you when to change your plate.' };
  const d = st.delta;
  if (d <= -0.7) return { kind: 'up', text: 'Down ' + kg(Math.abs(d)) + ' kg this week, faster than 0.7. Add a roti or some rice, about 150 kcal.', target: S.target + 150 };
  if (d <= -0.2) return { kind: 'hold', text: 'Down ' + kg(Math.abs(d)) + ' kg this week. On pace. Change nothing.' };
  if (st.flatWeeks >= 2) {
    const t = Math.max(floorKcal(), S.target - 150);
    if (t === S.target) return { kind: 'floor', text: 'Flat for ' + st.flatWeeks + ' weeks and already at the floor of ' + kcal(floorKcal()) + '. Hold it and keep the walks.' };
    return { kind: 'down', text: 'Flat for ' + st.flatWeeks + ' weeks. Take off about 150 kcal, not below ' + kcal(floorKcal()) + '.', target: t };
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
  const fl = foodWeekLine();
  if (fl) lines.push(fl);
  const fw = feelWeekLine();
  if (fw) lines.push(fw);
  const wkMed = medWeek();
  let jDays = 0;
  for (let i = 0; i < 7; i++) if (journalFor(addDays(t, -i)).length) jDays++;
  const parts = [];
  if (wkMed) parts.push(mins(wkMed) + ' sat');
  if (jDays) parts.push('journal on ' + jDays + ' ' + (jDays === 1 ? 'day' : 'days'));
  if (parts.length) lines.push('Still: ' + parts.join(', '));
  let pDays = 0;
  for (let i = 0; i < 7; i++) if ((S.plate || {})[addDays(t, -i)]) pDays++;
  if (pDays) lines.push('One plate, no seconds, kept on ' + pDays + ' of the last seven days');
  const nights = (S.sleep || []).filter(r => !r.open && sleepMins(r) !== null && r.wakeDate >= addDays(t, -6));
  if (nights.length) {
    const avg = Math.round(nights.reduce((n, r) => n + sleepMins(r), 0) / nights.length);
    lines.push('Sleep: ' + minsWords(avg) + ' a night on average, ' + nights.length + (nights.length === 1 ? ' night' : ' nights') + ' recorded');
  }
  const fLw = fatLatest();
  if (fLw) {
    let fl = 'Body fat ' + fLw.v + '%';
    const fFw = fatFirst();
    if (fFw && fFw.date !== fLw.date) { const d = Math.round((fLw.v - fFw.v) * 10) / 10; fl += d === 0 ? ', no change' : (d < 0 ? ', down ' : ', up ') + Math.abs(d) + '%'; }
    lines.push(fl);
  }
  const upP = parties().filter(p => p.date >= t);
  if (upP.length) lines.push('Coming up: ' + upP.map(p => (p.name || 'a party') + ' on ' + pretty(p.date) + ', about ' + kcal(+p.kcal || 0) + ' extra, saved over the days before').join('; '));
  const ms = milestoneRows();
  if (ms.length) {
    const nxt = ms.find(m => m.togo === null || m.togo > 0);
    if (nxt) lines.push('Chunks: ' + kg(nxt.kg) + ' kg by ' + pretty(nxt.date) + ' (' + nxt.state + ')');
  }
  let isabDays = 0, isabTicks = 0;
  for (let i = 0; i < 7; i++) {
    const di = (S.food || {})[addDays(t, -i)] || {};
    const n = (di.isab && di.isab.lunch ? 1 : 0) + (di.isab && di.isab.dinner ? 1 : 0);
    if (n) { isabDays++; isabTicks += n; }
  }
  if (isabTicks) lines.push('Isabgol: ' + isabTicks + ' of 14, on ' + isabDays + (isabDays === 1 ? ' day' : ' days'));
  let stepDays = 0, stepSum = 0, stepHit = 0;
  const sTg = stepTarget();
  for (let i = 0; i < 7; i++) { const sv = daySteps(addDays(t, -i)); if (sv) { stepDays++; stepSum += sv; if (sv >= sTg) stepHit++; } }
  if (stepDays) lines.push('Steps: ' + Math.round(stepSum / stepDays).toLocaleString('en-GB') + ' a day on average, ' + sTg.toLocaleString('en-GB') + ' or more on ' + stepHit + ' of the last seven days');
  const urges = urgeWeek();
  const up = urges.filter(u => u.outcome === 'passed').length, ua = urges.filter(u => u.outcome === 'ate').length;
  if (urges.length) lines.push('Snacking: ' + up + (up === 1 ? ' urge' : ' urges') + ' passed, ' + ua + ' eaten, in the last seven days');
  return lines.join('\n');
}

/* ---------- rendering helpers ---------- */

function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
function el(id) { return document.getElementById(id); }

/* installing: catch the browser's own offer, and say what to tap when it does not offer one */
let INSTALL = null;
let INSTALLED = false;
try { INSTALLED = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true; } catch (e) {}
window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  INSTALL = e;
  try { render(); } catch (err) {}
});
window.addEventListener('appinstalled', () => { INSTALL = null; INSTALLED = true; try { render(); toast('Rudra is on your home screen'); } catch (err) {} });

function installCard() {
  if (INSTALLED) return '';
  let h = '<div class="card tight" id="install">';
  h += '<div class="small" style="font-weight:600">Put Rudra on your home screen</div>';
  if (INSTALL) {
    h += '<p class="tiny muted" style="margin:6px 0 0">It opens full screen from its own icon, and works with no signal once it has opened once.</p>';
    h += '<button class="btn gold wide" data-act="install-app" style="margin-top:10px">Install Rudra</button>';
  } else {
    h += '<p class="tiny muted" style="margin:6px 0 0">Open this page in Brave itself, not inside WhatsApp or another app. Then: the <b>&#8942;</b> menu, then <b>Add to Home screen</b>, then <b>Install</b>. If it only offers a shortcut, the browser has not offered the install yet - open the link once more in a Brave tab.</p>';
    h += '<button class="btn wide" data-act="install-help" style="margin-top:10px">Show me again</button>';
  }
  h += '</div>';
  return h;
}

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

function greetWord() {
  const h = new Date().getHours();
  return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
}

function greetLine(date, before, day) {
  if (before) return 'Nothing to prove yet. Your first session is Monday.';
  const st = setsDone(date);
  const ft = foodTotals(date);
  if (!day.items.length) return 'A rest day. Walk, eat well, sleep early.';
  if (!st.done && !ft.kcal) return 'One session, one plate at a time. Start when you are ready.';
  if (st.done && st.done < st.total) return 'You have started. That is the hard part done.';
  if (st.done >= st.total) return 'Session done. The rest of the day is yours.';
  return 'Gently does it.';
}

function renderToday() {
  const t = todayISO();
  const before = t < S.start;
  const date = viewDate();
  const k = dayKey(date);
  const day = PLAN[k];
  const isToday = date === t;

  let h = '';
  h += '<div class="between"><div class="brand withmark">' + TRISHUL + 'Rudra<small>' + pretty(t) + '</small></div>';
  h += '<div class="tiny muted" style="text-align:right">' + (before ? 'Starts Mon 4 Jan' : 'Week ' + weekNo()) + '</div></div>';
  h += '<div class="rule"></div>';

  h += '<div class="greet"><div class="hi">' + greetWord() + (profile().name ? ', ' + esc(profile().name) : '') + '</div><div class="hl">' + esc(greetLine(t, before, day)) + '</div></div>';

  if (before) {
    h += '<div class="card tight note">Your plan starts Monday 4 January, with Push + Pull-Ups. Nothing to prove today. When you are ready, put your starting weights in and the first session will be waiting.</div>';
  }

  h += journeyCard();

  {
    const taken = !!(S.mv && S.mv[todayISO()]);
    h += '<div class="card tight" style="display:flex;align-items:center;justify-content:space-between;gap:12px">';
    h += '<div><div class="small" style="font-weight:600">Multivitamin</div><div class="tiny muted">One a day, with breakfast. If you already take vitamin D, that counts as your vitamin D.</div></div>';
    h += '<button class="btn sm' + (taken ? ' quiet' : '') + '" data-act="mv-tick">' + (taken ? 'Taken \u2713' : 'Take it') + '</button>';
    h += '</div>';
  }

  h += snackCardHtml();

  h += sleepCardHtml();

  h += stepsCardHtml(t);

  h += ringsCard(t, true);
  { const nd = todayNudge(); if (nd) h += '<div class="note" style="margin:12px 0 0">' + esc(nd) + '</div>'; }

  h += '<div class="days">';
  DAYS.slice(1).concat(['sun']).forEach(d => {
    const on = d === k ? ' on' : '';
    h += '<button data-act="day" data-day="' + d + '" class="' + on + '">' + DAYNAME[d].slice(0, 1) + '</button>';
  });
  h += '</div>';

  h += '<div class="card" id="daycard">';
  h += '<div class="spread"><h1>' + esc(day.title) + '</h1><span class="tiny muted">' + (isToday ? 'today' : shortDate(date)) + '</span></div>';
  h += '<p class="muted small" style="margin-top:4px">' + esc(day.focus) + '</p>';
  if (day.items.length) {
    h += '<p class="tiny muted" style="margin:10px 0 0">' + day.items.length + ' moves, about ' + (k === 'fri' ? '50' : '45') + ' minutes from 12:00. Rest 90s on the big lifts, 60s on the rest, 45 to 60s on core.</p>';
  }
  if (day.note) h += '<p class="small" style="margin:12px 0 0">' + esc(day.note) + '</p>';
  if (!day.items.length) {
    const walked = !!(S.walks && S.walks[date]);
    h += '<div class="between" style="margin-top:14px;gap:12px"><span class="tiny muted">35 to 40 minutes, aiming for 10,000 steps</span><button class="btn sm' + (walked ? ' quiet' : '') + '" data-act="walk-tick" data-date="' + date + '">' + (walked ? 'Walk done' : 'Mark the walk') + '</button></div>';
  }
  h += '</div>';

  if (day.items.length) {
    h += '<div class="card">';
    day.items.forEach((ex, i) => { h += renderExercise(ex, date, i); });
    h += '</div>';
    h += '<button class="btn gold wide" style="margin-top:12px" data-act="play" data-date="' + date + '">Start the session</button>';
    h += '<button class="btn wide" data-act="copy-session" data-date="' + date + '">Copy this session</button>';
  }

  h += '<h3>Every day</h3><div class="card tight"><ul class="small">' +
    '<li>Eating window 8:00 AM to 7:00 PM. ' + kcal(S.target) + ' kcal, ' + S.protein + ' g protein.</li>' +
    '<li>Walk 35 to 40 minutes, aiming for 10,000 steps, separate from the session.</li>' +
    '<li>No max lifts and no breath-holding. Leave 1 or 2 reps in the tank and breathe out on every rep.</li>' +
    '</ul></div>';

  h += '<p class="foot">One day at a time.</p>';

  el('app').innerHTML = h;
  paintTimer();
}

/* ---------- calories that follow the weekly weight ---------- */
function isoOf(d) {
  const p = n => String(n).padStart(2, '0');
  return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
}
function daysBetween(a, b) { return Math.round((parseISO(b) - parseISO(a)) / 864e5); }

function autoCalorieCheck() {
  const t = todayISO();
  const st = bodyStats();
  if (st.thisWeek === null || st.lastWeek === null) return null;
  const last = (S.calAuto || {}).last;
  if (last) { if (daysBetween(last, t) < 7) return null; }
  else if (daysBetween(S.start || t, t) < 10) return null;
  const d = st.delta;
  let next = null, why = '';
  if (d > -0.2) { next = S.target - 150; why = 'the weekly average was flat'; }
  else if (d < -0.8) { next = S.target + 150; why = 'the weekly average dropped ' + kg(Math.abs(d)) + ' kg'; }
  if (next === null) return null;
  next = Math.max(floorKcal(), Math.min(2800, Math.round(next / 10) * 10));
  if (next === S.target) return null;
  const from = S.target;
  S.target = next;
  S.calAuto = { date: t, from: from, to: next, why: why, last: t };
  S.cal.push({ date: t, from: from, to: next, why: why });
  save();
  return { from: from, to: next, why: why };
}
function calAutoCard() {
  const a = S.calAuto;
  if (!a || !a.date || daysBetween(a.date, todayISO()) > 21) return '';
  let h = '<div class="note" style="margin-top:12px"><b>Calories changed</b><div class="small" style="margin-top:4px">From ' + kcal(a.from) + ' to ' + kcal(a.to) + ' on ' + pretty(a.date) + ', because ' + esc(a.why) + '. The floor is ' + kcal(floorKcal()) + ' and it will not go under it.</div></div>';
  return h;
}

/* ---------- the three month chunks ---------- */
function milestones() {
  const startW = +S.startKg > 0 ? +S.startKg : null, goalW = +S.goalKg > 0 ? +S.goalKg : null;
  if (startW === null || goalW === null || startW <= goalW) return [];
  if (Array.isArray(S.milestones) && S.milestones.length) return S.milestones;
  const start = parseISO(S.start || todayISO());
  const total = startW - goalW;
  const out = [0.4, 0.7, 1].map((f, i) => {
    const d = new Date(start.getFullYear(), start.getMonth() + 3 * (i + 1), start.getDate());
    return { date: isoOf(d), kg: Math.round((startW - total * f) * 10) / 10 };
  });
  S.milestones = out;
  save();
  return out;
}
function milestoneRows() {
  const ms = milestones();
  if (!ms.length) return [];
  const st = bodyStats();
  const now = st.thisWeek !== null ? st.thisWeek : null;
  const startW = +S.startKg;
  return ms.map(m => {
    const togo = now !== null ? Math.round((now - m.kg) * 10) / 10 : null;
    let state;
    if (now === null) state = 'no weigh-in yet';
    else if (togo <= 0) state = 'done';
    else state = kg(togo) + ' kg to go';
    return { date: m.date, kg: m.kg, state: state, togo: togo };
  });
}
function milestonesCard() {
  const rows = milestoneRows();
  if (!rows.length) return '';
  let h = '<div class="card"><h2>The chunks</h2>';
  rows.forEach(r => {
    h += '<div class="kv"><span>' + pretty(r.date) + '</span><b class="num">' + kg(r.kg) + ' kg <span class="tiny muted" style="font-weight:400">' + esc(r.state) + '</span></b></div>';
  });
  h += '<p class="tiny muted" style="margin:10px 0 0">Three chunks, three months apart, from your start weight and your goal. Each one is a checkpoint, not a deadline.</p>';
  h += '</div>';
  return h;
}

/* ---------- parties, and evenings that run over ---------- */
function parties() {
  return (S.party || []).filter(p => p && p.date).slice().sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
}
function partyCut(date) {
  let cut = 0; const why = [];
  parties().forEach(p => {
    if (p.date <= date) return;
    const days = daysBetween(date, p.date);
    if (days < 1 || days > 21) return;
    const per = Math.ceil((+p.kcal || 0) / days);
    if (per > 0) { cut += per; why.push({ name: p.name || 'a party', date: p.date, per: per, extra: +p.kcal || 0, days: days }); }
  });
  return { cut: cut, why: why };
}
function baseTarget(date) { return Math.max(floorKcal(), S.target - partyCut(date).cut); }
function eatenKcal(date) { return Math.round(foodTotals(date).kcal || 0); }
function overspill(date) {
  let cut = 0; const why = [];
  for (let i = 1; i <= 3; i++) {
    const d = addDays(date, -i);
    if (d < (S.start || '0000-00-00')) continue;
    const over = eatenKcal(d) - baseTarget(d);
    if (over > 60) { const share = Math.min(150, Math.ceil(over / 3)); cut += share; why.push({ date: d, over: over, share: share }); }
  }
  return { cut: cut, why: why };
}
function eatTarget(date) { return Math.max(floorKcal(), baseTarget(date) - overspill(date).cut); }
function eatTargetNote(date) {
  const tgt = eatTarget(date);
  if (tgt === S.target) return '';
  const bits = [];
  partyCut(date).why.forEach(w => bits.push('saving ' + kcal(w.per) + ' a day for ' + esc(w.name) + ' on ' + pretty(w.date)));
  const o = overspill(date);
  if (o.cut) {
    const src = o.why[0];
    bits.push('evening out ' + pretty(src.date) + ', which ran ' + kcal(src.over) + ' over');
  }
  return '<p class="tiny muted" style="margin:8px 0 0">Target today ' + kcal(tgt) + ' instead of ' + kcal(S.target) + ': ' + bits.join(', and ') + '. Never below ' + kcal(floorKcal()) + '.</p>';
}
function partiesCard() {
  const t = todayISO();
  const up = parties().filter(p => p.date >= t);
  let h = '<div class="card">';
  h += '<div class="spread"><h2 style="margin:0">Coming up</h2><span class="tiny muted">parties and meals out</span></div>';
  if (up.length) {
    h += '<div style="margin-top:10px">';
    up.forEach(p => {
      const days = Math.max(1, daysBetween(t, p.date));
      const per = Math.ceil((+p.kcal || 0) / days);
      const idx = (S.party || []).indexOf(p);
      h += '<div class="kv"><span class="small">' + esc(p.name || 'A party') + '<br><span class="tiny muted">' + pretty(p.date) + ' \u00b7 about ' + kcal(+p.kcal || 0) + ' extra \u00b7 ' + kcal(per) + ' a day until then</span></span><button class="linkish tiny" data-act="party-del" data-i="' + idx + '">Remove</button></div>';
    });
    h += '</div>';
  } else {
    h += '<p class="small muted" style="margin:8px 0 0">A party or a meal out coming up? Add it and the days before make room for it.</p>';
  }
  h += '<div class="grid2" style="margin-top:12px"><input class="wide" id="party-name" placeholder="What, e.g. Diwali party"><input class="wide" id="party-date" type="date" min="' + t + '"></div>';
  h += '<div class="grid2" style="margin-top:8px"><input class="wide" id="party-kcal" inputmode="numeric" placeholder="Extra calories, e.g. 800"><button class="btn gold" data-act="party-add">Add</button></div>';
  h += '<p class="tiny muted" style="margin:10px 0 0">Whatever is extra gets set aside over the days before, and never takes the day under ' + kcal(floorKcal()) + '. A heavy night that has already happened is evened out over the next few days the same way.</p>';
  h += '</div>';
  return h;
}

/* ---------- printable report ---------- */
/* ---------- one exercise at a time ---------- */
const STRETCHES = [
  ['Doorway chest stretch', 'Forearms on the frame, elbows at shoulder height. Step through until you feel the chest open. 30 seconds each side.'],
  ['Child\u2019s pose or a dead hang', 'Knees down, hips back, arms long, and breathe into the ribs. 45 seconds. A dead hang works too if the bar is there.'],
  ['Standing quad stretch', 'Hold the ankle behind you, knees together, hips tall. 30 seconds each side.'],
  ['Hip flexor stretch', 'Half kneel, tuck the back hip under, squeeze that glute. 30 seconds each side.'],
  ['Two minutes down', 'On your back, knees bent, hands on the belly. Slow breaths in through the nose. That is the session done.']
];

let PLAY = null, PLAY_TICK = null;

function playDay() { return PLAN[dayKey(PLAY.date)]; }
function playSets(date, ex) { return setsFor(date, ex.id) || []; }
function playDoneCount(sets, ex) { let n = 0; for (let s = 0; s < ex.sets; s++) if (sets[s] && typeof sets[s].r === 'number') n++; return n; }

function playStart(date, i) {
  PLAY = { date: date || todayISO(), i: i || 0, restUntil: 0 };
  playRender();
  const b = el('player'); if (b) b.scrollTop = 0;
}

function playClose() {
  PLAY = null;
  if (PLAY_TICK) { clearInterval(PLAY_TICK); PLAY_TICK = null; }
  const box = el('player');
  if (box) { box.hidden = true; box.innerHTML = ''; }
  renderToday();
}

function playRender() {
  const box = el('player');
  if (!box) return;
  if (!PLAY) { box.hidden = true; box.innerHTML = ''; return; }
  const day = playDay();
  if (PLAY.stretch) {
    let hs = '<div class="ptop"><span class="pcount">Stretches</span><button class="btn sm quiet" data-act="play-close">Close</button></div>';
    hs += '<div class="pname">Stretch it out</div>';
    hs += '<div class="pmeta">Five minutes, unhurried. Breathe out into each one.</div>';
    hs += '<div style="margin-top:16px">';
    STRETCHES.forEach((x, n) => {
      hs += '<div style="padding:12px 0;border-top:1px solid var(--line)"><div class="small" style="font-weight:600">' + (n + 1) + '. ' + esc(x[0]) + '</div>';
      hs += '<div class="tiny muted" style="margin-top:4px;line-height:1.5">' + esc(x[1]) + '</div></div>';
    });
    hs += '</div>';
    hs += '<button class="pbig" data-act="play-finish">Finish the session</button>';
    hs += '<div class="prow"><button data-act="play-prev">Back to the last exercise</button></div>';
    box.innerHTML = hs;
    box.hidden = false;
    return;
  }
  const ex = day.items[PLAY.i];
  if (!ex) { playClose(); return; }
  const sets = ensureSets(PLAY.date, ex.id, ex.sets);
  const done = playDoneCount(sets, ex);
  const si = Math.min(done, ex.sets - 1);
  const cur = sets[si] || {};
  const prev = si > 0 ? sets[si - 1] : null;
  const tg = target(ex), last = lastText(ex);
  const le = lastEntry(ex.id, todayISO());
  const leW = le && le.sets ? (le.sets.find(x => x && x.w) || {}).w : null;
  const wv = (cur.w !== null && cur.w !== undefined) ? cur.w : (prev && prev.w ? prev.w : (tg.w || leW || ''));
  const rv = (cur.r !== null && cur.r !== undefined) ? cur.r : (prev && prev.r ? prev.r : ex.hi);
  const resting = PLAY.restUntil > Date.now();
  const exDone = done >= ex.sets;

  let h = '<div class="ptop"><span class="pcount">Exercise ' + (PLAY.i + 1) + ' of ' + day.items.length + '</span>';
  h += '<button class="btn sm quiet" data-act="play-close">Close</button></div>';
  h += '<div class="pname">' + esc(ex.name) + '</div>';
  h += '<div class="pmeta">' + ex.sets + ' sets of ' + ex.lo + ' to ' + ex.hi + ' reps &middot; ' + ex.rest + 's rest</div>';
  if (last) h += '<div class="plast">Last time, ' + shortDate(last.date) + ': ' + esc(last.text) + '</div>';
  if (tg.ready) h += '<div class="plast" style="color:var(--gold2)">Go up to ' + tg.w + ' kg today</div>';
  if (ex.how) h += '<p class="phow">' + esc(ex.how) + '</p>';

  h += '<div class="pdots">';
  for (let s = 0; s < ex.sets; s++) h += '<i class="' + (s < done ? 'on' : '') + '"></i>';
  h += '</div>';

  if (resting) {
    h += '<div class="prest"><span>Rest</span><b id="prest-left">' + restLeft() + '</b></div>';
  }

  h += '<div class="pfields">';
  h += '<label><span class="cap">Kg</span><input class="plnum" id="pw" inputmode="decimal" value="' + (wv === '' ? '' : wv) + '" placeholder="kg"></label>';
  h += '<label><span class="cap">Reps</span><input class="plnum" id="pr" inputmode="numeric" value="' + rv + '"></label>';
  h += '</div>';

  if (exDone) {
    h += '<button class="pbig" data-act="play-next">' + (PLAY.i + 1 < day.items.length ? 'Next exercise' : 'Stretches to finish') + '</button>';
  } else if (resting) {
    h += '<button class="pbig" data-act="play-skiprest">Skip the rest</button>';
  } else {
    h += '<button class="pbig" data-act="play-set">Set ' + (si + 1) + ' done</button>';
  }

  h += '<div class="prow">';
  h += '<button data-act="play-prev"' + (PLAY.i === 0 ? ' disabled style="opacity:.4"' : '') + '>Back</button>';
  if (exDone) h += '<button data-act="play-skip" disabled style="opacity:.4">Skip</button>';
  else h += '<button data-act="play-skip">Skip this exercise</button>';
  h += '</div>';

  box.innerHTML = h;
  box.hidden = false;
  if (!PLAY_TICK) PLAY_TICK = setInterval(() => {
    const l = el('prest-left');
    if (!PLAY) { clearInterval(PLAY_TICK); PLAY_TICK = null; return; }
    if (PLAY.restUntil > Date.now()) { if (l) l.textContent = restLeft(); }
    else if (PLAY.restUntil) { PLAY.restUntil = 0; playAfterRest(); }
  }, 500);
}

function restLeft() {
  const ms = Math.max(0, PLAY.restUntil - Date.now());
  const s = Math.ceil(ms / 1000);
  return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
}

function playAfterRest() {
  PLAY.restUntil = 0;
  const day = playDay();
  const ex = day.items[PLAY.i];
  const sets = playSets(PLAY.date, ex);
  if (playDoneCount(sets, ex) >= ex.sets) {
    if (PLAY.i + 1 < day.items.length) PLAY.i++;
    else { PLAY.stretch = true; }
  }
  playRender();
}

function playSetDone() {
  const day = playDay(), ex = day.items[PLAY.i], date = PLAY.date;
  const sets = ensureSets(date, ex.id, ex.sets);
  const done = playDoneCount(sets, ex);
  const si = Math.min(done, ex.sets - 1);
  const wEl = el('pw'), rEl = el('pr');
  const w = parseFloat(String(wEl ? wEl.value : '').replace(',', '.'));
  const r = parseInt(String(rEl ? rEl.value : '').replace(/[^0-9]/g, ''), 10);
  if (!r) { toast('How many reps?'); return; }
  sets[si] = { w: isFinite(w) ? Math.round(w * 10) / 10 : null, r: r };
  save();
  PLAY.restUntil = Date.now() + (ex.rest || 60) * 1000;
  playRender();
}

function todayNudge() {
  const t = todayISO();
  const ft = foodTotals(t);
  const hr = new Date().getHours();
  const last = sleepLast();
  const m = last && !last.open ? sleepMins(last) : null;
  if (m !== null && m < 360) return 'Short night, ' + minsWords(m) + '. Take a little off the top set today and keep the walk easy.';
  if (ft.kcal > S.target + 200) return 'Over the target by ' + (ft.kcal - S.target) + ' kcal today. A lighter dinner and the walk level it off.';
  const left = S.protein - ft.protein;
  if (hr >= 15 && left >= 40) return 'Protein is ' + left + ' g behind and the day is going. Curd and a scoop is about 30 g, and paneer or dal at dinner closes it.';
  if (hr >= 19 && ft.kcal === 0) return 'Nothing logged today. Even a rough entry keeps the week honest.';
  return '';
}
function reportRows(pairs) {
  return '<table>' + pairs.filter(p => p[1] !== null && p[1] !== undefined && p[1] !== '').map(p => '<tr><td class="k">' + p[0] + '</td><td class="v">' + p[1] + '</td></tr>').join('') + '</table>';
}
function reportHtml() {
  const t = todayISO();
  const j = journeyFacts();
  const st = bodyStats();
  const nf = n => Number(n).toLocaleString('en-GB');
  let sessions = 0, sets = 0;
  for (let i = 0; i < 7; i++) { const sd = setsDone(addDays(t, -i)); if (sd.done > 0) { sessions++; sets += sd.done; } }
  const ups = [];
  Object.keys(PLAN).forEach(k => PLAN[k].items.forEach(ex => {
    const now = bestWeight(ex.id, addDays(t, -6), t);
    const before = bestWeight(ex.id, addDays(t, -13), addDays(t, -7));
    if (now !== null && before !== null && now > before) ups.push(ex.name + ' ' + now + ' kg');
  }));
  let fDays = 0, kc = 0, pr = 0, cb = 0, fa = 0, fb = 0, water = 0, masala = 0;
  for (let i = 0; i < 7; i++) {
    const d = addDays(t, -i), ft = foodTotals(d), fd = foodDay(d);
    if (ft.kcal > 0) { fDays++; kc += ft.kcal; pr += ft.protein; cb += ft.carbs; fa += ft.fat; fb += ft.fibre; }
    water += (fd.waterMl || 0);
    if (fd.masala) masala++;
  }
  const av = n => fDays ? Math.round(n / fDays) : 0;
  let sDays = 0, sSum = 0, sHit = 0, walkDays = 0;
  for (let i = 0; i < 7; i++) {
    const d = addDays(t, -i), v = daySteps(d);
    if (v) { sDays++; sSum += v; if (v >= stepTarget()) sHit++; }
    if ((S.walks || {})[d]) walkDays++;
  }
  const nights = (S.sleep || []).filter(r => !r.open && sleepMins(r) !== null && r.wakeDate >= addDays(t, -6));
  const sleepAvg = nights.length ? Math.round(nights.reduce((n, r) => n + sleepMins(r), 0) / nights.length) : null;
  const urges = urgeWeek();
  const up = urges.filter(u => u.outcome === 'passed').length, ua = urges.filter(u => u.outcome === 'ate').length;
  const vik = (S.vik || [])[(S.vik || []).length - 1];

  let h = '<div class="report">';
  h += '<div class="rhead"><div class="rtitle">Rudra</div><div class="rsub">How we are doing \u00b7 ' + pretty(t) + ' \u00b7 week ' + weekNo() + '</div></div>';

  h += '<h3>Weight</h3>';
  h += reportRows([
    ['Started at', j.startW !== null ? kg(j.startW) + ' kg' : null],
    ['This morning', j.now !== null ? kg(j.now) + ' kg' : null],
    ['Down', j.lost > 0 ? kg(j.lost) + ' kg' : (j.startW !== null ? 'not yet' : null)],
    ['To go', j.togo !== null ? (j.togo > 0 ? kg(j.togo) + ' kg to ' + kg(j.goalW) + ' kg' : 'at goal weight') : null],
    ['7 day average', st.thisWeek !== null ? kg(st.thisWeek) + ' kg' : 'not enough weights yet'],
    ['Change on last week', st.delta !== null ? (st.delta < 0 ? 'down ' : 'up ') + kg(Math.abs(st.delta)) + ' kg' : 'not yet'],
    ['Body fat', fatLatest() ? fatLatest().v + '% on ' + pretty(fatLatest().date) : 'not logged yet'],
    ['Body fat change', (fatLatest() && fatFirst() && fatLatest().date !== fatFirst().date) ? (function () { const d = Math.round((fatLatest().v - fatFirst().v) * 10) / 10; return d === 0 ? 'no change' : (d < 0 ? 'down ' : 'up ') + Math.abs(d) + '% since ' + pretty(fatFirst().date); })() : null]
  ]);

  h += '<h3>Training</h3>';
  h += reportRows([
    ['Sessions in the last 7 days', sessions + ' of 5 planned'],
    ['Sets logged', sets ? String(sets) : 'none yet'],
    ['Lifts that went up', ups.length ? ups.join(', ') : 'none this week']
  ]);
  h += '<p class="rnote">No max lifts, no holding your breath. 1 to 2 reps left in the tank.</p>';

  h += '<h3>Walking</h3>';
  h += reportRows([
    ['Steps averaged', sDays ? nf(Math.round(sSum / sDays)) + ' a day' : 'none typed in yet'],
    ['Days at ' + nf(stepTarget()) + ' or more', sDays ? sHit + ' of the last 7' : 'none yet'],
    ['Walk ticked', walkDays + ' of the last 7 days']
  ]);
  h += '<p class="rnote">35 to 40 minutes and ' + nf(stepTarget()) + ' steps a day, separate from the session.</p>';

  h += '<h3>Food</h3>';
  h += reportRows([
    ['Days logged', fDays + ' of 7'],
    ['Calories averaged', fDays ? kcal(av(kc)) + ' against ' + kcal(S.target) : 'nothing logged yet'],
    ['Protein averaged', fDays ? av(pr) + ' g against ' + S.protein + ' g' : 'nothing logged yet'],
    ['Carbs \u00b7 fat \u00b7 fibre', fDays ? av(cb) + ' g \u00b7 ' + av(fa) + ' g \u00b7 ' + av(fb) + ' g' : 'nothing logged yet'],
    ['Water', water ? (Math.round(water / 100) / 10).toFixed(1) + ' L over the seven days' : 'nothing logged yet'],
    ['Masala tea', masala + (masala === 1 ? ' day' : ' days') + ' of 7, the one a day'],
    ['One plate, no seconds', j.plateDays + ' of the last 7 days']
  ]);

  h += '<h3>Sleep and the head</h3>';
  h += reportRows([
    ['Sleep averaged', sleepAvg !== null ? minsWords(sleepAvg) + ' over ' + nights.length + (nights.length === 1 ? ' night' : ' nights') : 'nothing recorded yet'],
    ['Still time', j.sits ? mins(j.sits) + ' this week' : 'none yet'],
    ['Snack urges', urges.length ? up + ' passed, ' + ua + ' eaten' : 'none logged'],
    ['Dosha balance', vik ? vikTitle(vik) + ' (' + pretty(vik.date) + ')' : 'not checked yet']
  ]);

  const change = [];
  if (fDays < 5) change.push('Food went in on ' + fDays + ' of 7 days. The averages only mean something when the logging is regular, so make that the job this week.');
  if (fDays && av(pr) < S.protein - 10) change.push('Protein averaged ' + av(pr) + ' g against ' + S.protein + ' g. Put the protein on the plate first at every meal and it closes itself.');
  if (sDays && Math.round(sSum / sDays) < 8000) change.push('Steps averaged ' + nf(Math.round(sSum / sDays)) + '. Two fifteen minute walks, morning and after dinner, would take that past ten thousand.');
  if (sleepAvg !== null && sleepAvg < 420) change.push('Sleep averaged ' + minsWords(sleepAvg) + '. Under seven hours pushes the hunger and the snacking, so the bedtime comes first.');
  if (sessions < 3) change.push(sessions + ' sessions in seven days. Three is the floor that holds the muscle while the weight comes off.');
  if (!change.length) change.push('Everything that matters is in range this week. Keep it exactly as it is.');
  h += '<div class="rwhat"><h3>What I would change</h3><ul>' + change.slice(0, 3).map(x => '<li>' + esc(x) + '</li>').join('') + '</ul></div>';

  h += '<p class="rfoot">Built from what you logged in Rudra. Traditional and general guidance, not medical advice. If something hurts, stop and see your GP.</p>';
  h += '</div>';
  return h;
}
/* ---------- the report he can hand to his PT ---------- */
function ptSections(kind) {
  const t = todayISO();
  const j = journeyFacts();
  const st = bodyStats();
  const nf = n => Number(n).toLocaleString('en-GB');
  const secs = [];
  if (kind === 'pt') {
    const w = [];
    if (j.startW !== null) w.push('Start weight: ' + kg(j.startW) + ' kg' + (S.start && S.start <= todayISO() ? ' on ' + pretty(S.start) : ''));
    if (st.thisWeek !== null) w.push('Seven day average: ' + kg(st.thisWeek) + ' kg');
    if (st.delta !== null) w.push('Change on the week before: ' + (st.delta < 0 ? 'down ' : 'up ') + kg(Math.abs(st.delta)) + ' kg');
    if (j.goalW !== null) w.push('Goal: ' + kg(j.goalW) + ' kg' + (j.togo !== null && j.togo > 0 ? ', ' + kg(j.togo) + ' kg to go' : ''));
    const fl = fatLatest();
    if (fl) w.push('Body fat: ' + fl.v + '% on ' + pretty(fl.date));
    milestoneRows().forEach(m => w.push('Chunk, ' + pretty(m.date) + ': ' + kg(m.kg) + ' kg (' + m.state + ')'));
    const upP2 = parties().filter(p => p.date >= t);
    if (upP2.length) w.push('Coming up: ' + upP2.map(p => (p.name || 'a party') + ' on ' + pretty(p.date) + ', about ' + kcal(+p.kcal || 0) + ' extra').join('; '));
    secs.push(['Where I am', w.length ? w : ['Nothing logged yet.']]);

    let sessions = 0, sets = 0;
    for (let i = 0; i < 7; i++) { const sd = setsDone(addDays(t, -i)); if (sd.done > 0) { sessions++; sets += sd.done; } }
    const ups = [];
    Object.keys(PLAN).forEach(k => PLAN[k].items.forEach(ex => {
      const now = bestWeight(ex.id, addDays(t, -6), t);
      const before = bestWeight(ex.id, addDays(t, -13), addDays(t, -7));
      if (now !== null && before !== null && now > before) ups.push(ex.name + ' ' + now + ' kg');
    }));
    secs.push(['Training, last seven days', [
      'Sessions: ' + sessions + ' of 5 planned',
      'Sets logged: ' + (sets || 'none'),
      'Went up: ' + (ups.length ? ups.join(', ') : 'nothing this week')
    ]]);

    const sTg = stepTarget();
    let sDays = 0, sSum = 0, sHit = 0, walkDays = 0;
    for (let i = 0; i < 7; i++) {
      const d = addDays(t, -i), v = daySteps(d);
      if (v) { sDays++; sSum += v; if (v >= sTg) sHit++; }
      if ((S.walks || {})[d]) walkDays++;
    }
    secs.push(['Walking', [
      'Target: ' + nf(sTg) + ' steps a day',
      'Average: ' + (sDays ? nf(Math.round(sSum / sDays)) : 'nothing typed in') ,
      'Days at target: ' + sHit + ' of 7',
      'Walk ticked: ' + walkDays + ' of 7'
    ]]);

    let fDays = 0, kc = 0, pr = 0, cb = 0, fa = 0, fb = 0, water = 0, isab = 0;
    for (let i = 0; i < 7; i++) {
      const d = addDays(t, -i), ft = foodTotals(d), fd = foodDay(d);
      if (ft.kcal > 0) { fDays++; kc += ft.kcal; pr += ft.protein; cb += ft.carbs; fa += ft.fat; fb += ft.fibre; }
      water += (fd.waterMl || 0);
      isab += ((fd.isab && fd.isab.lunch) ? 1 : 0) + ((fd.isab && fd.isab.dinner) ? 1 : 0);
    }
    const av = n => fDays ? Math.round(n / fDays) : 0;
    secs.push(['Food, last seven days', [
      'Days logged: ' + fDays + ' of 7',
      'Calories: ' + (fDays ? kcal(av(kc)) + ' a day against a target of ' + kcal(S.target) : 'nothing logged'),
      'Protein: ' + (fDays ? av(pr) + ' g against ' + S.protein + ' g' : 'nothing logged'),
      'Carbs, fat, fibre: ' + (fDays ? av(cb) + ' g, ' + av(fa) + ' g, ' + av(fb) + ' g' : 'nothing logged'),
      'Water: ' + (water ? (Math.round(water / 100) / 10).toFixed(1) + ' L over the week' : 'nothing logged'),
      'Isabgol: ' + isab + ' of 14'
    ]]);

    const nights = (S.sleep || []).filter(r => !r.open && sleepMins(r) !== null && r.wakeDate >= addDays(t, -6));
    secs.push(['Sleep', nights.length
      ? ['Nights recorded: ' + nights.length, 'Average: ' + minsWords(Math.round(nights.reduce((n, r) => n + sleepMins(r), 0) / nights.length))]
      : ['Nothing recorded yet']]);

    let pDays = 0;
    for (let i = 0; i < 7; i++) if ((S.plate || {})[addDays(t, -i)]) pDays++;
    const urges = urgeWeek();
    const vik = (S.vik || [])[(S.vik || []).length - 1];
    secs.push(['Habits', [
      'One plate, no seconds: ' + pDays + ' of 7',
      'Snack urges: ' + urges.filter(u => u.outcome === 'passed').length + ' passed, ' + urges.filter(u => u.outcome === 'ate').length + ' eaten',
      'Dosha check: ' + (vik ? vikTitle(vik) + ' on ' + pretty(vik.date) : 'not done yet')
    ]]);

    const shows = [];
    if (fDays < 5) shows.push('Food went in on ' + fDays + ' of 7 days, so the averages are thin.');
    if (fDays && av(pr) < S.protein - 10) shows.push('Protein averaged ' + av(pr) + ' g against ' + S.protein + ' g.');
    if (sDays && Math.round(sSum / sDays) < sTg) shows.push('Steps averaged ' + nf(Math.round(sSum / sDays)) + ' against a target of ' + nf(sTg) + '.');
    if (nights.length && Math.round(nights.reduce((n, r) => n + sleepMins(r), 0) / nights.length) < 420) shows.push('Sleep averaged under seven hours.');
    if (sessions < 3) shows.push('Sessions: ' + sessions + ' in seven days.');
    if (st.delta !== null && st.delta < -1.2) shows.push('Losing faster than a kilo a week, which is quicker than planned.');
    secs.push(['What the record shows together', shows.length ? shows : ['Nothing stood out this week.']]);
    secs.push(['For my PT', [
      'Is the calorie target still right?',
      'What should change in the plan for the next three months?',
      'Anything in these numbers worth a closer look?'
    ]]);
  } else {
    const dayLine = d => {
      const ft = foodTotals(d), fd = foodDay(d), sd = setsDone(d);
      const parts = [];
      if (ft.kcal) parts.push(kcal(ft.kcal) + ' kcal, ' + Math.round(ft.protein) + ' g protein');
      const sv = daySteps(d);
      if (sv) parts.push(nf(sv) + ' steps');
      const sl = (S.sleep || []).find(r => r.wakeDate === d && !r.open && sleepMins(r) !== null);
      if (sl) parts.push('slept ' + minsWords(sleepMins(sl)));
      if (sd.done) parts.push(sd.done + ' of ' + sd.total + ' sets');
      const hab = [];
      if ((S.plate || {})[d]) hab.push('one plate');
      if (fd.isab && fd.isab.lunch) hab.push('isabgol lunch');
      if (fd.isab && fd.isab.dinner) hab.push('isabgol dinner');
      if (fd.masala) hab.push('masala tea');
      if (hab.length) parts.push(hab.join(', '));
      return parts.join(' \u00b7 ');
    };
    const rows = [];
    for (let i = 13; i >= 0; i--) {
      const d = addDays(t, -i);
      const line = dayLine(d);
      rows.push(pretty(d) + ': ' + (line || 'nothing logged'));
    }
    secs.push(['Day by day, two weeks', rows]);
  }
  return secs;
}
function ptText(kind) {
  const t = todayISO();
  const title = kind === 'pt' ? 'Summary for my PT' : 'My record, last two weeks';
  const out = ['RUDRA \u00b7 ' + title, pretty(addDays(t, kind === 'pt' ? -6 : -13)) + ' to ' + pretty(t), 'Written on this phone from what I logged. Not a diagnosis.', ''];
  ptSections(kind).forEach(s => { out.push(s[0].toUpperCase()); s[1].forEach(l => out.push('  ' + l)); out.push(''); });
  out.push('Nothing here is uploaded. It comes from my own record.');
  return out.join('\n');
}
function ptHtml(kind) {
  const t = todayISO();
  const title = kind === 'pt' ? 'Summary for my PT' : 'My record, last two weeks';
  let h = '<div class="report"><div class="rhead"><div class="rtitle">Rudra</div><div class="rsub">' + title + ' \u00b7 ' + pretty(addDays(t, kind === 'pt' ? -6 : -13)) + ' to ' + pretty(t) + '</div></div>';
  ptSections(kind).forEach(sec => {
    h += '<h3>' + esc(sec[0]) + '</h3><table>' + sec[1].map(l => '<tr><td class="k" colspan="2">' + esc(l) + '</td></tr>').join('') + '</table>';
  });
  h += '<p class="rfoot">Written on this phone from what I logged. Nothing is uploaded. Not medical advice.</p></div>';
  return h;
}
function openPT(kind) {
  const w = el('printwrap');
  if (!w) return;
  w.innerHTML = ptHtml(kind);
  setTimeout(() => { try { window.print(); } catch (e) { toast('Printing is not available here'); } }, 80);
}
function copyPT(kind) {
  const text = ptText(kind);
  const done = () => toast('Copied. Paste it to your PT');
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(text).then(done).catch(() => fallback()); return; }
  } catch (e) {}
  fallback();
  function fallback() {
    const ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); done(); } catch (e) { toast('Copy did not work'); }
    ta.remove();
  }
}

function openReport() {
  const w = el('printwrap');
  if (!w) return;
  w.innerHTML = reportHtml();
  setTimeout(() => { try { window.print(); } catch (e) { toast('Printing is not available here'); } }, 80);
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
  const sw = S.ptSwap && S.ptSwap[ex.id];
  if (sw) h += '<div class="note" style="margin-top:10px">Your PT says: instead of this, ' + esc(sw.to) + '.' + (sw.why ? ' ' + esc(sw.why) : '') + ' <button class="linkish tiny" data-act="pt-undo-change" data-id="' + ex.id + '" data-kind="swap">Undo</button></div>';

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
  autoCalorieCheck();
  const st = bodyStats();
  const adv = calorieAdvice(st);
  let h = '<div class="brand">Body<small>Weight, body fat, plate</small></div>';
  h += '<div class="rule"></div>';

  h += '<div class="card">';
  h += '<h2>This morning</h2>';
  const fl = fatLatest();
  h += '<div class="row"><input class="wide num" id="weigh" inputmode="decimal" placeholder="' + (st.thisWeek ? kg(st.thisWeek) : '75.0') + '" value="' + (S.weights[t] !== undefined ? S.weights[t] : '') + '">';
  h += '<button class="btn gold" data-act="save-weight">Save</button></div>';
  h += '<div class="row" style="margin-top:8px"><input class="wide num" id="fatp" inputmode="decimal" placeholder="' + (fl ? 'Body fat ' + fl.v + '%' : 'Body fat %') + '" value="' + (S.bodyFat[t] !== undefined ? S.bodyFat[t] : '') + '">';
  h += '<span class="tiny muted" style="min-width:62px;text-align:right">' + (fl ? 'last ' + fl.v + '%' : '%') + '</span></div>';
  h += '<p class="tiny muted" style="margin:10px 0 0">First thing, after the loo, before food or drink. Same scales, same spot. Only the weekly average counts.</p>';
  h += '</div>';

  h += '<div class="card">';
  h += '<h2>Your week</h2>';
  if (st.thisWeek !== null) {
    h += '<div class="kv"><span>7 day average</span><b class="num">' + kg(st.thisWeek) + ' kg</b></div>';
    h += '<div class="kv"><span>Week before</span><b class="num">' + (st.lastWeek !== null ? kg(st.lastWeek) + ' kg' : 'not enough yet') + '</b></div>';
    h += '<div class="kv"><span>Change</span><b class="num">' + (st.delta !== null ? (st.delta < 0 ? 'down ' : 'up ') + kg(Math.abs(st.delta)) + ' kg' : 'not yet') + '</b></div>';
    const sw0 = +S.startKg > 0 ? +S.startKg : null, gw0 = +S.goalKg > 0 ? +S.goalKg : null;
    const pct = (sw0 !== null && gw0 !== null && sw0 > gw0) ? Math.max(0, Math.min(100, (sw0 - st.thisWeek) / (sw0 - gw0) * 100)) : 0;
    h += '<div class="bar"><i style="width:' + pct + '%"></i></div>';
    h += '<div class="tiny muted">' + (sw0 !== null ? kg(sw0) + ' kg at the start' : 'Set your start weight in About you') + (gw0 !== null ? ', ' + kg(gw0) + ' kg the goal.' : '.') + (gw0 !== null && st.thisWeek > gw0 ? ' ' + kg(st.thisWeek - gw0) + ' kg to go.' : (gw0 !== null ? ' Goal weight reached.' : '')) + '</div>';
    h += calAutoCard();
    const fL = fatLatest(), fF = fatFirst(), fA = fatWeekAvg();
    if (fL) {
      h += '<div class="kv" style="margin-top:10px"><span>Body fat</span><b class="num">' + fL.v + '%</b></div>';
      if (fA !== null) h += '<div class="kv"><span>Body fat average</span><b class="num">' + (Math.round(fA * 10) / 10) + '%</b></div>';
      if (fF && fF.date !== fL.date) {
        const fd = Math.round((fL.v - fF.v) * 10) / 10;
        h += '<div class="kv"><span>Body fat since ' + shortDate(fF.date) + '</span><b class="num">' + (fd === 0 ? 'no change' : (fd < 0 ? 'down ' : 'up ') + Math.abs(fd) + '%') + '</b></div>';
      }
    }
  } else {
    h += '<p class="small muted">No weights logged yet. Enter this morning\'s weight above and the averages start building.</p>';
  }
  h += '</div>';

  h += milestonesCard();

  h += '<div class="card">';
  h += '<div class="spread"><h2 style="margin:0">Take this to your PT</h2><span class="tiny muted">on this phone</span></div>';
  h += '<p class="small muted" style="margin:8px 0 10px">Two pages you can hand over: a summary of where you are, and the plain record day by day. Print, save as a PDF, or copy the words and paste them.</p>';
  h += '<div class="grid2"><button class="btn gold" data-act="pt-summary">Summary for my PT</button><button class="btn" data-act="pt-record">My record, two weeks</button></div>';
  h += '<div class="grid2" style="margin-top:10px"><button class="btn quiet" data-act="pt-copy">Copy the summary</button><button class="btn quiet" data-act="pt-copy-record">Copy the record</button></div>';
  h += '</div>';

  h += '<div class="card">';
  h += '<div class="spread"><h2 style="margin:0">How we are doing</h2><span class="tiny muted">A4</span></div>';
  h += '<p class="small muted" style="margin:8px 0 10px">One clean page: weight and body fat, training, walking, food, sleep, and what I would change. Print it or save it as a PDF.</p>';
  h += '<button class="btn gold wide" data-act="print-report">Print my progress</button>';
  h += '</div>';

  h += '<div class="card">';
  h += '<div class="spread"><h2 style="margin:0">Your plate</h2><span class="chip soft">' + kcal(S.target) + ' kcal</span></div>';
  h += '<p class="small" style="margin:8px 0 0">' + S.protein + ' g protein, ' + S.carbs + ' g carbs, ' + S.fat + ' g fat, ' + S.fibre + ' g fibre. Never below ' + kcal(floorKcal()) + '. Eating window 8:00 AM to 7:00 PM.</p>';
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
      h += '<div class="kv"><span>' + pretty(d) + '</span><b class="num">' + kg(S.weights[d]) + ' kg' + (typeof S.bodyFat[d] === 'number' ? ' <span class="tiny muted">' + S.bodyFat[d] + '%</span>' : '') + '</b></div>';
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
  h += '<div class="row" style="gap:6px"><button class="btn sm" data-act="export">Save a copy</button><button class="btn sm quiet" data-act="import">Load a copy</button></div>';
  h += '<input type="file" id="impfile" accept="application/json" style="display:none">';
  h += '</div>';

  el('app').innerHTML = h;
}

/* ---------- Plan ---------- */

function renderPlan() {
  let h = '<div class="brand">Plan<small>The Rudra Transformation</small></div>';
  h += '<div class="rule"></div>';

  h += installCard();

  const pr = profile();
  h += '<h3>About you</h3><div class="card">';
  h += '<p class="tiny muted" style="margin:0 0 10px">This stays on your phone. Nothing here is in the app itself, so leave it empty and the app stays general.</p>';
  h += '<div class="kv"><span class="small">Name</span><input class="num" style="width:150px;text-align:right" data-prof="name" value="' + esc(pr.name) + '" placeholder="name"></div>';
  h += '<div class="kv"><span class="small">Age</span><input class="num" style="width:80px;text-align:right" inputmode="numeric" data-prof="age" value="' + esc(pr.age) + '" placeholder="years"></div>';
  h += '<div class="kv"><span class="small">Ayurvedic base</span><input class="num" style="width:150px;text-align:right" data-prof="dosha" value="' + esc(pr.dosha) + '" placeholder="Pitta-Vata"></div>';
  h += '<div class="kv"><span class="small">How you eat</span><input class="num" style="width:150px;text-align:right" data-prof="diet" value="' + esc(pr.diet) + '" placeholder="vegetarian"></div>';
  h += '<div class="kv"><span class="small">Anything to train around</span><input class="num" style="width:150px;text-align:right" data-prof="conditions" value="' + esc(pr.conditions) + '" placeholder="tablets"></div>';
  h += '<div class="kv"><span class="small">Start weight</span><input class="num" id="startkg" style="width:80px;text-align:right" inputmode="decimal" value="' + (+S.startKg > 0 ? S.startKg : '') + '" placeholder="kg"></div>';
  h += '<div class="kv"><span class="small">Goal weight</span><input class="num" id="goalkg" style="width:80px;text-align:right" inputmode="decimal" value="' + (+S.goalKg > 0 ? S.goalKg : '') + '" placeholder="kg"></div>';
  h += '<button class="btn gold wide" style="margin-top:12px" data-act="save-profile">Save about you</button>';
  h += '</div>';

  h += '<h3>The long game</h3><div class="card">';
  PHASES.forEach(p => { h += '<div class="kv" style="display:block"><b>' + esc(p[0]) + '</b><div class="small muted" style="margin-top:2px">' + esc(p[1]) + '</div></div>'; });
  h += '<div class="kv" style="display:block"><b>No crash dieting</b><div class="small muted" style="margin-top:2px">There is time. Keep losing 0.4 to 0.5 kg a week.</div></div>';
  h += '</div>';

  h += '<h3>The years ahead</h3>' + yearsHtml(+todayISO().slice(0, 4));

  h += '<h3>What you are building</h3><div class="card">' +
    '<div class="small muted">Build the back first: wide, V-shaped and lean enough that the lines sit clean. Hold the weight through the last stretch, and keep the last two months before any big date free of new work.</div>' +
    '</div>';

  h += '<h3>Diet and fasting</h3><div class="card"><ul class="small">' +
    '<li><b>Daily targets:</b> ' + kcal(S.target) + ' kcal, ' + S.protein + ' g protein, ' + S.carbs + ' g carbs, ' + S.fat + ' g fat, ' + S.fibre + ' g fibre.</li>' +
    '<li><b>Floor:</b> never below ' + kcal(floorKcal()) + ' in a day.</li>' +
    '<li><b>Eating window:</b> 8:00 AM to 7:00 PM. Training at 12:00, a cup of tea before it, a high-protein meal at about 12:45.</li>' +
    '<li><b>Zero</b> sweets, biscuits, cakes and chocolate. Cut added sugar wherever possible.</li>' +
    '<li><b>Bread and rice</b> stay as measured sides: 1 to 2 wholemeal rotis, or 100 to 150 g cooked rice.</li>' +
    '<li><b>Protein at every meal,</b> 30 to 40 g a time. Build every plate around it first.</li>' +
    '<li><b>The plate:</b> warm, cooked, moist and mildly spiced. Half the plate cooked vegetables, a quarter dal, paneer, curd or soya, a quarter rice, roti or millet.</li>' +
    '<li><b>One plate, no seconds.</b> Fill it once, eat it sitting, then stop. Fruit or water if you are hungry twenty minutes later.</li>' +
    '<li><b>No snacks.</b> Three meals inside the window. When an urge comes, use the pause on Today: one breath, water, ten minutes.</li>' +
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

  h += '<h3>Supplements</h3><div class="card">';
  h += '<div class="kv" style="display:block"><b>Multivitamin</b><div class="small muted" style="margin-top:2px">One a day, with breakfast, so it is absorbed with food. Tick it on Today. It covers the small gaps while you eat less; it does not replace food.</div></div>';
  h += '<div class="kv" style="display:block"><b>Vitamin D</b><div class="small muted" style="margin-top:2px">About 10 micrograms a day is the usual UK winter dose. If you already take a vitamin D tablet, that is your vitamin D. Read the multivitamin label: if it also has vitamin D, do not take both at full dose. Either pick a multivitamin without it, or take the multivitamin and skip the vitamin D that day. The aim is around 10 micrograms a day in total.</div></div>';
  h += '<div class="kv" style="display:block"><b>What not to do</b><div class="small muted" style="margin-top:2px">No mega-doses, nothing doubled up, and do not take a multivitamin and a separate vitamin A or iron on top. If you take any regular tablets, check with the pharmacist that nothing clashes. Iron only if a blood test says you need it.</div></div>';
  h += '<div class="kv" style="display:block"><b>Protein first</b><div class="small muted" style="margin-top:2px">Food does the work: ' + S.protein + ' g of protein a day. A supplement is the small print, not the plan.</div></div>';
  h += '</div>';

  h += aiCardHtml();

  h += googleCardHtml();

  h += '<h3>Before you start</h3><div class="card"><ul class="small">' +
    '<li>Tell your GP you are cutting weight, as any regular tablets may need reviewing as it drops.</li>' +
    '<li>Stop and speak to the GP if you feel dizzy or light-headed.</li>' +
    '</ul></div>';

  h += '<h3>How each move works</h3><div class="card">';
  h += '<p class="small">Every move has a <b>How it works</b> button with the cues and the usual mistakes. Tap it in Today, or on a day above.</p>';
  h += '<p class="small muted">For the full picture, each move also opens on <b>Kasrat</b>, a free site with 196 moves on a body you can turn and strip down to the muscles. Nothing to sign up for.</p>';
  h += '<a class="btn wide" href="' + KASRAT + '" target="_blank" rel="noopener">Open Kasrat</a>';
  h += '</div>';

  h += '<p class="tiny muted" style="margin-top:22px">Rudra. Your log stays on this phone.</p>';

  el('app').innerHTML = h;
}

/* ---------- food ---------- */

/* Calories and protein against the plate. Local, like everything else.
   A food is either from the staples table below (typical values per 100 g, scaled by the grams he enters)
   or one he types in himself (calories and protein for the portion as he had it). */

const MEALS = [['breakfast', 'Breakfast'], ['lunch', 'Lunch'], ['dinner', 'Dinner'], ['snack', 'Snacks']];
/* the diary shows meals only. The snack slot stays in the data so anything logged before still counts. */
const MEAL_VIEW = MEALS.filter(m => m[0] !== 'snack');
function nearestMeal() {
  const hr = new Date().getHours();
  if (hr < 11) return 'breakfast';
  if (hr < 16) return 'lunch';
  return 'dinner';
}

const STAPLES = [
  // name, kcal, protein, fat, carbs, fibre (all per 100 g), a home portion in grams, what that portion is called
  ['Masala chai (milk + sugar)', 35, 1.7, 1.2, 4.6, 0, 300, 'cup'],
  ['Tea with milk', 12, 0.8, 0.4, 1.4, 0, 250, 'mug'],
  ['Chai, no sugar', 22, 1.3, 1, 1.8, 0, 150, 'cup'],
  ['Coffee with milk', 30, 2, 1.4, 2.6, 0, 250, 'mug'],
  ['Milk, semi-skimmed', 47, 3.5, 1.7, 4.8, 0, 250, 'glass'],
  ['Oat milk', 45, 0.3, 1.5, 6.7, 0.8, 250, 'glass'],
  ['Oats, dry', 389, 17, 7, 66, 10, 40, 'bowl'],
  ['Porridge made with milk', 110, 4.8, 3.2, 14, 1.7, 250, 'bowl'],
  ['Weetabix', 362, 12, 2, 69, 10, 19, 'biscuit'],
  ['Cornflakes', 378, 7, 0.9, 84, 3, 30, 'bowl'],
  ['Muesli', 370, 10, 6, 64, 8, 45, 'bowl'],
  ['Granola', 450, 10, 15, 62, 6, 45, 'bowl'],
  ['Egg, boiled', 143, 12.6, 9.5, 0.7, 0, 50, 'egg'],
  ['Egg, fried', 196, 13.6, 14.8, 0.6, 0, 55, 'egg'],
  ['Omelette, 2 eggs', 155, 11, 11.5, 0.5, 0, 120, 'omelette'],
  ['Roti / chapati', 300, 9, 7, 50, 7, 40, 'roti'],
  ['Phulka (no ghee)', 260, 9, 2.5, 50, 7, 30, 'phulka'],
  ['Roti with ghee', 340, 8.5, 11, 48, 6, 45, 'roti'],
  ['Paratha, plain', 320, 7, 13, 44, 6, 60, 'paratha'],
  ['Aloo paratha', 260, 6, 10, 36, 4, 100, 'paratha'],
  ['Naan', 300, 9, 6, 52, 2.5, 90, 'naan'],
  ['Wholemeal bread', 247, 13, 3.5, 37, 6, 40, 'slice'],
  ['White bread', 250, 9, 3, 49, 2.5, 36, 'slice'],
  ['Toast with butter', 330, 8, 11, 47, 3, 45, 'slice'],
  ['Rice, cooked', 130, 2.7, 0.3, 28, 0.4, 180, 'medium bowl'],
  ['Brown rice, cooked', 123, 2.7, 1, 23, 1.8, 180, 'bowl'],
  ['Basmati rice, dry', 350, 8, 0.9, 78, 1.2, 75, 'portion'],
  ['Jeera rice', 150, 3, 3.5, 26, 0.8, 180, 'bowl'],
  ['Vegetable pulao', 150, 3, 4, 25, 1.5, 200, 'plate'],
  ['Vegetable biryani', 160, 3.5, 5, 25, 1.6, 250, 'plate'],
  ['Dal, plain', 100, 6, 1.5, 14, 3.5, 200, 'bowl'],
  ['Dal tadka', 110, 5.5, 4, 12, 3.2, 200, 'bowl'],
  ['Chana masala', 140, 6.5, 5, 17, 5, 200, 'bowl'],
  ['Rajma', 120, 6, 3.5, 16, 5, 200, 'bowl'],
  ['Kadhi', 85, 3, 4, 8, 0.8, 200, 'bowl'],
  ['Sambar', 65, 3, 2, 8, 2.2, 200, 'bowl'],
  ['Rasam', 30, 1, 1, 4, 1, 200, 'bowl'],
  ['Aloo gobi', 95, 2.3, 4.5, 11, 2.6, 150, 'bowl'],
  ['Bhindi sabzi', 100, 2.2, 6, 9, 3, 150, 'bowl'],
  ['Mixed vegetable sabzi', 90, 2.5, 5, 8, 2.8, 150, 'bowl'],
  ['Palak paneer', 150, 7, 11, 5, 2, 200, 'bowl'],
  ['Matar paneer', 160, 7.5, 11, 8, 3, 200, 'bowl'],
  ['Paneer butter masala', 220, 8, 18, 6, 1.5, 200, 'bowl'],
  ['Paneer tikka', 230, 15, 17, 5, 0.5, 150, 'portion'],
  ['Raita', 60, 3, 3, 4, 0.5, 100, 'small bowl'],
  ['Dahi (plain yogurt)', 61, 3.5, 3.3, 4.7, 0, 125, 'small bowl'],
  ['Lassi, sweet', 90, 3, 2.5, 14, 0, 250, 'glass'],
  ['Chaas (buttermilk)', 25, 1.5, 1, 2.5, 0, 250, 'glass'],
  ['Idli', 130, 4, 0.4, 28, 1.5, 40, 'idli'],
  ['Dosa, plain', 170, 4, 5, 26, 1.5, 80, 'dosa'],
  ['Masala dosa', 180, 4, 7, 25, 2, 180, 'dosa'],
  ['Upma', 150, 3.5, 5, 22, 2.5, 200, 'bowl'],
  ['Poha', 160, 3, 4.5, 27, 1.5, 200, 'plate'],
  ['Khichdi', 120, 4.5, 2.5, 19, 2.5, 250, 'bowl'],
  ['Uttapam', 170, 4.5, 5, 26, 1.6, 120, 'uttapam'],
  ['Pav bhaji', 150, 3.5, 6, 20, 3, 250, 'plate with 2 pav'],
  ['Chole bhature', 280, 7, 14, 32, 5, 300, 'plate'],
  ['Samosa, vegetable', 260, 4.5, 14, 30, 3, 80, 'samosa'],
  ['Pakora, vegetable', 280, 6, 17, 24, 4, 30, 'pakora'],
  ['Dhokla', 160, 6, 3, 26, 2, 50, 'piece'],
  ['Besan chilla', 190, 9, 7, 22, 4, 70, 'chilla'],
  ['Papad, roasted', 370, 25, 6, 55, 6, 12, 'papad'],
  ['Chivda / namkeen', 480, 10, 24, 56, 4, 30, 'small bowl'],
  ['Kheer', 140, 4, 4, 22, 0.3, 150, 'bowl'],
  ['Gulab jamun', 330, 4, 12, 50, 0.5, 40, 'piece'],
  ['Jalebi', 400, 2, 14, 65, 0.3, 30, 'piece'],
  ['Potato, boiled', 87, 1.9, 0.1, 20, 1.8, 175, 'medium potato'],
  ['Jacket potato', 93, 2.5, 0.1, 21, 2.2, 180, 'medium potato'],
  ['Sweet potato, baked', 86, 1.6, 0.1, 20, 3, 180, 'medium'],
  ['Chips, oven', 160, 2.5, 5, 25, 2.5, 150, 'portion'],
  ['Peas, frozen', 81, 5.4, 0.4, 14, 5.5, 80, 'heaped spoon'],
  ['Spinach', 23, 2.9, 0.4, 3.6, 2.2, 30, 'handful'],
  ['Mixed vegetables, frozen', 65, 3.3, 0.6, 10, 3.5, 80, 'portion'],
  ['Broccoli', 34, 2.8, 0.4, 7, 2.6, 80, 'portion'],
  ['Cucumber', 15, 0.7, 0.1, 3.6, 0.5, 100, 'quarter cucumber'],
  ['Tomato', 18, 0.9, 0.2, 3.9, 1.2, 120, 'medium tomato'],
  ['Onion', 40, 1.1, 0.1, 9.3, 1.7, 150, 'medium onion'],
  ['Avocado', 160, 2, 15, 9, 7, 70, 'half avocado'],
  ['Banana', 89, 1.1, 0.3, 23, 2.6, 120, 'medium banana'],
  ['Apple', 52, 0.3, 0.2, 14, 2.4, 180, 'medium apple'],
  ['Orange', 47, 0.9, 0.1, 12, 2.4, 130, 'orange'],
  ['Pear', 57, 0.4, 0.1, 15, 3.1, 170, 'pear'],
  ['Grapes', 69, 0.7, 0.2, 18, 0.9, 80, 'handful'],
  ['Strawberries', 32, 0.7, 0.3, 7.7, 2, 80, 'handful'],
  ['Mango', 60, 0.8, 0.4, 15, 1.6, 150, 'half mango'],
  ['Blueberries', 57, 0.7, 0.3, 14, 2.4, 80, 'handful'],
  ['Dates', 280, 2.5, 0.4, 75, 8, 8, 'date'],
  ['Almonds', 579, 21, 50, 22, 12.5, 28, 'small handful'],
  ['Walnuts', 654, 15, 65, 14, 6.7, 28, 'small handful'],
  ['Cashews', 553, 18, 44, 30, 3.3, 28, 'small handful'],
  ['Peanuts', 567, 26, 49, 16, 8.5, 28, 'small handful'],
  ['Peanut butter', 588, 25, 50, 20, 6, 16, 'tbsp'],
  ['Whey protein', 383, 80, 6, 6, 0, 30, 'scoop'],
  ['Protein bar', 360, 30, 12, 35, 5, 60, 'bar'],
  ['Chickpeas, dry', 364, 19, 6, 61, 17, 50, 'portion'],
  ['Chana dal, dry', 360, 20, 5, 60, 11, 50, 'portion'],
  ['Moong dal, dry', 347, 24, 1.2, 63, 16, 50, 'portion'],
  ['Toor dal, dry', 343, 22, 1.7, 62, 15, 50, 'portion'],
  ['Kidney beans, cooked', 127, 8.7, 0.5, 22, 6.4, 80, 'heaped spoon'],
  ['Baked beans', 80, 4.7, 0.5, 13, 3.7, 200, 'half tin'],
  ['Hummus', 166, 8, 10, 14, 6, 30, '2 tbsp'],
  ['Pasta, cooked', 150, 5.5, 1, 30, 1.8, 200, 'plate'],
  ['Pizza, margherita', 250, 11, 10, 28, 2.3, 100, 'slice'],
  ['Cheese sandwich', 280, 12, 12, 30, 2, 130, 'sandwich'],
  ['Tomato soup', 55, 0.9, 2.5, 6, 1, 300, 'bowl'],
  ['Ghee', 900, 0, 100, 0, 0, 13, 'tbsp'],
  ['Butter', 717, 0.9, 81, 0.1, 0, 10, 'tsp'],
  ['Olive oil', 884, 0, 100, 0, 0, 14, 'tbsp'],
  ['Sunflower or mustard oil', 884, 0, 100, 0, 0, 14, 'tbsp'],
  ['Sugar', 400, 0, 0, 100, 0, 4, 'tsp'],
  ['Jam', 250, 0.4, 0.1, 60, 1, 15, 'tbsp'],
  ['Digestive biscuit', 480, 7, 22, 62, 3.5, 15, 'biscuit'],
  ['Rich tea biscuit', 450, 7, 14, 73, 2.5, 8, 'biscuit'],
  ['Crisps', 530, 6, 34, 50, 4, 25, 'bag'],
  ['Milk chocolate', 530, 7.5, 30, 58, 2, 25, '4 squares'],
  ['Cake, sponge', 380, 5, 17, 52, 1, 60, 'slice'],
  ['Cola', 42, 0, 0, 10.6, 0, 330, 'can'],
  ['Orange juice', 45, 0.7, 0.1, 10, 0.2, 200, 'glass'],
  ['Beer', 43, 0.5, 0, 3.6, 0, 568, 'pint'],
  ['Wine', 85, 0.1, 0, 2.6, 0, 175, 'glass']
].map(s => ({ name: s[0], k: s[1], p: s[2], f: s[3], c: s[4], b: s[5], serve: s[6], label: s[7] }));

let FOODDATE = null;   // the day open on the Food tab
let FOOD = null;       // the add/edit sheet

function foodDate() { return FOODDATE || todayISO(); }
function uid() { return 'f' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }

/* one day of food: the four meals, the water, whether he has closed it,
   whether there was nothing to log, and how each meal felt */
const FEEL = [['light', 'Light'], ['fine', 'Comfortable'], ['heavy', 'Heavy'], ['bloated', 'Bloated']];
const WATER_GOAL = 2000;   // millilitres a day: one 2 litre bottle, a little more on training days
const STEP_LADDER = [8000, 10000, 12000];   // the walk target climbs a rung at a time
const STEP_HITS_TO_CLIMB = 5;               // hit the current rung on 5 of the last 7 days and it goes up

function stepTarget() {
  const t = +S.stepTarget;
  return STEP_LADDER.indexOf(t) >= 0 ? t : STEP_LADDER[0];
}
function stepRungUp() {
  const i = STEP_LADDER.indexOf(stepTarget());
  return i >= 0 && i + 1 < STEP_LADDER.length ? STEP_LADDER[i + 1] : null;
}
function stepHits(target) {
  const t = todayISO();
  let n = 0;
  for (let i = 0; i < 7; i++) if (daySteps(addDays(t, -i)) >= target) n++;
  return n;
}
function stepCheck() {
  const cur = stepTarget(), next = stepRungUp();
  if (!next) return null;
  if (stepHits(cur) < STEP_HITS_TO_CLIMB) return null;
  if (S.stepTargetAt === todayISO()) return null;
  S.stepTarget = next;
  S.stepTargetAt = todayISO();
  S.stepClimbed = (S.stepClimbed || []).concat([{ date: todayISO(), from: cur, to: next }]).slice(-20);
  save();
  return next;
}

const BOTTLE = 2000;

function foodDay(date) {
  if (!S.food) S.food = {};
  if (!S.food[date]) S.food[date] = {};
  const d = S.food[date];
  MEALS.forEach(m => { if (!Array.isArray(d[m[0]])) d[m[0]] = []; });
  if (typeof d.waterMl !== 'number') d.waterMl = typeof d.water === 'number' ? d.water * 250 : 0;   // older days counted glasses
  delete d.water;
  if (typeof d.closed !== 'boolean') d.closed = false;
  if (typeof d.silent !== 'boolean') d.silent = false;
  if (!d.feel || typeof d.feel !== 'object' || Array.isArray(d.feel)) d.feel = {};
  return d;
}

function feelOf(date, slot) { const d = foodDay(date); return Array.isArray(d.feel[slot]) ? d.feel[slot] : []; }
function feelWords(list) {
  return (list || []).map(k => (FEEL.find(f => f[0] === k) || [k, k])[1].toLowerCase()).join(', ');
}

function mealItems(date, slot) {
  const d = S.food && S.food[date];
  return (d && d[slot]) ? d[slot] : [];
}

/* one rounding rule for the whole food side */
function r0(n) { return Math.round(+n || 0); }
function r1(n) { return Math.round((+n || 0) * 10) / 10; }

function foodTotals(date) {
  let kc = 0, pr = 0, fa = 0, ca = 0, fi = 0, bare = 0, n = 0;
  MEALS.forEach(m => mealItems(date, m[0]).forEach(f => {
    kc += +f.kcal || 0; pr += +f.protein || 0; fa += +f.fat || 0; ca += +f.carbs || 0; fi += +f.fibre || 0;
    n++;
    if (!(+f.protein > 0 || +f.fat > 0 || +f.carbs > 0 || +f.fibre > 0)) bare++;
  }));
  return { kcal: r0(kc), protein: r1(pr), fat: r1(fa), carbs: r1(ca), fibre: r1(fi), bare: bare, n: n };
}

/* the words he might use for the same food, so "curd" finds the dahi and "chawal" finds the rice */
const ALIAS = {
  curd: ['dahi', 'yogurt'], curds: ['dahi'], dahi: ['yogurt'], yoghurt: ['yogurt'], yogurt: ['yoghurt'],
  chawal: ['rice'], roti: ['chapati', 'phulka'], chapati: ['roti'], phulka: ['roti'], parata: ['paratha'],
  daal: ['dal'], dhal: ['dal'], subzi: ['sabzi'], sabzi: ['vegetable'], bhaji: ['sabzi'],
  anda: ['egg'], chai: ['tea'], tea: ['chai'], namkeen: ['chivda'], tarka: ['tadka'],
  protein: ['whey'], scoop: ['whey'], pint: ['beer'], can: ['cola'], oj: ['orange juice'],
  sabji: ['sabzi'], murgi: ['chicken'], doodh: ['milk'], paneer: ['paneer']
};

function foodWords(s) { return String(s || '').toLowerCase().split(/[^a-z0-9]+/).filter(Boolean); }

function foodMatch(name, q) {
  const words = foodWords(name);
  if (!words.length) return false;
  const qs = foodWords(q);
  if (!qs.length) return true;
  return qs.every(w => {
    const alts = [w].concat(ALIAS[w] || []);
    return alts.some(a => words.some(x => x.indexOf(a) === 0));
  });
}

/* names that start with what he typed come first: "dal t" is dal tadka before toor dal */
function foodScore(name, q) {
  const words = foodWords(name), qs = foodWords(q);
  if (!qs.length) return 1;
  let s = 0;
  qs.forEach(w => {
    const alts = [w].concat(ALIAS[w] || []);
    if (alts.some(a => words[0].indexOf(a) === 0)) s += 6;
    else if (alts.some(a => words.some(x => x.indexOf(a) === 0))) s += 3;
    else s += 1;
  });
  return s - Math.min(4, Math.max(0, words.length - qs.length) * 0.5);
}

/* his own foods first: everything he has logged before, most recent first,
   then the packets he has scanned, then the staples table */
function recentFoods() {
  const out = [], seen = {};
  const dates = Object.keys(S.food || {}).sort().reverse();
  for (let i = 0; i < dates.length; i++) {
    for (let m = 0; m < MEALS.length; m++) {
      const list = mealItems(dates[i], MEALS[m][0]);
      for (let j = list.length - 1; j >= 0; j--) {
        const f = list[j], key = String(f.name || '').toLowerCase();
        if (!key || seen[key]) continue;
        seen[key] = 1;
        if (f.base) out.push(Object.assign({}, f.base, { mine: true }));
        else if (typeof f.k === 'number') out.push({ name: f.name, k: f.k, p: f.p, f: f.f, c: f.c, b: f.b, serve: f.grams || f.serve || 100, label: f.label || 'portion', mine: true });
        else out.push({ name: f.name, fixed: true, kcal: f.kcal, protein: f.protein, fat: f.fat, carbs: f.carbs, fibre: f.fibre, mine: true });
      }
    }
  }
  return out.slice(0, 40);
}

function foodSuggestions(q) {
  const query = String(q || '').trim();
  const out = [], seen = {};
  const push = c => {
    const key = String(c.name || '').toLowerCase();
    if (!key || seen[key]) return;
    if (query && !foodMatch(c.name, query)) return;
    seen[key] = 1;
    out.push(Object.assign({}, c, { score: foodScore(c.name, query) }));
  };
  (S.favs || []).forEach(push);
  (S.dishes || []).forEach(push);
  recentFoods().forEach(push);
  (S.found || []).forEach(push);
  STAPLES.forEach(push);
  out.sort((a, b) => ((b.mine ? 1 : 0) - (a.mine ? 1 : 0)) || (b.score - a.score));
  return out.slice(0, 8);
}

function amountLabel(c, g) {
  const serve = c.serve || 100, lab = c.label || 'portion';
  if (lab === '100 g') return Math.round(g) + ' g';
  if (Math.abs(g - serve) < 0.5) return '1 ' + lab;
  const n = g / serve;
  if (Math.abs(n - Math.round(n)) < 0.02 && Math.round(n) > 1) return Math.round(n) + ' x ' + lab;
  if (Math.abs(n - 0.5) < 0.02) return 'half ' + lab;
  return Math.round(g) + ' g';
}

/* everything is kept per 100 g and scaled by the grams he ate, so the same plate
   always gives the same numbers, whichever way it was added */
function candMacros(c, g) {
  const x = (+g || 0) / 100;
  return { kcal: r0((+c.k || 0) * x), protein: r1((+c.p || 0) * x), fat: r1((+c.f || 0) * x), carbs: r1((+c.c || 0) * x), fibre: r1((+c.b || 0) * x) };
}

/* the macros behind one entry, as plain facts. An AI estimate says "about" */
function entryMacros(f) {
  const pre = f.ai ? 'about ' : '';
  const bits = [];
  if (+f.protein > 0) bits.push(pre + r0(f.protein) + ' g protein');
  if (+f.carbs > 0) bits.push(pre + r0(f.carbs) + ' g carbs');
  if (+f.fat > 0) bits.push(pre + r0(f.fat) + ' g fat');
  if (+f.fibre > 0) bits.push(pre + r0(f.fibre) + ' g fibre');
  return bits.join(' \u00b7 ') || (+f.kcal > 0 ? 'no macro numbers' : '');
}

/* what the plate added up to, against his goals */
function goalLine(tot) {
  const bits = [r0(tot.protein) + ' of ' + S.protein + ' g protein'];
  if (S.carbs) bits.push(r0(tot.carbs) + ' of ' + S.carbs + ' g carbs');
  if (S.fat) bits.push(r0(tot.fat) + ' of ' + S.fat + ' g fat');
  if (S.fibre) bits.push(r0(tot.fibre) + ' of ' + S.fibre + ' g fibre');
  return bits.join(' \u00b7 ') + (tot.bare ? ' \u00b7 ' + tot.bare + (tot.bare === 1 ? ' entry' : ' entries') + ' without macro numbers' : '');
}

/* ---------- barcode ----------
   Camera scan with the browser's own detector, or the number typed off the packet.
   The lookup is Open Food Facts: free, no key, and it answers with per 100 g numbers. */

let SCAN = null;   // {stream, timer}

function scanStop() {
  if (!SCAN) return;
  if (SCAN.timer) clearInterval(SCAN.timer);
  if (SCAN.stream) SCAN.stream.getTracks().forEach(t => { try { t.stop(); } catch (e) {} });
  SCAN = null;
}

function canScan() { return ('BarcodeDetector' in window) && navigator.mediaDevices && navigator.mediaDevices.getUserMedia; }

async function scanStart() {
  if (SCAN) return;
  if (!canScan()) { if (FOOD) { FOOD.scanMsg = 'This browser cannot scan with the camera. Type the number off the packet instead.'; renderFoodSheet(); } return; }
  const v = el('scan-cam');
  if (!v) return;
  try {
    SCAN = { stream: await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false }), timer: null };
  } catch (e) {
    if (FOOD) { FOOD.scanMsg = 'The camera was not allowed. Type the number off the packet instead.'; renderFoodSheet(); }
    return;
  }
  v.srcObject = SCAN.stream;
  try { await v.play(); } catch (e) {}
  let det = null;
  try { det = new BarcodeDetector({ formats: ['ean_13', 'ean_8', 'upc_a', 'upc_e', 'code_128'] }); } catch (e) { det = null; }
  if (!det) { scanStop(); return; }
  SCAN.timer = setInterval(async () => {
    try {
      const c = await det.detect(v);
      if (c && c[0] && c[0].rawValue) { const code = c[0].rawValue; scanStop(); lookupBarcode(code); }
    } catch (e) {}
  }, 350);
}

function packetFrom(j) {
  const pr = j && j.product;
  if (!pr) return null;
  const nu = pr.nutriments || {};
  let k = Number(nu['energy-kcal_100g']);
  if (!(k > 0)) { const kj = Number(nu['energy_100g'] || nu['energy-kj_100g']); if (kj > 0) k = kj / 4.184; }
  const p = Number(nu['proteins_100g']);
  if (!(k > 0)) return null;
  if (k > 900 || k < 0) return null;
  const name = String(pr.product_name || '').trim();
  if (!name) return null;
  const brand = String(pr.brands || '').split(',')[0].trim();
  let packet = 0;
  const qty = String(pr.product_quantity || pr.quantity || '').match(/(\d+(?:\.\d+)?)\s*(g|ml)\b/i);
  if (qty && Number(qty[1]) > 0 && Number(qty[1]) <= 2000) packet = Math.round(Number(qty[1]));
  const num = v => (Number(v) > 0 ? Math.round(Number(v) * 10) / 10 : 0);
  return { name: name + (brand ? ' (' + brand + ')' : ''), k: Math.round(k), p: num(p),
    f: num(nu['fat_100g']), c: num(nu['carbohydrates_100g']), b: num(nu['fiber_100g'] || nu['fibre_100g']),
    serve: 100, label: '100 g', packet: packet, src: 'Open Food Facts' };
}

async function lookupBarcode(code) {
  if (!FOOD) return;
  const digits = String(code || '').replace(/\D/g, '');
  if (!digits) { toast('Type the number off the packet'); return; }
  scanStop();
  const kept = (S.found || []).find(f => f.code === digits);
  if (kept) {
    FOOD.cand = Object.assign({}, kept);
    FOOD.step = 'amount';
    FOOD.grams = kept.serve || 100;
    FOOD.scanMsg = '';
    renderFoodSheet();
    toast('Saved packet');
    return;
  }
  if (navigator.onLine === false) {
    FOOD.scanMsg = 'You are offline. Barcodes are looked up online, so type the calories off the packet instead.';
    renderFoodSheet();
    return;
  }
  FOOD.scanBusy = true;
  FOOD.scanMsg = 'Looking up ' + digits + '...';
  renderFoodSheet();
  let got = null, failed = false;
  try {
    const r = await fetch('https://world.openfoodfacts.org/api/v2/product/' + digits + '.json?fields=product_name,brands,nutriments,quantity,product_quantity,serving_size', { headers: { 'Accept': 'application/json' } });
    if (r.ok) { const j = await r.json(); if (j && j.status !== 0) got = packetFrom(j); }
    else failed = true;
  } catch (e) { failed = true; }
  if (!FOOD) return;
  FOOD.scanBusy = false;
  if (!got) {
    FOOD.scanMsg = failed
      ? 'The lookup did not answer. Check the signal, or enter the numbers yourself.'
      : 'No packet found for ' + digits + '. Enter the numbers yourself.';
    renderFoodSheet();
    return;
  }
  got.code = digits;
  S.found = (S.found || []).filter(f => f.code !== digits);
  S.found.unshift(got);
  if (S.found.length > 60) S.found.length = 60;
  save();
  FOOD.cand = got;
  FOOD.step = 'amount';
  FOOD.grams = got.serve || 100;
  FOOD.scanMsg = '';
  renderFoodSheet();
}

/* an add is easy to take back, so nothing he does in a hurry sticks */
function undoBar(msg, fn) {
  Array.from(document.querySelectorAll('.undo')).forEach(x => x.remove());
  const u = document.createElement('div');
  u.className = 'undo';
  u.setAttribute('role', 'status');
  u.innerHTML = '<span>' + esc(msg) + '</span><button type="button">Undo</button>';
  document.body.appendChild(u);
  u.querySelector('button').onclick = () => { u.remove(); fn(); };
  setTimeout(() => { if (u.parentNode) u.remove(); }, 6000);
}

/* ---------- the Food tab ---------- */

/* the last seven days, as small columns, so he can see the shape of the week */
function weekStripHtml() {
  const t = todayISO();
  const days = [];
  for (let i = 6; i >= 0; i--) days.push(addDays(t, -i));
  const vals = days.map(k => { const d = foodDay(k); const v = foodTotals(k).kcal; return (d.silent && !v) ? (+S.target || 0) : v; });
  const top = Math.max(S.target || 0, Math.max.apply(null, vals.concat([1])));
  let h = '<div class="card tight"><div class="between"><span class="small">The last seven days</span><span class="tiny muted">' + kcal(S.target) + ' a day</span></div>';
  h += '<div class="weekstrip">';
  days.forEach((k, i) => {
    const v = vals[i], pct = Math.max(v > 0 ? 6 : 0, Math.round(v / top * 100));
    h += '<button class="wk' + (k === t ? ' today' : '') + '" data-act="food-day" data-date="' + k + '" aria-label="' + pretty(k) + ', ' + kcal(v) + ' calories">';
    h += '<span class="b"><i style="height:' + pct + '%"></i></span>';
    h += '<span class="v">' + (v ? kcal(v) : '\u2013') + '</span>';
    h += '<span class="d">' + DAYNAME[dayKey(k)].slice(0, 1) + '</span>';
    h += '</button>';
  });
  h += '</div>';
  const logged = vals.filter(v => v > 0);
  if (logged.length) {
    const avgK = Math.round(logged.reduce((a, b) => a + b, 0) / logged.length);
    const prs = days.map(k => foodTotals(k).protein).filter(v => v > 0);
    const avgP = prs.length ? Math.round(prs.reduce((a, b) => a + b, 0) / prs.length) : 0;
    h += '<p class="tiny muted" style="margin:10px 0 0">' + kcal(avgK) + ' kcal and ' + avgP + ' g protein a day, over ' + logged.length + ' logged ' + (logged.length === 1 ? 'day' : 'days') + '.</p>';
  } else {
    h += '<p class="tiny muted" style="margin:10px 0 0">Nothing logged in the last seven days yet.</p>';
  }
  h += '</div>';
  return h;
}

/* the dosha check: five questions on the last week, scored against the base dosha he set.
   Traditional Ayurvedic pointers only, food guidance, nothing medical and no remedies. */
const VIK_Q = [
  ['How has sleep been?', ['Light and broken, or the mind keeps going', 'Sound, but I wake hot or sharp', 'Deep and heavy, hard to wake']],
  ['And digestion?', ['Gas, bloating, or up and down', 'Loose, or burning and acidic', 'Slow and heavy after eating']],
  ['How do you feel in the weather?', ['Cold hands and feet', 'Hot, and I dislike the heat', 'Cool and clammy, or heavy']],
  ['This week, the mood?', ['Anxious or scattered', 'Short-tempered or critical', 'Flat, dull, or holding on']],
  ['Skin and thirst?', ['Dry skin, little thirst', 'Warm skin, very thirsty, rashes', 'Cool, moist, oily, little thirst']]
];
const VIK_KEY = ['v', 'p', 'k'];
const VIK_NAME = { v: 'Vata', p: 'Pitta', k: 'Kapha' };
const VIK_TIPS = {
  v: ['Warm, moist and cooked: soups, dal, ghee, cooked grains, root vegetables.',
      'Regular times, sitting down to eat. Less raw salad, dry snacks and cold drinks.'],
  p: ['Cooler and milder: rice, cucumber, coconut, coriander, sweet fruit, water at room temperature.',
      'Less chilli, vinegar, deep-fried food and salt.'],
  k: ['Lighter and drier: more vegetables and pulses, warm and well spiced.',
      'Less dairy, fried food and sweets, and a smaller dinner.']
};
let VIK = { on: false, i: 0, ans: [] };

function vikScore(ans) {
  const s = { v: 0, p: 0, k: 0 };
  ans.forEach(a => { const k = VIK_KEY[a]; if (k) s[k]++; });
  return s;
}
function vikTitle(s) {
  const top = Math.max(s.v, s.p, s.k);
  const up = VIK_KEY.filter(k => s[k] === top).map(k => VIK_NAME[k]);
  if (up.length === 3) return 'Vata, Pitta and Kapha are all level';
  return up.join(' and ') + (up.length > 1 ? ' are both up' : ' is up');
}
function vikCardHtml() {
  let h = '<div class="card">';
  if (VIK.on) {
    const q = VIK_Q[VIK.i] || VIK_Q[0];
    h += '<div class="between"><span class="small" style="font-weight:600">Where you are this week</span><span class="tiny muted">' + (VIK.i + 1) + ' of 5</span></div>';
    h += '<p class="small" style="margin:8px 0 2px">' + q[0] + '</p>';
    q[1].forEach((opt, j) => {
      h += '<button class="btn" data-act="vik-answer" data-v="' + j + '" style="width:100%;justify-content:flex-start;text-align:left;margin-top:8px;padding:13px 14px;min-height:48px">' + opt + '</button>';
    });
    h += '<div class="between" style="margin-top:8px">';
    h += VIK.i ? '<button class="linkish tiny" data-act="vik-back">Back</button>' : '<span></span>';
    h += '<button class="linkish tiny" data-act="vik-cancel">Cancel</button></div>';
    h += '</div>';
    return h;
  }
  const last = (S.vik || [])[0];
  h += '<div class="small" style="font-weight:600">Your balance</div>';
  if (!last) {
    h += '<p class="small" style="margin:6px 0 0">Five questions on the last week show where you actually are, and the food pointers follow the answer.</p>';
    h += '<button class="btn sm" data-act="vik-start" style="margin-top:12px">Check my balance</button>';
    h += '</div>';
    return h;
  }
  const s = last.scores || { v: 0, p: 0, k: 0 };
  h += '<p class="small" style="margin:6px 0 0"><b>' + vikTitle(s) + '</b> this week.' + (profile().dosha ? ' Your base is still ' + esc(profile().dosha) + '.' : '') + '</p>';
  const top = Math.max(s.v, s.p, s.k);
  const up = VIK_KEY.filter(k => s[k] === top && top > 0);
  (up.length === 3 ? VIK_KEY : up).forEach(k => {
    VIK_TIPS[k].forEach(t => { h += '<p class="tiny muted" style="margin:8px 0 0">' + t + '</p>'; });
  });
  h += '<p class="tiny muted" style="margin:10px 0 0">Traditional Ayurvedic pointers, not medical advice. They still have to fit ' + kcal(S.target) + ' kcal and ' + S.protein + ' g protein.</p>';
  h += '<div class="between" style="margin-top:12px"><span class="tiny muted">Checked ' + pretty(last.date) + '</span>';
  h += '<button class="linkish tiny" data-act="vik-start">Check again</button></div>';
  h += '</div>';
  return h;
}

/* the snack pause: not a rule, a look. One breath, hunger or habit, water, ten minutes. */
let SNACK = { on: false, step: 0, kind: '' };
const SNACK_WAIT = 10 * 60 * 1000;

function urgeWeek() {
  const t = todayISO();
  const since = Date.now() - 7 * 24 * 3600 * 1000;
  return (S.urge || []).filter(u => u.date >= addDays(t, -6) && u.ts >= since);
}
function snackWaiting() {
  const w = S.snackWait;
  if (!w || !w.ts) return null;
  const left = SNACK_WAIT - (Date.now() - w.ts);
  if (left < -30 * 60 * 1000) return null;
  return { left: left };
}
function snackCardHtml() {
  const passed = urgeWeek().filter(u => u.outcome === 'passed').length;
  const w = snackWaiting();
  let h = '<div class="card">';
  if (!SNACK.on && !w) {
    h += '<div class="small" style="font-weight:600">I want to snack</div>';
    h += '<p class="small" style="margin:6px 0 0">Not a rule, a pause. One breath, then look at it once before you decide.</p>';
    h += '<button class="btn wide" data-act="snack-start" style="margin-top:12px">I want to snack</button>';
    if (passed) h += '<p class="tiny muted" style="margin:10px 0 0">' + passed + (passed === 1 ? ' urge has' : ' urges have') + ' passed this week.</p>';
    h += '</div>';
    return h;
  }
  if (w && !SNACK.on) {
    const m = Math.ceil(w.left / 60000);
    h += '<div class="small" style="font-weight:600">' + (w.left > 0 ? 'Waiting' : 'Ten minutes are up') + '</div>';
    h += '<p class="small" style="margin:6px 0 0">' + (w.left > 0 ? m + ' more minute' + (m === 1 ? '' : 's') + '. Sit with it. It usually goes.' : 'Still want it? Then decide, not drift.') + '</p>';
    h += '<div class="grid2" style="margin-top:12px">';
    h += '<button class="btn quiet" data-act="snack-ate">I am eating something</button>';
    h += '<button class="btn gold" data-act="snack-passed">It passed</button>';
    h += '</div></div>';
    return h;
  }
  h += '<div class="between"><span class="small" style="font-weight:600">Before you eat</span><span class="tiny muted">' + (SNACK.step + 1) + ' of 3</span></div>';
  if (SNACK.step === 0) {
    h += '<p class="small" style="margin:8px 0 0">One slow breath. In through the nose, out slowly, longer than the in.</p>';
    h += '<button class="btn wide" data-act="snack-next" style="margin-top:12px">I have breathed</button>';
  } else if (SNACK.step === 1) {
    h += '<p class="small" style="margin:8px 0 0">Is this hunger, or something else?</p>';
    h += '<button class="btn wide" data-act="snack-kind" data-k="hunger" style="margin-top:12px">Proper hunger</button>';
    h += '<button class="btn wide" data-act="snack-kind" data-k="habit" style="margin-top:8px">Habit, or a feeling</button>';
  } else if (SNACK.kind === 'habit') {
    h += '<p class="small" style="margin:8px 0 0">Then it is not food. Water or hibiscus tea, then ten minutes.</p>';
    h += '<div class="grid2" style="margin-top:12px">';
    h += '<button class="btn quiet" data-act="snack-water">Water, 250 ml</button>';
    h += '<button class="btn quiet" data-act="snack-tea">Hibiscus tea</button>';
    h += '</div>';
    h += '<button class="btn wide" data-act="snack-wait" style="margin-top:10px">Start ten minutes</button>';
  } else {
    h += '<p class="small" style="margin:8px 0 0">Then eat, sitting down, one plate. Water first, then food, and stop at the plate.</p>';
    h += '<div class="grid2" style="margin-top:12px">';
    h += '<button class="btn quiet" data-act="snack-water">Water, 250 ml</button>';
    h += '<button class="btn gold" data-act="snack-ate">Log it under ' + (MEALS.find(m => m[0] === nearestMeal()) || ['', 'a meal'])[1] + '</button>';
    h += '</div>';
  }
  h += '<div style="margin-top:10px"><button class="linkish tiny" data-act="snack-cancel">Never mind</button></div>';
  h += '</div>';
  return h;
}

/* sleep: one tap at bedtime, one on waking, and both times can be corrected afterwards */
function nowHM() {
  const d = new Date(), p = n => String(n).padStart(2, '0');
  return p(d.getHours()) + ':' + p(d.getMinutes());
}
function hmMin(t) {
  const m = /^(\d{1,2}):(\d{2})$/.exec(String(t || ''));
  if (!m) return null;
  return (+m[1]) * 60 + (+m[2]);
}
function sleepMins(rec) {
  if (!rec || !rec.bedTime || !rec.wakeTime) return null;
  const b = hmMin(rec.bedTime), w = hmMin(rec.wakeTime);
  if (b === null || w === null) return null;
  let d = w - b;
  if (d < 0) d += 24 * 60;
  return d > 0 && d < 24 * 60 ? d : null;
}
function minsWords(m) {
  if (m === null) return '';
  const h = Math.floor(m / 60), mm = m % 60;
  if (!h) return mm + ' min';
  return h + ' h' + (mm ? ' ' + mm + ' m' : '');
}
function sleepOpen() { return (S.sleep || []).find(r => r.open) || null; }
function sleepLast() { return (S.sleep || []).find(r => !r.open) || null; }

function daySteps(date) {
  const v = Math.round(Number((S.steps || {})[date]) || 0);
  return v > 0 ? Math.min(v, 200000) : 0;
}
function stepsCardHtml(date) {
  const v = daySteps(date);
  const tgt = stepTarget();
  const pct = Math.max(0, Math.min(100, v / tgt * 100)).toFixed(1);
  const nf = n => Number(n).toLocaleString('en-GB');
  let h = '<div class="card">';
  h += '<div class="between"><span class="small" style="font-weight:600">Steps</span><span class="tiny muted">' + (v ? nf(v) + ' of ' + nf(tgt) : 'target ' + nf(tgt)) + '</span></div>';
  h += '<div class="kv" style="margin-top:10px"><label class="tiny muted" for="stepin">Today</label>';
  h += '<input id="stepin" class="stepsnum num" type="number" inputmode="numeric" min="0" max="200000" step="1" placeholder="0" value="' + (v ? v : '') + '" data-steps="' + esc(date) + '" aria-label="Steps today"></div>';
  h += '<div class="goalbar" style="margin-top:10px"><i style="width:' + pct + '%"></i></div>';
  h += '<p class="tiny muted" style="margin:6px 0 0">' + (v >= tgt ? 'Target reached. The walk counts itself.' : v ? nf(tgt - v) + ' to go.' : (googleOn() ? 'Sync it from Google, or type it in. Either way it stays on this phone.' : 'Type the number your phone shows. It keeps itself for the day.')) + '</p>';
  const nx = stepRungUp();
  h += '<p class="tiny muted" style="margin:6px 0 0">' + (nx ? nf(stepHits(tgt)) + ' of the last 7 days at ' + nf(tgt) + '. ' + STEP_HITS_TO_CLIMB + ' and it goes to ' + nf(nx) + '.' : 'The top rung. ' + nf(tgt) + ' a day, and the walk ticks itself.') + '</p>';
  if (googleOn()) {
    h += '<button class="btn sm wide" style="margin-top:10px" data-act="google-sync">' + (GMSG.busy ? 'Reading from Google\u2026' : 'Sync today\u2019s steps from Google') + '</button>';
    if (GMSG.text) h += '<p class="tiny" style="margin:6px 0 0;color:' + (GMSG.err ? 'var(--red)' : 'var(--muted)') + '">' + esc(GMSG.text) + '</p>';
  }
  h += '</div>';
  return h;
}

function sleepCardHtml() {
  const open = sleepOpen(), last = sleepLast();
  let h = '<div class="card">';
  h += '<div class="small" style="font-weight:600">Sleep</div>';
  if (open) {
    h += '<p class="small" style="margin:6px 0 0">You went to sleep at ' + esc(open.bedTime) + '. Tap awake when you get up, and correct the time if the phone went down first.</p>';
    h += '<div class="kv" style="margin-top:10px"><label class="tiny muted" for="sbed">Bed</label>';
    h += '<input id="sbed" type="time" value="' + esc(open.bedTime) + '" data-sleep="' + esc(open.id) + '" data-f="bed"></div>';
    h += '<button class="btn gold wide" data-act="sleep-wake" style="margin-top:12px">I\u2019m awake</button>';
    h += '</div>';
    return h;
  }
  if (last && last.wakeTime) {
    const m = sleepMins(last);
    h += '<p class="small" style="margin:6px 0 0">Last night: <b>' + minsWords(m) + '</b>, ' + esc(last.bedTime) + ' to ' + esc(last.wakeTime) + '.</p>';
    h += '<div class="kv" style="margin-top:10px"><label class="tiny muted" for="sbed2">Bed</label>';
    h += '<input id="sbed2" type="time" value="' + esc(last.bedTime) + '" data-sleep="' + esc(last.id) + '" data-f="bed"></div>';
    h += '<div class="kv" style="margin-top:6px"><label class="tiny muted" for="swake2">Awake</label>';
    h += '<input id="swake2" type="time" value="' + esc(last.wakeTime) + '" data-sleep="' + esc(last.id) + '" data-f="wake"></div>';
    h += '<button class="btn wide" data-act="sleep-bed" style="margin-top:12px">Going to sleep</button>';
    h += '</div>';
    return h;
  }
  h += '<p class="small" style="margin:6px 0 0">One tap at bedtime, one when you get up. The hours work themselves out, and both times can be corrected.</p>';
  h += '<button class="btn wide" data-act="sleep-bed" style="margin-top:12px">Going to sleep</button>';
  h += '</div>';
  return h;
}

function renderFood() {
  const date = foodDate(), t = todayISO();
  const tot = foodTotals(date);
  const dayTgt = eatTarget(date);
  const left = dayTgt - tot.kcal;
  const pct = v => Math.max(0, Math.min(100, v));
  const row = (lab, cls, val, goal, unit) => {
    const p = goal ? pct(val / goal * 100) : 0;
    return '<div class="mrow"><span class="mlab">' + lab + '</span><span class="mbar"><i class="' + cls + '" style="width:' + p + '%"></i></span><span class="mval num">' + val + ' / ' + goal + ' ' + unit + '</span></div>';
  };

  let h = '<div class="brand">Food<small>What you ate, and what it added up to</small></div>';
  h += '<div class="rule"></div>';

  h += '<div class="between" style="margin:14px 0 0">';
  h += '<button class="btn sm" data-act="food-prev" aria-label="day before">&lsaquo;</button>';
  h += '<div style="text-align:center"><b>' + (date === t ? 'Today' : DAYNAME[dayKey(date)]) + '</b><div class="tiny muted">' + pretty(date) + '</div></div>';
  h += '<button class="btn sm" data-act="food-next" aria-label="day after"' + (date >= t ? ' disabled style="opacity:.35"' : '') + '>&rsaquo;</button>';
  h += '</div>';

  h += '<div class="card day">';
  h += '<div class="eyebrow">' + (date === t ? 'Today so far' : pretty(date)) + '</div>';
  h += '<div class="dnum num">' + (left >= 0 ? kcal(left) : '-' + kcal(-left)) + '<span class="unit">' + (left >= 0 ? 'kcal left' : 'kcal over') + '</span></div>';
  h += '<div class="mtrack">';
  h += row('Calories', '', kcal(tot.kcal), kcal(dayTgt), 'kcal');
  h += row('Protein', 'p', r0(tot.protein), S.protein, 'g');
  h += row('Carbs', 'c', r0(tot.carbs), S.carbs, 'g');
  h += row('Fat', 'f', r0(tot.fat), S.fat, 'g');
  h += row('Fibre', 'b', r0(tot.fibre), S.fibre, 'g');
  h += '</div>';
  if (tot.bare) h += '<p class="tiny muted" style="margin:12px 0 0">' + tot.bare + (tot.bare === 1 ? ' entry has' : ' entries have') + ' calories but no macro numbers, so they count in the calories only.</p>';
  h += eatTargetNote(date);
  h += '<p class="tiny muted" style="margin:10px 0 0">Eating window 8:00 AM to 7:00 PM. Never below ' + kcal(floorKcal()) + ' in a day.</p>';

  const fd = foodDay(date);
  const ml = fd.waterMl || 0;
  const litres = (n) => (Math.round(n / 100) / 10).toFixed(1);
  h += '<div class="kv" style="margin-top:12px"><span class="small">Water</span>';
  h += '<span class="row" style="gap:8px"><button class="btn sm" data-act="water-sub" aria-label="250 ml less">&minus;</button>';
  h += '<b class="num" style="font-size:15px">' + litres(ml) + ' of 2 L</b>';
  h += '<button class="btn sm" data-act="water-add" aria-label="250 ml more">+</button></span></div>';
  h += '<div class="goalbar" style="margin-top:10px"><i style="width:' + Math.max(0, Math.min(100, ml / WATER_GOAL * 100)).toFixed(1) + '%"></i></div>';
  h += '<div class="between" style="margin-top:8px"><span class="tiny muted">' + (ml >= WATER_GOAL ? 'A full bottle and more. Done.' : 'About ' + litres(ml) + ' of your 2 litre bottle so far.') + '</span>';
  h += '<button class="btn sm" data-act="water-bottle">Bottle done</button></div>';
  h += '<p class="tiny muted" style="margin:8px 0 0">Two litres a day, and closer to two and a half on training days. The bottle is the measure: one full bottle is the day.</p>';
  const masala = !!(fd.masala), hib = +(fd.hibiscus || 0);
  h += '<div class="kv" style="margin-top:12px"><span class="small">Tea</span>';
  h += '<span class="row" style="gap:8px">';
  h += '<button class="btn sm' + (masala ? ' quiet' : '') + '" data-act="tea-masala">' + (masala ? 'Masala tea \u2713' : 'Masala tea') + '</button>';
  h += '<button class="btn sm' + (hib ? ' quiet' : '') + '" data-act="tea-hibiscus">Hibiscus' + (hib ? ' ' + hib : '') + '</button>';
  h += '</span></div>';
  h += '<p class="tiny muted" style="margin:8px 0 0">One masala tea a day, your morning cup. Hibiscus as much as you like.</p>';
  const isab = fd.isab || {};
  h += '<div class="kv" style="margin-top:12px"><span class="small">Isabgol</span>';
  h += '<span class="row" style="gap:8px">';
  h += '<button class="btn sm' + (isab.lunch ? ' quiet' : '') + '" data-act="isab" data-f="lunch">' + (isab.lunch ? 'Lunch \u2713' : 'After lunch') + '</button>';
  h += '<button class="btn sm' + (isab.dinner ? ' quiet' : '') + '" data-act="isab" data-f="dinner">' + (isab.dinner ? 'Dinner \u2713' : 'After dinner') + '</button>';
  h += '</span></div>';
  h += '<p class="tiny muted" style="margin:8px 0 0">About a teaspoon in a full glass of water, after lunch and after dinner. Keep it 30 minutes or more from any tablets.</p>';
  h += '</div>';

  if (fd.silent) {
    h += '<div class="card tight note"><b style="font-weight:600">Nothing to log this day.</b><p class="tiny muted" style="margin:6px 0 0">It counts at your usual ' + kcal(S.target) + ' in the week, so the average stays honest.</p><button class="btn sm" data-act="silent-off" style="margin-top:10px">Log this day after all</button></div>';
  } else if (fd.closed) {
    h += '<div class="card tight"><div class="between"><span class="small">Day closed. That is the lot.</span><button class="btn sm" data-act="day-open">Reopen</button></div></div>';
  } else {
    h += '<div class="grid2" style="margin:12px 0 0"><button class="btn" data-act="day-close">That is everything</button><button class="btn quiet" data-act="silent-on">Nothing to log</button></div>';
  }

  {
    const pd = S.plate || (S.plate = {});
    const kept = !!pd[date];
    let keptN = 0;
    for (let i = 0; i < 7; i++) if (pd[addDays(date, -i)]) keptN++;
    h += partiesCard();
    h += '<div class="card">';
    h += '<div class="small" style="font-weight:600">Your plate, once</div>';
    h += '<p class="small" style="margin:6px 0 0">' + (profile().dosha ? esc(profile().dosha) + ' suits' : 'Your base suits') + ' warm, cooked, moist and mildly spiced. Cold, dry, raw-heavy and very hot food works against you.</p>';
    h += '<div class="where">';
    h += '<div><strong>Half</strong><span>cooked vegetables</span></div>';
    h += '<div><strong>A quarter</strong><span>dal, paneer, curd or soya</span></div>';
    h += '<div><strong>A quarter</strong><span>rice, roti or millet</span></div>';
    h += '</div>';
    h += '<p class="tiny muted" style="margin:12px 0 0">Fill it once, eat it sitting and slowly, then stop. No seconds. Still hungry twenty minutes later: fruit, or a glass of water.</p>';
    h += '<p class="tiny muted" style="margin:6px 0 0">' + (profile().diet ? esc(profile().diet.charAt(0).toUpperCase() + profile().diet.slice(1)) + '. ' : '') + 'Protein first on the plate, 30 to 40 g a meal, so the ' + S.protein + ' g still lands.</p>';
    h += '<div class="between" style="margin-top:12px"><span class="tiny muted">One plate kept &middot; ' + keptN + ' of the last seven days</span>';
    h += '<button class="btn sm' + (kept ? ' quiet' : '') + '" data-act="plate-tick">' + (kept ? 'Kept it \u2713' : 'Kept one plate') + '</button></div>';
    h += '</div>';
  }

  h += snackCardHtml();

  h += vikCardHtml();

  if (!tot.kcal) h += '<p class="ringnudge" style="margin:16px 0 2px">Nothing logged yet ' + (date === t ? 'today' : 'this day') + '. Add things as you eat, and the bars fill as you go.</p>';

  h += weekStripHtml();

  MEAL_VIEW.forEach(m => {
    const slot = m[0], name = m[1];
    const items = mealItems(date, slot);
    const kc = items.reduce((n, f) => n + (+f.kcal || 0), 0);
    const yItems = mealItems(addDays(date, -1), slot);
    h += '<div class="card tight">';
    h += '<div class="mealhead"><div class="mname">' + name + (items.length ? '<span class="mk num">' + kcal(kc) + '</span>' : '') + '</div>';
    h += '<button class="btn sm' + (items.length ? '' : ' quiet') + '" data-act="food-add" data-slot="' + slot + '">' + (items.length ? '+ Add' : 'Add') + '</button></div>';
    if (!items.length) h += '<p class="tiny muted" style="margin:8px 0 0">Nothing yet.</p>';
    items.forEach(f => {
      h += '<button class="frow" data-act="food-item" data-slot="' + slot + '" data-id="' + f.id + '">';
      h += '<span class="t"><span>' + esc(f.name) + '</span><span class="s">' + esc(f.amount || '') + (f.amount ? ' &middot; ' : '') + esc(entryMacros(f)) + (f.src ? ' &middot; ' + esc(f.src) : '') + '</span></span>';
      h += '<span class="k num">' + kcal(f.kcal || 0) + '</span></button>';
    });
    if (items.length) {
      const fl = feelOf(date, slot);
      h += '<div class="chips" style="margin-top:10px;display:flex;gap:6px;flex-wrap:wrap;align-items:center">';
      h += '<span class="tiny muted" style="margin-right:2px">How it felt</span>';
      FEEL.forEach(f => {
        const on = fl.indexOf(f[0]) >= 0;
        h += '<button class="chip' + (on ? ' gold' : '') + '" data-act="feel-tick" data-slot="' + slot + '" data-k="' + f[0] + '">' + f[1] + '</button>';
      });
      h += '</div>';
    }
    if (yItems.length) {
      h += '<button class="linkish tiny" data-act="food-repeat" data-slot="' + slot + '" style="margin-top:10px">Same as yesterday' + (items.length ? ' (' + yItems.length + ')' : '') + '</button>';
    }
    h += '</div>';
  });

  {
    const old = mealItems(date, 'snack');
    if (old.length) {
      const kc = old.reduce((n, f) => n + (+f.kcal || 0), 0);
      h += '<div class="card tight">';
      h += '<div class="mealhead"><div class="mname">Logged as snacks before' + '<span class="mk num">' + kcal(kc) + '</span></div></div>';
      h += '<p class="tiny muted" style="margin:8px 0 0">These still count in the day. Tap one to change it or take it off.</p>';
      old.forEach(f => {
        h += '<button class="frow" data-act="food-item" data-slot="snack" data-id="' + f.id + '">';
        h += '<span class="t"><span>' + esc(f.name) + '</span><span class="s">' + esc(f.amount || '') + (f.amount ? ' &middot; ' : '') + esc(entryMacros(f)) + '</span></span>';
        h += '<span class="k num">' + kcal(f.kcal || 0) + '</span></button>';
      });
      h += '</div>';
    }
  }

  h += '<p class="tiny muted" style="margin-top:18px">Tap a food to change the amount or take it off. Everything stays on this phone.</p>';

  el('app').innerHTML = h;
}

function foodStep(n) {
  const d = addDays(foodDate(), n);
  if (d > todayISO()) return;
  FOODDATE = d;
  renderFood();
  window.scrollTo(0, 0);
}

/* ---------- the add and edit sheet ---------- */

function closeFoodSheet() {
  scanStop();
  const s = el('fsheet');
  if (s) s.remove();
}

function openFood(slot) {
  FOOD = { date: foodDate(), slot, step: 'list', q: '', cand: null, grams: 0, id: null };
  renderFoodSheet();
}

function openFoodItem(slot, id) {
  const e = mealItems(foodDate(), slot).find(f => f.id === id);
  if (!e) return;
  const cand = (typeof e.k === 'number')
    ? { name: e.name, k: e.k, p: e.p, serve: e.serve || e.grams || 100, label: e.label || 'portion' }
    : { name: e.name, fixed: true, kcal: e.kcal, protein: e.protein };
  FOOD = { date: foodDate(), slot, step: 'amount', q: '', cand, grams: e.grams || cand.serve || 100, id: e.id };
  renderFoodSheet();
}

function pickFood(i) {
  const c = (FOOD && FOOD.list) ? FOOD.list[i] : null;
  if (!c) return;
  FOOD.cand = c;
  FOOD.step = 'amount';
  FOOD.grams = c.serve || 100;
  renderFoodSheet();
}

function sugHtml() {
  const list = foodSuggestions(FOOD ? FOOD.q : '');
  if (FOOD) FOOD.list = list;
  if (!list.length) {
    return '<p class="small muted" style="padding:6px 0">Nothing by that name. Type it in yourself below.</p>' +
      '<button class="btn wide" data-act="food-manual" style="margin-top:6px">Enter it myself</button>';
  }
  let h = '';
  list.forEach((c, i) => {
    const g = c.serve || 100;
    const mac = c.fixed ? { kcal: c.kcal, protein: c.protein } : candMacros(c, g);
    const amt = c.fixed ? '1 portion' : amountLabel(c, g);
    h += '<button class="frow" data-act="food-sug" data-i="' + i + '">';
    h += '<span class="t"><span>' + esc(c.name) + '</span><span class="s">' + (c.mine ? 'Had before' : 'Staple') + ' &middot; ' + esc(amt) + ' &middot; ' + (Math.round(mac.protein * 10) / 10) + ' g protein</span></span>';
    h += '<span class="k num">' + kcal(mac.kcal) + '</span></button>';
  });
  h += '<button class="btn wide" data-act="food-manual" style="margin-top:12px">Enter it myself</button>';
  return h;
}

function renderFoodSheet() {
  scanStop();
  closeFoodSheet();
  if (!FOOD) return;
  const slotName = (MEALS.find(m => m[0] === FOOD.slot) || ['', 'Food'])[1];
  let h = '<div class="sheet" data-act="closesheet"><div class="inner" data-stop="1">';
  h += '<div class="grab"></div>';

  if (FOOD.step === 'list') {
    h += '<h1 style="margin-bottom:10px">Add to ' + slotName + '</h1>';
    if (aiKey()) {
      h += '<label class="tiny muted" for="fsay">Say what you ate</label>';
      h += '<div class="row" style="margin-top:4px"><input class="wide" id="fsay" data-fsay="1" placeholder="2 rotis, dal and a bowl of paneer" autocomplete="off">';
      h += '<button class="btn sm" data-act="food-say">Go</button></div>';
      h += '<p class="tiny muted" style="margin:8px 0 14px">Groq reads it and gives the calories and protein. You check them before they go in.</p>';
      h += '<label class="tiny muted" for="fq">Or find a food</label>';
      h += '<input class="wide" id="fq" data-fq="1" type="search" placeholder="Search or type a food" autocomplete="off" value="' + esc(FOOD.q) + '" style="margin-top:4px">';
    } else {
      h += '<input class="wide" id="fq" data-fq="1" type="search" placeholder="Search or type a food" autocomplete="off" value="' + esc(FOOD.q) + '">';
    }
    h += '<div class="threeup" style="margin-top:10px">';
    h += '<button class="btn" data-act="food-scan">Barcode</button>';
    h += '<button class="btn" data-act="food-photo">Photo</button>';
    h += '<button class="btn" data-act="food-manual">Type it</button>';
    h += '</div>';
    h += '<div class="grid2" style="margin-top:8px">';
    h += '<button class="btn quiet" data-act="food-dish">Make a dish</button>';
    h += '<button class="btn" data-act="food-online">' + (FOOD.onlineBusy ? 'Searching...' : 'Search online') + '</button>';
    h += '</div>';
    if (FOOD.onlineMsg) h += '<div class="' + (FOOD.onlineBusy ? 'note' : 'warn') + '" style="margin-top:10px">' + esc(FOOD.onlineMsg) + '</div>';
    if (FOOD.onlineList && FOOD.onlineList.length) {
      h += '<p class="tiny muted" style="margin:12px 0 0">Found online. Tap one to check the amount.</p>';
      FOOD.onlineList.forEach((c, i) => {
        h += '<button class="frow" data-act="online-pick" data-i="' + i + '"><span class="t"><span>' + esc(c.name) + '</span><span class="s">' + esc(c.src || 'Open Food Facts') + ' &middot; ' + c.k + ' kcal and ' + r0(c.p) + ' g protein per 100 g</span></span><span class="k num">+</span></button>';
      });
    }
    h += '<div id="fsug" style="margin-top:6px">' + sugHtml() + '</div>';
  } else if (FOOD.step === 'scan') {
    h += '<h1 style="margin-bottom:4px">Scan a barcode</h1>';
    h += '<p class="tiny muted" style="margin:0 0 12px">' + (canScan()
      ? 'Point the camera at the barcode on the packet. It reads it by itself, then looks the packet up.'
      : 'This browser cannot use the camera to scan. Type the number under the barcode instead.') + '</p>';
    if (canScan()) {
      h += '<video id="scan-cam" autoplay playsinline muted style="width:100%;border-radius:14px;background:#000;min-height:210px;object-fit:cover"></video>';
    }
    h += '<label class="tiny muted" for="scan-code" style="display:block;margin-top:12px">Or type the number under the barcode</label>';
    h += '<div class="row" style="margin-top:4px"><input class="wide num" id="scan-code" inputmode="numeric" placeholder="e.g. 3017620422003" autocomplete="off">';
    h += '<button class="btn sm" data-act="scan-lookup">Look up</button></div>';
    if (FOOD.scanMsg) h += '<div class="' + (FOOD.scanBusy ? 'note' : 'warn') + '" style="margin-top:12px">' + esc(FOOD.scanMsg) + '</div>';
    if (!FOOD.scanBusy) {
      h += '<button class="btn wide" data-act="food-manual" style="margin-top:12px">Enter it myself</button>';
      h += '<button class="btn wide" data-act="food-back" style="margin-top:8px">Back</button>';
    }
  } else if (FOOD.step === 'photo') {
    const ph = FOOD.photo || (FOOD.photo = { url: '', name: '', details: '', busy: false, items: null, skip: {}, msg: '' });
    h += '<h1 style="margin-bottom:4px">Photo of the plate</h1>';
    h += '<p class="tiny muted" style="margin:0 0 12px">Take the picture before you start eating, from above, in good light. Groq works out the foods and the grams, and you check them.</p>';
    if (ph.url) h += '<img src="' + ph.url + '" alt="Your plate" style="width:100%;max-height:250px;object-fit:cover;border-radius:16px;margin-bottom:12px">';
    h += '<div class="grid2"><label class="btn" style="text-align:center">' + (ph.url ? 'Retake' : 'Take photo') + '<input type="file" accept="image/*" capture="environment" id="p-cam" style="display:none"></label>';
    h += '<label class="btn quiet" style="text-align:center">Choose photo<input type="file" accept="image/*" id="p-pick" style="display:none"></label></div>';
    h += '<label class="tiny muted" for="p-name" style="display:block;margin-top:14px">What is it? (optional)</label>';
    h += '<input class="wide" id="p-name" value="' + esc(ph.name) + '" placeholder="e.g. chana masala and rice" style="margin-top:4px">';
    h += '<label class="tiny muted" for="p-det" style="display:block;margin-top:12px">Anything else in it? (optional)</label>';
    h += '<input class="wide" id="p-det" value="' + esc(ph.details) + '" placeholder="e.g. one teaspoon of oil" style="margin-top:4px">';
    if (!aiKey()) {
      h += '<div class="warn" style="margin-top:14px">Add your Groq key in Plan first. The photo is only looked at once you tap.</div>';
    } else if (ph.busy) {
      h += '<div class="note" style="margin-top:14px">Looking at the photo...</div>';
    } else {
      h += '<button class="btn gold wide" data-act="photo-go" style="margin-top:14px"' + (ph.url ? '' : ' disabled style="opacity:.4"') + '>' + (ph.items ? 'Ask again' : 'Work it out') + '</button>';
    }
    if (ph.msg) h += '<div class="warn" style="margin-top:12px">' + esc(ph.msg) + '</div>';
    if (ph.items && ph.items.length) {
      const tot = photoTotals();
      h += '<p class="tiny muted" style="margin:16px 0 4px">Check these. Change the grams if it looks wrong, or tap one to leave it out.</p>';
      ph.items.forEach((x, i) => {
        const off = ph.skip[i];
        h += '<div class="pitem" style="opacity:' + (off ? '.4' : '1') + '">';
        h += '<button class="ptick" data-act="photo-tick" data-i="' + i + '" aria-label="Leave out ' + esc(x.name) + '">' + (off ? '&#9675;' : '&#10003;') + '</button>';
        h += '<div class="pbody"><div class="pname">' + esc(x.name) + '</div><div class="psub num">' + Math.round(x.grams) + ' g &middot; ' + kcal(x.kcal) + ' kcal &middot; ' + (Math.round(x.protein * 10) / 10) + ' g protein</div></div>';
        h += '<div class="pstep"><button data-act="photo-g" data-i="' + i + '" data-d="-10" aria-label="Less">&minus;</button><button data-act="photo-g" data-i="' + i + '" data-d="10" aria-label="More">+</button></div>';
        h += '</div>';
      });
      const oil = ph.items.some(x => /oil|ghee|butter|cream/i.test(x.name));
      if (oil) h += '<p class="tiny" style="color:var(--ember);margin:10px 0 0">A photo cannot see oil or ghee. Check those lines.</p>';
      h += '<div class="kv" style="margin-top:8px"><span>This adds</span><b class="num">' + kcal(Math.round(tot.kcal)) + ' kcal &middot; ' + (Math.round(tot.protein * 10) / 10) + ' g protein</b></div>';
      h += '<button class="btn gold wide" data-act="photo-add" style="margin-top:12px">Add to ' + slotName + '</button>';
    }
    h += '<button class="btn wide" data-act="food-back" style="margin-top:8px">Back</button>';
  } else if (FOOD.step === 'dish') {
    const dsh = FOOD.dish || (FOOD.dish = { name: '', q: '', rows: [] });
    const tot = dishTotals(dsh), per = dishPer100(dsh);
    h += '<h1 style="margin-bottom:4px">Make a dish</h1>';
    h += '<p class="tiny muted" style="margin:0 0 12px">Put the ingredients in once. Then it is one food you can add in a tap, with its own numbers.</p>';
    h += '<input class="wide" id="d-name" data-dn="1" placeholder="Name it, e.g. Chana masala with rice" value="' + esc(dsh.name) + '">';
    h += '<input class="wide" id="d-q" data-dq="1" placeholder="Add an ingredient" value="' + esc(dsh.q) + '" style="margin-top:8px">';
    if (dsh.q) {
      const sug = STAPLES.filter(s => foodMatch(s.name, dsh.q)).slice(0, 5);
      if (!sug.length) h += '<p class="tiny muted" style="margin:8px 0 0">Nothing by that name in the staples. Type the food in yourself instead.</p>';
      sug.forEach(s => {
        h += '<button class="frow" data-act="dish-add" data-name="' + esc(s.name) + '"><span class="t"><span>' + esc(s.name) + '</span><span class="s">a ' + esc(s.label) + ' is ' + s.serve + ' g &middot; ' + s.k + ' kcal per 100 g</span></span><span class="k num">+</span></button>';
      });
    }
    if (dsh.rows.length) {
      h += '<p class="tiny muted" style="margin:16px 0 4px">In this dish</p>';
      dsh.rows.forEach((r, i) => {
        h += '<div class="pitem"><div class="pbody"><div class="pname">' + esc(r.name) + '</div>';
        h += '<div class="psub num">' + r0(r.g) + ' g &middot; ' + kcal(Math.round(r.k * r.g / 100)) + ' kcal</div></div>';
        h += '<div class="pstep"><button data-act="dish-g" data-i="' + i + '" data-d="-10" aria-label="Less">&minus;</button><button data-act="dish-g" data-i="' + i + '" data-d="10" aria-label="More">+</button>';
        h += '<button data-act="dish-del" data-i="' + i + '" aria-label="Take out" style="margin-left:6px">&times;</button></div></div>';
      });
      h += '<div class="kv" style="margin-top:10px"><span>Whole dish</span><b class="num">' + kcal(Math.round(tot.kcal)) + ' kcal &middot; ' + r0(tot.protein) + ' g protein</b></div>';
      h += '<div class="kv"><span>Per 100 g</span><b class="num">' + Math.round(per.k) + ' kcal &middot; ' + r1(per.p) + ' g protein &middot; ' + r1(per.c) + ' g carbs &middot; ' + r1(per.f) + ' g fat</b></div>';
    }
    h += '<button class="btn gold wide" data-act="dish-save" style="margin-top:14px">Save the dish</button>';
    h += '<button class="btn wide" data-act="food-back" style="margin-top:8px">Back</button>';
  } else if (FOOD.step === 'say' && FOOD.say) {
    h += '<h1 style="margin-bottom:4px">' + slotName + '</h1>';
    h += '<p class="small muted" style="margin:0 0 12px">' + esc(FOOD.say.said) + '</p>';
    if (FOOD.say.busy) {
      h += '<div class="note">Working it out...</div>';
    } else if (!FOOD.say.items) {
      h += '<div class="warn">' + esc(FOOD.say.msg) + '</div>';
      h += '<button class="btn wide" data-act="food-back" style="margin-top:12px">Back</button>';
    } else {
      const items = FOOD.say.items;
      let totK = 0, totP = 0;
      items.forEach((x, i) => { if (!FOOD.say.skip[i]) { totK += x.kcal; totP += x.protein; } });
      h += '<p class="tiny muted" style="margin:0 0 6px">Check these. Tap one to leave it out.</p>';
      items.forEach((x, i) => {
        const off = FOOD.say.skip[i];
        h += '<button class="frow" data-act="food-say-tick" data-i="' + i + '" style="opacity:' + (off ? '.4' : '1') + '">';
        h += '<span class="t"><span>' + esc(x.name) + '</span><span class="s">' + esc(x.amount) + ' &middot; ' + (Math.round(x.protein * 10) / 10) + ' g protein</span></span>';
        h += '<span class="k num">' + kcal(x.kcal) + '</span></button>';
      });
      h += '<div class="kv"><span>This adds</span><b class="num">' + kcal(Math.round(totK)) + ' kcal &middot; ' + (Math.round(totP * 10) / 10) + ' g protein</b></div>';
      h += '<button class="btn gold wide" data-act="food-say-add" style="margin-top:14px">Add to ' + slotName + '</button>';
      h += '<button class="btn wide" data-act="food-back" style="margin-top:8px">Back</button>';
    }
  } else {
    const c = FOOD.cand || {};
    h += '<h1 style="margin-bottom:4px">' + esc(c.name || 'This food') + '</h1>';
    h += '<p class="tiny muted" style="margin:0 0 12px">' + slotName + (c.fixed ? '' : ' &middot; ' + c.k + ' kcal and ' + c.p + ' g protein per 100 g') + (c.packet ? ' &middot; packet is ' + c.packet + ' g' : '') + (c.src ? ' &middot; ' + esc(c.src) : '') + '</p>';

    if (c.fixed) {
      h += '<div class="card tight" style="margin:0">';
      h += '<p class="tiny muted" style="margin:0 0 8px">You put this one in yourself. Change anything here.</p>';
      h += '<label class="tiny muted" for="fname">Name</label>';
      h += '<input class="wide" id="fname" data-fname="1" value="' + esc(c.name) + '" style="margin:4px 0 12px">';
      h += '<label class="tiny muted" for="fkc">Calories</label>';
      h += '<input class="wide num" id="fkc" inputmode="numeric" value="' + (c.kcal || '') + '" style="margin:4px 0 12px">';
      h += '<div class="grid2" style="margin-top:12px">';
      h += '<div><label class="tiny muted" for="fpr">Protein, g</label>';
      h += '<input class="wide num" id="fpr" inputmode="decimal" value="' + (c.protein || '') + '" style="margin:4px 0 0"></div>';
      h += '<div><label class="tiny muted" for="fca">Carbs, g</label>';
      h += '<input class="wide num" id="fca" inputmode="decimal" value="' + (c.carbs || '') + '" style="margin:4px 0 0"></div>';
      h += '<div><label class="tiny muted" for="ffa">Fat, g</label>';
      h += '<input class="wide num" id="ffa" inputmode="decimal" value="' + (c.fat || '') + '" style="margin:4px 0 0"></div>';
      h += '<div><label class="tiny muted" for="ffi">Fibre, g</label>';
      h += '<input class="wide num" id="ffi" inputmode="decimal" value="' + (c.fibre || '') + '" style="margin:4px 0 0"></div>';
      h += '</div>';
      h += '<p class="tiny muted" style="margin:10px 0 0">Only the calories are needed. The rest make the totals truer.</p>';
      h += '</div>';
    } else {
      h += '<div class="row" style="margin-top:4px"><input class="num" id="fg" data-fg="1" inputmode="decimal" value="' + (FOOD.grams || '') + '" style="width:90px"><span class="small muted">grams</span></div>';
      const per100 = (c.label === '100 g');
      const lab = (m) => per100 ? (Math.round((c.serve || 100) * m) + ' g') : (m === 0.5 ? 'Half ' + esc(c.label || 'portion') : m + ' ' + esc(c.label || 'portion'));
      h += '<div class="qty">';
      h += '<button data-act="food-qty" data-g="0.5">' + lab(0.5) + '</button>';
      h += '<button data-act="food-qty" data-g="1">' + lab(1) + '</button>';
      h += '<button data-act="food-qty" data-g="1.5">' + (per100 ? lab(1.5) : '1&frac12;') + '</button>';
      h += '<button data-act="food-qty" data-g="2">' + (per100 ? lab(2) : '2') + '</button>';
      h += '</div>';
      const mac = candMacros(c, Number(FOOD.grams) || 0);
      h += '<div class="note" id="fprev" style="margin-top:12px">' + esc(amountLabel(c, Number(FOOD.grams) || 0)) + ' &middot; ' + kcal(mac.kcal) + ' kcal &middot; ' + r0(mac.protein) + ' g protein &middot; ' + r0(mac.carbs) + ' g carbs &middot; ' + r0(mac.fat) + ' g fat' + (mac.fibre ? ' &middot; ' + r0(mac.fibre) + ' g fibre' : '') + '</div>';
    }

    if (!c.fixed) {
      const fav = (S.favs || []).some(x => String(x.name).toLowerCase() === String(c.name || '').toLowerCase());
      h += '<button class="btn wide" data-act="fav-toggle" style="margin-top:14px">' + (fav ? 'Take off your favourites' : 'Save to your favourites') + '</button>';
    }
    h += '<button class="btn gold wide" data-act="food-save" style="margin-top:' + (c.fixed ? '14px' : '8px') + '">' + (FOOD.id ? 'Save' : 'Add to ' + slotName) + '</button>';
    if (FOOD.id) h += '<button class="btn wide" data-act="food-del" style="margin-top:8px">Take it off</button>';
    h += '<button class="btn wide" data-act="food-back" style="margin-top:8px">Back</button>';
  }

  h += '</div></div>';
  const d = document.createElement('div');
  d.id = 'fsheet';
  d.innerHTML = h;
  document.body.appendChild(d);
  const q = el('fq');
  if (q && FOOD.step === 'list') { try { q.focus(); } catch (e) {} }
  if (FOOD.step === 'scan') { const c = el('scan-code'); if (c && !canScan()) { try { c.focus(); } catch (e) {} } else { scanStart(); } }
  if (FOOD.step === 'photo') {
    const ph = FOOD.photo;
    const nm = el('p-name'), dt = el('p-det');
    if (nm) nm.oninput = ev => { ph.name = ev.target.value; };
    if (dt) dt.oninput = ev => { ph.details = ev.target.value; };
    ['p-cam', 'p-pick'].forEach(id => {
      const inp = el(id);
      if (!inp) return;
      inp.onchange = async ev => {
        const f = ev.target.files && ev.target.files[0];
        if (!f) return;
        try { const d = await shrinkPhoto(f); ph.url = d; ph.items = null; ph.msg = ''; renderFoodSheet(); }
        catch (e) { toast('That photo did not load'); }
      };
    });
  }
}

function dishTotals(dsh) {
  const out = { kcal: 0, protein: 0, carbs: 0, fat: 0, fibre: 0, g: 0 };
  ((dsh && dsh.rows) || []).forEach(r => {
    const x = (+r.g || 0) / 100;
    out.kcal += (+r.k || 0) * x; out.protein += (+r.p || 0) * x; out.carbs += (+r.c || 0) * x;
    out.fat += (+r.f || 0) * x; out.fibre += (+r.b || 0) * x; out.g += (+r.g || 0);
  });
  return out;
}
function dishPer100(dsh) {
  const t = dishTotals(dsh), g = t.g || 100;
  return { k: t.kcal / g * 100, p: t.protein / g * 100, c: t.carbs / g * 100, f: t.fat / g * 100, b: t.fibre / g * 100 };
}

/* a food that is not in his staples or his history: looked up in Open Food Facts,
   the same free database the barcode uses, so no second key */
async function foodSearchOnline(q) {
  const query = String(q || '').trim();
  if (query.length < 3) { FOOD.onlineMsg = 'Type at least three letters of the food first.'; renderFoodSheet(); return; }
  if (navigator.onLine === false) { FOOD.onlineMsg = 'You are offline. Your own foods and the staples still work.'; renderFoodSheet(); return; }
  FOOD.onlineBusy = true; FOOD.onlineMsg = 'Searching for "' + query + '"...'; FOOD.onlineList = null;
  renderFoodSheet();
  try {
    const url = 'https://world.openfoodfacts.org/cgi/search.pl?search_terms=' + encodeURIComponent(query) +
      '&search_simple=1&action=process&json=1&page_size=12&fields=product_name,brands,nutriments';
    const r = await fetch(url, { headers: { Accept: 'application/json' } });
    if (!r.ok) throw new Error('bad');
    const j = await r.json();
    const out = [];
    (j.products || []).forEach(pr => {
      const c = packetFrom({ product: pr });
      if (c && !out.some(x => x.name.toLowerCase() === c.name.toLowerCase())) out.push(c);
    });
    FOOD.onlineBusy = false;
    FOOD.onlineList = out.slice(0, 8);
    FOOD.onlineMsg = out.length ? '' : 'Nothing found online for "' + query + '". Your own foods and the staples still work.';
  } catch (e) {
    FOOD.onlineBusy = false;
    FOOD.onlineList = null;
    FOOD.onlineMsg = 'The food search did not answer. Your own foods and the staples still work.';
  }
  renderFoodSheet();
}

function photoTotals() {
  const ph = FOOD && FOOD.photo;
  const out = { kcal: 0, protein: 0, carbs: 0, fat: 0, fibre: 0 };
  if (!ph || !ph.items) return out;
  ph.items.forEach((x, i) => {
    if (ph.skip[i]) return;
    out.kcal += +x.kcal || 0;
    out.protein += +x.protein || 0;
    out.carbs += +x.carbs || 0;
    out.fat += +x.fat || 0;
    out.fibre += +x.fibre || 0;
  });
  return out;
}

async function photoGo() {
  if (!FOOD || !FOOD.photo) return;
  const ph = FOOD.photo;
  if (!ph.url) { toast('Take or choose a photo first'); return; }
  if (!aiKey()) { toast('Add your Groq key in Plan first'); return; }
  ph.busy = true; ph.msg = '';
  renderFoodSheet();
  try {
    const r = await groqAskPhoto(photoPrompt(ph.name, ph.details), ph.url);
    const items = parseFoodJson(r.text);
    if (!items) { ph.busy = false; ph.msg = 'Groq answered, but not with foods. Try again, or type it in yourself.'; renderFoodSheet(); return; }
    ph.busy = false;
    ph.items = items.map(x => ({ name: x.name, grams: x.grams || 100, kcal: x.kcal, protein: x.protein, carbs: x.carbs || 0, fat: x.fat || 0, fibre: x.fibre || 0, per: (x.kcal || 0) / Math.max(1, x.grams || 100), perP: (x.protein || 0) / Math.max(1, x.grams || 100), perC: (x.carbs || 0) / Math.max(1, x.grams || 100), perF: (x.fat || 0) / Math.max(1, x.grams || 100), perB: (x.fibre || 0) / Math.max(1, x.grams || 100) }));
    ph.skip = {};
    renderFoodSheet();
  } catch (e) {
    ph.busy = false;
    ph.msg = e && e.nokey ? 'Add your Groq key in Plan first.' :
      (e && e.name === 'AbortError') ? 'Groq took too long. Try again.' :
      (e && e.status === 401) ? 'Groq refused the key. Check it in Plan.' :
      (e && e.status === 413) ? 'That photo was too big. Try again.' :
      (e && e.status === 404) ? 'Groq has no picture model on this key. Type it in yourself.' :
      'Groq did not answer. Type it in yourself.';
    renderFoodSheet();
  }
}

function photoAdd() {
  if (!FOOD || !FOOD.photo || !FOOD.photo.items) return;
  const ph = FOOD.photo;
  const date = FOOD.date, slot = FOOD.slot;
  if (!S.food[date]) S.food[date] = {};
  if (!S.food[date][slot]) S.food[date][slot] = [];
  let n = 0;
  ph.items.forEach((x, i) => {
    if (ph.skip[i]) return;
    S.food[date][slot].push({ id: uid(), name: x.name, amount: Math.round(x.grams) + ' g', grams: Math.round(x.grams), kcal: Math.round(x.kcal), protein: Math.round(x.protein * 10) / 10, carbs: Math.round((x.carbs || 0) * 10) / 10, fat: Math.round((x.fat || 0) * 10) / 10, fibre: Math.round((x.fibre || 0) * 10) / 10, ai: true, src: 'AI estimate' });
    n++;
  });
  if (!n) { toast('Nothing to add'); return; }
  save();
  FOOD = null;
  closeFoodSheet();
  setTab('food');
  toast(n === 1 ? 'Added' : n + ' foods added');
}

function paintFoodPreview() {
  const box = el('fprev'), c = FOOD && FOOD.cand;
  if (!box || !c) return;
  const g = Number(FOOD.grams) || 0;
  const mac = candMacros(c, g);
  box.innerHTML = esc(amountLabel(c, g)) + ' &middot; ' + kcal(mac.kcal) + ' kcal &middot; ' + (Math.round(mac.protein * 10) / 10) + ' g protein';
}

function saveFood() {
  if (!FOOD) return;
  const date = FOOD.date, slot = FOOD.slot;
  if (!S.food) S.food = {};
  if (!S.food[date]) S.food[date] = {};
  if (!S.food[date][slot]) S.food[date][slot] = [];
  const list = S.food[date][slot];

  let entry;
  if (FOOD.step === 'manual' || (FOOD.cand && FOOD.cand.fixed)) {
    const nameEl = el('fname');
    const name = nameEl ? nameEl.value.trim() : ((FOOD.cand && FOOD.cand.name) || '');
    const val = id => { const e2 = el(id); return parseFloat(String((e2 || {}).value || '').replace(',', '.')); };
    const kc = val('fkc'), pr = val('fpr'), fa = val('ffa'), ca = val('fca'), fi = val('ffi');
    if (!name) { toast('Give it a name'); return; }
    if (!(kc > 0)) { toast('Add the calories'); return; }
    entry = { id: FOOD.id || uid(), name: name, amount: '1 portion', kcal: r0(kc), protein: r1(pr), fat: r1(fa), carbs: r1(ca), fibre: r1(fi), src: 'you put it in' };
  } else {
    const c = FOOD.cand;
    const g = Number(FOOD.grams) || 0;
    if (!c || !(g > 0)) { toast('Enter the grams'); return; }
    const mac = candMacros(c, g);
    entry = { id: FOOD.id || uid(), name: c.name, amount: amountLabel(c, g), grams: g, k: c.k, p: c.p, f: c.f, c: c.c, b: c.b, serve: c.serve, label: c.label, src: c.src || '',
      base: { name: c.name, k: c.k, p: c.p, f: c.f, c: c.c, b: c.b, serve: c.serve, label: c.label, src: c.src || '' },
      kcal: mac.kcal, protein: mac.protein, fat: mac.fat, carbs: mac.carbs, fibre: mac.fibre };
  }

  const wasEdit = !!FOOD.id;
  if (wasEdit) {
    const i = list.findIndex(f => f.id === FOOD.id);
    if (i >= 0) list[i] = entry; else list.push(entry);
  } else list.push(entry);

  save();
  FOOD = null;
  closeFoodSheet();
  setTab('food');
  if (!wasEdit) {
    undoBar(entry.name + ' added to ' + (MEALS.find(m => m[0] === slot) || ['', 'the day'])[1].toLowerCase() + '.', () => {
      const l = mealItems(date, slot), i = l.findIndex(f => f.id === entry.id);
      if (i >= 0) l.splice(i, 1);
      save(); renderFood();
    });
  } else toast('Saved');
}

function delFood() {
  if (!FOOD || !FOOD.id) return;
  const date = FOOD.date, slot = FOOD.slot;
  const list = mealItems(date, slot);
  const i = list.findIndex(f => f.id === FOOD.id);
  if (i < 0) return;
  const gone = list[i];
  list.splice(i, 1);
  save();
  FOOD = null;
  closeFoodSheet();
  setTab('food');
  undoBar(gone.name + ' taken off.', () => {
    const l = mealItems(date, slot);
    l.splice(i, 0, gone);
    save(); renderFood();
  });
}

function repeatMeal(slot) {
  const date = foodDate(), y = addDays(date, -1);
  const items = mealItems(y, slot).map(f => Object.assign({}, f, { id: uid() }));
  if (!items.length) return;
  if (!S.food[date]) S.food[date] = {};
  S.food[date][slot] = (S.food[date][slot] || []).concat(items);
  save();
  renderFood();
  const ids = items.map(x => x.id);
  undoBar(items.length === 1 ? items[0].name + ' added again.' : items.length + ' foods added again.', () => {
    S.food[date][slot] = (S.food[date][slot] || []).filter(f => ids.indexOf(f.id) < 0);
    save(); renderFood();
  });
}

function feelWeekLine() {
  const t = todayISO();
  const count = {};
  let meals = 0;
  for (let i = 0; i < 7; i++) {
    const k = addDays(t, -i), d = foodDay(k);
    Object.keys(d.feel).forEach(slot => {
      const list = d.feel[slot];
      if (!Array.isArray(list) || !list.length) return;
      meals++;
      list.forEach(x => { count[x] = (count[x] || 0) + 1; });
    });
  }
  if (!meals) return null;
  const bits = FEEL.filter(f => count[f[0]]).map(f => f[1].toLowerCase() + ' (' + count[f[0]] + ')');
  if (!bits.length) return null;
  return 'Meals noted: ' + bits.join(', ') + ' over ' + meals + (meals === 1 ? ' meal' : ' meals');
}

function foodWeekLine() {
  const t = todayISO();
  let days = 0, kc = 0, pr = 0;
  for (let i = 0; i < 7; i++) {
    const tot = foodTotals(addDays(t, -i));
    if (tot.kcal > 0) { days++; kc += tot.kcal; pr += tot.protein; }
  }
  if (!days) return null;
  return 'Food: ' + kcal(Math.round(kc / days)) + ' kcal and ' + Math.round(pr / days) + ' g protein a day, over ' + days + ' logged ' + (days === 1 ? 'day' : 'days');
}


/* ---------- AI, with his own Groq key ----------
   The key is kept in its own store, outside the log, so it never rides along in a backup.
   Nothing is sent anywhere until he taps. If there is no key, the app works without it. */

const AI_STORE = 'rudra.groq';
const GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions';
const GROQ_MODELS = ['qwen/qwen3.8-27b', 'qwen/qwen3.6-27b'];

function aiKey() {
  try { return localStorage.getItem(AI_STORE) || ''; } catch (e) { return ''; }
}
function setAiKey(k) {
  try { if (k) localStorage.setItem(AI_STORE, k); else localStorage.removeItem(AI_STORE); } catch (e) {}
}
function aiModel() { return S.aiModel || GROQ_MODELS[0]; }

function groqOnce(key, model, prompt, signal) {
  const body = {
    model: model,
    temperature: 0,
    max_tokens: 700,
    messages: [
      { role: 'system', content: 'You turn what someone says they ate into JSON. Reply with JSON only, no prose, no code fences.' },
      { role: 'user', content: prompt }
    ]
  };
  if (/qwen/i.test(model)) body.reasoning_effort = 'none';   // Qwen thinks out loud otherwise
  return fetch(GROQ_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + key },
    body: JSON.stringify(body),
    signal: signal
  }).then(async r => {
    if (!r.ok) {
      const txt = await r.text();
      const err = new Error('Groq said ' + r.status);
      err.status = r.status;
      err.body = txt.slice(0, 300);
      throw err;
    }
    const j = await r.json();
    const msg = ((j.choices || [])[0] || {}).message || {};
    return { model: model, text: msg.content || '' };
  });
}

/* a photo of the plate: the same Groq key, a model that can see */
const GROQ_VISION = ['meta-llama/llama-4-scout-17b-16e-instruct', 'meta-llama/llama-4-maverick-17b-128e-instruct'];

function groqVisionOnce(key, model, prompt, dataUrl, signal) {
  const body = {
    model: model,
    temperature: 0,
    max_tokens: 900,
    messages: [
      { role: 'system', content: 'You look at a photo of a meal and reply with JSON only, no prose, no code fences.' },
      { role: 'user', content: [
        { type: 'text', text: prompt },
        { type: 'image_url', image_url: { url: dataUrl } }
      ] }
    ]
  };
  return fetch(GROQ_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + key },
    body: JSON.stringify(body),
    signal: signal
  }).then(async r => {
    if (!r.ok) {
      const txt = await r.text();
      const err = new Error('Groq said ' + r.status);
      err.status = r.status;
      err.body = txt.slice(0, 300);
      throw err;
    }
    const j = await r.json();
    const msg = ((j.choices || [])[0] || {}).message || {};
    return { model: model, text: msg.content || '' };
  });
}

async function groqAskPhoto(prompt, dataUrl) {
  const key = aiKey();
  if (!key) { const e = new Error('No key'); e.nokey = true; throw e; }
  const ctrl = ('AbortController' in window) ? new AbortController() : null;
  const timer = setTimeout(() => { if (ctrl) ctrl.abort(); }, 40000);
  const gone = e => e && (e.status === 404 || e.status === 400 || e.status === 410 || e.status === 413);
  try {
    let last = null;
    for (let i = 0; i < GROQ_VISION.length; i++) {
      try { return await groqVisionOnce(key, GROQ_VISION[i], prompt, dataUrl, ctrl ? ctrl.signal : undefined); }
      catch (e) { last = e; if (!gone(e)) throw e; }
    }
    const list = (await groqModels(key)).filter(id => /llama-4|vision|-vl|scout|maverick/i.test(id));
    for (let i = 0; i < Math.min(2, list.length); i++) {
      try { return await groqVisionOnce(key, list[i], prompt, dataUrl, ctrl ? ctrl.signal : undefined); }
      catch (e) { last = e; if (!gone(e)) throw e; }
    }
    throw last || new Error('No model could look at the photo');
  } finally { clearTimeout(timer); }
}

/* keep the photo small: a phone picture is 3 to 5 MB, which is too much to send */
function shrinkPhoto(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      try {
        const max = 900;
        let w = img.naturalWidth || img.width, h = img.naturalHeight || img.height;
        if (!w || !h) throw new Error('no size');
        const r = Math.min(1, max / Math.max(w, h));
        w = Math.round(w * r); h = Math.round(h * r);
        const c = document.createElement('canvas');
        c.width = w; c.height = h;
        c.getContext('2d').drawImage(img, 0, 0, w, h);
        const out = c.toDataURL('image/jpeg', 0.82);
        URL.revokeObjectURL(url);
        resolve(out);
      } catch (e) { URL.revokeObjectURL(url); reject(e); }
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('That photo did not load')); };
    img.src = url;
  });
}

function photoPrompt(name, details) {
  return 'This is a photo of a meal someone in the UK is about to eat. They are cutting weight on ' + kcal(S.target) +
    ' kcal and ' + S.protein + ' g protein a day, and they eat home-cooked food and British basics.' +
    (name ? '\nThey say it is: ' + name + '.' : '') +
    (details ? '\nWhat is in it: ' + details + '.' : '') +
    '\nList each food on the plate as its own item with realistic grams for the portion shown.' +
    ' Always include cooking oil, ghee or butter as its own item if the food looks cooked in it.' +
    '\nReply with JSON only, in this shape:' +
    '\n{"items":[{"name":"Dal tadka","grams":200,"kcal":220,"protein":11,"carbs":14,"fat":7,"fibre":3}]}' +
    '\nkcal, protein, carbs, fat and fibre are for the grams you give. Do not add advice or any text outside the JSON.';
}

/* the models Groq has now, if the ones above have been retired */
function groqModels(key) {
  return fetch('https://api.groq.com/openai/v1/models', { headers: { Authorization: 'Bearer ' + key } })
    .then(r => r.ok ? r.json() : { data: [] })
    .then(j => (j.data || []).map(m => m.id)
      .filter(id => !/guard|whisper|tts|embed|moderation/i.test(id))
      .filter(id => /qwen|llama|gpt-oss|kimi|deepseek|mistral|gemma/i.test(id))
      .sort((a, b) => (/qwen/i.test(b) ? 1 : 0) - (/qwen/i.test(a) ? 1 : 0)))
    .catch(() => []);
}

async function groqAsk(prompt) {
  const key = aiKey();
  if (!key) { const e = new Error('No key'); e.nokey = true; throw e; }
  const ctrl = ('AbortController' in window) ? new AbortController() : null;
  const timer = setTimeout(() => { if (ctrl) ctrl.abort(); }, 25000);
  const gone = e => e && (e.status === 404 || e.status === 400 || e.status === 410);
  try {
    const tried = [aiModel()].concat(GROQ_MODELS.filter(m => m !== aiModel()));
    let last = null;
    for (let i = 0; i < tried.length; i++) {
      try { return await groqOnce(key, tried[i], prompt, ctrl ? ctrl.signal : undefined); }
      catch (e) { last = e; if (!gone(e)) throw e; }
    }
    const list = await groqModels(key);
    for (let i = 0; i < Math.min(2, list.length); i++) {
      try { return await groqOnce(key, list[i], prompt, ctrl ? ctrl.signal : undefined); }
      catch (e) { last = e; if (!gone(e)) throw e; }
    }
    throw last || new Error('No model answered');
  } finally { clearTimeout(timer); }
}

/* what he said, as foods: name, amount, kcal, protein for what he ate */
function parseFoodJson(text) {
  const raw = String(text || '').trim().replace(/^```(?:json)?/i, '').replace(/```$/, '').trim();
  const tries = [raw];
  const obj = raw.match(/\{[\s\S]*\}/);
  const arrM = raw.match(/\[[\s\S]*\]/);
  if (obj) tries.push(obj[0]);
  if (arrM) tries.push(arrM[0]);
  for (let t = 0; t < tries.length; t++) {
    let j;
    try { j = JSON.parse(tries[t]); } catch (e) { continue; }
    const arr = Array.isArray(j) ? j
      : Array.isArray(j.items) ? j.items
      : Array.isArray(j.foods) ? j.foods
      : (j && j.name ? [j] : null);
    if (!arr) continue;
    const out = arr.map(x => ({
      name: String(x.name || x.food || '').trim(),
      amount: String(x.amount || (x.grams ? Math.round(Number(x.grams)) + ' g' : '1 portion')).trim(),
      grams: Number(x.grams) > 0 ? Math.round(Number(x.grams)) : null,
      kcal: Math.round(Number(x.kcal || x.calories) || 0),
      protein: Math.round((Number(x.protein || x.protein_g) || 0) * 10) / 10,
      fat: Math.round((Number(x.fat || x.fat_g) || 0) * 10) / 10,
      carbs: Math.round((Number(x.carbs || x.carbs_g || x.carbohydrate) || 0) * 10) / 10,
      fibre: Math.round((Number(x.fibre || x.fiber || x.fibre_g) || 0) * 10) / 10
    })).filter(x => x.name && x.kcal > 0);
    if (out.length) return out;
  }
  return null;
}

function foodPrompt(said) {
  return 'What they ate, in their words: "' + said + '"\n\n' +
    'They eat home-cooked food and British basics, and are cutting weight on ' + kcal(S.target) + ' kcal and ' + S.protein + ' g protein a day.\n' +
    'Reply with JSON only, in this shape:\n' +
    '{"items":[{"name":"Dal tadka","amount":"1 bowl","grams":200,"kcal":220,"protein":11,"carbs":14,"fat":7,"fibre":3}]}\n' +
    'One item per food. Split a combined dish into its parts. kcal, protein, carbs, fat and fibre are for the amount they actually ate, using typical home values. ' +
    'If they gave a count ("2 rotis"), put it in amount and give the values for both. Do not add advice or any text outside the JSON.';
}

async function sayFood() {
  const box = el('fsay');
  const said = box ? box.value.trim() : '';
  if (!said) { toast('Say what you ate first'); return; }
  FOOD.step = 'say';
  FOOD.say = { said: said, busy: true, items: null, skip: {}, msg: '' };
  renderFoodSheet();
  try {
    const r = await groqAsk(foodPrompt(said));
    const items = parseFoodJson(r.text);
    if (!items) { FOOD.say = { said: said, busy: false, items: null, skip: {}, msg: 'Groq answered, but not with foods. Try again, or type it in yourself.' }; renderFoodSheet(); return; }
    FOOD.say = { said: said, busy: false, items: items, skip: {}, msg: '' };
    renderFoodSheet();
  } catch (e) {
    const msg = e && e.nokey ? 'Add your Groq key in Plan first.' :
      (e && e.name === 'AbortError') ? 'Groq took too long. Try again.' :
      (e && e.status === 401) ? 'Groq refused the key. Check it in Plan.' :
      'Groq did not answer. Type it in yourself.';
    FOOD.say = { said: said, busy: false, items: null, skip: {}, msg: msg };
    renderFoodSheet();
  }
}

function sayAdd() {
  if (!FOOD || !FOOD.say || !FOOD.say.items) return;
  const date = FOOD.date, slot = FOOD.slot;
  if (!S.food[date]) S.food[date] = {};
  if (!S.food[date][slot]) S.food[date][slot] = [];
  let n = 0;
  FOOD.say.items.forEach((x, i) => {
    if (FOOD.say.skip[i]) return;
    S.food[date][slot].push({ id: uid(), name: x.name, amount: x.amount, grams: x.grams, kcal: x.kcal, protein: x.protein, carbs: x.carbs, fat: x.fat, fibre: x.fibre, ai: true, src: 'AI estimate' });
    n++;
  });
  if (!n) { toast('Nothing ticked'); return; }
  save();
  FOOD = null;
  closeFoodSheet();
  setTab('food');
  toast(n === 1 ? 'One food added' : n + ' foods added');
}

async function aiTest() {
  const st = el('aistat');
  if (st) st.textContent = 'Asking Groq...';
  try {
    const r = await groqAsk('Reply with ONLY this JSON: {"items":[{"name":"test","amount":"1","grams":1,"kcal":1,"protein":0}]}');
    const ok = !!parseFoodJson(r.text);
    if (st) st.innerHTML = ok ? 'Working. Groq answered with ' + esc(r.model) + '.' : 'Groq answered, but not in the shape the app expects. Try another model, or type foods in yourself.';
  } catch (e) {
    if (st) st.textContent = (e && e.status === 401) ? 'Groq refused the key. Check it and paste it again.' : 'Groq did not answer. ' + ((e && e.message) || '');
  }
}

/* the key, in Plan */
function aiCardHtml() {
  const key = aiKey();
  let h = '<h3>AI, with your Groq key</h3><div class="card">';
  if (key) {
    h += '<p class="small" style="margin:0 0 10px">Connected. In Food, tap <b>Say what you ate</b> and Groq works out the calories and protein. You check them before they go in.</p>';
    h += '<div class="row" style="flex-wrap:wrap"><button class="btn sm" data-act="ai-test">Test the key</button><button class="btn sm" data-act="ai-forget">Remove the key</button></div>';
    h += '<div id="aistat" class="tiny muted" style="margin-top:10px">The key stays on this phone. It is not in a backup.</div>';
  } else {
    h += '<p class="small" style="margin:0 0 10px">Add your own Groq key and you can say what you ate in a sentence; the app works out the calories and protein and you check them first.</p>';
    h += '<input class="wide" id="aikey" type="password" autocomplete="off" placeholder="gsk_...">';
    h += '<button class="btn gold wide" style="margin-top:10px" data-act="ai-save">Save the key</button>';
    h += '<div id="aistat" class="tiny muted" style="margin-top:10px">Free to make at console.groq.com/keys. The key stays on this phone and is never in a backup. Groq may charge for what it reads, depending on your plan.</div>';
  }
  h += '</div>';
  return h;
}


/* ---------- steps from Google ---------- */

/* His phone's steps, read straight from Google Health.
   Two public addresses are needed, both from a one-off setup on a computer:
   a small Cloudflare Worker that passes the request through, and an OAuth
   Client ID. Neither is a secret, and both stay on this phone. The typed
   steps box stays as the fallback, and nothing here runs unless he taps. */

const GOOGLE_SCOPE = 'https://www.googleapis.com/auth/googlehealth.activity_and_fitness.readonly';
const GIS_SRC = 'https://accounts.google.com/gsi/client';
let GIS_P = null;
let GTOK = null;
let GMSG = { busy: false, err: false, text: '' };

function googleCfg() {
  if (!S.google || typeof S.google !== 'object') S.google = {};
  const g = S.google;
  if (typeof g.worker !== 'string') g.worker = '';
  if (typeof g.clientId !== 'string') g.clientId = '';
  if (!g.last || typeof g.last !== 'object') g.last = null;
  return g;
}
function googleOn() { const g = googleCfg(); return !!(g.worker && g.clientId); }
function workerBase() { return String(googleCfg().worker || '').trim().replace(/\/+$/, ''); }
function gRender() {
  if (TAB === 'today') renderToday();
  else if (TAB === 'plan') renderPlan();
}
function gMsgHtml() {
  if (!GMSG.text) return '';
  return '<p class="tiny" style="margin:8px 0 0;color:' + (GMSG.err ? 'var(--red)' : 'var(--muted)') + '">' + esc(GMSG.text) + '</p>';
}

/* Google's own sign-in script, loaded only when it is needed */
function loadGis() {
  if (window.google && google.accounts && google.accounts.oauth2) return Promise.resolve();
  if (GIS_P) return GIS_P;
  GIS_P = new Promise((res, rej) => {
    const s = document.createElement('script');
    s.src = GIS_SRC;
    s.async = true;
    s.defer = true;
    s.onload = () => res();
    s.onerror = () => { GIS_P = null; rej(new Error('Google sign-in did not load. Check the signal and try again.')); };
    document.head.appendChild(s);
  });
  return GIS_P;
}

/* A token from Google, for the steps scope only. It lives in memory and is
   never written down, so closing the app forgets it. */
function googleToken() {
  return new Promise((resolve, reject) => {
    const g = googleCfg();
    let client;
    try {
      client = google.accounts.oauth2.initTokenClient({
        client_id: g.clientId,
        scope: GOOGLE_SCOPE,
        callback: r => {
          if (!r || r.error || !r.access_token) {
            reject(new Error('Google did not allow it' + (r && r.error ? ' (' + r.error + ')' : '') + '.'));
            return;
          }
          GTOK = { token: r.access_token, exp: Date.now() + (Number(r.expires_in) || 3600) * 1000 };
          resolve(r.access_token);
        },
        error_callback: e => reject(new Error(e && e.type === 'popup_closed'
          ? 'The Google window was closed before it finished.'
          : 'Google sign-in did not finish' + (e && e.type ? ' (' + e.type + ')' : '') + '.'))
      });
    } catch (e) { reject(new Error('Google sign-in did not start. Check the Client ID.')); return; }
    client.requestAccessToken({ prompt: '' });
  });
}

/* one tap: token if we need one, then the steps */
function googleSync() {
  if (!googleOn()) { toast('Add the Worker address and the Client ID first'); return; }
  if (!(window.google && google.accounts && google.accounts.oauth2)) {
    GMSG = { busy: true, err: false, text: 'Loading Google. Tap again in a second.' };
    gRender();
    loadGis().then(() => {
      GMSG = { busy: false, err: false, text: 'Ready. Tap Sync today\u2019s steps.' };
      gRender();
    }).catch(e => {
      GMSG = { busy: false, err: true, text: e.message };
      gRender();
    });
    return;
  }
  GMSG = { busy: true, err: false, text: 'Asking Google\u2026' };
  gRender();
  const live = GTOK && GTOK.exp > Date.now() + 30000;
  const p = live ? Promise.resolve(GTOK.token) : googleToken();
  p.then(tok => pullGoogleSteps(tok)).catch(e => {
    GMSG = { busy: false, err: true, text: (e && e.message) || 'Google did not answer.' };
    gRender();
  });
}

async function pullGoogleSteps(token) {
  const date = todayISO();
  GMSG = { busy: true, err: false, text: 'Reading today\u2019s steps\u2026' };
  gRender();
  let n = null;
  try {
    n = await stepsFromGoogle(workerBase(), token, date);
  } catch (e) {
    GMSG = { busy: false, err: true, text: (e && e.message) || 'Google did not answer.' };
    gRender();
    return;
  }
  if (n === null) {
    GMSG = { busy: false, err: true, text: 'Google has no steps for today yet. Walk a little and try again.' };
    gRender();
    return;
  }
  applyGoogleSteps(date, n);
  GMSG = { busy: false, err: false, text: 'Read from Google just now.' };
  gRender();
}

/* the same bookkeeping the typed box does, so the ladder and the walk tick
   behave exactly the same either way */
function applyGoogleSteps(date, n) {
  const v = Math.max(0, Math.min(200000, Math.round(Number(n) || 0)));
  if (v > 0) S.steps[date] = v; else delete S.steps[date];
  if (v >= stepTarget() && !(S.walks || {})[date]) { S.walks[date] = true; S.stepsAuto[date] = true; }
  else if (v < stepTarget() && (S.stepsAuto || {})[date]) { delete S.walks[date]; delete S.stepsAuto[date]; }
  googleCfg().last = { date: date, steps: v, at: new Date().toISOString() };
  save();
  const climbed = stepCheck();
  if (climbed) toast('Target up to ' + climbed.toLocaleString('en-GB') + ' steps');
  else toast('Today: ' + v.toLocaleString('en-GB') + ' steps from Google');
}

function civilAt(dateISO) {
  const p = String(dateISO).split('-').map(Number);
  return { date: { year: p[0], month: p[1], day: p[2] }, time: { hours: 0, minutes: 0, seconds: 0, nanos: 0 } };
}
function rollupTotal(j) {
  const pts = (j && j.rollupDataPoints) || [];
  let total = null;
  for (const p of pts) {
    const s = p && p.steps;
    if (!s) continue;
    const v = Number(s.countSum);
    if (!isFinite(v)) continue;
    total = (total === null ? 0 : total) + v;
  }
  return total;
}
function listTotal(j) {
  const pts = (j && j.dataPoints) || [];
  let total = null;
  for (const p of pts) {
    const s = p && p.steps;
    if (!s) continue;
    const raw = s.count !== undefined ? s.count : (s.countSum !== undefined ? s.countSum : s.count_sum);
    const v = Number(raw);
    if (!isFinite(v)) continue;
    total = (total === null ? 0 : total) + v;
  }
  return total;
}
function googleWhy(r, j) {
  const e = (j && j.error) || {};
  const det = e.details && e.details[0] && e.details[0].reason;
  if (r.status === 401) return 'Google needs you to sign in again. Tap Sync.';
  if (r.status === 403) return 'Google refused it: ' + (det || e.status || e.message || 'no access') + '. Check the scope and the test user.';
  if (r.status === 400) return 'Google rejected the request: ' + (det || e.message || 'bad request') + '.';
  return 'Google answered ' + r.status + (e.message ? ': ' + e.message : '.');
}

/* Today's steps, from Google's daily rollup. If that comes back in a shape the
   app does not expect, the same day's raw points are added up instead. */
async function stepsFromGoogle(base, token, dateISO) {
  const head = { 'Authorization': 'Bearer ' + token };
  const next = addDays(dateISO, 1);
  let r, j;
  try {
    r = await fetch(base + '/health/v4/users/me/dataTypes/steps/dataPoints:dailyRollUp', {
      method: 'POST',
      headers: Object.assign({ 'Content-Type': 'application/json' }, head),
      body: JSON.stringify({ range: { start: civilAt(dateISO), end: civilAt(next) }, windowSizeDays: 1 })
    });
    j = await r.json().catch(() => null);
  } catch (e) {
    throw new Error('Could not reach the Worker address. Check it in Plan.');
  }
  if (r.ok) {
    const n = rollupTotal(j);
    if (n !== null) return n;
  }
  const f = 'steps.interval.civil_start_time >= "' + dateISO + '" AND steps.interval.civil_start_time < "' + next + '"';
  let r2, j2;
  try {
    r2 = await fetch(base + '/health/v4/users/me/dataTypes/steps/dataPoints?pageSize=10000&filter=' + encodeURIComponent(f), { headers: head });
    j2 = await r2.json().catch(() => null);
  } catch (e) {
    throw new Error(r.ok ? 'Could not reach the Worker address. Check it in Plan.' : googleWhy(r, j));
  }
  if (!r2.ok) throw new Error(r.ok ? googleWhy(r2, j2) : googleWhy(r, j));
  return listTotal(j2);
}

function lastSyncWords() {
  const g = googleCfg();
  if (!g.last) return 'Not read yet.';
  const d = parseISO(g.last.date);
  const t = new Date(g.last.at);
  const hhmm = isNaN(t.getTime()) ? '' : ' at ' + t.toLocaleTimeString('en-GB', { hour: 'numeric', minute: '2-digit', hour12: true }).replace(' ', '');
  const n = Number(g.last.steps).toLocaleString('en-GB');
  return g.last.date === todayISO()
    ? 'Today: ' + n + ' steps' + hhmm + '.'
    : 'Last read: ' + n + ' steps on ' + DAYNAME[dayKey(g.last.date)] + ' ' + d.getDate() + ' ' + MONTHS[d.getMonth()].slice(0, 3) + hhmm + '.';
}

function googleCardHtml() {
  const g = googleCfg();
  const on = googleOn();
  let h = '<h3>Steps from Google</h3><div class="card">';
  if (!on) {
    h += '<p class="small" style="margin:0 0 10px">Rudra can read today\u2019s steps straight from Google Health, so the box on Today fills itself. It needs two public addresses from a one-off setup on a computer, and it costs nothing.</p>';
    h += '<input class="wide" id="gworker" type="url" inputmode="url" autocomplete="off" autocapitalize="off" spellcheck="false" style="font-size:14px" placeholder="https://rudra-steps.you.workers.dev" value="' + esc(g.worker) + '">';
    h += '<input class="wide" id="gclient" type="text" inputmode="url" autocomplete="off" autocapitalize="off" spellcheck="false" style="margin-top:8px;font-size:14px" placeholder="Client ID, ...googleusercontent.com" value="' + esc(g.clientId) + '">';
    h += '<button class="btn gold wide" style="margin-top:10px" data-act="google-save">Save and connect</button>';
    h += '<p class="tiny muted" style="margin:10px 0 0">Setting it up needs a Google Cloud project and a free Cloudflare Worker, both on a computer. The Worker code is in the app\u2019s repo as <b>worker.js</b>. Neither address is a secret. The steps stay on this phone, and the typed box still works.</p>';
    h += gMsgHtml();
  } else {
    h += '<div class="between"><span class="small" style="font-weight:600">Connected</span><span class="tiny muted">Google Health</span></div>';
    h += '<p class="tiny muted" style="margin:6px 0 0">' + esc(lastSyncWords()) + '</p>';
    h += '<button class="btn gold wide" style="margin-top:10px' + (GMSG.busy ? ';opacity:.5' : '') + '" data-act="google-sync"' + (GMSG.busy ? ' disabled' : '') + '>' + (GMSG.busy ? 'Reading from Google\u2026' : 'Sync today\u2019s steps') + '</button>';
    h += '<div class="row" style="margin-top:8px"><button class="btn sm" data-act="google-test">Test the address</button><button class="btn sm quiet" data-act="google-off">Turn it off</button></div>';
    h += gMsgHtml();
    h += '<details style="margin-top:12px"><summary class="tiny muted">Change the setup</summary>';
    h += '<input class="wide" id="gworker" type="url" inputmode="url" autocomplete="off" autocapitalize="off" spellcheck="false" style="margin-top:8px;font-size:14px" placeholder="https://rudra-steps.you.workers.dev" value="' + esc(g.worker) + '">';
    h += '<input class="wide" id="gclient" type="text" inputmode="url" autocomplete="off" autocapitalize="off" spellcheck="false" style="margin-top:8px;font-size:14px" placeholder="Client ID, ...googleusercontent.com" value="' + esc(g.clientId) + '">';
    h += '<button class="btn wide" style="margin-top:8px" data-act="google-save">Save the setup</button>';
    h += '</details>';
  }
  h += '</div>';
  return h;
}

/* ---------- where he is, and the years ahead ---------- */

/* The one place the whole picture is worked out: his weights, the last seven days,
   and which year of the road he is in. */
const YEARS = [
  { y: 2027, title: 'Cut the weight', text: 'About 0.4 to 0.5 kg a week with a break when you need one. Learn the four sessions and the eating window. Nothing else matters this year.' },
  { y: 2028, title: 'Hold it, get stronger', text: 'Same bodyweight, more on the bar. Add weight to the main lifts, keep the walk daily, keep the food the same shape.' },
  { y: 2029, title: 'Build the back', text: 'Wide, V-shaped, lean. More rows and pull-downs, the waist stays where it is.' },
  { y: 2030, title: 'Sharpen up', text: 'Hold the weight and the strength. Nothing new, just more of the same, done well.' },
  { y: 2031, title: 'Keep it', text: 'Lean, strong, and still here. Nothing left to chase.' }
];

function journeyFacts() {
  const t = todayISO();
  const keys = Object.keys(S.weights || {}).sort();
  const latest = keys.length ? +S.weights[keys[keys.length - 1]] : null;
  const startW = +S.startKg > 0 ? +S.startKg : (keys.length ? +S.weights[keys[0]] : null);
  const goalW = +S.goalKg > 0 ? +S.goalKg : null;
  const now = latest || startW;
  const lost = (startW !== null && now !== null) ? Math.max(0, startW - now) : 0;
  const togo = (goalW !== null && now !== null) ? Math.max(0, now - goalW) : null;
  const span = (startW !== null && goalW !== null) ? Math.max(0.1, startW - goalW) : null;
  const pct = (span !== null && now !== null) ? Math.max(0, Math.min(100, lost / span * 100)) : 0;
  let daysFood = 0, kc = 0, pr = 0, sessions = 0, sits = 0, journals = 0, plateDays = 0;
  for (let i = 0; i < 7; i++) {
    const k = addDays(t, -i);
    const ft = foodTotals(k);
    if (ft.kcal > 0) { daysFood++; kc += ft.kcal; pr += ft.protein; }
    if (setsDone(k).done > 0) sessions++;
    sits += medMin(k);
    if (journalFor(k).length) journals++;
    if ((S.plate || {})[k]) plateDays++;
  }
  const year = +t.slice(0, 4);
  const yr = YEARS.find(x => x.y === year) || YEARS[0];
  return {
    latest: latest, startW: startW, goalW: goalW, now: now, lost: lost, togo: togo, pct: pct,
    daysFood: daysFood, avgK: daysFood ? Math.round(kc / daysFood) : 0, avgP: daysFood ? Math.round(pr / daysFood) : 0,
    sessions: sessions, sits: sits, journals: journals, plateDays: plateDays, year: year, yr: yr
  };
}

function goalsLine() {
  return kcal(S.target) + ' kcal \u00b7 ' + S.protein + ' g protein \u00b7 ' + S.carbs + ' g carbs \u00b7 ' + S.fat + ' g fat \u00b7 ' + S.fibre + ' g fibre';
}

function journeyCard() {
  const j = journeyFacts();
  let h = '<div class="card" id="where">';
  h += '<div class="between"><span class="eyebrow">Your goals, and where you are</span><span class="tiny muted">' + j.year + '</span></div>';

  h += '<div class="between" style="margin-top:12px;align-items:flex-end">';
  h += '<div><div class="big num" style="font-size:30px">' + kg(j.now) + ' <span style="font-size:14px;color:var(--muted)">kg</span></div>';
  h += '<div class="tiny muted">' + (j.latest ? 'your last weigh-in' : (j.startW !== null ? 'starting weight' : 'no weigh-in yet')) + '</div></div>';
  h += '<div style="text-align:right"><div class="num" style="color:var(--gold2)">' + kg(j.goalW) + ' kg</div><div class="tiny muted">' + (j.goalW !== null ? 'the goal' : 'set a goal in About you') + '</div></div>';
  h += '</div>';
  h += '<div class="goalbar"><i style="width:' + j.pct.toFixed(1) + '%"></i></div>';
  h += '<div class="tiny muted">' + (j.startW === null ? 'Add your start weight in About you, and the count begins.' : (j.lost > 0 ? kg(j.lost) + ' kg down' + (j.togo !== null ? ', ' + kg(j.togo) + ' kg to go' : '') : 'Nothing lost yet. The first weigh-in starts the count.')) + '</div>';

  h += '<div class="where">';
  h += '<div class="hi"><strong>' + (j.avgK ? kcal(j.avgK) : '\u2013') + '</strong><span>kcal a day</span></div>';
  h += '<div><strong>' + (j.avgP ? j.avgP + ' g' : '\u2013') + '</strong><span>protein a day</span></div>';
  h += '<div><strong>' + j.sessions + '</strong><span>' + (j.sessions === 1 ? 'session this week' : 'sessions this week') + '</span></div>';
  h += '</div>';
  h += '<div class="where" style="margin-top:8px">';
  h += '<div><strong>' + j.daysFood + '</strong><span>' + (j.daysFood === 1 ? 'day logged' : 'days logged') + '</span></div>';
  h += '<div><strong>' + j.sits + ' min</strong><span>sat this week</span></div>';
  h += '<div><strong>' + j.journals + '</strong><span>' + (j.journals === 1 ? 'journal day' : 'journal days') + '</span></div>';
  h += '</div>';

  h += '<p class="tiny muted" style="margin:14px 0 0">' + goalsLine() + ' a day. Floor ' + kcal(floorKcal()) + '. Window 8:00 AM to 7:00 PM.</p>';
  h += '<div class="kv" style="margin-top:12px"><span class="small">' + j.year + ' \u00b7 ' + esc(j.yr.title) + '</span><button class="linkish tiny" data-act="gotoplan">The years ahead</button></div>';
  h += '<p class="tiny muted" style="margin:4px 0 0">' + esc(j.yr.text) + '</p>';
  h += '</div>';
  return h;
}

function yearsHtml(openYear) {
  let h = '<div class="card ladder">';
  YEARS.forEach(y => {
    const now = y.y === openYear;
    const done = y.y < openYear;
    h += '<div class="yr' + (now ? ' now' : '') + (done ? ' done' : '') + '">';
    h += '<div class="h"><span class="y">' + y.y + '</span><span class="tag">' + (now ? 'you are here' : done ? 'done' : 'ahead') + '</span></div>';
    h += '<div class="t"><b style="color:var(--text);font-weight:600">' + esc(y.title) + '.</b> ' + esc(y.text) + '</div>';
    h += '</div>';
  });
  h += '</div>';
  return h;
}

/* ---------- the day's rings ---------- */

/* Eat, Move, Still. Progress, never a score: nothing here judges a day. */

function setsDone(date) {
  const day = PLAN[dayKey(date)];
  let total = 0, done = 0;
  day.items.forEach(ex => {
    total += ex.sets;
    const sets = setsFor(date, ex.id) || [];
    done += sets.filter(s => s && typeof s.r === 'number').length;
  });
  return { total: total, done: done };
}

function mins(n) { return n + (n === 1 ? ' minute' : ' minutes'); }

function medMin(date) {
  return Math.round((S.med && S.med[date]) || 0);
}

function medWeek() {
  const t = todayISO();
  let n = 0;
  for (let i = 0; i < 7; i++) n += medMin(addDays(t, -i));
  return n;
}

function journalFor(date) {
  return (S.journal || []).filter(e => e.date === date);
}

function ringSvg(rings) {
  const R = [88, 68, 48];
  let arcs = '';
  rings.forEach((r, i) => {
    const C = 2 * Math.PI * R[i];
    const f = r.tg ? Math.max(0, Math.min(1, r.v / r.tg)) : 0;
    const L = f * C;
    arcs += '<circle cx="100" cy="100" r="' + R[i] + '" fill="none" stroke="#241f19" stroke-width="15"/>';
    if (L > 0.5) arcs += '<circle cx="100" cy="100" r="' + R[i] + '" fill="none" stroke="' + r.col + '" stroke-width="15" stroke-linecap="round" stroke-dasharray="' + L.toFixed(1) + ' ' + C.toFixed(1) + '" transform="rotate(-90 100 100)"/>';
  });
  arcs += '<circle data-act="gotofood" cx="100" cy="100" r="88" fill="none" stroke="transparent" stroke-width="18" pointer-events="stroke" style="cursor:pointer"/>';
  arcs += '<circle data-act="gototraining" cx="100" cy="100" r="68" fill="none" stroke="transparent" stroke-width="18" pointer-events="stroke" style="cursor:pointer"/>';
  arcs += '<circle data-act="gotomind" cx="100" cy="100" r="48" fill="none" stroke="transparent" stroke-width="18" pointer-events="stroke" style="cursor:pointer"/>';
  return '<svg class="rings-svg" viewBox="0 0 200 200" aria-hidden="true">' + arcs + '</svg>';
}

function ringsCard(date, isToday) {
  const day = PLAN[dayKey(date)];
  const st = setsDone(date);
  const ft = foodTotals(date);
  const mm = medMin(date);
  const walk = !!(S.walks && S.walks[date]);
  const rest = !day.items.length;
  const rings = [
    { key: 'Eat', col: '#c9a05a', v: ft.kcal, tg: eatTarget(date), sub: 'of ' + kcal(eatTarget(date)) + ' cal', empty: 'nothing yet' },
    rest
      ? (daySteps(date)
        ? { key: 'Move', col: '#77bd8f', v: daySteps(date), tg: stepTarget(), sub: 'of ' + stepTarget().toLocaleString('en-GB') + ' steps', empty: 'no steps yet' }
        : { key: 'Move', col: '#77bd8f', v: walk ? 1 : 0, tg: 1, sub: walk ? 'walk done' : 'walk not yet', empty: 'walk not yet' })
      : { key: 'Move', col: '#77bd8f', v: st.done, tg: st.total, sub: 'of ' + st.total + ' sets', empty: 'not started' },
    { key: 'Still', col: '#94a3c9', v: mm, tg: 10, sub: 'of 10 min', empty: 'not yet' }
  ];
  const jr = journalFor(date).length > 0;
  const w = S.weights[date];

  let h = '<div class="card rings">';
  h += '<div class="eyebrow" style="margin:-2px 0 12px">' + (isToday ? 'Today' : pretty(date)) + '</div>';
  h += '<div class="rings-top">' + ringSvg(rings);
  h += '<div class="rings-keys">';
  rings.forEach(r => {
    h += '<div><span class="rk" style="color:' + r.col + '">' + r.key + '</span>';
    h += '<div class="rv">' + (r.v ? (r.key === 'Move' && rest ? r.sub : (r.key === 'Eat' ? kcal(r.v) : r.v)) : '<span class="rsoft">' + r.empty + '</span>') + '</div>';
    h += '<span class="rs">' + (r.key === 'Eat' ? 'of ' + kcal(S.target) + ' cal' : r.sub) + '</span></div>';
  });
  h += '</div></div>';
  h += '<div class="rings-facts">';
  h += '<button data-act="gotofood"><strong>' + (ft.protein ? (Math.round(ft.protein * 10) / 10) + ' g' : 'none yet') + '</strong><span>protein of ' + S.protein + '</span></button>';
  h += '<button data-act="gotobody"><strong>' + (w !== undefined ? kg(w) + ' kg' : 'not yet') + '</strong><span>weight</span></button>';
  h += '<button data-act="gotomind"><strong>' + (jr ? 'written' : 'not yet') + '</strong><span>journal</span></button>';
  h += '</div>';
  if (!ft.kcal && !st.done && !mm && !jr) {
    h += '<p class="ringnudge">Nothing logged yet. Tap Eat, Move or Still when you are ready.</p>';
  } else if (st.done >= st.total && ft.kcal && jr) {
    h += '<p class="ringnudge">All three rings are moving. Well done.</p>';
  }
  h += '</div>';
  return h;
}

/* ---------- Sit ---------- */

let SIT = null;   // {left, total, iv}

const SIT_CHOICES = [5, 10, 15, 20, 30];

function bell() {
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ac = new AC();
    [0, 0.9].forEach(t => {
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = 'sine'; o.frequency.value = 528;
      g.gain.setValueAtTime(0.0001, ac.currentTime + t);
      g.gain.exponentialRampToValueAtTime(0.25, ac.currentTime + t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + t + 2.4);
      o.connect(g); g.connect(ac.destination);
      o.start(ac.currentTime + t); o.stop(ac.currentTime + t + 2.6);
    });
    setTimeout(() => { try { ac.close(); } catch (e) {} }, 4000);
  } catch (e) {}
}

function sitStart(min) {
  S.sitMin = min; save();
  SIT = { left: Math.round(min * 60), total: Math.round(min * 60) };
  paintSit();
  if (sitStart.iv) clearInterval(sitStart.iv);
  sitStart.iv = setInterval(() => {
    if (!SIT) return;
    SIT.left -= 1;
    if (SIT.left <= 0) { sitFinish(true); return; }
    paintSit();
  }, 1000);
}

function sitFinish(natural) {
  if (!SIT) return;
  const doneSec = SIT.total - Math.max(0, SIT.left);
  const done = Math.max(1, Math.round(doneSec / 60));
  if (sitStart.iv) clearInterval(sitStart.iv);
  sitStart.iv = null;
  SIT = null;
  const box = el('sitbox');
  if (box) box.remove();
  if (natural) bell();
  const d = todayISO();
  if (!S.med) S.med = {};
  S.med[d] = (S.med[d] || 0) + done;
  save();
  render();
  toast(natural ? 'Sitting done. ' + mins(done) : mins(done) + ' sat.');
}

function paintSit() {
  let box = el('sitbox');
  if (!box) {
    box = document.createElement('div');
    box.id = 'sitbox';
    box.className = 'sitbox';
    document.body.appendChild(box);
    box.innerHTML = '<div class="sitnum" id="sitnum"></div><p class="sitsay">Sit. Nothing to do.</p>' +
      '<button class="btn" data-act="sit-end">End</button>';
  }
  const n = el('sitnum');
  if (n && SIT) {
    const m = Math.floor(SIT.left / 60), s = SIT.left % 60;
    n.textContent = m + ':' + String(s).padStart(2, '0');
  }
}

function renderMind() {
  const t = todayISO();
  const mm = medMin(t), wk = medWeek();
  const today = journalFor(t);
  const entries = (S.journal || []).slice().sort((a, b) => (b.updated || b.created || 0) - (a.updated || a.created || 0));

  let h = '<div class="brand">Mind<small>Sit and journal</small></div>';
  h += '<div class="rule"></div>';

  h += '<div class="card">';
  h += '<div class="spread"><h2 style="margin:0">Sit</h2><span class="chip ' + (mm ? 'soft' : '') + '">' + (mm ? mm + ' min today' : 'not yet today') + '</span></div>';
  h += '<p class="small muted" style="margin:10px 0 0">Nothing to do and nothing to reach. Sit, and let what moves move. The bell rings when the time is up.</p>';
  h += '<div class="qty sitq">';
  SIT_CHOICES.forEach(m => {
    h += '<button data-act="sit-pick" data-min="' + m + '" class="' + (S.sitMin === m ? 'on' : '') + '">' + m + ' min</button>';
  });
  h += '</div>';
  h += '<button class="btn gold wide" data-act="sit-start" style="margin-top:12px">Sit ' + (S.sitMin || 10) + ' minutes</button>';
  h += '<p class="tiny muted" style="margin:10px 0 0">' + (wk ? mins(wk) + ' this week.' : 'No sittings yet this week.') + '</p>';
  h += '</div>';

  h += '<div class="card">';
  h += '<div class="spread"><h2 style="margin:0">Journal</h2><span class="chip ' + (today.length ? 'soft' : '') + '">' + (today.length ? 'written today' : 'not yet today') + '</span></div>';
  h += '<p class="small muted" style="margin:10px 0 0">Not homework. Just watching, the way you would watch the river. Answer one question or all of them.</p>';
  h += '<button class="btn gold wide" data-act="j-write" style="margin-top:12px">' + (today.length ? 'Write again today' : 'Write today') + '</button>';
  if (today.length) {
    today.forEach(e => {
      h += '<button class="frow" data-act="j-open" data-id="' + e.id + '" style="margin-top:6px">';
      h += '<span class="t"><span>' + (e.layer === 'deep' ? 'Deeper' : 'Everyday') + '</span><span class="s">' + esc(jSnippet(e)) + '</span></span><span class="k tiny muted">' + timeOf(e.created) + '</span></button>';
    });
  }
  h += '</div>';

  if (entries.length) {
    h += '<h3>Your entries</h3><div class="card tight">';
    entries.slice(0, 20).forEach(e => {
      h += '<button class="frow" data-act="j-open" data-id="' + e.id + '">';
      h += '<span class="t"><span>' + pretty(e.date) + '</span><span class="s">' + esc(jSnippet(e)) + '</span></span>';
      h += '<span class="k tiny muted">' + (e.layer === 'deep' ? 'Deeper' : 'Everyday') + '</span></button>';
    });
    h += '</div>';
  }

  h += '<p class="tiny muted" style="margin-top:18px">Your journal stays on this phone, inside your backup file. Nothing is sent anywhere.</p>';
  el('app').innerHTML = h;
}

function timeOf(ts) {
  if (!ts) return '';
  const d = new Date(ts);
  return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
}

function jSnippet(e) {
  const a = e.a || {};
  const first = JQ_EVERYDAY.concat(JQ_DEEP).map(q => a[q[0]]).filter(x => x && String(x).trim());
  const s = first.length ? String(first[0]).trim().replace(/\s+/g, ' ') : 'empty';
  return s.length > 90 ? s.slice(0, 88) + '...' : s;
}

/* ---------- the journal questions, the ones Prakash asks ---------- */

const JQ_EVERYDAY = [
  ['direct', "What's going on in you right now? Name it, whether it's worry, anger, wanting or something lighter."],
  ['story', 'Who is noticing this?'],
  ['nextStep', 'Rest there for a moment, with a few easy breaths. Nothing to write.', 'pause'],
  ['wonder', 'What surprised you today?'],
  ['food', "What's asking for food?"]
];
const JQ_DEEP = [
  ['direct', "Wherever you are, what's moving through you right now? A thought, a feeling, a tension. Watch it drift past like weather. Nothing to fix, nothing to chase away."],
  ['story', 'Whatever you can watch, you are watching. So who is the watcher?'],
  ['nextStep', "Don't answer in words. Rest there, as the watching itself, for a few easy breaths. Nothing to achieve.", 'pause'],
  ['wonder', 'What made you wonder, laugh, or quietly glow today?'],
  ['food', "What's asking for food?"]
];

let JEDIT = null;   // {id, date, layer, a:{}, created}

function jqsFor(layer) { return layer === 'deep' ? JQ_DEEP : JQ_EVERYDAY; }

function openJournal(id) {
  let e = null;
  if (id) e = (S.journal || []).find(x => x.id === id) || null;
  JEDIT = e
    ? { id: e.id, date: e.date, layer: e.layer || 'everyday', a: Object.assign({}, e.a), created: e.created }
    : { id: null, date: todayISO(), layer: 'everyday', a: {}, created: null };
  renderJournalSheet();
}

function jCollect() {
  if (!JEDIT) return;
  jqsFor(JEDIT.layer).forEach(q => {
    if (q[2] === 'pause') return;
    const box = el('j-' + q[0]);
    if (box) JEDIT.a[q[0]] = box.value;
  });
}

function renderJournalSheet() {
  const old = el('jsheet');
  if (old) old.remove();
  if (!JEDIT) return;
  const qs = jqsFor(JEDIT.layer);
  let h = '<div class="sheet" data-act="closesheet"><div class="inner" data-stop="1">';
  h += '<div class="grab"></div>';
  h += '<h1 style="margin-bottom:4px">Journal</h1>';
  h += '<p class="tiny muted" style="margin:0 0 12px">' + pretty(JEDIT.date) + '</p>';
  if (!JEDIT.id) {
    h += '<div class="qty" style="margin:0 0 4px">';
    h += '<button data-act="j-layer" data-layer="everyday" class="' + (JEDIT.layer === 'everyday' ? 'on' : '') + '">Everyday</button>';
    h += '<button data-act="j-layer" data-layer="deep" class="' + (JEDIT.layer === 'deep' ? 'on' : '') + '">Deeper</button>';
    h += '</div>';
  }
  qs.forEach(q => {
    if (q[2] === 'pause') { h += '<p class="journal-q">' + esc(q[1]) + '</p>'; return; }
    h += '<label class="lab" for="j-' + q[0] + '" style="margin-top:14px">' + esc(q[1]) + '</label>';
    h += '<textarea class="wide" id="j-' + q[0] + '" rows="3" style="margin-top:6px;width:100%;background:#0a0908;border:1px solid var(--line);border-radius:12px;color:var(--text);font:inherit;font-size:16px;padding:11px 12px;resize:vertical">' + esc((JEDIT.a && JEDIT.a[q[0]]) || '') + '</textarea>';
  });
  h += '<button class="btn gold wide" data-act="j-save" style="margin-top:16px">Save</button>';
  if (JEDIT.id) h += '<button class="btn wide" data-act="j-del" style="margin-top:8px">Delete this entry</button>';
  h += '<button class="btn wide" data-act="closesheet" style="margin-top:8px">Close</button>';
  h += '</div></div>';
  const d = document.createElement('div');
  d.id = 'jsheet';
  d.innerHTML = h;
  document.body.appendChild(d);
}

function saveJournal() {
  jCollect();
  const a = JEDIT.a || {};
  const any = Object.keys(a).some(k => String(a[k] || '').trim());
  if (!any) { toast('Nothing written yet'); return; }
  if (!S.journal) S.journal = [];
  const now = Date.now();
  if (JEDIT.id) {
    const e = S.journal.find(x => x.id === JEDIT.id);
    if (e) { e.a = a; e.layer = JEDIT.layer; e.updated = now; }
  } else {
    S.journal.push({ id: 'j' + now.toString(36) + Math.random().toString(36).slice(2, 6), date: JEDIT.date, layer: JEDIT.layer, a: a, created: now, updated: now });
  }
  save();
  JEDIT = null;
  const s = el('jsheet');
  if (s) s.remove();
  if (TAB !== 'mind') setTab('mind'); else renderMind();
  toast('Kept');
}

function deleteJournal() {
  if (!JEDIT || !JEDIT.id) return;
  S.journal = (S.journal || []).filter(x => x.id !== JEDIT.id);
  save();
  JEDIT = null;
  const s = el('jsheet');
  if (s) s.remove();
  renderMind();
  toast('Entry deleted');
}


/* ---------- PT ----------
   His notes, and Groq reading them against where he actually is. The PT advises;
   it never changes the plan behind his back. */

let PT = { busy: false, msg: '', advice: '', err: false };

function ptContext() {
  const j = journeyFacts();
  const lines = [];
  Object.keys(S.logs || {}).sort().reverse().slice(0, 6).forEach(d => {
    const day = PLAN[dayKey(d)], bits = [];
    day.items.forEach(ex => {
      const sets = setsFor(d, ex.id).filter(s => s && s.done);
      if (!sets.length) return;
      bits.push(ex.name + ': ' + sets.map(s => (s.kg ? s.kg + ' kg x ' : '') + s.r).join(', '));
    });
    if (bits.length) lines.push(pretty(d) + ' (' + day.title + ') - ' + bits.join('; '));
  });
  return {
    weight: (j.now !== null ? kg(j.now) + ' kg' : 'not weighed yet') + (j.startW !== null ? ', from ' + kg(j.startW) : '') + (j.goalW !== null ? ' down to ' + kg(j.goalW) : ''),
    week: j.sessions + (j.sessions === 1 ? ' session' : ' sessions') + ' in the last seven days, ' + j.daysFood + (j.daysFood === 1 ? ' day' : ' days') + ' of food logged, about ' + j.avgK + ' kcal and ' + j.avgP + ' g protein a day, ' + j.sits + (j.sits === 1 ? ' minute' : ' minutes') + ' sat, one plate kept on ' + j.plateDays + ' of seven days',
    goals: goalsLine(),
    year: j.year + ': ' + j.yr.title + '. ' + j.yr.text,
    balance: ((S.vik || [])[0] ? vikTitle((S.vik || [])[0].scores || {}) + ' this week' + (profile().dosha ? ', base ' + profile().dosha : '') : (profile().dosha ? profile().dosha + ', no check this week' : 'no check this week')),
    sessions: lines.length ? lines.join('\n') : 'nothing logged yet'
  };
}

function ptPrompt(note) {
  const c = ptContext();
  const pr = profile();
  const who = [];
  if (pr.age) who.push('He is ' + pr.age + '.');
  if (pr.diet) who.push('He is ' + pr.diet + '.');
  who.push('He trains at home and in a gym, and eats between 8:00 AM and 7:00 PM.');
  return 'You are his PT and nutrition coach. ' + who.join(' ') + '\n\n' +
    'Where he is:\n- Weight: ' + c.weight + '\n- The last seven days: ' + c.week + '\n- Daily goals: ' + c.goals + '\n- This year: ' + c.year + '\n- Ayurvedic balance: ' + c.balance + '\n- Recent sessions:\n' + c.sessions + '\n\n' +
    'What he says:\n"' + note + '"\n\n' +
    'Answer as his PT. Be specific: which lift, what weight, what to eat, what to change this week, and why. Do not flatter him and do not give a long list. ' +
    (pr.conditions ? 'He has told you this about his health: ' + pr.conditions + '. Work inside it: never suggest a max-effort lift, a one-rep max or holding his breath under a bar.' : 'Never suggest a max-effort lift, a one-rep max or holding his breath under a bar.') +
    ' Never go under ' + kcal(Math.round(S.target * 0.9)) + ' kcal. If what he says sounds like an injury, tell him to stop and see his GP.' +
    (pr.diet ? ' He eats ' + pr.diet + '.' : '') + (pr.dosha ? ' His Ayurvedic base is ' + pr.dosha + ': warm, cooked, moist, mildly spiced, one plate and no seconds.' : ' Keep to an Ayurvedic plate: warm, cooked, moist, mildly spiced, one plate and no seconds.') +
    ' Keep every food suggestion inside his calorie and protein targets, and give food guidance only, never herbs, supplements or remedies.' +
    '\n\nReply with JSON only, in this shape:' +
    '\n{"advice":"two or three sentences in plain words","changes":[{"kind":"weight","exercise":"Overhead press","value":"17.5","why":"short reason"},{"kind":"swap","exercise":"Overhead press","value":"Landmine press","why":"short reason"}]}' +
    '\n"changes" holds at most two things he could accept with one tap, and may be empty. kind is "weight" (value is the kg for the next session) or "swap" (value is the exercise to do instead). ' +
    'exercise must be the name of one of his own exercises, exactly as written above. No text outside the JSON.';
}

async function ptAsk() {
  if (!aiKey()) { PT = { busy: false, msg: 'Add your Groq key in Plan first.', err: true, advice: '' }; renderPT(); return; }
  const box = el('ptnew');
  const said = box ? box.value.trim() : '';
  const note = said || 'What should I change this week?';
  if (said) { S.pt = S.pt || []; S.pt.push({ id: uid(), date: todayISO(), at: Date.now(), kind: 'note', text: said }); save(); }
  PT = { busy: true, msg: 'Thinking about it...', err: false, advice: '', changes: [] };
  renderPT();
  try {
    const r = await groqAsk(ptPrompt(note));
    const got = parsePtJson((r && r.text) || '');
    PT = { busy: false, msg: '', err: false, advice: got.advice, changes: got.changes };
    renderPT();
  } catch (e) {
    PT = {
      busy: false, advice: '', err: true,
      msg: e && e.nokey ? 'Add your Groq key in Plan first.' :
        e && e.status === 401 ? 'Groq refused the key. Check it in Plan.' :
        e && e.name === 'AbortError' ? 'Groq took too long. Try again.' :
        'Groq did not answer. Try again.'
    };
    renderPT();
  }
}

/* the PT answers with words and, separately, at most two changes he can accept */
function parsePtJson(text) {
  const raw = String(text || '').trim().replace(/^```(?:json)?/i, '').replace(/```$/, '').trim();
  const tries = [raw];
  const obj = raw.match(/\{[\s\S]*\}/);
  if (obj) tries.push(obj[0]);
  for (let i = 0; i < tries.length; i++) {
    let j;
    try { j = JSON.parse(tries[i]); } catch (e) { continue; }
    if (!j || typeof j !== 'object') continue;
    const advice = String(j.advice || j.answer || '').trim();
    const changes = (Array.isArray(j.changes) ? j.changes : []).map(c => ({
      kind: String(c.kind || '').toLowerCase() === 'swap' ? 'swap' : 'weight',
      exercise: String(c.exercise || c.name || '').trim(),
      value: String(c.value === undefined || c.value === null ? '' : c.value).trim(),
      why: String(c.why || c.reason || '').trim()
    })).filter(c => c.exercise && c.value).slice(0, 2);
    if (advice || changes.length) return { advice: advice || 'Have a look at the changes below.', changes: changes };
  }
  return { advice: raw || 'The PT did not answer.', changes: [] };
}

/* which of his own exercises the PT means */
function ptFindEx(name) {
  const q = String(name || '').toLowerCase().trim();
  if (!q) return null;
  let best = null;
  Object.keys(PLAN).forEach(d => PLAN[d].items.forEach(ex => {
    const n = ex.name.toLowerCase();
    if (n === q) { best = ex; return; }
    if (!best && (n.indexOf(q) >= 0 || q.indexOf(n) >= 0)) best = ex;
  }));
  return best;
}

/* a change only lands when he taps it, and a wild jump is refused */
function ptAccept(ch, i) {
  const ex = ptFindEx(ch.exercise);
  if (!ex) { toast('I could not match that to one of your exercises'); return; }
  if (ch.kind === 'weight') {
    const kgv = Number(String(ch.value).replace(',', '.'));
    if (!(kgv > 0) || kgv > 120) { toast('That weight does not look right'); return; }
    const last = lastEntry(ex.id, todayISO());
    const was = last ? weightOf(last.sets) : (typeof S.starts[ex.id] === 'number' ? S.starts[ex.id] : null);
    if (was && kgv > was * 1.15 + 2.5) { toast('That is a big jump from ' + was + ' kg. Ask the PT for a smaller step.'); return; }
    S.ptWt = S.ptWt || {};
    S.ptWt[ex.id] = kgv;
    save();
    toast(ex.name + ' set to ' + kgv + ' kg for the next session');
  } else {
    S.ptSwap = S.ptSwap || {};
    S.ptSwap[ex.id] = { to: String(ch.value).slice(0, 60), why: String(ch.why || '').slice(0, 160) };
    save();
    toast('Instead of ' + ex.name + ': ' + String(ch.value).slice(0, 60));
  }
  PT.changes = (PT.changes || []).filter((x, k) => k !== i);
  renderPT();
}

function ptActiveHtml() {
  const out = [];
  Object.keys(S.ptWt || {}).forEach(id => {
    const ex = findEx(id);
    if (ex) out.push({ id: id, text: ex.name + ' at ' + S.ptWt[id] + ' kg', kind: 'weight' });
  });
  Object.keys(S.ptSwap || {}).forEach(id => {
    const ex = findEx(id);
    if (ex) out.push({ id: id, text: 'instead of ' + ex.name + ': ' + (S.ptSwap[id].to || ''), kind: 'swap' });
  });
  if (!out.length) return '';
  let h = '<h3>Changes you have accepted</h3><div class="card">';
  out.forEach(o => {
    h += '<div class="kv"><span class="small">' + esc(o.text) + '</span><button class="linkish tiny" data-act="pt-undo-change" data-id="' + o.id + '" data-kind="' + o.kind + '">Undo</button></div>';
  });
  h += '<p class="tiny muted" style="margin:10px 0 0">These show on the session itself. Undo puts the plan back as it was.</p></div>';
  return h;
}

function renderPT() {
  const j = journeyFacts();
  let h = '<div class="brand">PT<small>Talk it through, then change the plan</small></div>';
  h += '<div class="rule"></div>';

  h += '<div class="card tight">';
  h += '<div class="between"><span class="eyebrow">Where you are</span><span class="tiny muted">' + j.year + '</span></div>';
  h += '<p class="small" style="margin:8px 0 0">' + kg(j.now) + ' kg, on the way to ' + kg(j.goalW) + ' kg' + (j.lost > 0 ? ', ' + kg(j.lost) + ' kg down' : '') + '. ' + j.sessions + (j.sessions === 1 ? ' session' : ' sessions') + ' and ' + j.daysFood + (j.daysFood === 1 ? ' day' : ' days') + ' logged in the last seven.</p>';
  h += '<p class="tiny muted" style="margin:6px 0 0">' + j.year + ' \u00b7 ' + esc(j.yr.title) + '. ' + esc(j.yr.text) + '</p>';
  h += '</div>';

  h += '<h3>Write it down</h3><div class="card">';
  h += '<p class="tiny muted" style="margin:0 0 10px">Your limits: no max lifts, no holding your breath under a bar, and never under ' + kcal(floorKcal()) + '. The PT works inside those.</p>';
  h += '<p class="small muted" style="margin:0 0 8px">How a session felt, a niggle, a question, what you want to change. Keep it as a note, or ask the PT what to do about it.</p>';
  h += '<textarea class="wide" id="ptnew" placeholder="e.g. My right shoulder pinches on overhead press, and I am hungry by 4pm."></textarea>';
  h += '<div class="grid2" style="margin-top:10px">';
  h += '<button class="btn quiet" data-act="pt-save">Save the note</button>';
  h += '<button class="btn gold" data-act="pt-ask">' + (PT.busy ? 'Asking...' : 'Ask the PT') + '</button>';
  h += '</div>';
  if (!aiKey()) h += '<p class="tiny muted" style="margin:10px 0 0">The PT reads your note with your Groq key. Add it in Plan.</p>';
  if (PT.msg) h += '<div class="' + (PT.err ? 'warn' : 'note') + '" style="margin-top:12px">' + esc(PT.msg) + '</div>';
  h += '</div>';

  if (PT.advice) {
    h += '<h3>What the PT says</h3><div class="card">';
    h += '<div class="ptnote advice"><div class="d">' + pretty(todayISO()) + '</div><div class="x">' + esc(PT.advice) + '</div></div>';
    (PT.changes || []).forEach((c, i) => {
      const ex = ptFindEx(c.exercise);
      h += '<div class="ptnote" style="margin-top:12px;border-top:1px solid var(--line);padding-top:12px">';
      h += '<div class="d">' + (c.kind === 'weight' ? 'Set the weight' : 'Swap the move') + '</div>';
      h += '<div class="x">' + esc(ex ? ex.name : c.exercise) + (c.kind === 'weight' ? ' at ' + esc(c.value) + ' kg' : ' \u2192 ' + esc(c.value)) + (c.why ? '. ' + esc(c.why) : '.') + '</div>';
      h += '<div class="grid2" style="margin-top:10px"><button class="btn gold" data-act="pt-accept" data-i="' + i + '">Accept</button><button class="btn quiet" data-act="pt-skip" data-i="' + i + '">No thanks</button></div>';
      h += '</div>';
    });
    h += '<div class="grid2" style="margin-top:12px"><button class="btn" data-act="pt-keep">Keep the words</button><button class="btn quiet" data-act="pt-clear">Clear</button></div>';
    h += '</div>';
  }

  h += ptActiveHtml();

  const notes = (S.pt || []).slice().sort((a, b) => (b.at || 0) - (a.at || 0));
  h += '<h3>Everything so far</h3><div class="card">';
  if (!notes.length) h += '<p class="small muted" style="margin:0">Nothing yet. The first note starts it.</p>';
  notes.forEach(n => {
    h += '<div class="ptnote' + (n.kind === 'advice' ? ' advice' : '') + '">';
    h += '<div class="between"><span class="d">' + esc(n.date) + (n.kind === 'advice' ? ' \u00b7 PT' : '') + '</span><button class="linkish tiny" data-act="pt-del" data-id="' + n.id + '">Delete</button></div>';
    h += '<div class="x">' + esc(n.text) + '</div></div>';
  });
  h += '</div>';

  h += '<p class="foot">Not a doctor. If something hurts, stop and see your GP.</p>';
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
  if (act === 'save-profile') {
    const g = k => { const e = document.querySelector('[data-prof="' + k + '"]'); return e ? String(e.value || '').trim() : ''; };
    S.profile = { name: g('name'), age: g('age'), dosha: g('dosha'), diet: g('diet'), conditions: g('conditions') };
    const sw = parseFloat((el('startkg') || {}).value), gw = parseFloat((el('goalkg') || {}).value);
    if (isFinite(sw) && sw >= 30 && sw <= 300) S.startKg = Math.round(sw * 100) / 100;
    if (isFinite(gw) && gw >= 30 && gw <= 300) S.goalKg = Math.round(gw * 100) / 100;
    save(); renderPlan(); toast('Saved');
    return;
  }
  if (act === 'save-weight') {
    const t2 = todayISO();
    const v = parseFloat((el('weigh') || {}).value);
    const fRaw = String(((el('fatp') || {}).value) || '').replace(',', '.');
    const fv = parseFloat(fRaw);
    let saved = [];
    if (v) {
      if (v < 30 || v > 300) { toast('Enter a weight in kg'); return; }
      S.weights[t2] = Math.round(v * 10) / 10;
      saved.push(kg(v) + ' kg');
    }
    if (fRaw !== '' && isFinite(fv)) {
      if (fv < 3 || fv > 70) { toast('Body fat as a percent, 3 to 70'); return; }
      S.bodyFat[t2] = Math.round(fv * 10) / 10;
      saved.push(S.bodyFat[t2] + '% body fat');
    }
    if (!saved.length) { toast('Enter a weight or a body fat'); return; }
    save(); renderBody(); toast('Saved ' + saved.join(' and '));
    return;
  }
  if (act === 'set-target') {
    const to = Number(t.dataset.target);
    S.cal.push({ date: todayISO(), from: S.target, to });
    S.target = to; save(); renderBody(); toast('Target is now ' + kcal(to) + ' kcal');
    return;
  }
  if (act === 'play') { playStart(t.dataset.date, 0); return; }
  if (act === 'play-close') { playClose(); return; }
  if (act === 'play-set') { playSetDone(); return; }
  if (act === 'play-skiprest') { playAfterRest(); return; }
  if (act === 'play-next') {
    const d = playDay();
    if (PLAY.i + 1 < d.items.length) { PLAY.i++; PLAY.restUntil = 0; playRender(); }
    else { PLAY.stretch = true; PLAY.restUntil = 0; playRender(); }
    return;
  }
  if (act === 'play-finish') { PLAY = null; playClose(); toast('Session done'); return; }
  if (act === 'play-skip') {
    const d = playDay();
    if (PLAY.i + 1 < d.items.length) PLAY.i++;
    else PLAY.stretch = true;
    PLAY.restUntil = 0; playRender(); return;
  }
  if (act === 'play-prev') {
    if (PLAY.stretch) { PLAY.stretch = false; PLAY.i = Math.max(0, playDay().items.length - 1); }
    else PLAY.i = Math.max(0, PLAY.i - 1);
    PLAY.restUntil = 0; playRender(); return;
  }
  if (act === 'pt-summary') { openPT('pt'); return; }
  if (act === 'pt-record') { openPT('record'); return; }
  if (act === 'pt-copy') { copyPT('pt'); return; }
  if (act === 'pt-copy-record') { copyPT('record'); return; }
  if (act === 'print-report') { openReport(); return; }
  if (act === 'copy-week' || act === 'copy-session') {
    const text = act === 'copy-week' ? weekSummary() : sessionText(t.dataset.date);
    copy(text);
    return;
  }
  if (act === 'gotofood') { setTab('food'); return; }
  if (act === 'gotoplan') { setTab('plan'); return; }
  if (act === 'install-app') {
    if (!INSTALL) { toast('Open the page in Brave, then use the menu'); return; }
    const ev = INSTALL;
    INSTALL = null;
    try { ev.prompt(); } catch (err) {}
    Promise.resolve(ev.userChoice).then(choice => {
      if (choice && choice.outcome === 'accepted') { INSTALLED = true; render(); toast('Installing'); }
      else { render(); toast('No problem. The menu still has Add to Home screen'); }
    }).catch(() => { render(); });
    return;
  }
  if (act === 'install-help') { toast('Brave menu, then Add to Home screen, then Install'); return; }
  if (act === 'pt-save') {
    const b = el('ptnew');
    const v = b ? b.value.trim() : '';
    if (!v) { toast('Write the note first'); return; }
    S.pt = S.pt || [];
    S.pt.push({ id: uid(), date: todayISO(), at: Date.now(), kind: 'note', text: v });
    save(); renderPT(); toast('Note kept');
    return;
  }
  if (act === 'pt-ask') { ptAsk(); return; }
  if (act === 'pt-accept') { const c = (PT.changes || [])[Number(t.dataset.i)]; if (c) ptAccept(c, Number(t.dataset.i)); return; }
  if (act === 'pt-skip') { PT.changes = (PT.changes || []).filter((x, k) => k !== Number(t.dataset.i)); renderPT(); return; }
  if (act === 'pt-undo-change') {
    const id = t.dataset.id;
    if (t.dataset.kind === 'swap') { if (S.ptSwap) delete S.ptSwap[id]; }
    else { if (S.ptWt) delete S.ptWt[id]; }
    save(); renderPT(); toast('Back as it was');
    return;
  }
  if (act === 'pt-keep') {
    if (!PT.advice) return;
    S.pt = S.pt || [];
    S.pt.push({ id: uid(), date: todayISO(), at: Date.now(), kind: 'advice', text: PT.advice });
    PT.advice = '';
    save(); renderPT(); toast('Kept');
    return;
  }
  if (act === 'pt-clear') { PT.advice = ''; PT.msg = ''; renderPT(); return; }
  if (act === 'pt-del') {
    const id = t.dataset.id;
    S.pt = (S.pt || []).filter(n => n.id !== id);
    save(); renderPT();
    return;
  }
  if (act === 'gotobody') { setTab('body'); return; }
  if (act === 'gotomind') { setTab('mind'); return; }
  if (act === 'gototraining') {
    setTab('today');
    const c = el('daycard');
    if (c) c.scrollIntoView({ block: 'start', behavior: 'smooth' });
    return;
  }
  if (act === 'walk-tick') {
    const d = t.dataset.date || todayISO();
    if (!S.walks) S.walks = {};
    if (S.walks[d]) delete S.walks[d]; else S.walks[d] = true;
    save(); renderToday();
    return;
  }
  if (act === 'sit-pick') { S.sitMin = Number(t.dataset.min) || 10; save(); renderMind(); return; }
  if (act === 'sit-start') { sitStart(S.sitMin || 10); return; }
  if (act === 'sit-end') { sitFinish(false); return; }
  if (act === 'j-write') { openJournal(null); return; }
  if (act === 'j-open') { openJournal(t.dataset.id); return; }
  if (act === 'j-layer') { jCollect(); JEDIT.layer = t.dataset.layer; renderJournalSheet(); return; }
  if (act === 'j-save') { saveJournal(); return; }
  if (act === 'j-del') { deleteJournal(); return; }
  if (act === 'food-add') { openFood(t.dataset.slot); return; }
  if (act === 'food-item') { openFoodItem(t.dataset.slot, t.dataset.id); return; }
  if (act === 'food-prev') { foodStep(-1); return; }
  if (act === 'food-next') { foodStep(1); return; }
  if (act === 'food-sug') { pickFood(Number(t.dataset.i)); return; }
  if (act === 'food-manual') { scanStop(); FOOD.step = 'manual'; FOOD.cand = { name: '', fixed: true }; renderFoodSheet(); return; }
  if (act === 'food-scan') { FOOD.step = 'scan'; FOOD.scanMsg = ''; FOOD.scanBusy = false; renderFoodSheet(); return; }
  if (act === 'food-photo') { FOOD.step = 'photo'; FOOD.photo = { url: '', name: '', details: '', busy: false, items: null, skip: {}, msg: '' }; renderFoodSheet(); return; }
  if (act === 'photo-go') { photoGo(); return; }
  if (act === 'photo-add') { photoAdd(); return; }
  if (act === 'photo-tick') { const i = Number(t.dataset.i); if (FOOD && FOOD.photo) { FOOD.photo.skip[i] = !FOOD.photo.skip[i]; renderFoodSheet(); } return; }
  if (act === 'photo-g') {
    const i = Number(t.dataset.i), d = Number(t.dataset.d);
    const ph = FOOD && FOOD.photo;
    if (!ph || !ph.items || !ph.items[i]) return;
    const x = ph.items[i];
    const g = Math.max(5, Math.round((x.grams || 0) + d));
    x.grams = g;
    x.kcal = Math.round((x.per || 0) * g);
    x.protein = Math.round((x.perP || 0) * g * 10) / 10;
    x.carbs = Math.round((x.perC || 0) * g * 10) / 10;
    x.fat = Math.round((x.perF || 0) * g * 10) / 10;
    x.fibre = Math.round((x.perB || 0) * g * 10) / 10;
    renderFoodSheet();
    return;
  }
  if (act === 'scan-lookup') { const i = el('scan-code'); lookupBarcode(i ? i.value : ''); return; }
  if (act === 'food-back') { FOOD.step = 'list'; FOOD.cand = null; renderFoodSheet(); return; }
  if (act === 'food-qty') {
    if (!FOOD || !FOOD.cand) return;
    FOOD.grams = Math.round((Number(t.dataset.g) || 1) * (FOOD.cand.serve || 100));
    renderFoodSheet();
    return;
  }
  if (act === 'food-say') { sayFood(); return; }
  if (act === 'food-say-add') { sayAdd(); return; }
  if (act === 'food-say-tick') {
    const i = Number(t.dataset.i);
    if (FOOD && FOOD.say && FOOD.say.items) { FOOD.say.skip[i] = !FOOD.say.skip[i]; renderFoodSheet(); }
    return;
  }
  if (act === 'google-save') {
    const w = String(((el('gworker') || {}).value) || '').trim().replace(/\/+$/, '');
    const c = String(((el('gclient') || {}).value) || '').trim();
    if (!/^https:\/\/\S+$/.test(w)) { toast('Paste the Worker address, starting https://'); return; }
    if (!/\.apps\.googleusercontent\.com$/.test(c)) { toast('That is not a Client ID'); return; }
    const g = googleCfg();
    g.worker = w;
    g.clientId = c;
    save();
    loadGis().catch(() => {});
    GMSG = { busy: false, err: false, text: 'Saved on this phone. Tap Sync today\u2019s steps and allow Google.' };
    renderPlan();
    toast('Saved on this phone');
    return;
  }
  if (act === 'google-sync') { googleSync(); return; }
  if (act === 'google-test') {
    const base = workerBase();
    if (!base) { toast('Add the Worker address first'); return; }
    GMSG = { busy: true, err: false, text: 'Checking the address\u2026' };
    gRender();
    fetch(base + '/ping').then(r => r.json().catch(() => null)).then(j => {
      GMSG = j && j.ok
        ? { busy: false, err: false, text: 'The address answers. Now tap Sync today\u2019s steps.' }
        : { busy: false, err: true, text: 'The address answered, but not like the Worker. Check it is the Worker\u2019s own address.' };
      gRender();
    }).catch(() => {
      GMSG = { busy: false, err: true, text: 'Nothing answered at that address. Check it, and that the Worker is deployed.' };
      gRender();
    });
    return;
  }
  if (act === 'google-off') {
    S.google = { worker: '', clientId: '', last: null };
    GTOK = null;
    GMSG = { busy: false, err: false, text: '' };
    save();
    renderPlan();
    toast('Turned off. The steps you have stay.');
    return;
  }
  if (act === 'ai-save') {
    const v = el('aikey');
    const k = v ? String(v.value || '').trim() : '';
    if (!k) { toast('Paste the key first'); return; }
    setAiKey(k);
    renderPlan();
    toast('Key saved on this phone');
    return;
  }
  if (act === 'ai-forget') { setAiKey(''); renderPlan(); toast('Key removed'); return; }
  if (act === 'ai-test') { aiTest(); return; }
  if (act === 'food-save') { saveFood(); return; }
  if (act === 'food-del') { delFood(); return; }
  if (act === 'food-repeat') { repeatMeal(t.dataset.slot); return; }
  if (act === 'food-day') { FOODDATE = t.dataset.date || null; renderFood(); window.scrollTo(0, 0); return; }
  if (act === 'water-add' || act === 'water-sub') {
    const d = foodDay(foodDate());
    d.waterMl = Math.max(0, Math.min(6000, (d.waterMl || 0) + (act === 'water-add' ? 250 : -250)));
    save(); renderFood();
    return;
  }
  if (act === 'water-bottle') {
    const d = foodDay(foodDate());
    d.waterMl = Math.min(6000, (d.waterMl || 0) + BOTTLE);
    save(); renderFood(); toast('One bottle down');
    return;
  }
  if (act === 'mv-tick') {
    S.mv = S.mv || {};
    const k = todayISO();
    if (S.mv[k]) delete S.mv[k]; else S.mv[k] = true;
    save(); renderToday(); toast(S.mv[k] ? 'Multivitamin taken' : 'Taken off');
    return;
  }
  if (act === 'party-add') {
    const name = String((el('party-name') || {}).value || '').trim();
    const pdate = String((el('party-date') || {}).value || '').trim();
    const kcalv = parseInt(String((el('party-kcal') || {}).value || '').replace(/[^0-9]/g, ''), 10);
    if (!/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(pdate)) { toast('Pick the date'); return; }
    if (!kcalv || kcalv < 100 || kcalv > 4000) { toast('Extra calories, 100 to 4,000'); return; }
    if (!S.party) S.party = [];
    S.party.push({ name: name || 'A party', date: pdate, kcal: kcalv });
    save(); renderFood(); toast('Added. The days before will make room');
    return;
  }
  if (act === 'party-del') {
    const pi = Number(t.dataset.i);
    if (Array.isArray(S.party) && S.party[pi]) { S.party.splice(pi, 1); save(); renderFood(); toast('Taken off'); }
    return;
  }
  if (act === 'isab') {
    const d = foodDay(foodDate());
    if (!d.isab) d.isab = {};
    const f = t.dataset.f === 'dinner' ? 'dinner' : 'lunch';
    if (d.isab[f]) delete d.isab[f]; else d.isab[f] = true;
    save(); renderFood();
    const n = (d.isab.lunch ? 1 : 0) + (d.isab.dinner ? 1 : 0);
    toast(n === 2 ? 'Both, done for the day' : n === 1 ? 'One of two' : 'Taken off');
    return;
  }
  if (act === 'tea-masala') {
    const d = foodDay(foodDate());
    if (d.masala) { delete d.masala; save(); renderFood(); toast('Taken off'); return; }
    d.masala = true; save(); renderFood(); toast('One cup, and that is the day');
    return;
  }
  if (act === 'tea-hibiscus') {
    const d = foodDay(foodDate());
    d.hibiscus = Math.min(20, (+d.hibiscus || 0) + 1);
    save(); renderFood(); toast('Hibiscus, ' + d.hibiscus + ' today');
    return;
  }
  if (act === 'sleep-bed') {
    S.sleep = S.sleep || [];
    if (!sleepOpen()) {
      S.sleep.unshift({ id: 's' + Date.now().toString(36), bedDate: todayISO(), bedTime: nowHM(), open: true });
      if (S.sleep.length > 200) S.sleep.length = 200;
      save();
    }
    renderToday(); toast('Goodnight');
    return;
  }
  if (act === 'sleep-wake') {
    const o = sleepOpen();
    if (o) {
      o.wakeDate = todayISO(); o.wakeTime = nowHM(); o.open = false;
      save(); renderToday();
      toast('Slept ' + minsWords(sleepMins(o)));
    }
    return;
  }
  if (act === 'snack-start') { SNACK = { on: true, step: 0, kind: '' }; renderToday(); renderFood(); return; }
  if (act === 'snack-next') { SNACK.step = 1; renderToday(); renderFood(); return; }
  if (act === 'snack-kind') { SNACK.kind = t.dataset.k || 'habit'; SNACK.step = 2; renderToday(); renderFood(); return; }
  if (act === 'snack-cancel') { SNACK = { on: false, step: 0, kind: '' }; renderToday(); renderFood(); return; }
  if (act === 'snack-water') {
    const d = foodDay(todayISO());
    d.waterMl = Math.min(6000, (d.waterMl || 0) + 250);
    save(); renderToday(); renderFood(); toast('250 ml of water');
    return;
  }
  if (act === 'snack-tea') { toast('Hibiscus tea it is'); return; }
  if (act === 'snack-wait') { S.snackWait = { ts: Date.now() }; SNACK = { on: false, step: 0, kind: '' }; save(); renderToday(); renderFood(); toast('Ten minutes'); return; }
  if (act === 'snack-passed' || act === 'snack-ate') {
    S.urge = S.urge || [];
    S.urge.unshift({ date: todayISO(), ts: Date.now(), outcome: act === 'snack-passed' ? 'passed' : 'ate' });
    if (S.urge.length > 200) S.urge.length = 200;
    S.snackWait = null;
    SNACK = { on: false, step: 0, kind: '' };
    save();
    if (act === 'snack-ate') { renderToday(); renderFood(); openFood(nearestMeal()); return; }
    renderToday(); renderFood(); toast('Urge passed');
    return;
  }
  if (act === 'vik-start') { VIK = { on: true, i: 0, ans: [] }; renderFood(); return; }
  if (act === 'vik-cancel') { VIK = { on: false, i: 0, ans: [] }; renderFood(); return; }
  if (act === 'vik-back') { if (VIK.i > 0) VIK.i--; renderFood(); return; }
  if (act === 'vik-answer') {
    VIK.ans[VIK.i] = Number(t.dataset.v);
    if (VIK.i < VIK_Q.length - 1) { VIK.i++; renderFood(); window.scrollTo(0, Math.max(0, window.scrollY)); return; }
    const scores = vikScore(VIK.ans);
    S.vik = S.vik || [];
    S.vik.unshift({ date: todayISO(), scores: scores });
    if (S.vik.length > 20) S.vik.length = 20;
    VIK = { on: false, i: 0, ans: [] };
    save(); renderFood(); toast(vikTitle(scores));
    return;
  }
  if (act === 'plate-tick') {
    S.plate = S.plate || {};
    const k = foodDate();
    if (S.plate[k]) delete S.plate[k]; else S.plate[k] = true;
    save(); renderFood(); toast(S.plate[k] ? 'One plate, kept' : 'Taken off');
    return;
  }
  if (act === 'day-close') { const d = foodDay(foodDate()); d.closed = true; save(); renderFood(); toast('Day closed'); return; }
  if (act === 'day-open') { const d = foodDay(foodDate()); d.closed = false; save(); renderFood(); return; }
  if (act === 'silent-on') { const d = foodDay(foodDate()); d.silent = true; save(); renderFood(); toast('Nothing to log'); return; }
  if (act === 'silent-off') { const d = foodDay(foodDate()); d.silent = false; save(); renderFood(); return; }
  if (act === 'feel-tick') {
    const date = foodDate(), slot = t.dataset.slot, key = t.dataset.k;
    const d = foodDay(date);
    const cur = Array.isArray(d.feel[slot]) ? d.feel[slot] : [];
    d.feel[slot] = cur.indexOf(key) >= 0 ? cur.filter(x => x !== key) : cur.concat([key]);
    if (!d.feel[slot].length) delete d.feel[slot];
    save(); renderFood();
    return;
  }
  if (act === 'food-online') { foodSearchOnline(FOOD ? FOOD.q : ''); return; }
  if (act === 'online-pick') {
    if (!FOOD || !FOOD.onlineList) return;
    const c = FOOD.onlineList[Number(t.dataset.i)];
    if (!c) return;
    S.found = (S.found || []).filter(f => String(f.name).toLowerCase() !== String(c.name).toLowerCase());
    S.found.unshift(c);
    if (S.found.length > 60) S.found.length = 60;
    save();
    FOOD.cand = c; FOOD.step = 'amount'; FOOD.grams = c.serve || 100;
    renderFoodSheet();
    return;
  }
  if (act === 'fav-toggle') {
    if (!FOOD || !FOOD.cand) return;
    const c = FOOD.cand, key = String(c.name).toLowerCase();
    S.favs = (S.favs || []).filter(x => String(x.name).toLowerCase() !== key);
    const had = (S.favs || []).length !== ((S.favs || []).filter(x => String(x.name).toLowerCase() !== key).length);
    if (!had) {
      S.favs.unshift({ name: c.name, k: c.k, p: c.p, f: c.f, c: c.c, b: c.b, serve: c.serve, label: c.label, mine: true });
      toast('In your favourites');
    } else toast('Taken off your favourites');
    save(); renderFoodSheet();
    return;
  }
  if (act === 'food-dish') {
    FOOD.step = 'dish';
    FOOD.dish = { name: '', q: '', rows: [] };
    renderFoodSheet();
    return;
  }
  if (act === 'dish-add') {
    if (!FOOD || !FOOD.dish) return;
    const nm = t.dataset.name;
    const s = STAPLES.find(x => x.name === nm);
    if (!s) return;
    const had = FOOD.dish.rows.find(r => r.name === s.name);
    if (had) had.g = (+had.g || 0) + (s.serve || 100);
    else FOOD.dish.rows.push({ name: s.name, k: s.k, p: s.p, f: s.f, c: s.c, b: s.b, g: s.serve || 100 });
    FOOD.dish.q = '';
    renderFoodSheet();
    return;
  }
  if (act === 'dish-g') {
    if (!FOOD || !FOOD.dish) return;
    const r = FOOD.dish.rows[Number(t.dataset.i)];
    if (!r) return;
    r.g = Math.max(5, Math.round((+r.g || 0) + Number(t.dataset.d)));
    renderFoodSheet();
    return;
  }
  if (act === 'dish-del') {
    if (!FOOD || !FOOD.dish) return;
    FOOD.dish.rows.splice(Number(t.dataset.i), 1);
    renderFoodSheet();
    return;
  }
  if (act === 'dish-save') {
    if (!FOOD || !FOOD.dish) return;
    const dsh = FOOD.dish;
    const name = String(dsh.name || '').trim();
    if (!name) { toast('Give the dish a name'); return; }
    if (!dsh.rows.length) { toast('Add at least one ingredient'); return; }
    const per = dishPer100(dsh), tot = dishTotals(dsh);
    const dish = { name: name, k: Math.round(per.k), p: r1(per.p), f: r1(per.f), c: r1(per.c), b: r1(per.b), serve: Math.round(tot.g), label: 'portion', mine: true, dish: true,
      parts: dsh.rows.map(r => ({ name: r.name, g: Math.round(r.g) })) };
    S.dishes = (S.dishes || []).filter(d => String(d.name).toLowerCase() !== name.toLowerCase());
    S.dishes.unshift(dish);
    save();
    FOOD.step = 'list'; FOOD.dish = null; FOOD.q = '';
    renderFoodSheet();
    toast('Dish saved');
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
  if (i.dataset && i.dataset.fq !== undefined) {
    if (FOOD) FOOD.q = i.value;
    const box = el('fsug');
    if (box && FOOD && FOOD.step === 'list') box.innerHTML = sugHtml();
    return;
  }
  if (i.dataset && i.dataset.dq !== undefined) {
    if (FOOD && FOOD.dish) FOOD.dish.q = i.value;
    renderFoodSheet();
    const b = el('d-q');
    if (b) { try { b.focus(); b.setSelectionRange(b.value.length, b.value.length); } catch (e) {} }
    return;
  }
  if (i.dataset && i.dataset.dn !== undefined) {
    if (FOOD && FOOD.dish) FOOD.dish.name = i.value;
    return;
  }
  if (i.dataset && i.dataset.fg !== undefined) {
    if (FOOD) FOOD.grams = Number(String(i.value).replace(',', '.')) || 0;
    paintFoodPreview();
    return;
  }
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

document.addEventListener('keydown', e => {
  if (e.key !== 'Enter') return;
  const t = e.target;
  if (!t || !t.dataset) return;
  if (t.dataset.fsay !== undefined) { e.preventDefault(); sayFood(); return; }
  if (t.dataset.fq !== undefined) { e.preventDefault(); if (FOOD && FOOD.list && FOOD.list[0]) pickFood(0); return; }
  if (t.id === 'scan-code') { e.preventDefault(); lookupBarcode(t.value); return; }
});

document.addEventListener('change', e => {
  const i = e.target;
  if (i.dataset && i.dataset.steps) {
    const d = i.dataset.steps;
    const n = Math.max(0, Math.min(200000, Math.round(Number(String(i.value).replace(/[^0-9]/g, '')) || 0)));
    if (n) S.steps[d] = n; else delete S.steps[d];
    if (n >= stepTarget() && !(S.walks || {})[d]) { S.walks[d] = true; S.stepsAuto[d] = true; }
    else if (n < stepTarget() && (S.stepsAuto || {})[d]) { delete S.walks[d]; delete S.stepsAuto[d]; }
    save();
    const climbed = stepCheck();
    renderToday();
    if (climbed) toast('Target up to ' + climbed.toLocaleString('en-GB') + ' steps');
    else if (n >= stepTarget()) toast('Walk counted');
    return;
  }
  if (i.dataset && i.dataset.sleep) {
    const rec = (S.sleep || []).find(r => r.id === i.dataset.sleep);
    if (rec && /^\d{1,2}:\d{2}$/.test(i.value)) {
      if (i.dataset.f === 'bed') rec.bedTime = i.value; else rec.wakeTime = i.value;
      save(); renderToday();
    }
    return;
  }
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
  setTab(b.dataset.tab);
});

/* ---------- boot ---------- */

function render() {
  if (TAB === 'today') renderToday();
  else if (TAB === 'food') renderFood();
  else if (TAB === 'mind') renderMind();
  else if (TAB === 'pt') renderPT();
  else if (TAB === 'body') renderBody();
  else renderPlan();
}

function setTab(name) {
  TAB = name;
  Array.from(document.querySelectorAll('#tabs button')).forEach(x => x.classList.toggle('on', x.dataset.tab === name));
  render();
  window.scrollTo(0, 0);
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

if (googleOn()) loadGis().catch(() => {});

render();
