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
  { role: "phd", ko: "히에우", en: "Dao Chi Hieu", topic_ko: "Structural health monitoring, Deep learning, Data processing.", topic_en: "Structural health monitoring, Deep learning, Data processing.", email: "hieudao@sju.ac.kr", photo: "m_930dac52.jpg" },
  { role: "ms", ko: "정재석", en: "Jaeseok Jung", topic_ko: "구조물 건전성 모니터링,\n결측 데이터 대치,\n이상 탐지", topic_en: "Structural health monitoring, \nMissing data imputation,\nAnomaly detection", email: "jjk3363@naver.com", photo: "m_9899da59.jpg" },
  { role: "int", ko: "김재헌", en: "Jaeheon Kim", topic_ko: "구조 해석 에이전트", topic_en: "Structural Analysis Agent", email: "Kcjhj1@naver.com", photo: "m_c7087376.jpg" },
  { role: "ug", ko: "문지혁", en: "Jihyeok Moon", topic_ko: "구조 건전성 모니터링, 대리모델", topic_en: "Structural health monitoring, Surrogate model", email: "albert0430@naver.com", photo: "m_91184350.jpg" },
  { role: "staff", ko: "문혜정" },
];
