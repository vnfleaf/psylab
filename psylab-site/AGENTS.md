# AGENTS.md — AI 비서용 관리 설명서

이 저장소는 정적 웹사이트 **심리 테스트 연구소**입니다. 서버도, 빌드 과정도 없습니다.
GitHub에 올리면 GitHub Pages가 그대로 배포합니다. 이 문서는 사이트를 관리하는 AI 비서가 읽는 설명서입니다.

> **위치 안내:** 이 저장소에서는 사이트 파일이 모두 `psylab-site/` 폴더 안에 있다. 아래 경로는 전부 `psylab-site/` 기준이다 (예: `psylab-site/tests/love.json`).
> 배포는 `.github/workflows/pages.yml`이 `main`에 푸시될 때마다 `psylab-site/` 폴더를 GitHub Pages(https://vnfleaf.github.io/psylab/)로 자동 배포한다. 이 워크플로 파일은 고치지 않는다.
> 검사기는 `psylab-site/` 폴더 안에서 실행한다: `cd psylab-site && node tools/validate.mjs`

## 폴더 구조

```
index.html          사이트 전체 화면과 동작 (특별 테스트 3개의 코드 포함)
site.json           사이트 이름, 유튜브 주소, 댓글(giscus) 설정
tests/index.json    첫 화면에 보이는 테스트 목록과 순서
tests/<id>.json     테스트 하나의 질문과 결과 (테스트 1개 = 파일 1개)
tools/validate.mjs  데이터 검사기
AGENTS.md           이 문서
README.md           사람(운영자)을 위한 설명서
```

## 가장 흔한 일: 새 테스트 추가하기

1. `tests/<id>.json` 파일을 새로 만든다. `id`는 영어 소문자·숫자·하이픈만 쓴다 (예: `sleep-type`).
2. `tests/index.json` 배열에 목록 항목을 추가한다. 배열 순서가 첫 화면 순서다. 새 테스트는 맨 앞에 넣고 `"new": true`를 붙인다.
3. 오래된 테스트의 `"new": true`는 지운다 (NEW 표시는 최근 3~4개에만).
4. `node tools/validate.mjs`를 실행해서 `문제없음`이 나와야 한다. 오류가 있으면 고친 뒤 다시 실행한다.
5. 커밋하고 `main` 브랜치에 푸시한다. 1~2분 뒤 사이트에 반영된다.

`index.html`은 테스트 추가 때문에 고칠 필요가 없다. 데이터 파일만 추가한다.

## tests/index.json 항목 형식

```json
{"id":"sleep-type","kind":"data","title":"나의 수면 유형은?","sub":"한 줄 설명","cat":"일상","q":8,"min":2,"icon":"spark","color":"#e5e0ff","new":true}
```

- `kind`: 새 테스트는 항상 `"data"`. (`"special"`은 코드에 직접 들어 있는 night, quick, ink 세 개뿐)
- `cat`: `성격`, `연애·관계`, `일상`, `재미` 중 하나 (새 분류를 만들면 첫 화면 필터에 자동으로 생긴다)
- `q`: 질문 수. 실제 질문 수와 같아야 한다.
- `min`: 예상 소요 시간(분)
- `icon`: `heart, spark, mustache, tie, bowl, shield, paw, plane, coin, people, train, clock, ink` 중 하나
- `color`: 카드 배경 파스텔 색 (`#ffe0ec`처럼 6자리)

## tests/<id>.json 형식

공통 항목:

```json
{
 "id": "sleep-type",
 "title": "나의 수면 유형은?",          // index.json의 title과 똑같이
 "sub": "한 줄 설명",
 "cat": "일상",
 "icon": "spark", "color": "#e5e0ff",
 "learn": ["이 테스트로 알 수 있는 것 1", "알 수 있는 것 2", "알 수 있는 것 3"],
 "intro": "시작 전 한 줄 안내 (선택)",
 "note": "주의 문구 (선택)",
 "mode": "score",
 "questions": [ { "q": "질문", "options": [ { "t": "선택지", "s": { "결과키": 1 } } ] } ],
 "results": { "결과키": { "name": "결과 이름", "tag": "한 줄 요약", "desc": "2~3문장 설명", "good": ["장점1","장점2","장점3"], "care": "조심할 점 한 문장", "match": "잘 맞는 결과키", "clash": "부딪히는 결과키" } }
}
```

`mode`는 세 가지 중 하나:

| mode | 쓰는 경우 | 선택지 점수 `s` | 결과 정하는 법 |
|---|---|---|---|
| `score` | 유형 찾기 (동물, 음식, 연애 스타일 등) | `{"결과키": 1}` | 가장 많이 받은 결과키 |
| `axes` | MBTI처럼 두 성향 중 하나씩 고르는 축 | `{"E": 1}` | 축마다 더 높은 글자를 이어 붙인 키 (예: `ENFP`). `"axes": [["E","I","외향","내향"], …]` 필요, 모든 조합의 결과 필요 |
| `sum` | 정도 재기 (꼰대력, 멘탈 방어력 등) | `{"v": 0~3}` | 점수 합계. 각 결과에 `"min"`(최소 점수), 테스트에 `"max"`(최대 점수) 필요. `min`이 0인 결과가 하나 있어야 함 |

예시는 `tests/love.json`(score), `tests/mbti.json`(axes), `tests/kkondae.json`(sum)을 참고한다.

## 글쓰기 규칙 (반드시 지킬 것)

- 말투: 밝고 가벼운 해요체. 쇼츠 채널과 같은 분위기. 반말·명령조 금지.
- 질문 7~12개, 선택지 2~5개, 결과 4~8개가 적당하다.
- 첫 화면 제목은 **무엇을 알 수 있는지 바로 보이는 질문형**으로 쓴다 (예: "나는 어떤 연애 스타일일까?").
- `learn`에는 결과에서 실제로 보여 주는 것만 쓴다.
- 결과는 모두 장점이 먼저 오게, 상처 주지 않게 쓴다. `care`는 부드러운 조언 한 문장.
- 숫자는 아라비아 숫자로 쓴다.
- 이모지는 쓰지 않는다 (그림은 icon이 담당).
- 실존 인물, 연예인, 브랜드, 다른 사이트의 테스트 문구를 가져오지 않는다. 모든 문장은 새로 쓴다.
- 의학·심리 진단처럼 보이는 표현(우울증, 장애, 진단 등)을 쓰지 않는다. 마음 건강을 다루면 `note`에 "재미로 보는 테스트예요"를 넣는다.
- "MBTI"라는 이름을 쓸 때는 `note`에 공식 검사가 아니라고 밝힌다.

## 하지 말 것

- `index.html`의 특별 테스트(night, quick, ink) 코드와 `site.json`의 giscus 값은 운영자가 요청할 때만 고친다.
- 결과를 저장하는 localStorage 키(`psylab-records-v1`)를 바꾸지 않는다. 바꾸면 방문자의 기록이 사라진다.
- 테스트의 `id`를 바꾸지 않는다. 바꾸면 공유된 링크와 댓글이 끊긴다.
- 검사기 오류가 남은 상태로 푸시하지 않는다.

## 확인 방법

로컬에서 보려면 이 폴더에서 `python3 -m http.server 8000`을 실행하고 `http://localhost:8000`을 연다.
(index.html을 파일로 바로 열면 테스트 목록을 불러오지 못한다.)
