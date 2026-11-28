// 내 여행 노트 (hotels, bookings, spending, memos) as the page saves them in the account.
// Same shapes and caps as tripClean() in src/page.html; keep the two in step.

export const TRIP_MAX = { hotels: 10, plans: 40, spend: 300, memos: 20 };
const KINDS = ['flight', 'ride', 'stay', 'tour', 'other'];
const text = (s, n) => (typeof s === 'string' ? s.slice(0, n) : '');
const key = (s) => (typeof s === 'string' && /^[A-Za-z0-9_-]{1,24}$/.test(s) ? s : null);
const day = (s) => (typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) ? s : '');
const clock = (s) => (typeof s === 'string' && /^\d{2}:\d{2}$/.test(s) ? s : '');

/* up to `max` items with unique ids, each cut down to the fields the page writes */
function list(arr, max, one) {
  const seen = new Set();
  const out = [];
  (Array.isArray(arr) ? arr : []).forEach((x) => {
    const id = x && typeof x === 'object' ? key(x.id) : null;
    if (!id || seen.has(id) || out.length >= max) return;
    seen.add(id);
    out.push({ id, ...one(x) });
  });
  return out;
}

export function sanitizeTrip(t) {
  t = t && typeof t === 'object' ? t : {};
  return {
    hotels: list(t.hotels, TRIP_MAX.hotels, (x) => ({ city: text(x.city, 40), name: text(x.name, 120), addr: text(x.addr, 300) })),
    plans: list(t.plans, TRIP_MAX.plans, (x) => ({
      kind: KINDS.includes(x.kind) ? x.kind : 'other',
      title: text(x.title, 120),
      date: day(x.date),
      time: clock(x.time),
      ref: text(x.ref, 60),
      note: text(x.note, 300),
    })),
    spend: list(t.spend, TRIP_MAX.spend, (x) => ({ date: day(x.date), item: text(x.item, 80), vnd: Math.max(0, Math.min(999999999999, Math.round(Number(x.vnd) || 0))) })),
    memos: list(t.memos, TRIP_MAX.memos, (x) => ({ title: text(x.title, 80), body: text(x.body, 2000) })),
  };
}
