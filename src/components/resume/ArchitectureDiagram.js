import React from "react";

// 여행 일정 생성 앱 배포 구조
export const ArchitectureDiagram = ({ isDarkMode, themeColors }) => {
  const box = `rounded-lg px-4 py-3 text-center text-sm font-medium shadow ${
    isDarkMode ? "bg-gray-700 text-white" : "bg-white text-gray-800"
  }`;
  const arrow = `text-xs ${themeColors.secondary} flex flex-col items-center justify-center`;

  const Arrow = ({ label, horizontal }) => (
    <div className={`${arrow} ${horizontal ? "lg:flex-row lg:gap-1" : ""} py-1`}>
      <span className="lg:hidden">↓</span>
      {horizontal && <span className="hidden lg:inline">→</span>}
      {label && <span className="opacity-75">{label}</span>}
    </div>
  );

  return (
    <div
      className={`${
        isDarkMode ? "bg-gray-800" : "bg-white"
      } rounded-lg shadow-xl p-8 mb-8`}
    >
      <h2 className={`text-2xl font-bold mb-6 ${themeColors.text}`}>
        시스템 구조
      </h2>

      <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-2">
        {/* 앱 */}
        <div className={`${box} lg:w-40`}>
          📱 모바일 앱
          <p className="text-xs opacity-75 mt-1">React Native (Expo)</p>
        </div>

        <Arrow label="HTTPS" horizontal />

        {/* EC2 */}
        <div
          className={`flex-1 rounded-xl border-2 border-dashed p-4 ${
            isDarkMode ? "border-orange-400" : "border-orange-500"
          }`}
        >
          <p className="text-xs font-bold text-orange-500 mb-3">
            AWS EC2 · Docker Compose
          </p>
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-2">
            <div className={`${box} flex-1`}>
              🔒 Caddy
              <p className="text-xs opacity-75 mt-1">HTTPS 인증서 자동 발급</p>
            </div>
            <Arrow horizontal />
            <div className={`${box} flex-1 ring-2 ring-blue-500`}>
              ☕ Spring Boot
              <p className="text-xs opacity-75 mt-1">
                Java 21 · JWT · 요청 제한
              </p>
            </div>
            <Arrow horizontal />
            <div className={`${box} flex-1`}>
              🗄️ MySQL 8.4
              <p className="text-xs opacity-75 mt-1">회원, 여행 저장</p>
            </div>
          </div>
        </div>

        <Arrow label="API 호출" horizontal />

        {/* 외부 API */}
        <div className="flex flex-col gap-2 lg:w-44">
          <div className={box}>🗺️ Google Places API</div>
          <div className={box}>🧭 Google Routes API</div>
          <div className={box}>🔑 Google · Kakao 로그인</div>
        </div>
      </div>
    </div>
  );
};
