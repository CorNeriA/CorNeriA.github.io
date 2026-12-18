# 최정우 · 게임 기획 포트폴리오 사이트

GitHub Pages로 운영하는 포트폴리오 포털입니다.
작업물과 활동은 모두 `data/` 폴더의 JSON 파일에 들어 있고, **JSON만 고치면 메인 · 목록 · 상세 페이지에 자동으로 반영됩니다.** HTML은 고칠 필요가 없습니다.

## 폴더 구조

```
index.html          메인 (홈)
list.html           카테고리별 목록   list.html?c=projects | documents | implementations | ai | activities
detail.html         공통 상세 페이지   detail.html?t=project | document | implementation | ai | activity &id=아이디
css/site.css        공통 스타일
js/site.js          공통 스크립트 (데이터 읽기 · 화면 그리기)
data/
  profile.json          프로필 · 빠른 링크 · 소개 · 기술 스택
  projects.json         개발 프로젝트 (+ 프로젝트 기획서 PDF)
  documents.json        역기획서 (한 작업에 여러 편이면 docs 안에 나열)
  implementations.json  기술 구현 사례
  ai-cases.json         AI 활용 사례
  activities.json       활동 기록 (날짜순 자동 정렬)
assets/             이미지 (assets/docs/ 는 기획서 표지)
docs/               기획서 PDF
.nojekyll           GitHub Pages가 파일을 그대로 서비스하도록 하는 빈 파일
```

## 자주 하는 작업

### 1. 최근 활동 추가 (예: 전시회 참석)
`data/activities.json`에 아래 블록을 넣습니다. 위치는 아무 곳이나 괜찮고, 날짜순 정렬은 자동입니다.

```json
{
  "id": "2026-12-agf",
  "date": "2026-12-07",
  "type": "게임 전시회 및 행사",
  "title": "AGF 2026 참석",
  "summary": "한 줄 요약",
  "purpose": "참석 목적",
  "content": ["활동 내용 1", "활동 내용 2"],
  "insight": ["얻은 인사이트"],
  "photos": [{ "src": "assets/activities/agf-1.jpg", "alt": "부스 사진 설명" }],
  "link": null,
  "public": true
}
```

- `date`는 `2026-12` 또는 `2026-12-07` 형식. 화면에는 `2026.12.07`로 표시됩니다.
- `type`은 자유롭게 정하면 되고, 같은 이름끼리 활동 기록 페이지에서 필터로 묶입니다.
  예) 게임 전시회 및 행사 · 대외활동 · 신규 기획서 작성 · 기존 기획서 업데이트 · 개발 프로젝트 진행 · 게임 산업 및 컨텐츠 분석 · 개발 회고 및 학습 기록
- 사진은 `assets/activities/` 폴더를 만들어 넣으면 됩니다. 없으면 `"photos": []`.
- `link`로 관련 작업물을 연결할 수 있습니다. 예) `{ "type": "project", "id": "p3r" }`
- 비어 있는 항목(`""`, `[]`)은 상세 페이지에 표시되지 않습니다.

### 2. 대표 작업물(메인 상단 3개) 바꾸기
`projects.json` 또는 `documents.json`에서
- 보여 줄 작업물: `"featured": true`, `"featured_order": 1~3` (작을수록 왼쪽)
- 내릴 작업물: `"featured": false`

### 3. 개발 프로젝트 추가
`projects.json`에 기존 항목 하나를 복사해 값을 바꿉니다.
- `video`: YouTube 영상 ID (주소의 `v=` 뒤 값)
- `thumbnail`: `assets/` 안의 실제 플레이 화면
- `docs`: 기획서 PDF 목록 (PDF는 `docs/`, 표지 이미지는 `assets/docs/`, 1067×600 권장)
- `intent` · `results` · `troubleshooting` · `retrospective`: 기획 의도 · 구현 결과 · 트러블슈팅 · 회고. 채우면 상세 페이지에 해당 섹션이 생깁니다.
- `code_link`: 프로젝트별 Notion · GitHub 주소. 비우면 프로필의 Notion 주소로 연결됩니다.
- `order`: 목록 순서 (작을수록 위)

### 4. 역기획서 추가
`documents.json`에 작업 하나를 추가하고, 그 안의 `docs`에 PDF를 나열합니다. 여러 편이면 메인 목록에는 한 편씩, 상세 페이지에는 한 화면에 모여 보입니다.
- `kind`: 기획 유형 (예: 컨텐츠 기획) / `focus`: 핵심 분석 대상
- `doc_prefix`: 메인 목록에서 문서 제목 앞에 붙일 말 (예: 던전앤파이터)
- `purpose` · `structure`: 기획 목적 · 핵심 설계 구조 (채우면 상세 페이지에 표시)

### 5. 기술 구현 · AI 활용 사례 추가
`implementations.json` / `ai-cases.json`에 항목을 복사해 추가합니다.
- 구현 사례의 `project`에 프로젝트 id를 넣으면 해당 프로젝트 상세 페이지에도 함께 표시됩니다.
- `code`에 핵심 코드를 넣으면 상세 페이지에 코드 블록으로 표시됩니다.
- `problems` · `results`: 문제 해결 과정 · 결과

### 6. 숨기기
어떤 항목이든 `"public": false`로 바꾸면 사이트에서 사라집니다 (파일은 그대로 남음).

### 7. 프로필 · 링크
`profile.json`
- `photo`: 프로필 사진 경로 (비우면 이름 첫 글자로 표시)
- `links`: 빠른 링크. `url`이 비어 있으면 표시하지 않습니다.
  - 이력서: `resume`의 `url`에 PDF 경로를 넣으면 나타납니다.
  - 종합 포트폴리오 PDF: `docs/게임기획_프로젝트종합포트폴리오.pdf` 파일을 올리면 자동으로 나타납니다 (파일이 없으면 숨김).
- `stack`: 기술 · 활용 도구 (숙련도 표시는 하지 않음)
- 글 안의 `**굵게**`는 굵은 글씨로 표시됩니다.

## 내 컴퓨터에서 확인하기
JSON을 읽어 오기 때문에 `index.html`을 더블클릭으로 열면 데이터가 보이지 않습니다. 저장소 폴더에서

```
python -m http.server 8000
```

을 실행한 뒤 브라우저에서 http://localhost:8000 을 엽니다.

## 올리는 방법
- 웹: 저장소 → Add file → Upload files → 파일과 폴더를 끌어다 놓기 → Commit
- 터미널: `git add . && git commit -m "update" && git push`
- 저장소 → Settings → Pages → Branch `main` / `/ (root)` 그대로 두면 1~2분 뒤 https://corneria.github.io 에 반영됩니다.
- 먼저 따로 확인하고 싶다면 `redesign` 같은 브랜치에 올린 뒤, Settings → Pages에서 잠시 그 브랜치로 바꿔 확인할 수 있습니다.

## 예전 주소
- `index.html#projects` · `#reverse` · `#evidence` · `#about` 은 새 메인의 같은 영역으로 이동합니다.
- `docs/*.pdf`, `assets/*` 의 경로는 바뀌지 않았습니다.

## 이력 탭 (data/resume.json)
- 상단 메뉴 `이력` → `list.html?c=resume`
- basic / education / training / license / military / activities / self_study / games / games_more 항목을 고치면 이력 페이지에 바로 반영됩니다.
- 전화번호 · 주소 · 생년월일은 공개 사이트이므로 넣지 않습니다.
