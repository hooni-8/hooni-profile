const sourceProjects = [
        {
            id: 7,
            current: true,
            period: '2025.11 — 현재',
            detailPeriod: '2025.11 — 현재 · 2027.02 종료 예정',
            summary: '차세대 시스템의 안정적인 운영과 사용자 요청에 따른 업무 기능 개선',
            title: "건설근로자공제회 차세대 시스템 운영·유지보수",
            tags: ["Java", "Spring", "MyBatis", "Tibero", "Vue.js", "iDesigner", "JavaScript"],
            description: "건설근로자공제회 차세대 시스템의 구축 완료 이후 운영·유지보수와 기능 개선을 담당하고 있습니다.",
            duration: "2025.11 ~ 현재 (2027.02 종료 예정)",
            teamSize: "19",
            role: "Full Stack",
            tasks: [
                "Vue 기반 사용자 화면과 Java·Spring 기반 업무 기능의 오류 분석 및 개선",
                "MyBatis와 Tibero 기반 데이터 조회·처리 로직 점검 및 운영 이슈 대응",
                "기존 업무 흐름을 분석하고 사용자 요청사항을 반영하여 시스템 사용성과 안정성 향상",
            ],
        },
        {
            id: 6,
            summary: '인문360·인문네트워크 서비스 운영 및 오류·설계 구조 개선',
            title: "한국문화예술위원회 유지보수",
            tags: ["Java", "Spring", "MyBatis", "MariaDB", "JSP", "jQuery", "JavaScript"],
            description: "JSP, Thymeleaf, jQuery 기반의 웹 화면을 유지보수하고, Spring, eGovFrame, MyBatis를 이용하여 운영 및 유지보수를 진행하였습니다.",
            duration: "2025.07 ~ 2025.08",
            teamSize: "1",
            role: "Full Stack",
            tasks: ["인문360, 인문네트워크 운영 및 유지보수 담당", "오류사항 분석 및 수정으로 서비스 안정성 향상", "기존 잘못된 설계 구조를 개선하여 성능 및 유지보수성 향상"],
        },
        {
            id: 5,
            hasServices: true,
            summary: 'OpenAI API 기반 AI 서비스 3종의 기능 구현과 배포',
            title: "자사 AI 연동 서비스",
            tags: ["Java", "Spring Boot", "React", "MyBatis", "PostgreSQL", "OpenAI API"],
            description: "ChatGPT API를 활용하여 AI MindMap, 업무 지원 서비스, TestCase Generator 등 AI 기반 기능을 구현하였고, 대한민국 소프트웨어 대전 2024 전시 부스 운영 및 시연 참여 하였습니다.",
            duration: "2024.04 ~ 2025.04",
            teamSize: "5",
            role: "Full Stack",
            tasks: ["대한민국 소프트웨어 대전 2024 참가 (2024.12.03 ~ 2024.12.05)", "AI 기반 서비스 3종 개발 및 배포"],
            participation: [
                { title: '대한민국 소프트웨어 대전 2024', description: '2024.12.03 — 2024.12.05 · 전시 부스 운영 및 서비스 시연 참여' }
            ],
            subProjects: [
                {
                    name: "COMES MINDMAP",
                    tasks: ["주제 기반 마인드맵을 자동으로 생성하는 AI 서비스 구현", "사용자 입력에 따라 OpenAI API를 활용한 마인드맵 트리 구조 자동 생성 로직 구현", "마인드맵 노드 드래그 및 편집 기능 지원"]
                },
                {
                    name: "COMES TCHUB (TestCase Generator)",
                    tasks: ["임베딩된 학습 데이터를 Vector DB에 저장 및 검색하여, AI를 통한 테스트케이스 자동 생성 기능 개발", "생성된 테스트케이스 저장 및 관리 기능 개발"]
                },
                {
                    name: "COMES SUPPORT",
                    tasks: ["AI 챗봇 및 2차 번역 기능을 통합한 업무지원 서비스 구현"]
                }
            ]
        },
        {
            id: 4,
            role: '배포 환경 설계·구축',
            summary: '개발·운영 환경 분리와 Kubernetes 기반 자동 배포 환경 구축',
            title: "사내 운영/개발 서버 & CI/CD 구축",
            tags: ["CentOS", "Kubernetes", "GitLab", "Jenkins", "Nexus", "ArgoCD"],
            description: "CentOS 및 Kubernetes 기반의 환경에서 GitLab, Jenkins, Nexus, ArgoCD를 활용한 CI/CD 파이프라인을 설계 및 구축하여 개발 및 운영 환경의 자동화를 달성하였습니다.",
            duration: "2024.02 ~ 2024.03",
            teamSize: "4",
            tasks: ["GitLab, Jenkins, Nexus, ArgoCD를 활용한 CI/CD 파이프라인 설계 및 구축", "개발 및 운영 환경을 분리하여 자동화된 배포 시스템 구성", "GitLab Webhook 연동 및 Jenkins Pipeline Script 작성", "Nexus를 이용한 아티팩트 저장소 설정 및 버전 관리 적용", "ArgoCD를 통한 Kubernetes 기반 자동 배포 환경 구현"],
        },
        {
            id: 3,
            summary: '정산·지급 프로세스 고도화와 스케줄러 안정성 개선',
            title: "마켓컬리 1P/3P 정산 결제 시스템 운영 및 유지보수",
            tags: ["Java", "Spring Boot", "MyBatis", "JPA", "MySQL"],
            description: "마켓컬리 1P/3P 정산 시스템의 유지보수 및 고도화 작업을 수행하였으며, 파트너사 금액 지급 지시 시스템 개선 및 스케줄러 리팩토링을 통해 정산 처리 안정성을 높였습니다.",
            duration: "2023.09 ~ 2024.02",
            teamSize: "8",
            role: "Full Stack",
            tasks: ["마켓컬리 정산 시스템의 운영 및 유지보수 담당", "파트너사 대상 지급 지시 프로세스를 고도화하여 지급 정확도 및 효율성 향상", "정산 스케줄러 시스템의 성능 개선 및 장애 대응 로직 강화", "대규모 데이터 처리 로직 리팩토링 및 로그 추적 기능 개선을 통해 운영 편의성 증대"],
        },
        {
            id: 2,
            summary: '리조트 운영을 위한 Back-Office 신규 개발 및 기능 고도화',
            title: "블랙스톤 벨포레 SER App 구축",
            tags: ["Java", "Spring", "iBatis", "Oracle", "JSP", "JavaScript", "jQuery"],
            description: "리조트 운영을 위한 Back-Office 시스템을 신규 개발하고, 기존 기능을 고도화하였습니다.",
            duration: "2022.08 ~ 2023.03",
            teamSize: "5",
            role: "Full Stack",
            tasks: ["Back-Office 신규 개발 및 기능 고도화", "웹 화면 개발 및 유지보수", "사용자 요청에 맞춘 신규 기능 개발 및 성능 향상"],
        },
        {
            id: 1,
            summary: '공공 교육 플랫폼의 사용자 화면과 Back-Office 개발',
            title: "시흥시 온라인 평생학습 플랫폼 구축",
            tags: ["Java", "Spring", "iBatis", "MySQL", "JSP", "JavaScript", "jQuery"],
            description: "시흥교육캠퍼스 쏙(SSOC) 플랫폼을 개발하였으며, 기존 경기도 평생학습포털(GSEEK) 소스를 활용하여 신규 기능을 추가하고 사용자 맞춤형 Back-Office 기능을 고도화하였습니다.",
            duration: "2022.01 ~ 2022.08",
            teamSize: "3",
            role: "Full Stack",
            tasks: ["시흥교육캠퍼스 쏙(SSOC) 플랫폼 개발", "기존 경기도 평생학습포털(GSEEK) 소스 코드 활용하여 신규 기능 개발 및 고도화", "사용자 화면 및 Back-Office 개발"],
        }
    ];

export const projects = sourceProjects.map(project => ({
  ...project,
  period: project.period || project.duration.replace(' ~ ', ' — '),
  detailPeriod: project.detailPeriod || project.duration.replace(' ~ ', ' — '),
}));

export const careers = [
  { company: '프리랜서', period: '2025.11 — 현재', summary: '건설근로자공제회 차세대 시스템 운영·유지보수 및 기능 개선' },
  { company: '데이터쿡', period: '2025.06 — 2025.08', summary: '인문360·인문네트워크 서비스 운영 및 오류 개선' },
  { company: '컴즈 주식회사', period: '2023.09 — 2025.06', summary: 'AI 서비스 개발·정산 시스템 개선·CI/CD 환경 구축' },
  { company: '크림솔루션', period: '2021.12 — 2023.08', summary: '공공 교육 플랫폼과 리조트 Back-Office 개발' },
];

export const capabilities = [
  { title: 'Backend', skills: ['Java', 'Spring / Spring Boot', 'MyBatis / JPA'] },
  { title: 'Frontend', skills: ['Vue / React', 'JavaScript', 'JSP / jQuery'] },
  { title: 'Database', skills: ['MySQL / PostgreSQL', 'Oracle / MariaDB', 'Tibero'] },
  { title: 'Platform & AI', skills: ['Kubernetes', 'GitLab / Jenkins / Nexus / ArgoCD', 'OpenAI API'] },
];

export const aiServices = [
  { name: 'COMES MINDMAP', title: '주제 기반 마인드맵 자동 생성', description: 'OpenAI API 기반으로 주제별 마인드맵 트리를 자동 생성하고, 노드 드래그·편집 기능을 구현했습니다.' },
  { name: 'COMES TCHUB', title: '테스트케이스 자동 생성', description: '임베딩 데이터를 Vector DB에 저장·검색해 테스트케이스를 자동 생성하고, 결과 저장·관리 기능을 개발했습니다.' },
  { name: 'COMES SUPPORT', title: '업무지원 서비스', description: 'AI 챗봇과 2차 번역 기능을 통합한 업무지원 서비스를 구현했습니다.' },
];

export const contact = {
  email: 'dltkdgns0726@naver.com',
  phone: '010-9483-0268',
  phoneHref: '+821094830268',
  github: 'https://github.com/hooni-8',
};

