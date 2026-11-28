# DBSIS Lab Homepage

세종대학교 건설환경공학과 데이터 기반 구조 지능 시스템 연구실 홈페이지 (정적 HTML, 빌드 불필요).

## 구조
```
index.html            단일 페이지: Home / About / Research / Publications / Projects / People / News / Join / Contact
assets/css/style.css  스타일 (크림슨·슬레이트·골드, 다크 모드, 모바일 대응)
assets/js/data.js     논문·특허·과제·대외활동·소식 데이터
assets/js/members.js  구성원 명단 (자동 생성 — 직접 수정하지 않음)
assets/js/main.js     한/영 전환, 논문 필터·검색, 목록 렌더링
assets/img/           진승섭 교수 사진, 연구 그림
.nojekyll             GitHub Pages의 Jekyll 처리 끄기
```

## 갱신 방법
- 새 논문: `data.js`의 `PUBS` 맨 위에 `{ y, t:'j'|'d'|'p', c:'인용문' }` 추가
- 소식: `NEWS`, 과제: `GRANTS`
- 구성원: Study_Materials/연구실구성원/ 폴더의 docx를 고친 뒤 `홈페이지_갱신.bat` 실행 (members.js와 사진이 자동 생성·push됨)

## 배포 (GitHub Pages)
이 폴더의 내용을 `seungsab/seungsab.github.io` 저장소 루트에 올리고, Settings → Pages에서 `main` 브랜치 `/ (root)`를 선택합니다. 주소: https://seungsab.github.io
