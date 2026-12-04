import React from "react";

export const ProjectCards = ({ isDarkMode, themeColors, onProjectSelect }) => {
  const projects = [
    {
      id: "travel",
      icon: "✈️",
      title: "여행 일정 생성 앱",
      subtitle: "캡스톤 프로젝트 · 개인",
      description: "Spring Boot + React Native, 동선 최적화와 AWS 배포",
    },
    {
      id: "convenience",
      icon: "🏪",
      title: "편의점 근태 관리",
      subtitle: "웹 + 앱 + 서버 · 개인",
      description: "위치 기반 출퇴근, AI 인수인계 분석, 급여 계산",
    },
    {
      id: "wafer",
      icon: "🔬",
      title: "웨이퍼 이상탐지",
      subtitle: "컴퓨터비전 · 개인",
      description: "PatchCore + CLAHE로 AUROC 0.9567 달성",
    },
    {
      id: "talkdok",
      icon: "📚",
      title: "TalkDok",
      subtitle: "독서 챌린지 앱",
      description: "Flutter + Firebase 기반 독서 관리 플랫폼",
    },
    {
      id: "bcoach",
      icon: "🤖",
      title: "B+코치",
      subtitle: "AI 문제풀이 앱",
      description: "Spring Boot + Swift 기반 AI 학습 플랫폼",
    },
    {
      id: "aladin",
      icon: "📊",
      title: "알라딘 분석",
      subtitle: "베스트셀러 데이터 분석",
      description: "Python 기반 5년간 독서 트렌드 분석",
    },
  ];

  return (
    <section>
      <h2
        className={`text-2xl sm:text-3xl font-bold mb-6 ${themeColors.text} flex flex-wrap items-center gap-x-3`}
      >
        Projects
        <span className="text-base sm:text-lg font-normal text-gray-500">
          - 프로젝트
        </span>
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, idx) => (
          <button
            key={project.id}
            onClick={() => onProjectSelect(project.id)}
            className={`${
              isDarkMode
                ? "bg-gray-800 hover:bg-gray-700"
                : "bg-white hover:bg-gray-50"
            } rounded-lg shadow-lg p-6 text-left transition-all transform hover:scale-105 cursor-pointer`}
          >
            <div className="flex items-start justify-between mb-3">
              <span className="text-4xl">{project.icon}</span>
              {idx < 3 && (
                <span className="text-xs font-bold px-2 py-1 rounded bg-blue-600 text-white">
                  최근
                </span>
              )}
            </div>
            <h3 className={`text-xl font-bold mb-2 ${themeColors.text}`}>
              {project.title}
            </h3>
            <p className={`text-sm ${themeColors.accent} mb-3`}>
              {project.subtitle}
            </p>
            <p className={`text-sm ${themeColors.secondary} mb-4`}>
              {project.description}
            </p>
            <div className="flex items-center gap-2 text-sm text-blue-500">
              <span>자세히 보기</span>
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
};
