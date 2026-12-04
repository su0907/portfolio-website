import React from "react";

const blocks = [
  {
    title: "끝까지 완성하는 사람",
    body: "인하공업전문대학 컴퓨터정보공학과에서 3년간 웹, 모바일, 클라우드, AI를 폭넓게 배운 뒤, 더 깊이 공부하고 싶어 전공심화 과정에 진학했습니다. TalkDok, B+코치 팀 프로젝트로 협업을 배웠고, 이후 편의점 근태 관리 시스템과 여행 일정 생성 앱을 혼자 기획하고 개발했으며, 여행 일정 앱은 AWS 서버 배포까지 직접 진행했습니다. 기술 자체보다 실제로 동작하는 결과물을 끝까지 만들어 내는 힘이 가장 중요하다고 생각합니다.",
  },
  {
    title: "AI 도구를 잘 활용하는 개발자",
    body: "개발 과정에서 AI 코딩 도구를 적극적으로 활용합니다. 다만 무엇을 만들지, 어떤 기술을 쓸지, 막혔을 때 어떻게 방향을 바꿀지는 직접 판단합니다. AI가 빠르게 코드를 만들어 주는 시대일수록, 문제를 정확히 정의하고 결과를 검증하는 사람이 더 중요해진다고 생각합니다.",
  },
  {
    title: "앞으로",
    body: "입사 후에는 팀의 코드와 서비스 구조를 빠르게 익혀, 맡은 기능을 책임지고 끝까지 완성하는 개발자가 되겠습니다. 서버와 클라우드 운영 역량을 꾸준히 쌓아, 서비스의 안정성과 성능까지 함께 고민하는 개발자로 성장하겠습니다.",
  },
];

export const PersonalStatement = ({ isDarkMode, themeColors }) => {
  return (
    <section>
      <h2
        className={`text-2xl sm:text-3xl font-bold mb-6 ${themeColors.text} flex flex-wrap items-center gap-x-3`}
      >
        About Me
        <span className="text-base sm:text-lg font-normal text-gray-500">
          - 자기소개
        </span>
      </h2>
      <div
        className={`${
          isDarkMode ? "bg-gray-800" : "bg-white"
        } rounded-lg shadow-lg p-6 space-y-5`}
      >
        {blocks.map((block) => (
          <div key={block.title}>
            <h3 className={`font-bold text-lg mb-2 ${themeColors.text}`}>
              {block.title}
            </h3>
            <p className={`${themeColors.secondary} leading-relaxed`}>
              {block.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
