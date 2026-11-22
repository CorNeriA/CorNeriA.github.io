# 최정우 · 게임 기획자 포트폴리오

GitHub Pages로 올리는 한 장짜리 포트폴리오 사이트입니다.
영상으로 결과를 먼저 보여 주고, 기획서와 기술 상세는 Notion으로 연결합니다.

## 올리는 방법 (5분)
1. GitHub에서 새 저장소를 만듭니다. 이름을 정확히 `CorNeriA.github.io` 로 합니다. (Public)
2. 이 폴더의 파일(`index.html`, `README.md`, `assets/`, `docs/`)을 저장소에 올립니다.
   - 웹에서: 저장소 → Add file → Upload files → 파일과 assets 폴더를 끌어다 놓기 → Commit
   - 터미널에서:
     ```
     git init
     git add .
     git commit -m "portfolio site"
     git branch -M main
     git remote add origin https://github.com/CorNeriA/CorNeriA.github.io.git
     git push -u origin main
     ```
3. 저장소 → Settings → Pages → Branch를 `main` / `/ (root)` 로 두고 Save.
4. 1~2분 뒤 **https://corneria.github.io** 에서 열립니다.

## 고칠 곳
- 프로젝트별 Notion 페이지: `index.html` 아래쪽 `const NOTION = { dna: "", ... }` 에 주소를 넣으면 됩니다. 비워 두면 대표 Notion으로 연결됩니다.
- 영상: 각 프로젝트의 `yt:` 값이 YouTube 영상 ID입니다.
- 기획서: `docs/` 안의 PDF를 같은 이름으로 바꾸면 됩니다. 파일 이름을 바꾸면 index.html 의 docs 목록 이름도 같이 바꿔 주세요. 표지 썸네일은 `assets/docs/` 에 있습니다.
- 이미지: `assets/` 안의 같은 이름 파일을 바꾸면 됩니다.
