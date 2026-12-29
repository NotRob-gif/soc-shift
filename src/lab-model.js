// Shared rules for every lab: order, state changes, grading and save checks.
export const order = [
  'traffic',
  'tls',
  'zones',
  'accounts',
  'cloud',
  'mobile',
  'records',
  'signins',
  'linux',
  'mail',
  'vulns',
  'evidence',
  'wifi',
  'weblog',
  'recovery',
  'risk',
  'chatbot',
];
export const areas = [
  'Concepts',
  'Threats',
  'Architecture',
  'Operations',
  'Program',
];

export function arrange(sets) {
  const found = new Map(sets.flat().map((lab) => [lab.slug, lab]));
  return order.map((slug) => found.get(slug)).filter(Boolean);
}

// Saves can be edited by hand, so every field is checked against the starting
// state before it reaches the page.
export function valid(lab, s) {
  const base = lab.start;
  if (!s || typeof s !== 'object' || Array.isArray(s)) return false;
  if (Object.keys(s).length !== Object.keys(base).length) return false;
  return Object.keys(base).every((key) => {
    const value = s[key],
      first = base[key],
      limit = lab.limits?.[key];
    if (Array.isArray(first))
      return (
        Array.isArray(value) &&
        value.length <= 160 &&
        value.every(
          (item) =>
            typeof item === 'string' &&
            item.length <= 200 &&
            (!(limit instanceof RegExp) || limit.test(item)),
        )
      );
    if (typeof first === 'string')
      return typeof value === 'string' && value.length <= (limit ?? 160);
    return (
      Number.isInteger(value) &&
      value >= Math.min(0, first) &&
      value <= (limit ?? 1)
    );
  });
}

// Returns the next state and a status message, or null if nothing applies.
export function step(lab, state, act, arg = '', value = '') {
  const next = structuredClone(state);
  let message = '';
  const [field, raw] = arg.split(':');
  if (act === 'set' || act === 'bit' || act === 'text') {
    if (!Object.hasOwn(next, field)) return null;
    if (act === 'set') next[field] = Number(raw);
    else if (act === 'bit') next[field] ^= Number(raw);
    else next[field] = String(value).slice(0, lab.limits?.[field] ?? 160);
    message = lab.changed?.(next, field, state) || '';
  } else {
    const result = lab.act?.(next, act, arg, value);
    if (result === undefined || result === false) return null;
    message = result;
  }
  return valid(lab, next) ? { next, message } : null;
}

export function grade(lab, s) {
  return lab
    .checks(s)
    .map(([ok, title, fix, why]) => ({ ok: Boolean(ok), title, fix, why }));
}
