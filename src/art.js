// Each letter is built on a shared square grid. Paint the outline first,
// then the extruded sides, two-tone faces and individual highlights.
export function wordmark(canvas) {
  const c = canvas.getContext('2d');
  const shapes = {
    S: [
      '011111110',
      '111111111',
      '111000111',
      '111000000',
      '111111110',
      '011111111',
      '000000111',
      '111000111',
      '111111111',
      '011111110',
    ],
    O: [
      '011111110',
      '111111111',
      ...Array(6).fill('111000111'),
      '111111111',
      '011111110',
    ],
    C: [
      '011111110',
      '111111111',
      '111000111',
      '111000000',
      '111000000',
      '111000000',
      '111000000',
      '111000111',
      '111111111',
      '011111110',
    ],
    H: [
      ...Array(4).fill('111000111'),
      '111111111',
      '111111111',
      ...Array(4).fill('111000111'),
    ],
    I: Array(10).fill('1111'),
    F: [
      '11111111',
      '11111111',
      '11100000',
      '11100000',
      '11111110',
      '11111110',
      ...Array(4).fill('11100000'),
    ],
    T: ['111111111', '111111111', ...Array(8).fill('000111000')],
  };
  let x = 0,
    cells = [];
  for (const [i, l] of [...'SOCSHIFT'].entries()) {
    if (i === 3) x += 3;
    shapes[l].forEach((row, y) =>
      [...row].forEach((v, j) => {
        if (+v)
          cells.push([
            x + j,
            y,
            i > 2,
            shapes[l][y - 1]?.[j] !== '1',
            shapes[l][y + 1]?.[j] !== '1',
          ]);
      }),
    );
    x += shapes[l][0].length + 1;
  }
  c.setTransform(14.8, 0, -2.5, 18, 56, 30);
  const ink = '#121937';
  function layer(pad, offset, fill) {
    for (const [a, b, hot] of cells) {
      c.fillStyle = typeof fill === 'string' ? fill : fill[+hot];
      c.fillRect(a - pad, b - pad + offset, 1.06 + 2 * pad, 1.05 + 2 * pad);
    }
  }
  layer(1.12, 1, ink);
  layer(1.12, 0, ink);
  layer(0.84, 0.82, '#fff8cf');
  layer(0.84, 0, '#fff8cf');
  layer(0.66, 0.86, ink);
  layer(0.66, 0, ink);
  layer(0.29, 0.85, ['#344275', '#962e30']);
  layer(0.29, 0, ink);
  for (let [a, b, hot, top, bottom] of cells) {
    c.fillStyle = hot
      ? b < 5
        ? '#ffda48'
        : b < 8
          ? '#ff9d20'
          : '#ff801d'
      : b < 5
        ? '#fffef0'
        : '#cedffd';
    c.fillRect(a, b, 1.06, 1.04);
    if (top) {
      c.fillStyle = hot ? '#fff594' : '#fff';
      c.fillRect(a, b, 1.06, 0.31);
    }
    if (bottom) {
      c.fillStyle = hot ? '#ed4b1a' : '#8ea6dd';
      c.fillRect(a, b + 0.7, 1.06, 0.35);
    }
  }
}
const icons = {
  play: '<path fill="#70eca0" d="M5 2h4v2h3v2h3v2h3v2h3v4h-3v2h-3v2h-3v2H9v2H5z"/><path stroke="#fff" d="M8 7v9"/>',
  folder:
    '<path fill="#efa53b" d="M2 4h8l3 3h8v13H2z"/><path fill="#ffda68" d="M2 20l3-10h18l-3 10z"/>',
  pad: '<path fill="#839dfa" d="M6 5h12v2h2v3h2v9h-5v-2h-2v-2H9v2H7v2H2v-9h2V7h2z"/><path d="M5 11h6M8 8v6m6-2h2m1-3h2"/>',
  info: '<path fill="#4ac8fa" d="M7 2h10v2h3v3h2v10h-2v3h-3v2H7v-2H4v-3H2V7h2V4h3z"/><path stroke="white" stroke-width="3" d="M12 6v2m0 2v8"/>',
  on: '<path fill="#fff" d="M2 9h4l6-5v16l-6-5H2z"/><path d="M15 8q4 4 0 8m3-11q7 7 0 14"/>',
  off: '<path fill="#fff" d="M2 9h4l6-5v16l-6-5H2z"/><path d="M15 9l7 7m0-7l-7 7"/>',
  pause: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  pin: '<path fill="#ffb735" d="M12 22L4 12V6l4-4h8l4 4v6z"/><path stroke-width="4" d="M12 7v5"/>',
  badge:
    '<path fill="#ff8224" d="M5 12L2 22l5-1 2 2 3-9 3 9 2-2 5 1-3-10z"/><path fill="#ffce47" d="M8 1h8v2h3v3h2v7h-2v2h-3v2H8v-2H5v-2H3V6h2V3h3z"/><path stroke="#9f492b" d="M8 8l3 3 5-5"/>',
  flask:
    '<path fill="#f2fbff" d="M8 2h8v7h2v3h2v4h2v6H2v-6h2v-4h2V9h2z"/><path fill="#3fd6a0" stroke="none" d="M6 14h12v2h3v5H3v-5h3z"/><path stroke="#fff" d="M7 18h2m5-1h2"/><path d="M7 2h10"/>',
};
export const icon = (name) =>
  `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${icons[name]}</svg>`;

// Frame bounds in source pixels. Keep original sprite sheets intact.
const bounds = [
  [0, 740],
  [755, 1425],
  [1450, 2172],
  [0, 421],
  [430, 1027],
  [1030, 1568],
  [1572, 2172],
];
export function sprite(i) {
  const [x, end] = bounds[i];
  return `<svg class="sprite" aria-hidden="true" viewBox="${x} 0 ${end - x} 724"><svg x="${x}" style="width:${end - x}px;height:724px" overflow="hidden"><image x="-${x}" href="assets/${i < 3 ? 'partners' : 'threats'}.png" width="2172" height="724"/></svg></svg>`;
}
export function stars() {
  document.querySelector('.sky').innerHTML = Array.from(
    { length: 44 },
    (_, i) =>
      `<i style="left:${(i * 71) % 99}%;top:${(i * 37) % 100}%;animation-delay:-${i * 0.38}s"></i>`,
  ).join('');
}
