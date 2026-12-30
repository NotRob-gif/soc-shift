import { areas, plan, lessons, sheets } from './study-notes.js?v=20261230';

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
function pixel(rows) {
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

function table(head, rows) {
  return `<div class="scroll" tabindex="0"><table><thead><tr>${head
    .map((h) => `<th scope="col">${h}</th>`)
    .join('')}</tr></thead><tbody>${rows
    .map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join('')}</tr>`)
    .join('')}</tbody></table></div>`;
}

const codes = (item) =>
  [item.v7 && 'SY0-701 ' + item.v7, item.v8 && 'SY0-801 ' + item.v8]
    .filter(Boolean)
    .map((text) => `<span>${text}</span>`)
    .join('');

function lessonBody({ idea, terms, exam, cards }) {
  return `<div class="lesson"><section>${idea.map((text) => `<p>${text}</p>`).join('')}</section>
    <section><h3>Terms to know</h3><dl class="terms">${terms.map(([word, text]) => `<div><dt>${word}</dt><dd>${text}</dd></div>`).join('')}</dl></section>
    <section class="tips"><h3>On the exam</h3><ul>${exam.map((text) => `<li>${text}</li>`).join('')}</ul></section>
    <section><h3>Check yourself</h3><div class="cards">${cards.map(([ask, answer]) => `<details><summary>${ask}</summary><p>${answer}</p></details>`).join('')}</div></section></div>`;
}

function guidePage() {
  const groups = areas
    .map((name, i) => {
      const mine = Object.entries(lessons).filter(([, item]) => item.domain === i + 1);
      return `<h2 class="group">${i + 1}. ${name}</h2>${mine
        .map(
          ([slug, item]) =>
            `<details class="paper" id="lesson-${slug}"><summary>${pixel(item.icon)}<span>${item.topic}<small>${codes(item)}</small></span></summary>${lessonBody(item)}</details>`,
        )
        .join('')}`;
    })
    .join('');
  document.querySelector('main').innerHTML = `<div class="reader">
    <section class="hero small"><span class="tiny">SY0-701 and SY0-801</span><h1 tabindex="-1">Study Guide</h1><p>Review key concepts, check your understanding and look up common exam topics.</p></section>
    <section class="paper open"><h2>How to study with this</h2><ol>${plan.map((text) => `<li>${text}</li>`).join('')}</ol></section>
    <div class="homebar"><b>Lessons</b></div>${groups}
    <div class="homebar"><b>Quick reference</b></div>
    ${sheets.map((sheet) => `<details class="paper"><summary><span>${sheet.title}<small>${sheet.about}</small></span></summary>${table(sheet.head, sheet.rows)}</details>`).join('')}
    <p class="footnote">Original study notes, independent of CompTIA. Check the official objectives for the full list of topics.</p></div>`;
}

function openLesson() {
  const target = document.getElementById(location.hash.slice(1));
  if (!target?.matches('details.paper')) return;
  target.open = true;
  target.scrollIntoView({ block: 'start' });
}

if (new URLSearchParams(location.search).has('session')) {
  document.getElementById('exam-link').href += '?session=1';
}
guidePage();
openLesson();
window.addEventListener('hashchange', openLesson);
