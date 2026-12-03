// data/questions.json -> questions.js 변환 (문항을 고친 뒤 실행: node scripts/build-data.js)
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'data/questions.json'), 'utf8'));
global.window = {};
require(path.join(root, 'config.js'));
const chapters = new Set(window.CONFIG.chapters);
const ids = new Set();
for (const q of data) {
  if (ids.has(q.id)) throw new Error('중복 id: ' + q.id);
  ids.add(q.id);
  for (const k of ['id', 'ch', 'topic', 'src', 's', 'a', 'e'])
    if (q[k] === undefined || q[k] === null || q[k] === '') throw new Error(`${q.id}: '${k}' 값이 비어 있음`);
  if (typeof q.a !== 'boolean') throw new Error(`${q.id}: 정답(a)은 true/false 여야 함`);
  if (!chapters.has(q.ch)) throw new Error(`${q.id}: 단원 '${q.ch}'이 config.js 의 chapters 에 없음`);
}
fs.writeFileSync(path.join(root, 'questions.js'),
  '// 자동 생성 파일: data/questions.json 을 수정한 뒤 `node scripts/build-data.js` 로 다시 만드세요.\nwindow.DATA = ' +
  JSON.stringify(data, null, 1) + ';\n');
console.log(`questions.js 생성 완료: ${data.length}문항`);
