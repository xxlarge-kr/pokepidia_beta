# 포켓몬 완전도감

1세대부터 9세대까지 모든 포켓몬 정보를 제공하는 웹사전입니다.

## 주요 기능

- 📱 **모바일 최적화**: 반응형 디자인으로 모든 기기에서 사용 가능
- 🔍 **검색 및 필터링**: 이름, 번호, 타입, 세대로 검색
- ⚔️ **타입 상성 시스템**: 정확한 타입 상성 계산
- 🎯 **극상성 포켓몬 추천**: 각 포켓몬에 효과적인 카운터 자동 추천
- 📊 **상세 정보**: 능력치, 특성, 약점 등 상세 정보 제공

## 배포 방법

### 방법 1: GitHub Pages (추천)

1. GitHub에 새 저장소 생성
2. 다음 명령어 실행:

```bash
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/사용자명/저장소명.git
git push -u origin main
```

3. GitHub 저장소 설정에서 Pages 활성화:
   - Settings > Pages
   - Source: main branch 선택
   - Save 클릭

4. 몇 분 후 `https://사용자명.github.io/저장소명` 에서 접속 가능

### 방법 2: Netlify Drop (가장 간단)

1. https://app.netlify.com/drop 방문
2. 이 폴더 전체를 드래그 앤 드롭
3. 즉시 배포 완료! 제공된 URL로 접속

### 방법 3: Vercel

1. https://vercel.com 방문
2. GitHub 저장소 연결 또는 폴더 드래그 앤 드롭
3. 자동 배포 완료

## 사용 기술

- HTML5
- CSS3 (Grid, Flexbox)
- Vanilla JavaScript
- PokeAPI (https://pokeapi.co/)

## 라이선스

이 프로젝트는 교육 목적으로 제작되었습니다. 포켓몬 데이터는 PokeAPI를 통해 제공됩니다.

