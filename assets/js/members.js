/* 이 파일은 자동 생성됩니다 — 직접 고치지 마세요.
   구성원 정보는 DBSIS_연구실소개\연구실구성원\ 폴더의 docx 파일을 수정한 뒤
   '홈페이지_갱신.bat'을 실행하면 반영됩니다. (사용법: 그 폴더의 README 참고) */

const ROLES = [
  { id: "pi", ko: "지도교수", en: "Principal Investigator" },
  { id: "phd", ko: "박사과정", en: "Ph.D. Students" },
  { id: "ms", ko: "석사과정", en: "M.S. Students" },
  { id: "int", ko: "학석사연계과정", en: "Integrated B.S.–M.S. Students" },
  { id: "ug", ko: "학부연구생", en: "Undergraduate Researchers" },
  { id: "staff", ko: "행정선생님", en: "Administrative Staff" },
  { id: "alumni", ko: "졸업생", en: "Alumni" },
];

const MEMBERS = [
  { role: "pi", ko: "진승섭", en: "Seung-Seop Jin", topic_ko: "Principal Investigator", topic_en: "Principal Investigator", email: "seungsab@sejong.ac.kr", photo: "assets/img/profile.jpg" },
  { role: "phd", ko: "히에우", en: "Dao Chi Hieu", topic_ko: "건설환경 분야 패널 데이터 혼합효과 모델링, 딥러닝", topic_en: "Mixed-effect modeling for Panel data in CEE, Deep learning", email: "hieudao@sju.ac.kr", photo: "m_930dac52.jpg" },
  { role: "ms", ko: "정재석", en: "Jaeseok Jung", topic_ko: "가우시안 프로세스를 활용한 구조물 건전성 모니터링(결측치 대치, 예측 불확실성), 모드해석 자동화 및 \n적응적 이상탐지(연속학습)", topic_en: "Structural health monitoring using Gaussian processes (missing data imputation and predictive uncertainty quantification), Automated modal analysis and adaptive anomaly detection (continual learning)", email: "jjk3363@naver.com", photo: "m_9899da59.jpg" },
  { role: "int", ko: "김재헌", en: "Jaeheon Kim", topic_ko: "Agentic AI 기반 구조 해석 에이전트, 이종데이터 융합 기법(접촉 + 비접촉)", topic_en: "Agentic AI-based Structural Analysis Agent, Heterogeneous Data Fusion (Contact + Non-Contact)", email: "Kcjhj1@naver.com", photo: "m_c7087376.jpg" },
  { role: "ug", ko: "문지혁", en: "Jihyeok Moon", topic_ko: "유한요소 모델 업데이팅, 근사대리모델링 및 메타학습", topic_en: "Finite Element Model Updating, Surrogate Modeling and Meta-Learning", email: "albert0430@naver.com", photo: "m_91184350.jpg" },
  { role: "staff", ko: "문혜정" },
];
