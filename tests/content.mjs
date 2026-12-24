import { questions } from '../src/questions.js';
import assert from 'node:assert/strict';
const codes = [4, 5, 4, 9, 6].flatMap((n, i) =>
  Array.from({ length: n }, (_, j) => [i + 1, j + 1].join('.')),
);
assert(questions.length >= 45);
assert.equal(new Set(questions.map((q) => q.prompt)).size, questions.length);
assert.deepEqual(new Set(questions.map((q) => q.objective)), new Set(codes));
for (let i = 1; i <= 5; i++)
  assert(questions.filter((q) => q.objective.startsWith(i + '.')).length >= 9);
for (const q of questions) {
  assert.equal(q.choices.length, 4);
  assert.equal(new Set(q.choices).size, 4);
  assert(q.choices.every((answer) => answer.trim() !== ''));
  assert(q.explanation.length > 60);
}
console.log(
  `Validated ${questions.length} distinct items, 5 domains and 28 objective codes.`,
);
