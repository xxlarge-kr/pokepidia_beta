#!/bin/bash

echo "🚀 포켓몬 완전도감 배포 도우미"
echo ""
echo "배포 방법을 선택하세요:"
echo "1) Netlify Drop (가장 빠름, 계정 불필요)"
echo "2) GitHub Pages (무료, 안정적)"
echo "3) 배포 가이드 보기"
echo ""
read -p "선택 (1-3): " choice

case $choice in
  1)
    echo ""
    echo "✅ Netlify Drop 사용 방법:"
    echo "1. 브라우저에서 https://app.netlify.com/drop 방문"
    echo "2. 이 폴더($(pwd))를 드래그 앤 드롭"
    echo "3. 몇 초 후 URL이 제공됩니다!"
    echo ""
    echo "폴더 경로: $(pwd)"
    open https://app.netlify.com/drop 2>/dev/null || echo "브라우저에서 수동으로 열어주세요: https://app.netlify.com/drop"
    ;;
  2)
    echo ""
    echo "✅ GitHub Pages 배포:"
    echo ""
    if [ -z "$(git remote -v)" ]; then
      echo "GitHub 저장소를 먼저 생성하세요:"
      echo "1. https://github.com/new 방문"
      echo "2. 저장소 생성 후 다음 명령어 실행:"
      echo ""
      echo "git remote add origin https://github.com/사용자명/저장소명.git"
      echo "git push -u origin main"
      echo ""
      echo "그 다음 GitHub 저장소 Settings > Pages에서 활성화하세요."
    else
      echo "원격 저장소 정보:"
      git remote -v
      echo ""
      echo "코드를 푸시하려면: git push"
      echo "그 다음 GitHub 저장소 Settings > Pages에서 활성화하세요."
    fi
    ;;
  3)
    cat DEPLOY.md
    ;;
  *)
    echo "잘못된 선택입니다."
    ;;
esac
