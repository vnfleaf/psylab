# 심리 테스트 연구소

가볍게 해 보는 심리테스트 모음 사이트예요. 서버 없이 무료로 운영할 수 있어요.

- 테스트 13개: 특별 테스트 3개(이야기형, 3초 직관, 잉크 얼룩) + 데이터 테스트 10개
- 결과 복사, 링크 복사, 공유하기
- 테스트마다 댓글 (giscus, 무료)
- 다른 AI 비서가 `AGENTS.md`를 읽고 새 테스트를 추가할 수 있는 구조

---

## 1. 무료로 배포하기 (GitHub Pages)

준비물: GitHub 계정 (github.com에서 무료 가입)

1. github.com 오른쪽 위 **+** → **New repository**
   - Repository name: `psylab` (원하는 영어 이름)
   - **Public** 선택 → **Create repository**
2. 새 저장소 화면에서 **uploading an existing file** 링크를 누른다.
3. 이 압축 파일을 푼 폴더 안의 내용물(index.html, site.json, tests 폴더, tools 폴더, AGENTS.md, README.md)을 전부 끌어다 놓는다 → **Commit changes**
   - 폴더째 끌어다 놓아야 `tests/` 구조가 유지돼요.
4. 저장소의 **Settings** → 왼쪽 **Pages**
   - Source: **Deploy from a branch**
   - Branch: **main**, 폴더 **/(root)** → **Save**
5. 1~2분 뒤 같은 화면 위쪽에 주소가 나와요: `https://내아이디.github.io/psylab/`

이 주소가 무료 도메인이에요. 나중에 도메인을 사면 같은 Pages 화면의 Custom domain에 넣으면 돼요.

## 2. 댓글 켜기 (giscus, 무료)

댓글은 GitHub 저장소의 Discussions에 저장돼요. 방문자는 GitHub 계정으로 로그인해서 댓글을 달 수 있어요.

1. 저장소 **Settings** → **General** → 아래로 내려 **Features**에서 **Discussions** 체크
2. https://github.com/apps/giscus 에 들어가 **Install** → 이 저장소만 선택
3. https://giscus.app/ko 에 들어가서
   - 저장소 칸에 `내아이디/psylab` 입력 (사용 가능하다는 초록 표시가 나와야 해요)
   - Discussion 카테고리: **General** 선택
   - 아래쪽 "giscus 사용" 코드에 나오는 `data-repo`, `data-repo-id`, `data-category`, `data-category-id` 값을 복사
4. 저장소의 `site.json`을 열고 연필 아이콘(편집)을 눌러 값을 채운다

```json
"giscus": {
 "repo": "내아이디/psylab",
 "repoId": "R_kgDO로 시작하는 값",
 "category": "General",
 "categoryId": "DIC_kwDO로 시작하는 값"
}
```

5. **Commit changes** → 1~2분 뒤 테스트 화면 아래에 댓글창이 생겨요.

## 3. 다른 AI 비서에게 관리 맡기기

이 사이트는 테스트 1개가 파일 1개(`tests/아이디.json`)예요. AI는 `AGENTS.md`의 규칙대로 파일을 추가하기만 하면 돼요.

- **GitHub에 연결할 수 있는 AI**(GitHub 연동 기능이 있는 AI 비서, Claude Code 등)라면:
  저장소를 연결하고 이렇게 말하면 돼요.
  > AGENTS.md를 읽고, "나의 수면 유형은?" 테스트를 새로 만들어서 추가하고 검사기를 돌린 뒤 main에 푸시해 줘.
- **GitHub에 연결할 수 없는 AI**라면:
  AGENTS.md와 `tests/love.json`을 AI에게 붙여 넣고 "이 형식대로 새 테스트 JSON과 index.json에 넣을 한 줄을 만들어 줘"라고 요청한 뒤,
  나온 파일을 GitHub 웹에서 `tests/` 폴더에 업로드하고 `tests/index.json`에 한 줄을 추가하면 돼요.

## 4. 직접 고치고 싶을 때

- 사이트 이름, 유튜브 주소: `site.json`
- 테스트 순서, NEW 표시: `tests/index.json`
- 질문과 결과 문구: `tests/아이디.json`
- 고친 뒤 확인: 컴퓨터에 Node.js가 있다면 `node tools/validate.mjs`

## 참고

- 모든 테스트는 재미로 즐기는 놀이예요. 페이지 맨 아래에 안내 문구가 있어요.
- 방문자의 테스트 기록은 각자의 브라우저에만 저장돼요. 개인정보를 모으지 않아요.
