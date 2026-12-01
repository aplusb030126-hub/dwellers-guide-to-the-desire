# The Dweller's Guide to the Desire

사방팔방 팀 아카이브 사이트 — 실시간 검색어 → 욕망 → 세계관 → 도면.

GitHub Pages로 바로 열리는 정적 사이트예요. 빌드 과정 없이 파일을 고치고 커밋하면 1~2분 뒤 사이트에 반영돼요.

## 폴더 구조

| 파일 | 내용 |
|---|---|
| `index.html` | 첫 페이지 (인트로 · 실시간 검색어 · 구름 · 아카이브) |
| `assets/theme.css` | 사이트 색·글꼴 등 전체 스타일 |
| `assets/trend.js`, `assets/trend.css` | 실시간 검색어 화면 |
| `assets/search-result.js` | 검색어 → 도면이 나오는 화면 (오른쪽 설명 패널, 이전/다음 버튼) |
| `assets/cloud-new.js` | 구름 화면의 깜빡이는 사각형 |
| `assets/city-door.js` | 구름에서 도시로 들어가는 CITY 버튼 |
| `city/index.html` | 3D 도면 도시 (날짜=열, 시간=행, 오래된 도면이 아래층) |
| `assets/drive-plans.js`, `assets/plans.json` | 도면 목록 (드라이브 04_plan에서 생성) |
| `assets/process.json` | 상세페이지 DETAILS 과정 기록 |
| `assets/plans/*.jpg` | 도면 이미지 |
| `tools/bump_version.py` | 파일 링크에 새 버전 번호 붙이기 (새로고침 문제 해결) |
| `assets/app.js`, `assets/index.css` | 기본 앱(빌드된 파일 — 직접 고치지 않는 걸 권장) |

## 수정하는 법

> **새로고침해도 안 바뀌면:** 브라우저가 예전 파일을 저장해 두고 보여 주는 거예요. 고친 뒤 `python tools/bump_version.py`를 한 번 실행하고 커밋하면, 파일마다 새 버전 번호가 붙어서 일반 새로고침만 해도 바로 바뀌어요. (웹 연필로만 고쳤다면 Cmd+Shift+R / Ctrl+Shift+R로 강력 새로고침하세요.)

- **웹에서:** 저장소에서 파일을 열고 연필(✏️) 아이콘 → 고치고 → *Commit changes*.
- **내 컴퓨터에서:** GitHub Desktop으로 Clone → 파일 수정 → Commit → Push.
- 로컬에서 미리보기: 폴더에서 `python -m http.server` 실행 후 `http://localhost:8000` 열기 (파일을 더블클릭해서 열면 일부 기능이 안 돼요).

같은 파일을 여러 명이 동시에 고치면 충돌이 날 수 있으니, 고치기 전에 팀 채팅에 어떤 파일을 고치는지 한 줄 남겨 주세요.
