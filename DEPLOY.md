# 🚀 모바일 배포 가이드

## ⚡ 가장 빠른 방법: Netlify Drop (추천)

### 1단계: Netlify Drop 사이트 방문
브라우저에서 https://app.netlify.com/drop 를 엽니다.

### 2단계: 폴더 드래그 앤 드롭
`pokemon-pokedex` 폴더 전체를 브라우저 창에 드래그 앤 드롭합니다.

### 3단계: 완료!
몇 초 후 자동으로 배포되고 URL이 제공됩니다. 
예: `https://random-name-12345.netlify.app`

이 URL을 모바일에서 바로 접속할 수 있습니다! 📱

---

## 📦 GitHub Pages 배포 방법

### 1단계: GitHub 저장소 생성
1. https://github.com/new 방문
2. 저장소 이름 입력 (예: `pokemon-pokedex`)
3. Public 선택
4. "Create repository" 클릭

### 2단계: 코드 푸시
터미널에서 다음 명령어 실행:

```bash
cd /Users/xxlarge/pokemon-pokedex
git remote add origin https://github.com/당신의사용자명/pokemon-pokedex.git
git branch -M main
git push -u origin main
```

### 3단계: GitHub Pages 활성화
1. GitHub 저장소 페이지에서 **Settings** 클릭
2. 왼쪽 메뉴에서 **Pages** 클릭
3. **Source**에서 **main** 브랜치 선택
4. **Save** 클릭

### 4단계: 접속
5-10분 후 다음 URL로 접속 가능:
`https://당신의사용자명.github.io/pokemon-pokedex`

---

## 🔧 Vercel 배포 방법

### 1단계: Vercel 가입
https://vercel.com 방문 후 GitHub 계정으로 가입

### 2단계: 프로젝트 배포
1. "Add New Project" 클릭
2. GitHub 저장소 선택 또는 폴더 드래그 앤 드롭
3. 자동 배포 완료!

---

## ✅ 배포 확인

배포 후 모바일에서:
- ✅ 반응형 디자인이 잘 작동하는지 확인
- ✅ 포켓몬 검색 기능 테스트
- ✅ 상세 정보 모달 확인
- ✅ 타입 필터링 테스트

---

## 💡 팁

- **Netlify Drop**이 가장 빠르고 간단합니다 (계정 불필요)
- **GitHub Pages**는 무료이고 안정적입니다
- **Vercel**은 자동 배포와 성능 최적화를 제공합니다

