// A single physical scroll range covers the previous midnight, the hero and the next midnight.
// Keep 1440 distinct from 0 until formatting so the final hours never run backwards.
const HERO_MINUTES = 10 * 60 + 10;
const DAY_MINUTES = 24 * 60;

// Smooth the film while the document keeps its native scroll position. Limit the
// gap near sticky text, and settle exactly so a stopped clock cannot lose a minute.
// A normal trackpad flick must ease too: the former 12% cap jumped most of a
// large input in a single frame. Only navigation-sized jumps bypass following.
export function followScroll(displayed, actual, seconds, viewport) {
  const gap = actual - displayed;
  if (Math.abs(gap) > viewport * 3 || seconds >= 0.2) return actual;
  const remaining = Math.min(Math.abs(gap) * Math.exp(-seconds / 0.12), viewport * 0.75);
  return remaining < 0.5 ? actual : actual - Math.sign(gap) * remaining;
}

export function minuteAt(position, hero, end) {
  const y = Math.max(0, Math.min(position, end));
  if (y <= hero) return Math.round(HERO_MINUTES * y / Math.max(hero, 1));
  return HERO_MINUTES + Math.round((DAY_MINUTES - HERO_MINUTES) * (y - hero) / Math.max(1, end - hero));
}

export function clockAt(minutes) {
  const hour = Math.floor(minutes / 60) % 24;
  const mm = String(minutes % 60).padStart(2, '0');
  return {
    label: (hour % 12 || 12) + ':' + mm + (hour < 12 ? ' AM' : ' PM'),
    datetime: String(hour).padStart(2, '0') + ':' + mm,
  };
}
