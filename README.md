# 상비약 세이프체크

만성질환 환자가 일반의약품을 복용하기 전 주의해야 할 성분을 빠르게 확인하는 모바일 우선 PWA입니다.

## 주요 기능

- 고혈압, 심장질환, 신장질환, 간질환, 당뇨병, 천식/COPD, 녹내장, 전립선비대, 위궤양, 항응고제 복용 상태 선택
- 약 이름, 성분명, 제품군 검색
- `피하거나 즉시 상담`, `복용 전 상담`, `주의 확인`으로 위험도 표시
- 오프라인 캐시와 홈 화면 설치를 지원하는 PWA 구조

## 실행 방법

별도 설치 없이 정적 파일로 실행할 수 있습니다.

1. 이 폴더를 웹 서버로 열거나 `index.html`을 브라우저에서 엽니다.
2. 스마트폰 테스트는 같은 네트워크에서 로컬 서버 주소로 접속합니다.

Node.js가 있다면 다음처럼 간단 서버를 실행할 수 있습니다.

```powershell
node server.js
```

## GitHub에 올리기

Git이 설치된 환경에서 아래 순서로 저장소를 만들 수 있습니다.

```powershell
git init
git add .
git commit -m "Initial OTC safety checker app"
git branch -M main
git remote add origin https://github.com/USER/REPO.git
git push -u origin main
```

GitHub Pages 배포는 저장소의 Settings > Pages에서 `main` 브랜치와 루트 폴더를 선택하면 됩니다.
이 저장소에는 `.github/workflows/pages.yml`도 포함되어 있어, Pages의 Source를 GitHub Actions로 설정하면 `main` 브랜치에 올릴 때 자동 배포됩니다.

## 의료 정보 주의

이 앱은 교육용 보조 도구이며 진단, 처방, 복약 지도를 대체하지 않습니다. 실제 복용 전에는 국내 제품의 포장·첨부문서·식품의약품안전처 허가사항·약학정보원 정보를 확인하고 약사 또는 의사에게 상담해야 합니다.

## 참고 출처

- FDA Acetaminophen information: https://www.fda.gov/drugs/information-drug-class/acetaminophen
- FDA Drug interactions: https://www.fda.gov/drugs/resources-drugs/drug-interactions-what-you-should-know
- National Kidney Foundation Pain medicines and kidney disease: https://www.kidney.org/kidney-topics/pain-medicines-and-kidney-disease
- 약학정보원: https://www.health.kr/
