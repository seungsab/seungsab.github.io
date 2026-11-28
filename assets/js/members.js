/* =====================================================================
   DBSIS Lab 구성원 관리 파일  ←  구성원이 바뀔 때 "이 파일만" 고치면 됩니다.
   ---------------------------------------------------------------------
   [구성원 추가]  아래 MEMBERS 목록에서 한 줄을 복사해 붙여넣고 값만 바꾸세요.
   [구성원 삭제]  그 줄을 지우세요.
   [졸업/퇴임]    role 을 "alumni"(졸업생)로 바꾸거나, active: false 를 쓰면 화면에서 숨겨집니다.
   [진급/전환]    role 만 바꾸면 해당 그룹으로 옮겨집니다. (예: "ms" → "phd")

   항목 설명 (ko 만 필수)
     role     : 그룹. 아래 ROLES 의 id 중 하나
     ko       : 한글 이름
     en       : 영문 이름 (없으면 한글 이름을 그대로 표시)
     topic_ko : 연구 주제/관심 분야 한글 (선택)
     topic_en : 연구 주제 영문 (선택)
     email    : 이메일 (선택)
     link     : 개인 페이지 주소 (선택)
     photo    : 사진 파일명 (선택). assets/img/members/ 폴더에 사진을 넣고 파일명만 적기.
                사진이 없으면 이름 첫 글자 원형 아이콘이 나옵니다.
     active   : false 로 두면 숨김 (선택)

   주의: 각 줄은 { ... }, 로 끝나야 하고(마지막 쉼표 포함), 따옴표 " 는 짝을 맞춰야 합니다.
         화면이 비어 보이면 따옴표·쉼표 빠진 곳이 없는지 확인하세요.
   ===================================================================== */

// 그룹(표시 순서대로). 필요하면 줄을 추가/삭제하세요.
const ROLES = [
  { id: "pi",    ko: "지도교수",         en: "Principal Investigator" },
  { id: "phd",   ko: "박사과정",         en: "Ph.D. Students" },
  { id: "ms",    ko: "석사과정",         en: "M.S. Students" },
  { id: "int",   ko: "학석사연계과정",   en: "Integrated B.S.–M.S. Students" },
  { id: "ug",    ko: "학부연구생",       en: "Undergraduate Researchers" },
  { id: "staff", ko: "행정선생님",       en: "Administrative Staff" },
  { id: "alumni",ko: "졸업생",           en: "Alumni" },
];

const MEMBERS = [
  // ── 지도교수 ──
  { role: "pi", ko: "진승섭", en: "Seung-Seop Jin", topic_ko: "Assistant Professor", topic_en: "Assistant Professor", email: "seungsab@sejong.ac.kr", photo: "assets/img/profile.jpg" },

  // ── 박사과정 ──
  { role: "phd", ko: "Hieu", en: "Hieu" },

  // ── 석사과정 ──
  { role: "ms", ko: "정재석" },
  { role: "ms", ko: "문지혁" },

  // ── 학석사연계과정 ──
  { role: "int", ko: "김재헌" },

  // ── 학부연구생 ──
  // { role: "ug", ko: "홍길동", en: "Gildong Hong", topic_ko: "연구 주제", topic_en: "Research topic" },

  // ── 행정선생님 ──
  { role: "staff", ko: "문혜정" },

  // ── 졸업생 ──
  // { role: "alumni", ko: "홍길동", en: "Gildong Hong", topic_ko: "현 소속: ○○" },
];
