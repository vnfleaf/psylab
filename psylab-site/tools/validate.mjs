// 테스트 데이터 검사기: node tools/validate.mjs
// 새 테스트를 추가하거나 고친 뒤 반드시 실행하세요. 오류가 0개여야 배포해도 됩니다.
import { readFileSync, existsSync } from 'node:fs';

const errors = [];
const err = (where, msg) => errors.push(`[${where}] ${msg}`);
const ICONS = ['heart', 'spark', 'mustache', 'tie', 'bowl', 'shield', 'paw', 'plane', 'coin', 'people', 'train', 'clock', 'ink'];
const SPECIAL = ['night', 'quick', 'ink'];

let list;
try { list = JSON.parse(readFileSync('tests/index.json', 'utf8')); }
catch (e) { console.error('tests/index.json 을 읽을 수 없습니다: ' + e.message); process.exit(1); }

const ids = new Set();
for (const m of list) {
  const w = `index:${m.id}`;
  if (!m.id || !/^[a-z0-9-]+$/.test(m.id)) err(w, 'id는 영어 소문자, 숫자, 하이픈만 쓸 수 있어요');
  if (ids.has(m.id)) err(w, 'id가 중복됐어요'); ids.add(m.id);
  for (const k of ['title', 'sub', 'cat', 'q', 'min', 'icon', 'color', 'kind']) if (m[k] === undefined || m[k] === '') err(w, `${k} 항목이 없어요`);
  if (!ICONS.includes(m.icon)) err(w, `icon은 ${ICONS.join(', ')} 중 하나여야 해요`);
  if (!/^#[0-9a-fA-F]{6}$/.test(m.color || '')) err(w, 'color는 #ffe0ec 같은 6자리 색상 코드여야 해요');
  if (m.kind === 'special') { if (!SPECIAL.includes(m.id)) err(w, 'special 테스트는 코드에 직접 들어 있는 night, quick, ink 뿐이에요'); continue; }
  if (m.kind !== 'data') { err(w, 'kind는 data 여야 해요'); continue; }

  const f = `tests/${m.id}.json`;
  if (!existsSync(f)) { err(w, `${f} 파일이 없어요`); continue; }
  let t; try { t = JSON.parse(readFileSync(f, 'utf8')); } catch (e) { err(f, 'JSON 형식 오류: ' + e.message); continue; }
  if (t.id !== m.id) err(f, 'id가 index.json과 달라요');
  if (t.title !== m.title) err(f, 'title이 index.json과 달라요');
  if (!['score', 'axes', 'sum'].includes(t.mode)) err(f, 'mode는 score, axes, sum 중 하나여야 해요');
  if (!Array.isArray(t.learn) || t.learn.length < 2) err(f, 'learn(이 테스트로 알 수 있는 것)을 2개 이상 써 주세요');
  if (!Array.isArray(t.questions) || t.questions.length < 5) err(f, '질문은 5개 이상이어야 해요');
  if (m.q !== (t.questions || []).length) err(w, `q(${m.q})가 실제 질문 수(${(t.questions || []).length})와 달라요`);
  const rk = Object.keys(t.results || {});
  if (rk.length < 2) err(f, '결과는 2개 이상이어야 해요');
  const axLetters = new Set((t.axes || []).flat().filter(x => x.length === 1));
  (t.questions || []).forEach((q, i) => {
    if (!q.q) err(f, `${i + 1}번 질문 문장이 없어요`);
    if (!Array.isArray(q.options) || q.options.length < 2) err(f, `${i + 1}번 질문의 선택지가 2개 미만이에요`);
    (q.options || []).forEach((o, j) => {
      if (!o.t) err(f, `${i + 1}-${j + 1} 선택지 문장이 없어요`);
      for (const k of Object.keys(o.s || {})) {
        if (t.mode === 'score' && !rk.includes(k)) err(f, `${i + 1}-${j + 1} 선택지 점수 키 "${k}"가 results에 없어요`);
        if (t.mode === 'axes' && !axLetters.has(k)) err(f, `${i + 1}-${j + 1} 선택지 점수 키 "${k}"가 axes에 없어요`);
        if (t.mode === 'sum' && k !== 'v') err(f, `${i + 1}-${j + 1} sum 모드의 점수 키는 v 여야 해요`);
      }
      if (!o.s || !Object.keys(o.s).length) err(f, `${i + 1}-${j + 1} 선택지에 점수(s)가 없어요`);
    });
  });
  for (const k of rk) {
    const r = t.results[k];
    for (const f2 of ['name', 'tag', 'desc', 'care']) if (!r[f2]) err(f, `결과 ${k}에 ${f2}가 없어요`);
    if (!Array.isArray(r.good) || !r.good.length) err(f, `결과 ${k}에 good(장점 목록)이 없어요`);
    for (const x of ['match', 'clash']) if (r[x] && !rk.includes(r[x])) err(f, `결과 ${k}의 ${x} "${r[x]}"가 results에 없어요`);
    if (t.mode === 'sum' && typeof r.min !== 'number') err(f, `sum 모드 결과 ${k}에 min(최소 점수)이 없어요`);
  }
  if (t.mode === 'axes') {
    const need = (t.axes || []).reduce((acc, [a, b]) => acc.flatMap(p => [p + a, p + b]), ['']);
    for (const k of need) if (!rk.includes(k)) err(f, `axes 조합 ${k} 결과가 없어요`);
  }
  if (t.mode === 'sum') {
    if (!rk.some(k => t.results[k].min === 0)) err(f, 'sum 모드에는 min이 0인 결과가 하나 있어야 해요');
    if (typeof t.max !== 'number') err(f, 'sum 모드에는 max(최대 점수)가 있어야 해요');
  }
}

if (errors.length) { console.error(`오류 ${errors.length}개\n` + errors.join('\n')); process.exit(1); }
console.log(`문제없음: 테스트 ${list.length}개를 검사했어요.`);
