/* ──────────────────────────────────────────────────────────────
   새소망교회 — 관리자 '모든 메뉴 수정' 항목 정의
   page        : 이 메뉴의 HTML 파일
   fields[].key: site_contents.key (= 페이지의 data-cms 값)
   fields[].def: DB에 저장된 값이 없을 때 사이트에 보이는 기본 글
   ────────────────────────────────────────────────────────────── */
window.SAESOMANG_CMS = {
 "groups": [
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
     "def": "새소망교회는 인천 미추홀구 용현동에서 말씀과 기도로 함께 서는 공동체입니다.\n담임목사 윤재식 목사님이 성도 한 분 한 분의 사연을 귀하게 여기며 함께 걸어갑니다.",
     "section": "기본 안내"
    },
    {
     "key": "about.pastor.name",
     "label": "목사님 이름 (카드)",
     "type": "text",
     "def": "윤재식",
     "section": "목사님 카드"
    },
    {
     "key": "about.pastor.photo",
     "label": "담임목사 사진",
     "type": "photo",
     "def": "",
     "section": "목사님 카드"
    },
    {
     "key": "about.pastor.role",
     "label": "직분 (카드)",
     "type": "text",
     "def": "담임목사",
     "section": "목사님 카드"
    },
    {
     "key": "about.pastor.caption",
     "label": "이름 표시",
     "type": "text",
     "def": "윤재식 목사",
     "section": "목사님 카드"
    },
    {
     "key": "about.pastor.denom",
     "label": "소속 표시",
     "type": "text",
     "def": "대한예수교장로회(합동) · 용천노회",
     "section": "목사님 카드"
    },
    {
     "key": "about.greeting.lede",
     "label": "인사말 첫 문단",
     "type": "textarea",
     "def": "**우리 교회는 ‘작은 천국을 이루는 교회’를 표어로 하여**\n‘지역사회에 복음을 전파하는 교회 · 해외에 선교사를 파송하는 교회 · 하나님께 헌신하는 교회’를\n이루기 위하여 온 교회 성도들이 최선을 다하여 섬기고 있습니다.",
     "section": "인사말"
    },
    {
     "key": "about.greeting.body",
     "label": "인사말 둘째 문단",
     "type": "textarea",
     "def": "우리 새소망교회는 대한예수교장로회(합동)에 속한 교회로, 서울 사랑의교회·충현교회·부산 세계로교회 등과\n같은 교단에 속한 믿을 만한 교회입니다.",
     "section": "인사말"
    },
    {
     "key": "about.denom.1",
     "label": "교단 표시 1",
     "type": "text",
     "def": "대한예수교장로회(합동)",
     "section": "인사말"
    },
    {
     "key": "about.denom.2",
     "label": "교단 표시 2",
     "type": "text",
     "def": "합동교단 용천노회",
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
     "def": "성경을 중심으로 매주 말씀을 듣고, 들은 말씀이 삶의 자리에서 살아나도록 함께 고민합니다.",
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
     "def": "주일오전·오후예배와 수요저녁·금요철야·새벽기도로, 하루와 한 주를 하나님 앞에 세웁니다.",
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
     "def": "한 사람의 사연을 귀하게 여기며, 서로의 짐을 나누고 돌보는 작은 공동체를 지향합니다.",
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
     "def": "예배안내",
     "section": "기본 안내"
    },
    {
     "key": "worship.intro.title",
     "label": "안내 제목",
     "type": "text",
     "def": "예배 시간 안내",
     "section": "기본 안내"
    },
    {
     "key": "worship.intro.lede",
     "label": "안내 문구",
     "type": "textarea",
     "def": "주일오전·오후예배를 중심으로 수요저녁예배, 금요철야기도회, 새벽기도회로 함께 모입니다.\n처음 오시는 분도 편히 참석하실 수 있습니다.",
     "section": "기본 안내"
    },
    {
     "key": "worship.sun1.day",
     "label": "주일오전 1부 · 요일 표시",
     "type": "text",
     "def": "Sunday · 1부 **주일**",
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
     "def": "**오전**9:00",
     "section": "주일오전 1부"
    },
    {
     "key": "worship.sun1.place",
     "label": "주일오전 1부 · 장소",
     "type": "text",
     "def": "장소 · 본당",
     "section": "주일오전 1부"
    },
    {
     "key": "worship.sun1.note",
     "label": "주일오전 1부 · 설명",
     "type": "textarea",
     "def": "온 세대가 함께 드리는 1부 예배입니다.",
     "section": "주일오전 1부"
    },
    {
     "key": "worship.sun2.day",
     "label": "주일오전 2부 · 요일 표시",
     "type": "text",
     "def": "Sunday · 2부 **주일**",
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
     "def": "**오전**11:00",
     "section": "주일오전 2부"
    },
    {
     "key": "worship.sun2.place",
     "label": "주일오전 2부 · 장소",
     "type": "text",
     "def": "장소 · 본당",
     "section": "주일오전 2부"
    },
    {
     "key": "worship.sun2.note",
     "label": "주일오전 2부 · 설명",
     "type": "textarea",
     "def": "말씀과 찬양으로 함께 드리는 2부 예배입니다.",
     "section": "주일오전 2부"
    },
    {
     "key": "worship.sun3.day",
     "label": "주일오후 · 요일 표시",
     "type": "text",
     "def": "Sunday · 오후 **주일**",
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
     "def": "**오후**3:00",
     "section": "주일오후"
    },
    {
     "key": "worship.sun3.place",
     "label": "주일오후 · 장소",
     "type": "text",
     "def": "장소 · 본당",
     "section": "주일오후"
    },
    {
     "key": "worship.sun3.note",
     "label": "주일오후 · 설명",
     "type": "textarea",
     "def": "오후에 이어지는 예배로 한 주를 마무리합니다.",
     "section": "주일오후"
    },
    {
     "key": "worship.wed.day",
     "label": "수요저녁 · 요일 표시",
     "type": "text",
     "def": "Wednesday",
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
     "def": "**저녁**7:30",
     "section": "수요저녁"
    },
    {
     "key": "worship.wed.place",
     "label": "수요저녁 · 장소",
     "type": "text",
     "def": "장소 · 교육관",
     "section": "수요저녁"
    },
    {
     "key": "worship.wed.note",
     "label": "수요저녁 · 설명",
     "type": "textarea",
     "def": "한 주의 한가운데서 기도로 다시 중심을 잡습니다.",
     "section": "수요저녁"
    },
    {
     "key": "worship.fri.day",
     "label": "금요철야 · 요일 표시",
     "type": "text",
     "def": "Friday",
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
     "def": "**밤**9:00",
     "section": "금요철야"
    },
    {
     "key": "worship.fri.place",
     "label": "금요철야 · 장소",
     "type": "text",
     "def": "장소 · 교육관",
     "section": "금요철야"
    },
    {
     "key": "worship.fri.note",
     "label": "금요철야 · 설명",
     "type": "textarea",
     "def": "금요일 밤, 기도로 한 주를 마무리합니다.",
     "section": "금요철야"
    },
    {
     "key": "worship.dawn.day",
     "label": "새벽기도 · 요일 표시",
     "type": "text",
     "def": "Dawn · 주일~금",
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
     "def": "**새벽**5:00",
     "section": "새벽기도"
    },
    {
     "key": "worship.dawn.place",
     "label": "새벽기도 · 장소",
     "type": "text",
     "def": "장소 · 교육관",
     "section": "새벽기도"
    },
    {
     "key": "worship.dawn.note",
     "label": "새벽기도 · 설명",
     "type": "textarea",
     "def": "주일부터 금요일까지, 하루를 기도로 열어갑니다.",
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
     "label": "아래 안내 문구",
     "type": "textarea",
     "def": "예배는 누구나 참석하실 수 있습니다. 처음 오시는 분은 편하게 오셔서 안내를 받으시면 됩니다.",
     "section": "안내 문구"
    },
    {
     "key": "worship.foot.bus",
     "label": "버스 안내",
     "type": "textarea",
     "def": "버스 14번 · 36번 — 금호어울림(HM 팰리스 앞) 정류장 하차 후, 고가 옆 골목으로 들어오시면 됩니다.",
     "section": "안내 문구"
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
     "label": "안내 제목",
     "type": "text",
     "def": "주보 안내",
     "section": "기본 안내"
    },
    {
     "key": "bulletin.intro.lede",
     "label": "안내 문구",
     "type": "textarea",
     "def": "예배 순서와 광고, 기도 제목을 한 장에 담은 주보입니다.\n매주 주일 주보를 이곳에 올려 둘 예정이며, 아직 첫 주보를 준비하고 있습니다.",
     "section": "기본 안내"
    },
    {
     "key": "bulletin.empty.title",
     "label": "주보가 없을 때 제목",
     "type": "text",
     "def": "주보를 준비하고 있습니다.",
     "section": "주보가 없을 때"
    },
    {
     "key": "bulletin.empty.text",
     "label": "주보가 없을 때 설명",
     "type": "textarea",
     "def": "첫 주보가 정리되는 대로 이곳에 올리겠습니다. 먼저 필요하신 분은 교회 사무실로 연락 주시면 안내해 드립니다.",
     "section": "주보가 없을 때"
    },
    {
     "key": "bulletin.card1.title",
     "label": "안내 카드 1 · 제목",
     "type": "text",
     "def": "매주 주일",
     "section": "안내 카드"
    },
    {
     "key": "bulletin.card1.text",
     "label": "안내 카드 1 · 설명",
     "type": "textarea",
     "def": "주일예배를 드린 뒤, 그 주의 주보를 이곳에 올려 둘 예정입니다.",
     "section": "안내 카드"
    },
    {
     "key": "bulletin.card2.title",
     "label": "안내 카드 2 · 제목",
     "type": "text",
     "def": "지난 주보",
     "section": "안내 카드"
    },
    {
     "key": "bulletin.card2.text",
     "label": "안내 카드 2 · 설명",
     "type": "textarea",
     "def": "지난 주보도 이곳에 차례로 모아 두어 언제든 다시 보실 수 있게 할 예정입니다.",
     "section": "안내 카드"
    },
    {
     "key": "bulletin.card3.title",
     "label": "안내 카드 3 · 제목",
     "type": "text",
     "def": "종이 주보가 필요하시면",
     "section": "안내 카드"
    },
    {
     "key": "bulletin.card3.text",
     "label": "안내 카드 3 · 설명",
     "type": "textarea",
     "def": "교회 사무실로 연락 주시면 주보를 받으실 수 있도록 안내해 드립니다.",
     "section": "안내 카드"
    },
    {
     "key": "bulletin.contact",
     "label": "문의 안내",
     "type": "text",
     "def": "주보에 관한 문의는 교회 사무실로 연락 주시면 안내해 드립니다.",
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
     "label": "안내 제목",
     "type": "text",
     "def": "교회사역",
     "section": "기본 안내"
    },
    {
     "key": "ministry.intro.lede",
     "label": "안내 문구",
     "type": "textarea",
     "def": "새소망교회는 예배당 안에 머무르지 않고, 국내와 해외, 그리고 우리 곁의 이웃에게\n복음과 사랑을 전하는 일에 함께하고 있습니다.",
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
     "def": "우리 곁의 교회와 이웃을 세우는 일에 함께합니다. 지역 사회를 섬기고, 다음 세대가 믿음 안에서 자라도록 기도와 물질로 돕습니다.",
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
     "def": "땅 끝까지 복음이 닿도록 선교사를 파송하고 후원합니다. 먼 곳에서 사역하는 이들의 기도 제목을 함께 나누고, 필요를 채우는 일에 동참합니다.",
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
     "def": "어려운 이웃 곁에 서는 손길입니다. 형편이 어려운 가정과 소외된 이웃을 찾아가 함께 나누고, 필요한 것을 채우는 일을 이어갑니다.",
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
     "def": "새가족",
     "section": "기본 안내"
    },
    {
     "key": "welcome.intro.title",
     "label": "안내 제목",
     "type": "text",
     "def": "처음 오셨다면, 이렇게 시작하시면 됩니다",
     "section": "기본 안내"
    },
    {
     "key": "welcome.photo.small",
     "label": "사진 위 작은 글씨",
     "type": "text",
     "def": "First Visit",
     "section": "사진"
    },
    {
     "key": "welcome.photo.caption",
     "label": "사진 설명",
     "type": "textarea",
     "def": "새소망교회는 여러분들을\n사랑하고 환영합니다.",
     "section": "사진"
    },
    {
     "key": "welcome.step1.title",
     "label": "첫걸음 1 · 제목",
     "type": "text",
     "def": "예배로 첫걸음",
     "section": "세 걸음"
    },
    {
     "key": "welcome.step1.text",
     "label": "첫걸음 1 · 설명",
     "type": "textarea",
     "def": "옷차림도, 준비도 필요 없습니다. 주일예배에 편하게 오셔서 자리에 앉아 주세요.",
     "section": "세 걸음"
    },
    {
     "key": "welcome.step2.title",
     "label": "첫걸음 2 · 제목",
     "type": "text",
     "def": "안내를 받으세요",
     "section": "세 걸음"
    },
    {
     "key": "welcome.step2.text",
     "label": "첫걸음 2 · 설명",
     "type": "textarea",
     "def": "처음 오신 분은 예배 전에 교회로 전화 주시면 자리 안내를 도와드립니다. 궁금한 것은 무엇이든 물어보세요.",
     "section": "세 걸음"
    },
    {
     "key": "welcome.step3.title",
     "label": "첫걸음 3 · 제목",
     "type": "text",
     "def": "함께 걷기 시작",
     "section": "세 걸음"
    },
    {
     "key": "welcome.step3.text",
     "label": "첫걸음 3 · 설명",
     "type": "textarea",
     "def": "믿음의 걸음은 서두르지 않아도 됩니다. 예배와 기도로 한 걸음씩 함께 걸어가겠습니다.",
     "section": "세 걸음"
    },
    {
     "key": "welcome.contact",
     "label": "연락 안내",
     "type": "text",
     "def": "오시기 전에 미리 연락 주셔도 좋습니다.",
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
     "label": "안내 제목",
     "type": "text",
     "def": "새소망교회의 모습",
     "section": "기본 안내"
    },
    {
     "key": "album.intro.lede",
     "label": "안내 문구",
     "type": "textarea",
     "def": "새소망교회의 예배와 일상을 사진으로 남깁니다.\n우리 교회의 모습을 사진으로 만나 보세요.",
     "section": "기본 안내"
    },
    {
     "key": "album.empty.title",
     "label": "사진이 없을 때 제목",
     "type": "text",
     "def": "사진을 준비하고 있습니다.",
     "section": "사진이 없을 때"
    },
    {
     "key": "album.empty.text",
     "label": "사진이 없을 때 설명",
     "type": "textarea",
     "def": "예배와 모임의 사진이 준비되는 대로 이곳에 올리겠습니다.",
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
     "label": "안내 제목",
     "type": "text",
     "def": "오시는 길",
     "section": "기본 안내"
    },
    {
     "key": "visit.intro.lede",
     "label": "안내 문구",
     "type": "textarea",
     "def": "인천 미추홀구 용현동. 버스로 오시면 금호어울림(HM 팰리스 앞) 정류장에서 내려 고가 옆 골목으로 들어오시면 됩니다.",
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
     "def": "일반 버스 · 금호어울림(HM 팰리스 앞) 정류장 하차 후, 고가 옆 골목으로 들어오시면 됩니다.",
     "section": "교회 정보"
    }
   ]
  }
 ]
};
