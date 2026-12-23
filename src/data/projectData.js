export const projectData = {
  travel: {
    title: "여행 일정 생성 앱 - SW 융합 프로젝트",
    period: "2026.09 - 2026.12",
    type: "개인 프로젝트",
    tech: "Spring Boot + React Native",
    description:
      "가고 싶은 장소를 고르면 여행 일수에 맞게 장소를 나누고, 하루 동선을 최적화하고, 영업시간까지 확인해 일정을 만들어 주는 모바일 앱입니다. 기획부터 개발, AWS 배포까지 혼자 진행했습니다.",
    role: [
      "서비스 기획, MVP 범위 설정, 주차별 일정과 전환 기준 수립",
      "Spring Boot API 서버 설계 및 구현 (장소, 일정, 동선, 여행 저장, 인증)",
      "React Native(Expo) 앱 개발, 지도 마커와 경로선 표시",
      "AWS EC2에 Docker Compose와 Caddy로 배포 (HTTPS, 요청 제한 적용)",
    ],
    techStack: [
      "Java 21",
      "Spring Boot",
      "MySQL",
      "React Native (Expo)",
      "TypeScript",
      "Google Routes API",
      "Google Places API",
      "AWS EC2",
      "Docker",
    ],
    features: [
      "직접 구현한 K-means로 가까운 장소끼리 묶어 일차별 배정",
      "Google Routes API로 하루 방문 순서와 이동 시간 최적화",
      "자동차, 도보, 직선거리 순의 경로 대체 전략",
      "도착 예정 시각과 영업시간을 비교한 일정 검증",
      "이메일, Google, Kakao 로그인 (JWT)",
      "사용자가 순서를 바꾸면 다시 계산하고 검증",
    ],
    achievements: [
      "경로 조회가 실패하는 지역에서도 대체 전략으로 일정 생성이 멈추지 않도록 개선",
      "외부 라이브러리 없이 하루당 장소 수 상한과 하한을 지키는 K-means 구현",
      "Python 서버 대신 Java로 직접 구현하기로 결정해 서버를 하나로 단순화",
      "직접 서버를 배포하고 운영하며 HTTPS, 요청 제한 등 보안 설정 경험",
    ],
    github: "https://github.com/su0907/travel-planner",
    architecture: true,
  },
  convenience: {
    title: "편의점 근태 및 인수인계 관리 시스템",
    period: "2026.04 - 2026.06",
    type: "개인 프로젝트",
    tech: "Spring Boot + React + React Native",
    description:
      "편의점 점장과 아르바이트생을 위한 출퇴근, 근무 스케줄, 급여, 인수인계 관리 서비스입니다. 점장은 웹으로, 직원은 모바일 앱으로 사용하며 서버, 웹, 앱을 모두 혼자 개발했습니다.",
    role: [
      "Spring Boot API 서버 개발 (도메인별 계층 구조)",
      "React 점장용 관리 웹, React Native 직원용 앱 개발",
      "JWT 인증과 점장/직원 권한 구분",
      "요구사항 정리와 기획 보고서 작성",
    ],
    techStack: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "JPA",
      "MySQL",
      "React",
      "React Native (Expo)",
      "Ollama (로컬 LLM)",
      "Telegram Bot API",
    ],
    features: [
      "매장 반경 500m 안에서만 가능한 위치 기반 출퇴근",
      "스케줄과 비교한 지각 자동 감지 및 텔레그램 알림",
      "로컬 LLM이 인수인계 내용을 분석해 이상 상황 알림",
      "출퇴근 기록 기반 급여와 주휴수당 계산",
      "FullCalendar 근무 스케줄 관리",
      "공지사항 관리",
    ],
    achievements: [
      "Haversine 공식으로 매장과의 거리를 계산해 출퇴근 위치 검증",
      "AI 분석 결과에 따라 이상이 있을 때만 알림을 보내도록 설계",
      "하나의 API 서버를 웹과 모바일 앱이 함께 사용하도록 구성",
      "BCrypt 비밀번호 암호화와 JWT 필터로 인증 구현",
    ],
    github: "https://github.com/su0907/convenience-store",
  },
  wafer: {
    title: "반도체 웨이퍼 이상탐지",
    period: "2026.06",
    type: "개인 프로젝트",
    tech: "PyTorch + AWS GPU",
    description:
      "WM-811K 웨이퍼 맵 데이터셋으로 AutoEncoder와 PatchCore 두 이상탐지 모델을 4가지 전처리 방식에 걸쳐 비교한 컴퓨터비전 프로젝트입니다.",
    role: [
      "모델 2종 x 전처리 4종 비교 실험 설계",
      "AWS EC2 GPU(NVIDIA T4) 학습 환경 구축",
      "결과 분석, 시각화, 보고서 작성",
    ],
    techStack: ["Python", "PyTorch", "OpenCV", "AWS EC2 (T4 GPU)", "Jupyter"],
    features: [
      "AutoEncoder 재구성 오차 기반 이상탐지",
      "PatchCore 특징 메모리 기반 이상탐지",
      "CLAHE 등 전처리 방식별 성능 비교",
      "학습 곡선과 결과 시각화",
    ],
    achievements: [
      "PatchCore + CLAHE 조합으로 AUROC 0.9567 달성",
      "전처리 방식이 이상탐지 성능에 미치는 영향 비교 분석",
    ],
    github: "https://github.com/su0907/wafer-anomaly-detection",
  },
  talkdok: {
    title: "TalkDok - 독서 챌린지 앱",
    period: "2025.03 - 2025.06",
    type: "팀 프로젝트",
    tech: "Flutter + Firebase",
    description:
      "Flutter + Firebase 기반의 독서 챌린지 애플리케이션에서 개인 서재 관리 시스템을 전담하여 개발했습니다.",
    role: [
      "개인 서재 관리 시스템 설계 및 구현",
      "독서 진행률 실시간 추적 시스템 개발",
      "Firebase Firestore를 활용한 데이터 관리",
      "장르별 독서 패턴 분석 기능 구현",
    ],
    techStack: [
      "Flutter (Dart)",
      "Firebase (Firestore, Auth, Storage)",
      "Android Studio",
      "VS Code",
      "Git",
    ],
    features: [
      "읽은 책/읽는 중/읽고 싶은 책 분류 시스템",
      "독서 진행률 실시간 추적",
      "장르별 독서 패턴 분석",
      "독서 감상 및 메모 작성 기능",
    ],
    achievements: [
      "실시간 데이터베이스 연동 및 쿼리 최적화 구현",
      "Firebase 보안 규칙 설정 및 사용자 인증 시스템 구축",
      "팀 협업을 통한 Git 플로우 경험 (브랜치 전략, PR 리뷰)",
      "NoSQL 데이터베이스 설계 및 최적화 경험",
    ],
    github: "https://github.com/su0907/talkdok-book-challenge",
  },
  bcoach: {
    title: "B+코치 - AI 대화형 문제풀이 앱",
    period: "2025.09 - 2025.11",
    type: "팀 프로젝트",
    tech: "Spring Boot + Swift",
    description:
      "AI와의 자연스러운 대화를 통해 개인 맞춤형 문제를 자동으로 생성하는 차세대 학습 플랫폼입니다.",
    role: [
      "Spring Boot 기반 RESTful API 설계 및 구현",
      "AI 모델과의 통신 인터페이스 개발",
      "사용자 학습 데이터 분석 알고리즘 구현",
      "iOS 앱과 백엔드 API 연동",
    ],
    techStack: [
      "Swift (iOS)",
      "Spring Boot (Java)",
      "MySQL",
      "AI API",
      "Xcode",
      "IntelliJ IDEA",
      "Git",
    ],
    features: [
      "AI 대화 시스템을 통한 학습 키워드 추출",
      "사용자 학습 수준 자동 분석 알고리즘",
      "키워드 기반 맞춤형 문제 자동 생성",
      "개인별 난이도 조정 시스템",
    ],
    achievements: [
      "2025 컴퓨터정보공학과 해커톤 대회 우수상 수상",
      "iOS 앱과 Spring Boot API 간 실시간 통신 구현",
      "RESTful API 설계 및 엔드포인트 최적화",
      "MySQL 데이터베이스 스키마 설계 및 쿼리 최적화",
    ],
  },
  aladin: {
    title: "알라딘 베스트셀러 데이터 분석",
    period: "2025.09 - 2025.11",
    type: "개인 프로젝트",
    tech: "Python + BeautifulSoup + Pandas",
    description:
      "2020~2025년 알라딘 베스트셀러 3,517개 데이터를 크롤링 및 분석하여 한강 노벨문학상 효과와 독서 트렌드 변화를 규명한 데이터 분석 프로젝트입니다.",
    role: [
      "71개월 베스트셀러 데이터 크롤링 (3,539개 → 3,517개)",
      "병렬 처리 구현으로 1,958개 상세 페이지 효율적 수집",
      "2022년 가격 하락 원인 3단계 검증 (장르 분해 분석)",
      "15개 시각화 제작 및 인사이트 도출",
    ],
    techStack: [
      "Python",
      "BeautifulSoup4",
      "Pandas",
      "Matplotlib",
      "Seaborn",
      "Plotly",
      "Google Colab",
    ],
    features: [
      "월간 베스트셀러 TOP 50 자동 크롤링 (71개월)",
      "도서 상세 정보 병렬 크롤링 (ThreadPoolExecutor)",
      "장르별·연도별·월별 트렌드 분석",
      "외부 이벤트(노벨상, 영화) 영향 정량 분석",
    ],
    achievements: [
      "한강 노벨상 효과: 베스트셀러 진입 8.6배, 시장 점유율 14.4배 증가 규명",
      "2022년 가격 하락 원인: 일반 도서 변화(-13.8%) + 장르 구성 변화(+2.7%p) 실증",
      "슬램덩크 영화 효과: 만화 시장 32% 정점 달성 및 53회 진입 확인",
      "5년간 장르 트렌드: 인문학 3배 성장(8%→23%), 경제경영 급감(20%→8%) 파악",
    ],
    github: "https://github.com/su0907/aladin-reading-trend-project",
  },
};

// 문제 해결 기록 (문제 → 원인 → 해결 → 결과)
export const troubleshootingData = [
  {
    id: "route-fallback",
    projectId: "travel",
    project: "여행 일정 생성 앱",
    title: "경로 조회 실패로 일정 생성이 멈추는 문제",
    problem:
      "일부 지역에서 Google Routes API가 자동차 경로를 돌려주지 않아, 일정 생성 전체가 실패했습니다.",
    cause:
      "지역과 구간에 따라 Routes API가 지원하지 않는 이동 수단이 있는데, 자동차 경로 하나에만 의존하고 있었습니다.",
    solution:
      "자동차 → 도보 → 직선거리 추정 순으로 대체하도록 바꿨습니다. 직선거리에는 실제 도로 거리 보정 배수를 곱하고, 응답에 어떤 방식으로 구한 경로인지 함께 담아 앱에서 구분할 수 있게 했습니다. 인증이나 쿼터 오류(401/403/429)는 대체해도 해결되지 않으므로 바로 오류로 돌려주도록 나눴습니다.",
    result:
      "어느 지역에서도 일정 생성이 멈추지 않게 되었고, 실패 원인에 따라 대체할지 말지를 구분하게 되었습니다.",
  },
  {
    id: "kmeans-balance",
    projectId: "travel",
    project: "여행 일정 생성 앱",
    title: "일차별 장소 수를 맞추다 동선이 꼬이는 문제",
    problem:
      "하루에 가는 장소 수를 똑같이 맞추도록 했더니, 멀리 떨어진 장소가 다른 날 묶음에 섞여 들어갔습니다.",
    cause:
      "'정확히 같은 크기'라는 조건이 '가까운 곳끼리 묶기'보다 우선되고 있었습니다.",
    solution:
      "하루 장소 수를 [최소, 최대] 범위 안에서만 지키도록 K-means를 직접 고쳤습니다(예: 12곳을 5 / 5 / 2로 허용). k-means++로 시작점을 고르고, 여러 번 다시 시작해 거리 제곱합이 가장 작은 결과를 쓰도록 외부 라이브러리 없이 Java로 구현했습니다.",
    result:
      "가까운 장소끼리 같은 날로 묶이면서도, 하루에 장소가 과하게 몰리지 않게 되었습니다.",
  },
  {
    id: "rate-limit",
    projectId: "travel",
    project: "여행 일정 생성 앱",
    title: "배포 후 외부 API 비용이 늘어날 위험",
    problem:
      "서버를 공개 배포하면 누구나 API를 호출할 수 있어, 유료인 Google API 호출이 몰리면 정해 둔 월 예산을 넘을 수 있었습니다.",
    cause:
      "요청 횟수를 제한하는 장치가 없어, 한 사용자의 반복 호출이 그대로 외부 API 비용으로 이어지는 구조였습니다.",
    solution:
      "1분 단위로 요청 수를 세는 인터셉터를 만들었습니다. 로그인한 사용자는 사용자 기준으로, 외부 API를 부르는 무거운 요청은 따로 세고, 로그인 전 요청은 IP 기준으로 제한해 한도를 넘으면 429로 응답합니다.",
    result:
      "과도한 호출이 비용으로 이어지지 않도록 막고, 서버를 안심하고 공개할 수 있게 되었습니다.",
  },
  {
    id: "ai-alert",
    projectId: "convenience",
    project: "편의점 근태 관리 시스템",
    title: "AI 분석 결과를 알림에 쓰기 어려운 문제",
    problem:
      "인수인계마다 알림을 보내면 점장이 정작 중요한 알림을 놓치게 되고, LLM 답변은 자유 형식이라 이상 여부를 코드로 판단하기 어려웠습니다.",
    cause:
      "LLM 응답 형식이 정해져 있지 않아, 결과를 조건문으로 처리할 기준이 없었습니다.",
    solution:
      "프롬프트에서 응답 형식을 '이상 감지: [문제 내용]' 또는 '정상' 두 가지로 고정하고, '이상 감지'가 들어 있을 때만 텔레그램 알림을 보내도록 했습니다.",
    result:
      "재고 부족, 시설 문제, 고객 불만처럼 조치가 필요한 경우에만 점장에게 알림이 가게 되었습니다.",
  },
];
