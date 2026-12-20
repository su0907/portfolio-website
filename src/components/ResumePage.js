import React, { useState, useEffect } from "react";
import { ProfileSidebar } from "./resume/ProfileSidebar";
import { PersonalStatement } from "./resume/PersonalStatement";
import { ProjectCards } from "./resume/ProjectCards";
import { ProjectDetail } from "./resume/ProjectDetail";
import { Troubleshooting } from "./resume/Troubleshooting";

export const ResumePage = ({ isDarkMode, themeColors }) => {
  const [selectedProject, setSelectedProject] = useState(null);

  // URL에서 프로젝트 정보 읽기
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const projectId = params.get("project");
    if (projectId) {
      setSelectedProject(projectId);
    }
  }, []);

  // 프로젝트 선택 시 URL 업데이트
  const handleProjectSelect = (projectId) => {
    setSelectedProject(projectId);
    window.history.pushState({}, "", `?project=${projectId}`);
  };

  // 뒤로가기 버튼 클릭 시
  const handleBack = () => {
    setSelectedProject(null);
    window.history.pushState({}, "", window.location.pathname);
  };

  // 브라우저 뒤로가기/앞으로가기 버튼 처리
  useEffect(() => {
    const handlePopState = () => {
      const params = new URLSearchParams(window.location.search);
      const projectId = params.get("project");
      setSelectedProject(projectId);
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  // 프로젝트 상세 페이지 표시
  if (selectedProject) {
    return (
      <ProjectDetail
        projectId={selectedProject}
        isDarkMode={isDarkMode}
        themeColors={themeColors}
        onBack={handleBack}
      />
    );
  }

  const card = isDarkMode ? "bg-gray-800" : "bg-white";

  // 메인 페이지
  return (
    <div
      className={`min-h-screen ${
        isDarkMode ? "bg-gray-900" : "bg-gray-50"
      } print:bg-white`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-24 pb-16 sm:py-16 print:p-0">
        {/* 헤더 섹션 */}
        <header
          className={`mb-12 sm:mb-16 print:mb-6 pb-8 print:pb-5 border-b-4 ${
            isDarkMode ? "border-blue-500" : "border-blue-600"
          }`}
        >
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 sm:gap-8 text-center sm:text-left">
            {/* 프로필 사진 */}
            <div className="flex-shrink-0">
              <div
                className={`w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden border-4 ${
                  isDarkMode ? "border-gray-600" : "border-gray-300"
                }`}
              >
                <img
                  src="/images/profile.jpeg"
                  alt="김민수 프로필"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* 이름 및 직무 */}
            <div className="flex-1">
              <h1
                className={`text-5xl sm:text-6xl font-bold mb-2 ${themeColors.text}`}
              >
                김민수
              </h1>
              <div className="inline-block px-4 py-1 mt-2 bg-gray-800 text-white text-sm uppercase tracking-wider">
                Full-Stack Developer
              </div>

              {/* 한 줄 소개 */}
              <p
                className={`mt-5 text-base sm:text-lg leading-relaxed ${themeColors.secondary}`}
              >
                기획부터 배포까지 직접 해 보며, 서비스를 끝까지 완성하는
                개발자입니다.
              </p>

              {/* 핵심 숫자 */}
              <div className="mt-6 grid grid-cols-3 gap-3 max-w-md mx-auto sm:mx-0">
                {[
                  { value: "6", label: "프로젝트" },
                  { value: "AWS", label: "직접 배포" },
                  { value: "0.9567", label: "이상탐지 AUROC" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className={`${card} rounded-lg shadow py-3 px-2 text-center`}
                  >
                    <p className={`text-xl font-bold ${themeColors.accent}`}>
                      {item.value}
                    </p>
                    <p className={`text-xs mt-1 ${themeColors.secondary}`}>
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </header>

        {/* 메인 컨텐츠 */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 print:grid-cols-1 print:gap-6">
          {/* 우측 메인 컨텐츠 (모바일에서는 먼저 보이도록) */}
          <div className="md:col-span-3 md:order-2 print:col-span-1 space-y-12 print:space-y-8">
            {/* 프로젝트 */}
            <ProjectCards
              isDarkMode={isDarkMode}
              themeColors={themeColors}
              onProjectSelect={handleProjectSelect}
            />

            {/* 트러블슈팅 */}
            <Troubleshooting
              isDarkMode={isDarkMode}
              themeColors={themeColors}
              onProjectSelect={handleProjectSelect}
            />

            {/* 자기소개 */}
            <PersonalStatement
              isDarkMode={isDarkMode}
              themeColors={themeColors}
            />

            {/* 해외연수 및 활동 */}
            <section>
              <h2
                className={`text-2xl sm:text-3xl font-bold mb-6 ${themeColors.text} flex flex-wrap items-center gap-x-3`}
              >
                Activities
                <span className="text-base sm:text-lg font-normal text-gray-500">
                  - 해외연수 및 활동
                </span>
              </h2>
              <div className={`${card} rounded-lg shadow-lg p-6`}>
                <div
                  className={`border-l-4 ${
                    isDarkMode ? "border-blue-500" : "border-blue-600"
                  } pl-6`}
                >
                  <p className={`font-bold text-lg ${themeColors.text}`}>
                    2025.06.29 - 2025.07.07
                  </p>
                  <p className={`${themeColors.secondary} font-semibold`}>
                    🇲🇾 말라야대학교 AI & Data 해외연수 (말레이시아)
                  </p>
                  <p
                    className={`text-sm mt-1 ${themeColors.secondary} opacity-75`}
                  >
                    2025 글로벌 역량강화 프로그램 · AI & Data Excellence Summer
                    Enrichment Program (교내 선발 20명)
                  </p>
                  <ul
                    className={`text-sm mt-3 space-y-1 list-disc pl-5 ${themeColors.secondary}`}
                  >
                    <li>
                      'Artificial Intelligence for Everyone', 'Data Analytics' 2과목
                      이수 (머신러닝, 자연어 처리, 데이터 수집 및 분석)
                    </li>
                    <li>현지 교수진의 영어 강의로 AI와 데이터 분석 수업 수강</li>
                    <li>말라야대학교 학생들과의 버디 프로그램, 문화 교류</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* 수상 및 자격증 */}
            <section>
              <h2
                className={`text-2xl sm:text-3xl font-bold mb-6 ${themeColors.text} flex flex-wrap items-center gap-x-3`}
              >
                Certifications & Awards
                <span className="text-base sm:text-lg font-normal text-gray-500">
                  - 자격증 및 수상
                </span>
              </h2>
              <div className={`${card} rounded-lg shadow-lg p-6`}>
                <div
                  className={`border-l-4 ${
                    isDarkMode ? "border-blue-500" : "border-blue-600"
                  } pl-6 space-y-4`}
                >
                  <div>
                    <p className={`font-bold text-lg ${themeColors.text}`}>
                      2026.12
                    </p>
                    <p className={`${themeColors.secondary} font-semibold`}>
                      정보처리기사 취득
                    </p>
                    <p
                      className={`text-sm mt-1 ${themeColors.secondary} opacity-75`}
                    >
                      한국산업인력공단 주관 국가기술자격
                    </p>
                  </div>
                  <div>
                    <p className={`font-bold text-lg ${themeColors.text}`}>
                      2025.06
                    </p>
                    <p className={`${themeColors.secondary} font-semibold`}>
                      정보처리산업기사 취득
                    </p>
                    <p
                      className={`text-sm mt-1 ${themeColors.secondary} opacity-75`}
                    >
                      한국산업인력공단 주관 국가기술자격
                    </p>
                  </div>
                  <div>
                    <p className={`font-bold text-lg ${themeColors.text}`}>
                      2025.09
                    </p>
                    <p className={`${themeColors.secondary} font-semibold`}>
                      2025 컴퓨터정보공학과 해커톤 대회 우수상
                    </p>
                    <p
                      className={`text-sm mt-1 ${themeColors.secondary} opacity-75`}
                    >
                      AI 기반 학습 플랫폼 'B+코치' 개발로 우수상 수상
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* 좌측 사이드바 */}
          <div className="md:col-span-1 md:order-1 print:col-span-1 print:order-first">
            <ProfileSidebar isDarkMode={isDarkMode} themeColors={themeColors} />
          </div>
        </div>
      </div>
    </div>
  );
};
