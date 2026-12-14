/* ──────────────────────────────────────────────────────────────
   새소망교회 — 관리자 '모든 메뉴 수정' 항목 정의
   page        : 이 메뉴의 HTML 파일
   fields[].key: site_contents.key (= 페이지의 data-cms 값)
   fields[].def: DB에 저장된 값이 없을 때 사이트에 보이는 기본 글
   ────────────────────────────────────────────────────────────── */
window.SAESOMANG_CMS = {
 "groups": [
  {
   "id": "index",
   "label": "홈",
   "page": "index.html",
   "note": "",
   "fields": [
    {
     "key": "index.title",
     "label": "첫 화면 제목",
     "type": "textarea",
     "section": "기본 안내",
     "def": "작은 천국을 이루는\n새소망교회"
    },
    {
     "key": "index.intro",
     "label": "첫 화면 문구",
     "type": "textarea",
     "section": "기본 안내",
     "def": "인생의 방황은 예수님을 만나면 끝나고,\n신앙의 방황은 새소망교회를 통해 끝이 납니다."
    },
    {
     "key": "index.verse",
     "label": "오늘의 말씀",
     "type": "textarea",
     "section": "기본 안내",
     "def": "“내가 곧 길이요 진리요 생명이니\n나로 말미암지 않고는 아버지께로 올 자가 없느니라”"
    },
    {
     "key": "index.citation",
     "label": "성경 장절",
     "type": "text",
     "section": "기본 안내",
     "def": "예수님의 말씀 · 요한복음 14장 6절"
    },
    {
     "key": "index.about",
     "label": "교회소개 제목",
     "type": "text",
     "section": "기본 안내",
     "def": "한 사람을 귀하게 여기는 교회"
    },
    {
     "key": "index.description",
     "label": "교회소개 문구",
     "type": "textarea",
     "section": "기본 안내",
     "def": "새소망교회는 인천 미추홀구 용현동에서\n말씀과 기도로 함께 서는 공동체입니다."
    },
    {
     "key": "index.mission1",
     "label": "교회 표어 1",
     "type": "text",
     "section": "기본 안내",
     "def": "복음을 전파하는 교회"
    },
    {
     "key": "index.mission2",
     "label": "교회 표어 2",
     "type": "text",
     "section": "기본 안내",
     "def": "선교사를 파송하는 교회"
    },
    {
     "key": "index.mission3",
     "label": "교회 표어 3",
     "type": "text",
     "section": "기본 안내",
     "def": "헌신하는 교회"
    }
   ]
  },
  {
   "id": "about",
   "label": "교회소개",
   "page": "about.html",
   "note": "교회소개 페이지입니다.",
   "fields": [
    {
     "key": "about.title",
     "label": "페이지 제목",
     "type": "text",
     "def": "교회소개",
     "section": "기본 안내"
    },
    {
     "key": "about.intro.title",
     "label": "소개 제목",
     "type": "text",
     "def": "한 사람을 귀하게 여기는 교회",
     "section": "기본 안내"
    },
    {
     "key": "about.intro.lede",
     "label": "소개 문구",
     "type": "textarea",
     "def": "작은 천국을 이루는 새소망교회입니다.",
     "section": "기본 안내"
    },
    {
     "key": "about.pastor.photo",
     "label": "담임목사 사진 (선택)",
     "type": "photo",
     "def": "",
     "section": "담임목사 프로필"
    },
    {
     "key": "about.pastor.caption",
     "label": "이름 표시",
     "type": "text",
     "def": "윤재식 목사",
     "section": "담임목사 프로필"
    },
    {
     "key": "about.pastor.denom",
     "label": "소속 표시",
     "type": "text",
     "def": "대한예수교장로회(합동) · 용천노회",
     "section": "담임목사 프로필"
    },
    {
     "key": "about.greeting.lede",
     "label": "인사말 첫 문단",
     "type": "textarea",
     "def": "우리 교회는 ‘작은 천국을 이루는 교회’를 표어로 하여 ‘지역사회에 복음을 전파하는 교회 · 해외에 선교사를 파송하는 교회 · 하나님께 헌신하는 교회’를 이루기 위하여 온 교회 성도들이 최선을 다하여 섬기고 있습니다.",
     "section": "인사말"
    },
    {
     "key": "about.greeting.body",
     "label": "인사말 둘째 문단",
     "type": "textarea",
     "def": "우리 새소망교회는 대한예수교장로회(합동)에 속한 교회로, 서울 사랑의교회·충현교회·부산 세계로교회 등과 같은 교단에 속한 믿을 만한 교회입니다.",
     "section": "인사말"
    },
    {
     "key": "about.denom.1",
     "label": "교단 표시 1 (선택)",
     "type": "text",
     "def": "",
     "section": "인사말"
    },
    {
     "key": "about.denom.2",
     "label": "교단 표시 2 (선택)",
     "type": "text",
     "def": "",
     "section": "인사말"
    },
    {
     "key": "about.sign.elder",
     "label": "서명 · 원로목사",
     "type": "text",
     "def": "원로목사 배재철",
     "section": "인사말"
    },
    {
     "key": "about.sign.pastor",
     "label": "서명 · 담임목사",
     "type": "text",
     "def": "담임목사 윤재식",
     "section": "인사말"
    },
    {
     "key": "about.pillar1.title",
     "label": "세 기둥 1 · 제목",
     "type": "text",
     "def": "말씀",
     "section": "세 기둥"
    },
    {
     "key": "about.pillar1.text",
     "label": "세 기둥 1 · 설명",
     "type": "textarea",
     "def": "성경을 중심으로 매주 말씀을 듣고, 일상에서 어떻게 실천할지 함께 고민합니다.",
     "section": "세 기둥"
    },
    {
     "key": "about.pillar2.title",
     "label": "세 기둥 2 · 제목",
     "type": "text",
     "def": "예배",
     "section": "세 기둥"
    },
    {
     "key": "about.pillar2.text",
     "label": "세 기둥 2 · 설명",
     "type": "textarea",
     "def": "주일예배와 수요저녁예배, 금요철야기도회, 새벽기도회로 함께 모입니다.",
     "section": "세 기둥"
    },
    {
     "key": "about.pillar3.title",
     "label": "세 기둥 3 · 제목",
     "type": "text",
     "def": "공동체",
     "section": "세 기둥"
    },
    {
     "key": "about.pillar3.text",
     "label": "세 기둥 3 · 설명",
     "type": "textarea",
     "def": "한 사람 한 사람의 사연에 귀 기울이고 서로의 짐을 나누며 돌봅니다.",
     "section": "세 기둥"
    }
   ]
  },
  {
   "id": "worship",
   "label": "예배 시간",
   "page": "worship.html",
   "note": "예배안내 > 예배 시간 페이지입니다. 예배 카드와 부서별 모임 표를 고칩니다.",
   "fields": [
    {
     "key": "worship.title",
     "label": "페이지 제목",
     "type": "text",
     "def": "예배 시간",
     "section": "기본 안내"
    },
    {
     "key": "worship.intro.title",
     "label": "시간표 제목 1",
     "type": "text",
     "def": "주일예배",
     "section": "기본 안내"
    },
    {
     "key": "worship.intro.lede",
     "label": "소개 문구",
     "type": "textarea",
     "def": "주일에는 오전 9시와 11시, 오후 3시에 예배드립니다.",
     "section": "기본 안내"
    },
    {
     "key": "worship.sun1.day",
     "label": "주일오전 1부 · 부 구분",
     "type": "text",
     "def": "1부",
     "section": "주일오전 1부"
    },
    {
     "key": "worship.sun1.title",
     "label": "주일오전 1부 · 예배 이름",
     "type": "text",
     "def": "주일오전예배",
     "section": "주일오전 1부"
    },
    {
     "key": "worship.sun1.time",
     "label": "주일오전 1부 · 시간",
     "type": "text",
     "def": "오전 9:00",
     "section": "주일오전 1부"
    },
    {
     "key": "worship.sun1.place",
     "label": "주일오전 1부 · 장소",
     "type": "text",
     "def": "본당",
     "section": "주일오전 1부"
    },
    {
     "key": "worship.sun1.note",
     "label": "주일오전 1부 · 설명 (선택)",
     "type": "textarea",
     "def": "",
     "section": "주일오전 1부"
    },
    {
     "key": "worship.sun2.day",
     "label": "주일오전 2부 · 부 구분",
     "type": "text",
     "def": "2부",
     "section": "주일오전 2부"
    },
    {
     "key": "worship.sun2.title",
     "label": "주일오전 2부 · 예배 이름",
     "type": "text",
     "def": "주일오전예배",
     "section": "주일오전 2부"
    },
    {
     "key": "worship.sun2.time",
     "label": "주일오전 2부 · 시간",
     "type": "text",
     "def": "오전 11:00",
     "section": "주일오전 2부"
    },
    {
     "key": "worship.sun2.place",
     "label": "주일오전 2부 · 장소",
     "type": "text",
     "def": "본당",
     "section": "주일오전 2부"
    },
    {
     "key": "worship.sun2.note",
     "label": "주일오전 2부 · 설명 (선택)",
     "type": "textarea",
     "def": "",
     "section": "주일오전 2부"
    },
    {
     "key": "worship.sun3.day",
     "label": "주일오후 · 요일 표시 (선택)",
     "type": "text",
     "def": "",
     "section": "주일오후"
    },
    {
     "key": "worship.sun3.title",
     "label": "주일오후 · 예배 이름",
     "type": "text",
     "def": "주일오후예배",
     "section": "주일오후"
    },
    {
     "key": "worship.sun3.time",
     "label": "주일오후 · 시간",
     "type": "text",
     "def": "오후 3:00",
     "section": "주일오후"
    },
    {
     "key": "worship.sun3.place",
     "label": "주일오후 · 장소",
     "type": "text",
     "def": "본당",
     "section": "주일오후"
    },
    {
     "key": "worship.sun3.note",
     "label": "주일오후 · 설명 (선택)",
     "type": "textarea",
     "def": "",
     "section": "주일오후"
    },
    {
     "key": "worship.wed.day",
     "label": "수요저녁 · 요일 표시 (선택)",
     "type": "text",
     "def": "",
     "section": "수요저녁"
    },
    {
     "key": "worship.wed.title",
     "label": "수요저녁 · 예배 이름",
     "type": "text",
     "def": "수요저녁예배",
     "section": "수요저녁"
    },
    {
     "key": "worship.wed.time",
     "label": "수요저녁 · 시간",
     "type": "text",
     "def": "저녁 7:30",
     "section": "수요저녁"
    },
    {
     "key": "worship.wed.place",
     "label": "수요저녁 · 장소",
     "type": "text",
     "def": "교육관",
     "section": "수요저녁"
    },
    {
     "key": "worship.wed.note",
     "label": "수요저녁 · 설명 (선택)",
     "type": "textarea",
     "def": "",
     "section": "수요저녁"
    },
    {
     "key": "worship.fri.day",
     "label": "금요철야 · 요일 표시 (선택)",
     "type": "text",
     "def": "",
     "section": "금요철야"
    },
    {
     "key": "worship.fri.title",
     "label": "금요철야 · 예배 이름",
     "type": "text",
     "def": "금요철야기도회",
     "section": "금요철야"
    },
    {
     "key": "worship.fri.time",
     "label": "금요철야 · 시간",
     "type": "text",
     "def": "밤 9:00",
     "section": "금요철야"
    },
    {
     "key": "worship.fri.place",
     "label": "금요철야 · 장소",
     "type": "text",
     "def": "교육관",
     "section": "금요철야"
    },
    {
     "key": "worship.fri.note",
     "label": "금요철야 · 설명 (선택)",
     "type": "textarea",
     "def": "",
     "section": "금요철야"
    },
    {
     "key": "worship.dawn.day",
     "label": "새벽기도 · 요일 표시 (선택)",
     "type": "text",
     "def": "",
     "section": "새벽기도"
    },
    {
     "key": "worship.dawn.title",
     "label": "새벽기도 · 예배 이름",
     "type": "text",
     "def": "새벽기도회",
     "section": "새벽기도"
    },
    {
     "key": "worship.dawn.time",
     "label": "새벽기도 · 시간",
     "type": "text",
     "def": "새벽 5:00",
     "section": "새벽기도"
    },
    {
     "key": "worship.dawn.place",
     "label": "새벽기도 · 장소",
     "type": "text",
     "def": "교육관",
     "section": "새벽기도"
    },
    {
     "key": "worship.dawn.note",
     "label": "새벽기도 · 설명 (선택)",
     "type": "textarea",
     "def": "",
     "section": "새벽기도"
    },
    {
     "key": "worship.dept.title",
     "label": "부서별 모임 · 제목",
     "type": "text",
     "def": "부서별 모임",
     "section": "부서별 모임"
    },
    {
     "key": "worship.dept1.name",
     "label": "부서 1 · 이름",
     "type": "text",
     "def": "유아·유치부",
     "section": "부서별 모임"
    },
    {
     "key": "worship.dept1.time",
     "label": "부서 1 · 시간",
     "type": "text",
     "def": "주일 오전 10:30",
     "section": "부서별 모임"
    },
    {
     "key": "worship.dept1.place",
     "label": "부서 1 · 장소",
     "type": "text",
     "def": "교육관",
     "section": "부서별 모임"
    },
    {
     "key": "worship.dept2.name",
     "label": "부서 2 · 이름",
     "type": "text",
     "def": "유·초등부",
     "section": "부서별 모임"
    },
    {
     "key": "worship.dept2.time",
     "label": "부서 2 · 시간",
     "type": "text",
     "def": "주일 오전 10:30",
     "section": "부서별 모임"
    },
    {
     "key": "worship.dept2.place",
     "label": "부서 2 · 장소",
     "type": "text",
     "def": "교육관",
     "section": "부서별 모임"
    },
    {
     "key": "worship.dept3.name",
     "label": "부서 3 · 이름",
     "type": "text",
     "def": "중·고학생부",
     "section": "부서별 모임"
    },
    {
     "key": "worship.dept3.time",
     "label": "부서 3 · 시간",
     "type": "text",
     "def": "주일 오후 2:00",
     "section": "부서별 모임"
    },
    {
     "key": "worship.dept3.place",
     "label": "부서 3 · 장소",
     "type": "text",
     "def": "교육관",
     "section": "부서별 모임"
    },
    {
     "key": "worship.dept4.name",
     "label": "부서 4 · 이름",
     "type": "text",
     "def": "청년부",
     "section": "부서별 모임"
    },
    {
     "key": "worship.dept4.time",
     "label": "부서 4 · 시간",
     "type": "text",
     "def": "주일 오후 4:30",
     "section": "부서별 모임"
    },
    {
     "key": "worship.dept4.place",
     "label": "부서 4 · 장소",
     "type": "text",
     "def": "청년부실",
     "section": "부서별 모임"
    },
    {
     "key": "worship.dept5.name",
     "label": "부서 5 · 이름",
     "type": "text",
     "def": "목요전도 모임",
     "section": "부서별 모임"
    },
    {
     "key": "worship.dept5.time",
     "label": "부서 5 · 시간",
     "type": "text",
     "def": "목요 오후 2:00",
     "section": "부서별 모임"
    },
    {
     "key": "worship.dept5.place",
     "label": "부서 5 · 장소",
     "type": "text",
     "def": "1층 로비",
     "section": "부서별 모임"
    },
    {
     "key": "worship.dept6.name",
     "label": "부서 6 · 이름",
     "type": "text",
     "def": "구역장 모임",
     "section": "부서별 모임"
    },
    {
     "key": "worship.dept6.time",
     "label": "부서 6 · 시간",
     "type": "text",
     "def": "주일 오후 4:00",
     "section": "부서별 모임"
    },
    {
     "key": "worship.dept6.place",
     "label": "부서 6 · 장소",
     "type": "text",
     "def": "1층 로비",
     "section": "부서별 모임"
    },
    {
     "key": "worship.dept7.name",
     "label": "부서 7 · 이름",
     "type": "text",
     "def": "매일 전도",
     "section": "부서별 모임"
    },
    {
     "key": "worship.dept7.time",
     "label": "부서 7 · 시간",
     "type": "text",
     "def": "매일",
     "section": "부서별 모임"
    },
    {
     "key": "worship.dept7.place",
     "label": "부서 7 · 장소",
     "type": "text",
     "def": "1층 로비",
     "section": "부서별 모임"
    },
    {
     "key": "worship.foot.note",
     "label": "아래 안내 문구 (선택)",
     "type": "textarea",
     "def": "",
     "section": "안내 문구"
    },
    {
     "key": "worship.foot.bus",
     "label": "버스 안내",
     "type": "textarea",
     "def": "14번·36번 버스를 타고 금호어울림(HM 팰리스 앞) 정류장에서 내려 고가 옆 골목으로 들어오세요.",
     "section": "안내 문구"
    },
    {
     "key": "worship.weekdays",
     "label": "시간표 제목 2",
     "type": "text",
     "section": "기본 안내",
     "def": "주중예배와 기도회"
    },
    {
     "key": "worship.dawnDays",
     "label": "새벽기도회 요일",
     "type": "text",
     "section": "기본 안내",
     "def": "새벽기도회는 주일부터 금요일까지 드립니다."
    }
   ]
  },
  {
   "id": "bulletin",
   "label": "주보 안내",
   "page": "bulletin.html",
   "note": "예배안내 > 주보 페이지의 안내 글입니다. 주보 파일은 ‘주보 등록’ 탭에서 올립니다.",
   "fields": [
    {
     "key": "bulletin.title",
     "label": "페이지 제목",
     "type": "text",
     "def": "주보",
     "section": "기본 안내"
    },
    {
     "key": "bulletin.intro.title",
     "label": "안내 제목 (선택)",
     "type": "text",
     "def": "",
     "section": "기본 안내"
    },
    {
     "key": "bulletin.intro.lede",
     "label": "소개 문구",
     "type": "textarea",
     "def": "주일예배 순서와 광고, 함께 기도할 제목을 담았습니다.",
     "section": "기본 안내"
    },
    {
     "key": "bulletin.empty.title",
     "label": "등록 전 제목",
     "type": "text",
     "def": "첫 주보를 준비하고 있습니다.",
     "section": "주보가 없을 때"
    },
    {
     "key": "bulletin.empty.text",
     "label": "등록 전 안내",
     "type": "textarea",
     "def": "종이 주보가 필요하시면 교회로 연락해 주세요.",
     "section": "주보가 없을 때"
    },
    {
     "key": "bulletin.card1.title",
     "label": "주보 안내 1 · 제목",
     "type": "text",
     "def": "게시 일정",
     "section": "안내 카드"
    },
    {
     "key": "bulletin.card1.text",
     "label": "주보 안내 1 · 설명",
     "type": "textarea",
     "def": "주일예배를 드린 뒤 그 주의 주보를 올립니다.",
     "section": "안내 카드"
    },
    {
     "key": "bulletin.card2.title",
     "label": "주보 안내 2 · 제목",
     "type": "text",
     "def": "지난 주보",
     "section": "안내 카드"
    },
    {
     "key": "bulletin.card2.text",
     "label": "주보 안내 2 · 설명",
     "type": "textarea",
     "def": "지난 주보는 이곳에 날짜순으로 모아 둡니다.",
     "section": "안내 카드"
    },
    {
     "key": "bulletin.card3.title",
     "label": "주보 안내 3 · 제목",
     "type": "text",
     "def": "종이 주보",
     "section": "안내 카드"
    },
    {
     "key": "bulletin.card3.text",
     "label": "주보 안내 3 · 설명",
     "type": "textarea",
     "def": "교회 사무실로 문의해 주세요.",
     "section": "안내 카드"
    },
    {
     "key": "bulletin.contact",
     "label": "문의 안내 (선택)",
     "type": "text",
     "def": "",
     "section": "문의"
    }
   ]
  },
  {
   "id": "ministry",
   "label": "교회사역",
   "page": "ministry.html",
   "note": "교회사역 페이지입니다. 선교·구제 명단은 한 줄에 하나씩 적습니다.",
   "fields": [
    {
     "key": "ministry.title",
     "label": "페이지 제목",
     "type": "text",
     "def": "교회사역",
     "section": "기본 안내"
    },
    {
     "key": "ministry.intro.title",
     "label": "안내 제목 (선택)",
     "type": "text",
     "def": "",
     "section": "기본 안내"
    },
    {
     "key": "ministry.intro.lede",
     "label": "소개 문구",
     "type": "textarea",
     "def": "새소망교회가 함께하는 교회와 이웃을 소개합니다.",
     "section": "기본 안내"
    },
    {
     "key": "ministry.pillar1.title",
     "label": "사역 1 · 제목",
     "type": "text",
     "def": "국내사역",
     "section": "세 사역"
    },
    {
     "key": "ministry.pillar1.text",
     "label": "사역 1 · 설명",
     "type": "textarea",
     "def": "지역 교회와 이웃을 섬기고, 다음 세대가 믿음 안에서 자라도록 기도와 물질로 돕습니다.",
     "section": "세 사역"
    },
    {
     "key": "ministry.pillar2.title",
     "label": "사역 2 · 제목",
     "type": "text",
     "def": "해외사역",
     "section": "세 사역"
    },
    {
     "key": "ministry.pillar2.text",
     "label": "사역 2 · 설명",
     "type": "textarea",
     "def": "해외에 선교사를 파송하고 후원합니다. 현지에서 전해 온 기도 제목을 함께 나눕니다.",
     "section": "세 사역"
    },
    {
     "key": "ministry.pillar3.title",
     "label": "사역 3 · 제목",
     "type": "text",
     "def": "구제사역",
     "section": "세 사역"
    },
    {
     "key": "ministry.pillar3.text",
     "label": "사역 3 · 설명",
     "type": "textarea",
     "def": "형편이 어려운 가정과 소외된 이웃을 찾아가 필요한 것을 나눕니다.",
     "section": "세 사역"
    },
    {
     "key": "ministry.partner1.title",
     "label": "선교 명단 · 제목",
     "type": "text",
     "def": "선교하는 교회와 기관",
     "section": "명단"
    },
    {
     "key": "ministry.partner1.items",
     "label": "선교 명단 (한 줄에 하나)",
     "type": "list",
     "def": "음탱구교회(아프리카)\n중국연합신학교(김순남)\n구원의빛 교회(미얀마)\n부동교회(장흥)\n목양 선교회(제주)\n캄보디아신학교(김*호)\n용천노회 자립위원회\n아세아 선교회\n서증회(서북지역증경회장)\n필리핀(김*승) 선교사\n캄보디아 신학생 2명",
     "section": "명단"
    },
    {
     "key": "ministry.partner2.title",
     "label": "구제 명단 · 제목",
     "type": "text",
     "def": "구제하는 단체와 이웃",
     "section": "명단"
    },
    {
     "key": "ministry.partner2.items",
     "label": "구제 명단 (한 줄에 하나)",
     "type": "list",
     "def": "새소망교회 4명\n국제기아대책기구\n금마교회(진안)\n인천중앙교회(계양)\n소청교회(소청)",
     "section": "명단"
    }
   ]
  },
  {
   "id": "welcome",
   "label": "새가족",
   "page": "welcome.html",
   "note": "새가족 페이지입니다.",
   "fields": [
    {
     "key": "welcome.title",
     "label": "페이지 제목",
     "type": "text",
     "def": "새가족 안내",
     "section": "기본 안내"
    },
    {
     "key": "welcome.intro.title",
     "label": "소개 문구",
     "type": "text",
     "def": "새소망교회에 처음 오신 분을 환영합니다.",
     "section": "기본 안내"
    },
    {
     "key": "welcome.photo.small",
     "label": "사진 위 작은 글씨 (선택)",
     "type": "text",
     "def": "",
     "section": "사진"
    },
    {
     "key": "welcome.photo.caption",
     "label": "사진 설명 (선택)",
     "type": "textarea",
     "def": "",
     "section": "사진"
    },
    {
     "key": "welcome.step1.title",
     "label": "첫걸음 1 · 제목",
     "type": "text",
     "def": "처음 가면 어디로 가나요?",
     "section": "세 걸음"
    },
    {
     "key": "welcome.step1.text",
     "label": "첫걸음 1 · 설명",
     "type": "textarea",
     "def": "주일예배는 본당에서 드립니다. 자리를 찾기 어려우시면 안내를 요청해 주세요.",
     "section": "세 걸음"
    },
    {
     "key": "welcome.step2.title",
     "label": "첫걸음 2 · 제목",
     "type": "text",
     "def": "무엇을 준비해야 하나요?",
     "section": "세 걸음"
    },
    {
     "key": "welcome.step2.text",
     "label": "첫걸음 2 · 설명",
     "type": "textarea",
     "def": "따로 준비하실 것은 없습니다. 편한 옷차림으로 오세요.",
     "section": "세 걸음"
    },
    {
     "key": "welcome.step3.title",
     "label": "첫걸음 3 · 제목",
     "type": "text",
     "def": "미리 연락해도 되나요?",
     "section": "세 걸음"
    },
    {
     "key": "welcome.step3.text",
     "label": "첫걸음 3 · 설명",
     "type": "textarea",
     "def": "예배 전에 교회 사무실로 전화하시면 오시는 길과 자리를 안내해 드립니다.",
     "section": "세 걸음"
    },
    {
     "key": "welcome.contact",
     "label": "연락 안내",
     "type": "text",
     "def": "새가족 문의",
     "section": "문의"
    }
   ]
  },
  {
   "id": "album",
   "label": "교회앨범",
   "page": "album.html",
   "note": "교회앨범 페이지의 안내 글입니다. 사진은 ‘교회 앨범’ 탭에서 올립니다.",
   "fields": [
    {
     "key": "album.title",
     "label": "페이지 제목",
     "type": "text",
     "def": "교회앨범",
     "section": "기본 안내"
    },
    {
     "key": "album.intro.title",
     "label": "안내 제목 (선택)",
     "type": "text",
     "def": "",
     "section": "기본 안내"
    },
    {
     "key": "album.intro.lede",
     "label": "소개 문구",
     "type": "textarea",
     "def": "예배와 일상의 순간을 사진으로 나눕니다.",
     "section": "기본 안내"
    },
    {
     "key": "album.empty.title",
     "label": "등록 전 제목",
     "type": "text",
     "def": "사진을 준비하고 있습니다.",
     "section": "사진이 없을 때"
    },
    {
     "key": "album.empty.text",
     "label": "등록 전 안내",
     "type": "textarea",
     "def": "예배와 모임 사진을 이곳에서 보실 수 있습니다.",
     "section": "사진이 없을 때"
    }
   ]
  },
  {
   "id": "visit",
   "label": "오시는 길",
   "page": "visit.html",
   "note": "오시는 길 페이지입니다. 전화번호는 사이트 전체에 함께 쓰여 이 화면에서는 고치지 않습니다.",
   "fields": [
    {
     "key": "visit.title",
     "label": "페이지 제목",
     "type": "text",
     "def": "오시는 길",
     "section": "기본 안내"
    },
    {
     "key": "visit.intro.title",
     "label": "안내 제목 (선택)",
     "type": "text",
     "def": "",
     "section": "기본 안내"
    },
    {
     "key": "visit.intro.lede",
     "label": "소개 문구",
     "type": "textarea",
     "def": "인천 미추홀구 용현동에 있습니다.",
     "section": "기본 안내"
    },
    {
     "key": "visit.addr",
     "label": "주소",
     "type": "text",
     "def": "인천광역시 미추홀구 매소홀로53번길 14",
     "section": "교회 정보"
    },
    {
     "key": "visit.addr.sub",
     "label": "지번·우편번호",
     "type": "text",
     "def": "지번 용현동 627-418 · 우편번호 22190",
     "section": "교회 정보"
    },
    {
     "key": "visit.chapel",
     "label": "수양관 주소",
     "type": "text",
     "def": "경기도 화성시 팔탄면 지월길 45-17",
     "section": "교회 정보"
    },
    {
     "key": "visit.bus.note",
     "label": "대중교통 안내",
     "type": "textarea",
     "def": "금호어울림(HM 팰리스 앞) 정류장에서 내려 고가 옆 골목으로 들어오세요.",
     "section": "교회 정보"
    }
   ]
  },
  {
   "id": "news",
   "label": "교회 소식",
   "page": "news.html",
   "note": "",
   "fields": [
    {
     "key": "news.intro.lede",
     "label": "소개 문구",
     "type": "text",
     "section": "기본 안내",
     "def": "교회 일정과 공지사항을 전합니다."
    },
    {
     "key": "news.title",
     "label": "페이지 제목",
     "type": "text",
     "section": "기본 안내",
     "def": "교회 소식"
    },
    {
     "key": "news.empty.title",
     "label": "등록 전 제목",
     "type": "text",
     "section": "기본 안내",
     "def": "아직 등록된 소식이 없습니다."
    },
    {
     "key": "news.empty.text",
     "label": "등록 전 안내",
     "type": "text",
     "section": "기본 안내",
     "def": "새로운 공지사항이 올라오면 이곳에 표시됩니다."
    }
   ]
  }
 ]
};
