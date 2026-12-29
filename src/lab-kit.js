// Markup helpers shared by every lab. Typed text always passes through esc().
const entities = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};
export const esc = (text) =>
  String(text).replace(/[&<>"']/g, (c) => entities[c]);

export const btn = (label, act, arg = '', css = '') =>
  `<button type="button" class="${css}" data-act="${act}" data-arg="${arg}">${label}</button>`;
export const tools = (...html) => `<div class="tools">${html.join('')}</div>`;
export const note = (text) => `<p class="note">${text}</p>`;
// Coaching lines appear in guided mode only.
export const coach = (text) => `<p class="coach">${text}</p>`;
export const chip = (text, tone = '') =>
  `<span class="tag ${tone}">${text}</span>`;
export const verdict = (ok, yes = 'Pass', no = 'Review') =>
  chip(ok ? yes : no, ok ? 'good' : 'bad');

const buttons = (s, field, names, label, css) =>
  `<div class="${css}" role="group" aria-label="${label}" data-group>${names
    .map(
      (name, i) =>
        `<button type="button" aria-pressed="${s[field] === i}" data-act="set" data-arg="${field}:${i}">${name}</button>`,
    )
    .join('')}</div>`;
export const pick = (s, field, names, label) =>
  buttons(s, field, names, label, 'tools');
export const tabs = (s, field, names, label) =>
  buttons(s, field, names, label, 'tabs');

export const check = (s, field, bit, label, quiet = false) =>
  `<label class="box"><input type="checkbox" data-field="${field}" data-bit="${bit}" ${
    s[field] & bit ? 'checked' : ''
  }>${quiet ? `<span class="sr">${label}</span>` : `<span>${label}</span>`}</label>`;
export const select = (s, field, names, label, blank = '') =>
  `<label class="field"><span>${label}</span><select data-field="${field}">${
    blank ? `<option value="-1">${blank}</option>` : ''
  }${names
    .map(
      (name, i) =>
        `<option value="${i}" ${s[field] === i ? 'selected' : ''}>${name}</option>`,
    )
    .join('')}</select></label>`;
export const text = (s, field, label, hint = '', css = '') =>
  `<label class="field ${css}"><span>${label}</span><input type="text" data-text="${field}" value="${esc(
    s[field],
  )}" placeholder="${hint}" autocomplete="off" autocapitalize="off" spellcheck="false"></label>`;
export const fields = (...html) => `<div class="fields">${html.join('')}</div>`;

// A row is a list of cells, or {cells, on} to highlight the selected row.
export const table = (head, rows, css = '') =>
  `<div class="scroll" tabindex="0"><table class="${css}"><thead><tr>${head
    .map((h) => `<th scope="col">${h}</th>`)
    .join('')}</tr></thead><tbody>${rows
    .map((row) => {
      const { cells = row, on = false } = row;
      return `<tr class="${on ? 'on' : ''}">${cells
        .map((cell) => `<td>${cell}</td>`)
        .join('')}</tr>`;
    })
    .join('')}</tbody></table></div>`;
export const facts = (pairs) =>
  `<dl class="facts">${pairs
    .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`)
    .join('')}</dl>`;
export const order = (title, lines) =>
  `<div class="order"><b>${title}</b><ul>${lines
    .map((line) => `<li>${line}</li>`)
    .join('')}</ul></div>`;
export const screen = (body) => `<pre class="screen">${body}</pre>`;
export const win = (title, body, side = '') =>
  `<section class="win"><header><h3>${title}</h3>${
    side ? `<span>${side}</span>` : ''
  }</header><div class="pane">${body}</div></section>`;

// Twelve-pixel tool icons. Each character is one square of color.
const paint = {
  k: '#131d40',
  w: '#fffdf4',
  b: '#4a7fd6',
  c: '#4fd0e6',
  g: '#36b37e',
  y: '#ffbf36',
  o: '#ee7d28',
  r: '#d8483f',
  s: '#a9b8d3',
  p: '#9b7be0',
};
export function pixel(rows) {
  const width = rows[0].length;
  const marks = rows.flatMap((row, y) =>
    [...row].map((c, x) =>
      paint[c]
        ? `<path fill="${paint[c]}" d="M${x} ${y}h1.02v1.02h-1.02z"/>`
        : '',
    ),
  );
  return `<svg class="pixel" viewBox="0 0 ${width} ${rows.length}" aria-hidden="true" shape-rendering="crispEdges">${marks.join('')}</svg>`;
}
