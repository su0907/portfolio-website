import React from "react";

// 별점 대신 "무엇을 해 봤는지"로 보여 주는 기술 목록
const skillGroups = [
  {
    title: "Backend",
    items: [
      { name: "Java · Spring Boot", desc: "REST API, 도메인별 계층 구조, JPA" },
      { name: "Spring Security · JWT", desc: "로그인, 권한 구분, 소셜 로그인" },
      { name: "MySQL", desc: "스키마 설계, JPA 연동" },
    ],
  },
  {
    title: "Mobile · Frontend",
    items: [
      { name: "React Native (Expo)", desc: "지도, 위치, 앱 2개 개발" },
      { name: "React", desc: "관리자 웹, 포트폴리오 사이트" },
      { name: "Flutter · Kotlin", desc: "팀 프로젝트 앱 개발" },
    ],
  },
  {
    title: "Cloud · DevOps",
    items: [
      { name: "AWS EC2", desc: "서버 배포, GPU 학습 환경" },
      { name: "Docker Compose · Caddy", desc: "MySQL + 서버 + HTTPS 구성" },
      { name: "Git · GitHub", desc: "브랜치 전략, 충돌 해결" },
    ],
  },
  {
    title: "AI · Data",
    items: [
      { name: "Python · PyTorch", desc: "이상탐지 모델 비교 실험" },
      { name: "Pandas · 크롤링", desc: "베스트셀러 데이터 분석" },
      { name: "LLM 연동", desc: "Ollama 로컬 LLM으로 텍스트 분석" },
    ],
  },
];

export const ProfileSidebar = ({ isDarkMode, themeColors }) => {
  const card = `${isDarkMode ? "bg-gray-800" : "bg-white"} p-6 rounded-lg shadow-lg`;
  const heading = `text-sm font-bold mb-4 px-3 py-1 ${
    isDarkMode ? "bg-gray-700" : "bg-gray-900"
  } text-white uppercase tracking-wider`;

  return (
    <div className="space-y-6 print:space-y-0 print:grid print:grid-cols-2 print:gap-4">
      {/* 연락처 */}
      <div className={card}>
        <h3 className={heading}>Contact</h3>
        <div className={`space-y-2 text-sm ${themeColors.secondary}`}>
          <a
            href="mailto:raanggo@naver.com"
            className="block hover:text-blue-500 transition-colors"
          >
            📧 raanggo@naver.com
          </a>
          <a
            href="https://github.com/su0907"
            target="_blank"
            rel="noopener noreferrer"
            className="block hover:text-blue-500 transition-colors"
          >
            🔗 github.com/su0907
          </a>
          <p className="hidden print:block">
            🌐 my-portfolio-wine-gamma-90.vercel.app
          </p>
        </div>
      </div>

      {/* 학력 */}
      <div className={card}>
        <h3 className={heading}>Education</h3>
        <div className={`space-y-3 text-sm ${themeColors.secondary}`}>
          <div>
            <p className={`font-semibold ${themeColors.text}`}>
              인하공업전문대학
            </p>
            <p>컴퓨터정보공학과 전공심화 (학사)</p>
            <p className="opacity-75">2026.03 - 2027.02 (졸업예정)</p>
          </div>
          <div>
            <p className={`font-semibold ${themeColors.text}`}>
              인하공업전문대학
            </p>
            <p>컴퓨터정보공학과 (전문학사)</p>
            <p className="opacity-75">2023.03 - 2026.02</p>
          </div>
        </div>
      </div>

      {/* 기술 */}
      <div className={`${card} print:col-span-2`}>
        <h3 className={heading}>Skills</h3>
        <div className="space-y-5 print:space-y-0 print:grid print:grid-cols-4 print:gap-4">
          {skillGroups.map((group) => (
            <div key={group.title}>
              <p className={`text-xs font-bold mb-2 ${themeColors.accent}`}>
                {group.title}
              </p>
              <ul className="space-y-2">
                {group.items.map((item) => (
                  <li key={item.name}>
                    <p className={`text-sm font-semibold ${themeColors.text}`}>
                      {item.name}
                    </p>
                    <p className={`text-xs ${themeColors.secondary}`}>
                      {item.desc}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
