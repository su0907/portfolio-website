import React from "react";
import { troubleshootingData } from "../../data/projectData";

const steps = [
  { key: "problem", label: "문제", color: "bg-red-500" },
  { key: "cause", label: "원인", color: "bg-amber-500" },
  { key: "solution", label: "해결", color: "bg-blue-500" },
  { key: "result", label: "결과", color: "bg-green-500" },
];

// 문제 해결 카드 하나
export const TroubleshootingCard = ({
  item,
  isDarkMode,
  themeColors,
  onProjectSelect,
}) => (
  <article
    className={`${
      isDarkMode ? "bg-gray-800" : "bg-white"
    } rounded-lg shadow-lg p-6`}
  >
    <div className="flex flex-wrap items-center gap-2 mb-3">
      {onProjectSelect ? (
        <button
          onClick={() => onProjectSelect(item.projectId)}
          className={`text-xs px-2 py-1 rounded ${
            isDarkMode ? "bg-gray-700" : "bg-blue-50"
          } ${themeColors.accent} hover:underline`}
        >
          {item.project} →
        </button>
      ) : (
        <span
          className={`text-xs px-2 py-1 rounded ${
            isDarkMode ? "bg-gray-700" : "bg-blue-50"
          } ${themeColors.accent}`}
        >
          {item.project}
        </span>
      )}
    </div>
    <h3 className={`text-lg font-bold mb-4 ${themeColors.text}`}>
      {item.title}
    </h3>
    <dl className="space-y-3">
      {steps.map((step) => (
        <div key={step.key} className="flex gap-3">
          <dt className="flex-shrink-0">
            <span
              className={`inline-block w-11 text-center text-xs font-bold text-white rounded py-1 ${step.color}`}
            >
              {step.label}
            </span>
          </dt>
          <dd className={`text-sm leading-relaxed ${themeColors.secondary}`}>
            {item[step.key]}
          </dd>
        </div>
      ))}
    </dl>
  </article>
);

// 메인 페이지용 섹션
export const Troubleshooting = ({ isDarkMode, themeColors, onProjectSelect }) => (
  <section>
    <h2
      className={`text-2xl sm:text-3xl font-bold mb-2 ${themeColors.text} flex flex-wrap items-center gap-x-3`}
    >
      Troubleshooting
      <span className="text-base sm:text-lg font-normal text-gray-500">
        - 문제 해결 기록
      </span>
    </h2>
    <p className={`text-sm mb-6 ${themeColors.secondary}`}>
      프로젝트를 하며 부딪힌 문제를 어떻게 정의하고 해결했는지 정리했습니다.
    </p>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {troubleshootingData.map((item) => (
        <TroubleshootingCard
          key={item.id}
          item={item}
          isDarkMode={isDarkMode}
          themeColors={themeColors}
          onProjectSelect={onProjectSelect}
        />
      ))}
    </div>
  </section>
);
