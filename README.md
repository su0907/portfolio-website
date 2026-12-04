# 💼 김민수 포트폴리오 웹사이트

제가 진행한 프로젝트를 소개하는 개인 포트폴리오 사이트입니다.

🔗 **배포 링크:** https://my-portfolio-wine-gamma-90.vercel.app/

## 주요 기능
- 프로젝트 카드 목록과 프로젝트별 상세 페이지
- 다크 모드 전환
- 이력서 PDF 다운로드

## 기술 스택
- React 19, Tailwind CSS
- Vercel 배포

## 구조
처음에는 `App.js` 하나에 모든 화면이 들어 있었는데, 유지보수를 위해 화면 단위 컴포넌트로 나눠 리팩터링했습니다.

```
src/
├── components/        # 화면 컴포넌트 (프로젝트 상세, 다크 모드 토글, PDF 다운로드 등)
│   └── resume/        # 프로필, 자기소개, 프로젝트 카드
├── data/projectData.js  # 프로젝트 내용 (여기만 고치면 사이트 내용이 바뀜)
└── utils/theme.js     # 테마 설정
```

## 실행 방법
```bash
npm install
npm start      # http://localhost:3000
npm run build  # 배포용 빌드
```
