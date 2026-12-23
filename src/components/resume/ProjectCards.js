import React from "react";
import { projectData } from "../../data/projectData";

export const ProjectCards = ({ isDarkMode, themeColors, onProjectSelect }) => {
  const projects = [
    {
      id: "travel",
      icon: "✈️",
      title: "여행 일정 생성 앱",
      subtitle: "SW 융합 프로젝트 · 개인",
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

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 print:hidden">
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

      {/* 인쇄(PDF)용: 카드 대신 프로젝트 내용을 펼쳐서 보여 줌 */}
      <div className="hidden print:block space-y-4">
        {projects.map((card) => {
          const p = projectData[card.id];
          if (!p) return null;
          return (
            <article
              key={card.id}
              className="print-avoid-break border border-gray-200 rounded-lg p-4"
            >
              <h3 className="text-lg font-bold text-blue-900">
                {card.icon} {p.title}
              </h3>
              <p className="text-xs text-gray-500 mt-1">
                {p.period} · {p.type} · {p.tech}
              </p>
              <p className="text-sm text-gray-700 mt-2">{p.description}</p>
              <div className="grid grid-cols-2 gap-4 mt-3 text-sm text-gray-700">
                <div>
                  <p className="font-bold text-blue-900 mb-1">주요 기능</p>
                  <ul className="list-disc pl-4 space-y-0.5">
                    {p.features.slice(0, 4).map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="font-bold text-blue-900 mb-1">성과</p>
                  <ul className="list-disc pl-4 space-y-0.5">
                    {p.achievements.slice(0, 3).map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <p className="text-xs text-gray-600 mt-2">
                기술: {p.techStack.join(", ")}
              </p>
              {p.github && (
                <p className="text-xs text-blue-700 mt-1">
                  {p.github.replace("https://", "")}
                </p>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
};
