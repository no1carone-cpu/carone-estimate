/*
  카원 국내 차량 견적 데이터 · 2026-12-28 (한국시간)
  현대자동차 · 제네시스 · 기아 공식 국내 가격표 기준
  기존 36개 키 유지. 신규 9개 키는 CAR_DISPLAY_ORDER 및 CAR_CATALOG_META에도 등록.
  G80·싼타페의 구성별 기본가, 복수 선행 옵션, 조건부 품목은 동봉한 estimate.js와 함께 사용.
  금액 단위는 원. 선택품목 포함 가격과 취득세는 예상치이며 보조금·한시 할인은 미포함.
  세부 변경 내용, 확인 범위, 근거는 함께 제공한 검토 내역 참고.
*/

window.CAR_DATA = {
  gv90: {
    "brand": "GENESIS",
    "name": "GV90",
    "displayName": "제네시스 GV90 / 네오룬",
    "year": "2026년 12월 1일 제네시스 국내 가격표 기준",
    "type": "플래그십 전기 SUV",
    "image": "gv90.png",
    "engineHelp": "일반형은 7·6인승, 네오룬은 6·4인승입니다. 123.5kWh 배터리와 듀얼 모터 AWD가 기본입니다.",
    "trimHelp": "7인승·6인승 기본가는 개별소비세 5% 및 친환경차 세제혜택 적용 기준입니다. 22인치 다이아몬드 컷팅 휠과 스탠다드 내장 디자인이 기본이며, 유상 변경은 선택품목에서 고릅니다. 선택품목을 더한 금액은 예상 견적이며 최종 가격과 세제혜택은 제네시스 견적에서 확인하세요.",
    "tax": {"rate":0.07,"vatIncluded":true},
    "engines": [{"id":"ev","name":"GV90 전기 듀얼 모터","price":0,"sub":"123.5kWh · 490kW"},{"id":"neolun","name":"GV90 네오룬","price":0,"sub":"123.5kWh · 490kW · 네오룬 아치 게이트"}],
    "drivesByEngine": {"ev":[{"id":"awd","name":"AWD","price":0,"sub":"듀얼 모터 사륜구동 기본"}],"neolun":[{"id":"awd","name":"AWD","price":0,"sub":"듀얼 모터 사륜구동 기본"}]},
    "seats": [{"id":"7","name":"7인승","price":0,"sub":"스탠다드"},{"id":"6","name":"6인승","price":0,"sub":"인디비쥬얼 라운지 시트"}],
    "trimsBySeat": {"6":[{"id":"base","name":"인디비쥬얼 라운지 시트","price":145500000,"sub":"6인승 · 세제혜택 후"}],"7":[{"id":"base","name":"스탠다드","price":139500000,"sub":"7인승 · 세제혜택 후"}]},
    "colors": [
      {"id":"uyh","code":"UYH","name":"우유니 화이트","price":0,"color":"#f6f6f6","note":"유광"},
      {"id":"sss","code":"SSS","name":"세빌 실버","price":0,"color":"#91928c","note":"유광"},
      {"id":"ncm","code":"NCM","name":"마칼루 그레이","price":0,"color":"#3d4147","note":"유광"},
      {"id":"ph3","code":"PH3","name":"비크 블랙","price":0,"color":"#151112","note":"유광"},
      {"id":"nrb","code":"NRB","name":"카프리 블루","price":0,"color":"#012140","note":"유광"},
      {"id":"ht7","code":"HT7","name":"카디프 그린","price":0,"color":"#1e2d26","note":"유광"},
      {"id":"lag","code":"LAG","name":"타우포 그레이","price":1000000,"color":"#373a40","note":"스페셜 유광"},
      {"id":"vet","code":"VET","name":"바에나 그린","price":1000000,"color":"#2a4123","note":"스페셜 유광"},
      {"id":"nae","code":"NAE","name":"세이셸 베이지","price":1000000,"color":"#bbb5a5","note":"스페셜 유광"},
      {"id":"dal","code":"DAL","name":"자이푸르 로즈","price":1000000,"color":"#4c4a3e","note":"스페셜 유광"},
      {"id":"bca","code":"BCA","name":"소노란 네이비","price":1000000,"color":"#1e2639","note":"스페셜 유광"},
      {"id":"mab","code":"MAB","name":"벨라 버건디","price":1000000,"color":"#300e11","note":"스페셜 유광"},
      {"id":"cba","code":"CBA","name":"코모 블루","price":1000000,"color":"#3d4d5c","note":"스페셜 유광"},
      {"id":"ft7","code":"FT7","name":"마테호른 화이트 매트","price":1000000,"color":"#f7f8f8","note":"무광"},
      {"id":"smz","code":"SMZ","name":"모나쉬 실버 매트","price":1000000,"color":"#afafad","note":"무광"},
      {"id":"mpe","code":"MPE","name":"마칼루 그레이 매트","price":1000000,"color":"#373c42","note":"무광"}
    ],
    "optionsBySeat": {
      "6": {
        "base": [
          {"id":"wheel22_forged","name":"22인치 다이아몬드 컷팅 단조 휠","price":2000000,"excludes":["wheel24"]},
          {"id":"wheel24","name":"24인치 미디엄 스퍼터링 단조 휠","price":5500000,"excludes":["wheel22_forged"],"note":"6인승 전용 · 미쉐린 타이어"},
          {"id":"signature","name":"시그니처 디자인 셀렉션","price":7400000,"excludes":["cashmere","popular"],"note":"파퓰러 컬렉션에 포함"},
          {"id":"cashmere","name":"울 캐시미어 디자인 셀렉션","price":8400000,"excludes":["signature","popular"],"note":"1·2열 통풍 시트 미적용"},
          {
            "id": "popular",
            "name": "파퓰러 컬렉션",
            "price": 23000000,
            "excludes": ["front_comfort","easy_access","warming","signature","rear_comfort","cashmere","fixed_step"],
            "note": "시그니처 디자인, 앞좌석 컴포트, 이지 액세스, 서라운드 워밍 포함 · 6인승 뒷좌석 컴포트 포함"
          },
          {"id":"dual_elsd","name":"전륜·후륜 전자식 차동제한장치(Dual e-LSD)","price":1950000},
          {"id":"builtincam","name":"빌트인 캠 2 Plus","price":1000000},
          {"id":"warming","name":"서라운드 워밍 패키지","price":1400000,"excludes":["popular"]},
          {"id":"front_comfort","name":"앞좌석 컴포트 패키지","price":4500000,"excludes":["popular"]},
          {"id":"rear_comfort","name":"뒷좌석 컴포트 패키지","price":5700000,"requires":"front_comfort","excludes":["popular"],"note":"앞좌석 컴포트 패키지 선행 선택"},
          {"id":"privacy","name":"뒷좌석 프라이버시 패키지","price":1200000},
          {"id":"vision_roof","name":"비전 루프 패키지","price":3000000},
          {"id":"bang","name":"뱅앤올룹슨 사운드 패키지","price":4900000,"requires":"vision_roof","note":"비전 루프 패키지 선행 선택"},
          {"id":"easy_access","name":"이지 액세스 패키지","price":5300000,"excludes":["popular","fixed_step"],"note":"자동 도어 오픈 & 클로즈 · 전동식 사이드 스텝"},
          {"id":"rear_entertainment","name":"스마트 후석 엔터테인먼트 패키지","price":3500000},
          {"id":"smart_card","name":"제네시스 액세서리 · 스마트 카드 키","price":150000},
          {"id":"film1","name":"제네시스 액세서리 · 차량 보호 필름 I","price":500000,"note":"영남/칠곡 출고센터 출고 조건"},
          {"id":"film2","name":"제네시스 액세서리 · 차량 보호 필름 II","price":800000,"note":"영남/칠곡 출고센터 출고 조건"},
          {"id":"fixed_step","name":"제네시스 액세서리 · 고정식 사이드 스텝","price":650000,"excludes":["popular","easy_access"],"note":"영남/칠곡 출고센터 출고 조건"},
          {"id":"protection_mat","name":"제네시스 액세서리 · 프로텍션 매트 패키지","price":400000,"note":"영남/칠곡 출고센터 출고 조건"},
          {"id":"floating_caps","name":"제네시스 액세서리 · 블랙 플로팅 휠 캡","price":90000,"requires":"wheel24","note":"24인치 단조 휠 전용 · 영남/칠곡 출고센터 출고 조건"}
        ]
      },
      "7": {
        "base": [
          {"id":"wheel22_forged","name":"22인치 다이아몬드 컷팅 단조 휠","price":2000000},
          {"id":"signature","name":"시그니처 디자인 셀렉션","price":7400000,"excludes":["cashmere","popular"],"note":"파퓰러 컬렉션에 포함"},
          {"id":"cashmere","name":"울 캐시미어 디자인 셀렉션","price":8400000,"excludes":["signature","popular"],"note":"1·2열 통풍 시트 미적용"},
          {
            "id": "popular",
            "name": "파퓰러 컬렉션",
            "price": 17500000,
            "excludes": ["front_comfort","easy_access","warming","signature","cashmere","fixed_step"],
            "note": "시그니처 디자인, 앞좌석 컴포트, 이지 액세스, 서라운드 워밍 포함"
          },
          {"id":"dual_elsd","name":"전륜·후륜 전자식 차동제한장치(Dual e-LSD)","price":1950000},
          {"id":"builtincam","name":"빌트인 캠 2 Plus","price":1000000},
          {"id":"warming","name":"서라운드 워밍 패키지","price":1200000,"excludes":["popular"]},
          {"id":"front_comfort","name":"앞좌석 컴포트 패키지","price":4500000,"excludes":["popular"]},
          {"id":"privacy","name":"뒷좌석 프라이버시 패키지","price":1200000},
          {"id":"vision_roof","name":"비전 루프 패키지","price":3000000},
          {"id":"bang","name":"뱅앤올룹슨 사운드 패키지","price":4900000,"requires":"vision_roof","note":"비전 루프 패키지 선행 선택"},
          {"id":"easy_access","name":"이지 액세스 패키지","price":5300000,"excludes":["popular","fixed_step"],"note":"자동 도어 오픈 & 클로즈 · 전동식 사이드 스텝"},
          {"id":"rear_entertainment","name":"스마트 후석 엔터테인먼트 패키지","price":3500000},
          {"id":"smart_card","name":"제네시스 액세서리 · 스마트 카드 키","price":150000},
          {"id":"film1","name":"제네시스 액세서리 · 차량 보호 필름 I","price":500000,"note":"영남/칠곡 출고센터 출고 조건"},
          {"id":"film2","name":"제네시스 액세서리 · 차량 보호 필름 II","price":800000,"note":"영남/칠곡 출고센터 출고 조건"},
          {"id":"fixed_step","name":"제네시스 액세서리 · 고정식 사이드 스텝","price":650000,"excludes":["popular","easy_access"],"note":"영남/칠곡 출고센터 출고 조건"},
          {"id":"protection_mat","name":"제네시스 액세서리 · 프로텍션 매트 패키지","price":400000,"note":"영남/칠곡 출고센터 출고 조건"}
        ]
      }
    },
    "evEngineIds": ["ev"],
    "evAcquisitionTaxReduction": 1400000,
    "priceSources": ["https://www.genesis.com/kr/ko/support/download-center/genesis-models.html"],
    "trimHelpByEngine": {
      "ev": "7인승·6인승 기본가는 개별소비세 5% 및 친환경차 세제혜택 적용 기준입니다. 22인치 다이아몬드 컷팅 휠과 스탠다드 내장 디자인이 기본이며, 유상 변경은 선택품목에서 고릅니다. 선택품목을 더한 금액은 예상 견적이며 최종 가격과 세제혜택은 제네시스 견적에서 확인하세요.",
      "neolun": "개별소비세 5% 기준입니다. 24인치 글로시 블랙 단조 휠이 기본이며 인승별 내장과 선택품목이 다릅니다. 네오룬은 친환경차 감면을 임의 차감하지 않았습니다."
    },
    "seatsByEngine": {
      "ev": [{"id":"7","name":"7인승","price":0,"sub":"스탠다드"},{"id":"6","name":"6인승","price":0,"sub":"인디비쥬얼 라운지 시트"}],
      "neolun": [{"id":"6","name":"6인승","price":0,"sub":"스탠다드"},{"id":"4","name":"4인승","price":0,"sub":"이그제큐티브 스위트"}]
    },
    "trimsByEngineAndSeat": {"neolun":{"4":[{"id":"neo4","name":"네오룬 이그제큐티브 스위트","price":239500000,"sub":"디자인 셀렉션 Ⅱ 기본"}],"6":[{"id":"neo6","name":"네오룬 스탠다드","price":189900000,"sub":"디자인 셀렉션 Ⅰ 기본"}]}},
    "optionsByEngineAndSeat": {
      "neolun": {
        "4": {
          "neo4": [
            {"id":"cashmere","name":"울 캐시미어 디자인 셀렉션","price":1000000},
            {"id":"floor","name":"뒷좌석 우드 플로어 (복사열 워머 포함)","price":3100000},
            {"id":"dish","name":"24인치 다이아몬드 컷팅 디쉬 타입 단조 휠","price":1500000,"excludes":["cap"]},
            {"id":"builtincam","name":"빌트인 캠 2 Plus","price":1000000},
            {"id":"key","name":"스마트 카드 키","price":150000},
            {"id":"film1","name":"차량 보호 필름 Ⅰ","price":500000},
            {"id":"film2","name":"차량 보호 필름 Ⅱ","price":800000},
            {"id":"mat","name":"프로텍션 매트 패키지","price":400000},
            {"id":"cap","name":"블랙 플로팅 휠 캡","price":90000,"excludes":["dish"],"note":"24인치 글로시 블랙 단조 휠 전용"}
          ]
        },
        "6": {
          "neo6": [
            {"id":"design2","name":"네오룬 디자인 셀렉션 Ⅱ","price":4500000,"note":"리얼 소재 가니쉬"},
            {"id":"popular","name":"파퓰러 컬렉션","price":11700000,"includes":["front","rear","warming","step"],"note":"앞·뒷좌석 컴포트, 서라운드 워밍, 전동식 사이드 스텝 포함"},
            {"id":"front","name":"앞좌석 컴포트 패키지","price":3200000},
            {"id":"rear","name":"뒷좌석 컴포트 패키지","price":4700000},
            {"id":"warming","name":"서라운드 워밍 패키지","price":1400000},
            {"id":"step","name":"전동식 사이드 스텝","price":3000000},
            {"id":"ent","name":"스마트 후석 엔터테인먼트 패키지","price":3500000},
            {"id":"dish","name":"24인치 다이아몬드 컷팅 디쉬 타입 단조 휠","price":1500000,"excludes":["cap"]},
            {"id":"builtincam","name":"빌트인 캠 2 Plus","price":1000000},
            {"id":"key","name":"스마트 카드 키","price":150000},
            {"id":"film1","name":"차량 보호 필름 Ⅰ","price":500000},
            {"id":"film2","name":"차량 보호 필름 Ⅱ","price":800000},
            {"id":"mat","name":"프로텍션 매트 패키지","price":400000},
            {"id":"cap","name":"블랙 플로팅 휠 캡","price":90000,"excludes":["dish"],"note":"24인치 글로시 블랙 단조 휠 전용"}
          ]
        }
      }
    }
  },

  sorento: {
    "brand": "KIA",
    "name": "The 2027 Sorento",
    "displayName": "2027 쏘렌토",
    "year": "2027년형 · 2026년 12월 1일 기아 공식 가격 기준",
    "type": "중형 SUV",
    "image": "sorento.png",
    "engineHelp": "2.5 가솔린 터보와 터보 하이브리드 2WD/전자식4WD를 선택할 수 있습니다. 2027년형에서는 디젤이 공식 가격표에서 제외됐습니다. 하이브리드 2WD 블랙 에디션의 친환경차 세제혜택 후 판매가격은 47,950,000원입니다.",
    "trimHelp": "파워트레인에 따라 공식 트림가격과 선택품목이 자동으로 변경됩니다.",
    "tax": {"rate":0.07,"vatIncluded":true},
    "engines": [
      {"id":"gas","name":"2.5 가솔린 터보","price":0,"sub":"스마트스트림 G2.5 T-GDI"},
      {"id":"hybrid2wd","name":"터보 하이브리드 (2WD)","price":0,"sub":"세제혜택 후 판매가격"},
      {"id":"hybrid4wd","name":"터보 하이브리드 (전자식 4WD)","price":0,"sub":"공식 4WD 판매가격 · 구동 추가금 포함"}
    ],
    "drivesByEngine": {
      "gas": [{"id":"2wd","name":"2WD","price":0,"sub":"전륜구동"},{"id":"4wd","name":"전자식 4WD","price":2320000,"sub":"+2,320,000원"}],
      "hybrid2wd": [{"id":"2wd","name":"2WD","price":0,"sub":"전륜구동"}],
      "hybrid4wd": [{"id":"4wd","name":"전자식 4WD","price":0,"sub":"트림가격에 4WD 구성 반영"}]
    },
    "seats": [{"id":"5","name":"5인승","price":0,"sub":"기본"},{"id":"6","name":"6인승","price":840000,"sub":"+840,000원"},{"id":"7","name":"7인승","price":690000,"sub":"+690,000원"}],
    "trimsByEngine": {
      "gas": [
        {"id":"prestige","name":"프레스티지","price":36410000},
        {"id":"noblesse","name":"노블레스","price":39660000},
        {"id":"signature","name":"시그니처","price":42470000},
        {"id":"xline","name":"X-Line","price":43410000},
        {"id":"black","name":"블랙 에디션","price":44410000}
      ],
      "hybrid2wd": [
        {"id":"prestige","name":"프레스티지","price":39630000,"sub":"세제혜택 후"},
        {"id":"noblesse","name":"노블레스","price":42990000,"sub":"세제혜택 후"},
        {"id":"signature","name":"시그니처","price":45760000,"sub":"세제혜택 후"},
        {"id":"xline","name":"X-Line","price":46700000,"sub":"세제혜택 후"},
        {"id":"black","name":"블랙 에디션","price":47950000,"sub":"세제혜택 후"}
      ],
      "hybrid4wd": [
        {"id":"prestige","name":"프레스티지","price":42950000,"sub":"전자식4WD 공식가격"},
        {"id":"noblesse","name":"노블레스","price":46310000,"sub":"전자식4WD 공식가격"},
        {"id":"signature","name":"시그니처","price":49080000,"sub":"전자식4WD 공식가격"},
        {"id":"xline","name":"X-Line","price":50020000,"sub":"전자식4WD 공식가격"},
        {"id":"black","name":"블랙 에디션","price":51270000,"sub":"전자식4WD 공식가격"}
      ]
    },
    "colors": [
      {"id":"white","name":"스노우 화이트 펄","price":80000,"color":"#f8f8f3"},
      {"id":"gray","name":"인터스텔라 그레이","price":0,"color":"#767b7f"},
      {"id":"black","name":"오로라 블랙 펄","price":0,"color":"#151515"},
      {"id":"green","name":"시티스케이프 그린","price":0,"color":"#475c55"},
      {"id":"bn4","name":"볼캐닉 샌드 브라운","price":0,"color":"#796759","code":"BN4"}
    ],
    "optionsByEngine": {
      "gas": {
        "prestige": [
          {"id":"style","name":"스타일","price":1240000},
          {"id":"cluster","name":"12.3인치 클러스터","price":590000},
          {"id":"drivewise","name":"드라이브 와이즈","price":1290000,"requires":"cluster","note":"12.3인치 클러스터 적용 시"},
          {"id":"hud","name":"HUD + 빌트인 캠 2","price":1190000,"requires":"cluster","note":"12.3인치 클러스터 적용 시"},
          {"id":"sunroof","name":"파노라마 선루프","price":1090000}
        ],
        "noblesse": [
          {"id":"style","name":"스타일","price":1140000},
          {"id":"drivewise","name":"드라이브 와이즈","price":1290000},
          {"id":"hud","name":"HUD + 빌트인 캠 2","price":1190000},
          {"id":"smart","name":"스마트 커넥트","price":600000},
          {"id":"krell","name":"KRELL 프리미엄 사운드","price":640000},
          {"id":"sunroof","name":"파노라마 선루프","price":1090000}
        ],
        "signature": [
          {"id":"comfort","name":"컴포트","price":600000},
          {"id":"drivewise","name":"드라이브 와이즈","price":1290000},
          {"id":"hud","name":"HUD + 빌트인 캠 2","price":1190000},
          {"id":"smart","name":"스마트 커넥트","price":500000},
          {"id":"krell","name":"KRELL 프리미엄 사운드","price":640000},
          {"id":"sunroof","name":"파노라마 선루프","price":1090000}
        ],
        "xline": [
          {"id":"comfort","name":"컴포트","price":600000},
          {"id":"drivewise","name":"드라이브 와이즈","price":1290000},
          {"id":"hud","name":"HUD + 빌트인 캠 2","price":1190000},
          {"id":"smart","name":"스마트 커넥트","price":500000},
          {"id":"krell","name":"KRELL 프리미엄 사운드","price":640000},
          {"id":"sunroof","name":"파노라마 선루프","price":1090000}
        ],
        "black": [
          {"id":"drivewise","name":"드라이브 와이즈","price":1290000},
          {"id":"hud","name":"HUD + 빌트인 캠 2","price":1190000},
          {"id":"smart","name":"스마트 커넥트","price":500000},
          {"id":"krell","name":"KRELL 프리미엄 사운드","price":640000},
          {"id":"sunroof","name":"파노라마 선루프","price":1090000}
        ]
      },
      "hybrid2wd": {
        "prestige": [
          {"id":"style","name":"스타일","price":1240000},
          {"id":"cluster","name":"12.3인치 클러스터","price":590000},
          {"id":"drivewise","name":"드라이브 와이즈","price":1290000,"requires":"cluster","note":"12.3인치 클러스터 선택 시"},
          {"id":"hud","name":"HUD + 빌트인 캠 2","price":1190000,"requires":"cluster","note":"12.3인치 클러스터 선택 시"},
          {"id":"sunroof","name":"파노라마 선루프","price":1090000}
        ],
        "noblesse": [
          {"id":"style","name":"스타일","price":1140000},
          {"id":"drivewise","name":"드라이브 와이즈","price":1290000},
          {"id":"hud","name":"HUD + 빌트인 캠 2","price":1190000},
          {"id":"smart","name":"스마트 커넥트","price":600000},
          {"id":"krell","name":"KRELL 프리미엄 사운드","price":640000},
          {"id":"sunroof","name":"파노라마 선루프","price":1090000}
        ],
        "signature": [
          {"id":"comfort","name":"컴포트","price":600000},
          {"id":"drivewise","name":"드라이브 와이즈","price":1290000},
          {"id":"hud","name":"HUD + 빌트인 캠 2","price":1190000},
          {"id":"smart","name":"스마트 커넥트","price":500000},
          {"id":"krell","name":"KRELL 프리미엄 사운드","price":640000},
          {"id":"sunroof","name":"파노라마 선루프","price":1090000}
        ],
        "xline": [
          {"id":"comfort","name":"컴포트","price":600000},
          {"id":"drivewise","name":"드라이브 와이즈","price":1290000},
          {"id":"hud","name":"HUD + 빌트인 캠 2","price":1190000},
          {"id":"smart","name":"스마트 커넥트","price":500000},
          {"id":"krell","name":"KRELL 프리미엄 사운드","price":640000},
          {"id":"sunroof","name":"파노라마 선루프","price":1090000}
        ],
        "black": [
          {"id":"drivewise","name":"드라이브 와이즈","price":1290000},
          {"id":"hud","name":"HUD + 빌트인 캠 2","price":1190000},
          {"id":"smart","name":"스마트 커넥트","price":500000},
          {"id":"krell","name":"KRELL 프리미엄 사운드","price":640000},
          {"id":"sunroof","name":"파노라마 선루프","price":1090000}
        ]
      },
      "hybrid4wd": {
        "prestige": [
          {"id":"style","name":"스타일","price":1240000},
          {"id":"cluster","name":"12.3인치 클러스터","price":590000},
          {"id":"drivewise","name":"드라이브 와이즈","price":1290000,"requires":"cluster","note":"12.3인치 클러스터 선택 시"},
          {"id":"hud","name":"HUD + 빌트인 캠 2","price":1190000,"requires":"cluster","note":"12.3인치 클러스터 선택 시"},
          {"id":"sunroof","name":"파노라마 선루프","price":1090000}
        ],
        "noblesse": [
          {"id":"style","name":"스타일","price":1140000},
          {"id":"drivewise","name":"드라이브 와이즈","price":1290000},
          {"id":"hud","name":"HUD + 빌트인 캠 2","price":1190000},
          {"id":"smart","name":"스마트 커넥트","price":600000},
          {"id":"krell","name":"KRELL 프리미엄 사운드","price":640000},
          {"id":"sunroof","name":"파노라마 선루프","price":1090000}
        ],
        "signature": [
          {"id":"comfort","name":"컴포트","price":600000},
          {"id":"drivewise","name":"드라이브 와이즈","price":1290000},
          {"id":"hud","name":"HUD + 빌트인 캠 2","price":1190000},
          {"id":"smart","name":"스마트 커넥트","price":500000},
          {"id":"krell","name":"KRELL 프리미엄 사운드","price":640000},
          {"id":"sunroof","name":"파노라마 선루프","price":1090000}
        ],
        "xline": [
          {"id":"comfort","name":"컴포트","price":600000},
          {"id":"drivewise","name":"드라이브 와이즈","price":1290000},
          {"id":"hud","name":"HUD + 빌트인 캠 2","price":1190000},
          {"id":"smart","name":"스마트 커넥트","price":500000},
          {"id":"krell","name":"KRELL 프리미엄 사운드","price":640000},
          {"id":"sunroof","name":"파노라마 선루프","price":1090000}
        ],
        "black": [
          {"id":"drivewise","name":"드라이브 와이즈","price":1290000},
          {"id":"hud","name":"HUD + 빌트인 캠 2","price":1190000},
          {"id":"smart","name":"스마트 커넥트","price":500000},
          {"id":"krell","name":"KRELL 프리미엄 사운드","price":640000},
          {"id":"sunroof","name":"파노라마 선루프","price":1090000}
        ]
      }
    },
    "priceSources": ["https://www.kia.com/kr/vehicles/sorento/price"]
  },

  sportage: {
    "brand": "KIA",
    "name": "The 2027 Sportage",
    "displayName": "2027 스포티지",
    "year": "2027년형 · 2026년 12월 1일 기아 공식 가격 기준",
    "type": "준중형 SUV",
    "image": "sportage.png",
    "engineHelp": "가솔린 · LPG · 터보 하이브리드를 선택할 수 있습니다. 엔진을 바꾸면 해당 파워트레인의 공식 트림가격으로 자동 변경됩니다.",
    "trimHelp": "하이브리드는 기아 공식 페이지의 세제혜택 후 판매가격을 기준으로 표시합니다.",
    "tax": {"rate":0.07,"vatIncluded":true},
    "engines": [
      {"id":"gas16","name":"1.6 가솔린 터보","price":0,"sub":"스마트스트림 G1.6 T-GDI · 8AT"},
      {"id":"lpg20","name":"2.0 LPG","price":0,"sub":"스마트스트림 L2.0 · 6단 자동변속기"},
      {"id":"hybrid","name":"터보 하이브리드","price":0,"sub":"스마트스트림 터보 하이브리드 · 6AT"}
    ],
    "drivesByEngine": {
      "gas16": [{"id":"2wd","name":"2WD","price":0,"sub":"전륜구동"},{"id":"4wd","name":"전자식 4WD","price":2230000,"sub":"+2,230,000원"}],
      "lpg20": [{"id":"2wd","name":"2WD","price":0,"sub":"LPG 모델"}],
      "hybrid": [{"id":"2wd","name":"2WD","price":0,"sub":"전륜구동"},{"id":"4wd","name":"전자식 4WD","price":2230000,"sub":"+2,230,000원"}]
    },
    "seats": [{"id":"5","name":"5인승","price":0,"sub":"기본"}],
    "trimsByEngine": {
      "gas16": [
        {"id":"prestige","name":"프레스티지","price":29440000,"sub":"1.6 가솔린 터보"},
        {"id":"noblesse","name":"노블레스","price":33220000,"sub":"1.6 가솔린 터보"},
        {"id":"signature","name":"시그니처","price":35570000,"sub":"1.6 가솔린 터보"},
        {"id":"xline","name":"X-Line","price":36220000,"sub":"X-Line 전용 외장"},
        {"id":"black","name":"블랙 에디션","price":35870000,"sub":"블랙 에디션 전용 외장·내장"}
      ],
      "lpg20": [
        {"id":"prestige","name":"프레스티지","price":30090000,"sub":"2.0 LPG"},
        {"id":"noblesse","name":"노블레스","price":33870000,"sub":"2.0 LPG"},
        {"id":"signature","name":"시그니처","price":36220000,"sub":"2.0 LPG"},
        {"id":"xline","name":"X-Line","price":36870000,"sub":"X-Line 전용 외장"}
      ],
      "hybrid": [
        {"id":"prestige","name":"프레스티지","price":34360000,"sub":"세제혜택 후"},
        {"id":"noblesse","name":"노블레스","price":38030000,"sub":"세제혜택 후"},
        {"id":"signature","name":"시그니처","price":40380000,"sub":"세제혜택 후"},
        {"id":"xline","name":"X-Line","price":41030000,"sub":"세제혜택 후 · X-Line"},
        {"id":"black","name":"블랙 에디션","price":40680000,"sub":"세제혜택 후 · 블랙 에디션"}
      ]
    },
    "colors": [
      {"id":"snow_white","name":"스노우 화이트 펄","price":80000,"color":"#F5F5F0"},
      {"id":"heritage_blue","name":"헤리티지 블루","price":0,"color":"#4B6676"},
      {"id":"wolf_gray","name":"울프 그레이","price":0,"color":"#898D8F"},
      {"id":"gravity_gray","name":"그래비티 그레이","price":0,"color":"#5D6163"},
      {"id":"fusion_black","name":"퓨전 블랙","price":0,"color":"#151718"},
      {"id":"shadow_matte_gray","name":"쉐도우 매트 그레이","price":300000,"color":"#747776","allowedTrims":["xline"]}
    ],
    "optionsByEngine": {
      "gas16": {
        "prestige": [
          {"id":"style","name":"스타일","price":690000},
          {"id":"comfort1","name":"컴포트Ⅰ","price":1040000},
          {"id":"builtincam","name":"빌트인 캠 2","price":450000},
          {"id":"sunroof","name":"파노라마 선루프","price":1190000}
        ],
        "noblesse": [
          {"id":"style","name":"스타일","price":890000},
          {"id":"comfort2","name":"컴포트Ⅱ","price":590000},
          {"id":"drivewise","name":"드라이브 와이즈","price":910000},
          {"id":"builtincam","name":"빌트인 캠 2","price":450000},
          {"id":"monitoring","name":"모니터링","price":1140000},
          {"id":"krell","name":"KRELL 프리미엄 사운드","price":590000},
          {"id":"hud","name":"헤드업 디스플레이","price":590000},
          {"id":"sunroof","name":"파노라마 선루프","price":1090000}
        ],
        "signature": [
          {"id":"wheel19","name":"19인치 전면가공 휠","price":250000},
          {"id":"premium","name":"프리미엄","price":640000},
          {"id":"drivewise","name":"드라이브 와이즈","price":910000},
          {"id":"builtincam","name":"빌트인 캠 2","price":450000},
          {"id":"monitoring","name":"모니터링","price":1140000},
          {"id":"krell","name":"KRELL 프리미엄 사운드","price":590000},
          {"id":"sunroof","name":"파노라마 선루프","price":1090000}
        ],
        "xline": [
          {"id":"premium","name":"프리미엄","price":640000},
          {"id":"drivewise","name":"드라이브 와이즈","price":910000},
          {"id":"builtincam","name":"빌트인 캠 2","price":450000},
          {"id":"monitoring","name":"모니터링","price":1140000},
          {"id":"krell","name":"KRELL 프리미엄 사운드","price":590000},
          {"id":"sunroof","name":"파노라마 선루프","price":1090000}
        ],
        "black": [
          {"id":"drivewise","name":"드라이브 와이즈","price":910000},
          {"id":"builtincam","name":"빌트인 캠 2","price":450000},
          {"id":"monitoring","name":"모니터링","price":1140000},
          {"id":"krell","name":"KRELL 프리미엄 사운드","price":590000},
          {"id":"sunroof","name":"파노라마 선루프","price":1090000}
        ]
      },
      "lpg20": {
        "prestige": [
          {"id":"style","name":"스타일","price":690000},
          {"id":"comfort1","name":"컴포트Ⅰ","price":1040000},
          {"id":"builtincam","name":"빌트인 캠 2","price":450000},
          {"id":"sunroof","name":"파노라마 선루프","price":1190000}
        ],
        "noblesse": [
          {"id":"style","name":"스타일","price":890000},
          {"id":"comfort2","name":"컴포트Ⅱ","price":590000},
          {"id":"drivewise","name":"드라이브 와이즈","price":910000},
          {"id":"builtincam","name":"빌트인 캠 2","price":450000},
          {"id":"monitoring","name":"모니터링","price":1140000},
          {"id":"krell","name":"KRELL 프리미엄 사운드","price":590000},
          {"id":"hud","name":"헤드업 디스플레이","price":590000},
          {"id":"sunroof","name":"파노라마 선루프","price":1090000}
        ],
        "signature": [
          {"id":"wheel19","name":"19인치 전면가공 휠","price":250000},
          {"id":"premium","name":"프리미엄","price":640000},
          {"id":"drivewise","name":"드라이브 와이즈","price":910000},
          {"id":"builtincam","name":"빌트인 캠 2","price":450000},
          {"id":"monitoring","name":"모니터링","price":1140000},
          {"id":"krell","name":"KRELL 프리미엄 사운드","price":590000},
          {"id":"sunroof","name":"파노라마 선루프","price":1090000}
        ],
        "xline": [
          {"id":"premium","name":"프리미엄","price":640000},
          {"id":"drivewise","name":"드라이브 와이즈","price":910000},
          {"id":"builtincam","name":"빌트인 캠 2","price":450000},
          {"id":"monitoring","name":"모니터링","price":1140000},
          {"id":"krell","name":"KRELL 프리미엄 사운드","price":590000},
          {"id":"sunroof","name":"파노라마 선루프","price":1090000}
        ]
      },
      "hybrid": {
        "prestige": [
          {"id":"style","name":"스타일","price":690000},
          {"id":"comfort1","name":"컴포트Ⅰ","price":1040000},
          {"id":"builtincam","name":"빌트인 캠 2","price":450000},
          {"id":"sunroof","name":"파노라마 선루프","price":1190000}
        ],
        "noblesse": [
          {"id":"style","name":"스타일","price":890000},
          {"id":"comfort2","name":"컴포트Ⅱ","price":590000},
          {"id":"drivewise","name":"드라이브 와이즈","price":910000},
          {"id":"builtincam","name":"빌트인 캠 2","price":450000},
          {"id":"monitoring","name":"모니터링","price":1140000},
          {"id":"krell","name":"KRELL 프리미엄 사운드","price":590000},
          {"id":"hud","name":"헤드업 디스플레이","price":590000},
          {"id":"sunroof","name":"파노라마 선루프","price":1090000}
        ],
        "signature": [
          {"id":"wheel19","name":"19인치 전면가공 휠","price":250000},
          {"id":"premium","name":"프리미엄","price":640000},
          {"id":"drivewise","name":"드라이브 와이즈","price":910000},
          {"id":"builtincam","name":"빌트인 캠 2","price":450000},
          {"id":"monitoring","name":"모니터링","price":1140000},
          {"id":"krell","name":"KRELL 프리미엄 사운드","price":590000},
          {"id":"sunroof","name":"파노라마 선루프","price":1090000}
        ],
        "xline": [
          {"id":"premium","name":"프리미엄","price":640000},
          {"id":"drivewise","name":"드라이브 와이즈","price":910000},
          {"id":"builtincam","name":"빌트인 캠 2","price":450000},
          {"id":"monitoring","name":"모니터링","price":1140000},
          {"id":"krell","name":"KRELL 프리미엄 사운드","price":590000},
          {"id":"sunroof","name":"파노라마 선루프","price":1090000}
        ],
        "black": [
          {"id":"drivewise","name":"드라이브 와이즈","price":910000},
          {"id":"builtincam","name":"빌트인 캠 2","price":450000},
          {"id":"monitoring","name":"모니터링","price":1140000},
          {"id":"krell","name":"KRELL 프리미엄 사운드","price":590000},
          {"id":"sunroof","name":"파노라마 선루프","price":1090000}
        ]
      }
    },
    "priceSources": ["https://www.kia.com/kr/vehicles/sportage/price"]
  },

  carnival: {
    "brand": "KIA",
    "name": "The 2027 Carnival",
    "displayName": "2027 카니발 / 7·9인승 하이루프",
    "year": "2027년형 · 2026년 12월 1일 기아 공식 가격 기준",
    "type": "대형 RV",
    "image": "carnival.png",
    "engineHelp": "터보 하이브리드 추가금은 9인승 455만 원, 7인승 450만 원이며 각 트림 가격에 포함되어 있습니다.",
    "trimHelp": "7·9인승 모두 노블레스, 시그니처, 블랙 에디션의 하이루프 모델을 선택할 수 있습니다. 하이루프는 전용 패키지와 화이트 펄(10만 원) 또는 블랙 펄을 선택합니다. 기아 순정 액세서리는 공식 가격표의 하이루프 제외 조건을 따릅니다.",
    "tax": {"rate":0.07,"vatIncluded":true},
    "engines": [{"id":"gas35","name":"3.5 가솔린","price":0,"sub":"스마트스트림 G3.5 GDI"},{"id":"hybrid","name":"터보 하이브리드","price":0,"sub":"1.6 터보 하이브리드"}],
    "drives": [{"id":"2wd","name":"2WD","price":0,"sub":"전륜구동"}],
    "seats": [{"id":"9","name":"9인승","price":0,"sub":"일반 9인승 / 하이루프 9인승"},{"id":"7","name":"7인승","price":0,"sub":"일반 7인승 / 하이루프 7인승"}],
    "trimsByEngineAndSeat": {
      "gas35": {
        "7": [
          {"id":"noblesse_outdoor","name":"노블레스 아웃도어","price":42830000,"sub":"3.5 가솔린 · 7인승"},
          {"id":"noblesse","name":"노블레스","price":43820000,"sub":"3.5 가솔린 · 7인승"},
          {"id":"signature","name":"시그니처","price":47380000,"sub":"3.5 가솔린 · 7인승"},
          {"id":"xline","name":"X-Line","price":47910000,"sub":"3.5 가솔린 · 7인승"},
          {"id":"black","name":"블랙 에디션","price":48510000,"sub":"3.5 가솔린 · 7인승"},
          {"id":"highroof_noblesse","name":"하이루프 노블레스","price":55220000,"sub":"3.5 가솔린 · 7인승 하이루프 · 2열 프리미엄 릴렉션 시트 기본"},
          {"id":"highroof_signature","name":"하이루프 시그니처","price":58780000,"sub":"3.5 가솔린 · 7인승 하이루프 · 2열 프리미엄 릴렉션 시트 기본"},
          {"id":"highroof_black","name":"하이루프 블랙 에디션","price":59910000,"sub":"3.5 가솔린 · 7인승 하이루프 · 2열 프리미엄 릴렉션 시트 기본"}
        ],
        "9": [
          {"id":"prestige","name":"프레스티지","price":36860000,"sub":"3.5 가솔린 · 9인승"},
          {"id":"noblesse","name":"노블레스","price":41210000,"sub":"3.5 가솔린 · 9인승"},
          {"id":"signature","name":"시그니처","price":44560000,"sub":"3.5 가솔린 · 9인승"},
          {"id":"xline","name":"X-Line","price":45320000,"sub":"3.5 가솔린 · 9인승"},
          {"id":"black","name":"블랙 에디션","price":45920000,"sub":"3.5 가솔린 · 9인승"},
          {"id":"highroof_noblesse","name":"하이루프 노블레스","price":52610000,"sub":"3.5 가솔린 · 9인승 하이루프"},
          {"id":"highroof_signature","name":"하이루프 시그니처","price":55960000,"sub":"3.5 가솔린 · 9인승 하이루프"},
          {"id":"highroof_black","name":"하이루프 블랙 에디션","price":57320000,"sub":"3.5 가솔린 · 9인승 하이루프"}
        ]
      },
      "hybrid": {
        "7": [
          {"id":"noblesse_outdoor","name":"노블레스 아웃도어","price":47330000,"sub":"터보 하이브리드 · 7인승"},
          {"id":"noblesse","name":"노블레스","price":48320000,"sub":"터보 하이브리드 · 7인승"},
          {"id":"signature","name":"시그니처","price":51880000,"sub":"터보 하이브리드 · 7인승"},
          {"id":"xline","name":"X-Line","price":52410000,"sub":"터보 하이브리드 · 7인승"},
          {"id":"black","name":"블랙 에디션","price":53010000,"sub":"터보 하이브리드 · 7인승"},
          {"id":"highroof_noblesse","name":"하이루프 노블레스","price":59720000,"sub":"1.6 터보 하이브리드(+4,500,000원 반영) · 7인승 하이루프 · 2열 프리미엄 릴렉션 시트 기본"},
          {"id":"highroof_signature","name":"하이루프 시그니처","price":63280000,"sub":"1.6 터보 하이브리드(+4,500,000원 반영) · 7인승 하이루프 · 2열 프리미엄 릴렉션 시트 기본"},
          {"id":"highroof_black","name":"하이루프 블랙 에디션","price":64410000,"sub":"1.6 터보 하이브리드(+4,500,000원 반영) · 7인승 하이루프 · 2열 프리미엄 릴렉션 시트 기본"}
        ],
        "9": [
          {"id":"prestige","name":"프레스티지","price":41410000,"sub":"터보 하이브리드 · 9인승"},
          {"id":"noblesse","name":"노블레스","price":45760000,"sub":"터보 하이브리드 · 9인승"},
          {"id":"signature","name":"시그니처","price":49110000,"sub":"터보 하이브리드 · 9인승"},
          {"id":"xline","name":"X-Line","price":49870000,"sub":"터보 하이브리드 · 9인승"},
          {"id":"black","name":"블랙 에디션","price":50470000,"sub":"터보 하이브리드 · 9인승"},
          {"id":"highroof_noblesse","name":"하이루프 노블레스","price":57160000,"sub":"터보 하이브리드 · 9인승 하이루프"},
          {"id":"highroof_signature","name":"하이루프 시그니처","price":60510000,"sub":"터보 하이브리드 · 9인승 하이루프"},
          {"id":"highroof_black","name":"하이루프 블랙 에디션","price":61870000,"sub":"터보 하이브리드 · 9인승 하이루프"}
        ]
      }
    },
    "colors": [
      {"id":"panthera_metal","name":"판테라 메탈","price":0,"color":"#4C5052","allowedTrims":["black","noblesse","noblesse_outdoor","prestige","signature","xline"]},
      {"id":"ceramic_silver","name":"세라믹 실버","price":0,"color":"#A6A8A7","allowedTrims":["xline"]},
      {"id":"ivory_silver","name":"아이보리 실버","price":0,"color":"#C9C7BF","allowedTrims":["black","noblesse","noblesse_outdoor","prestige","signature","xline"]},
      {"id":"snow_white","name":"스노우 화이트 펄","price":80000,"color":"#F5F5F0","allowedTrims":["black","noblesse","noblesse_outdoor","prestige","signature","xline"]},
      {"id":"aurora_black","name":"오로라 블랙 펄","price":0,"color":"#151617"},
      {"id":"snow_white_highroof","name":"스노우 화이트 펄 (하이루프 전용)","price":100000,"color":"#F5F5F0","allowedTrims":["highroof_noblesse","highroof_signature","highroof_black"]}
    ],
    "optionsBySeat": {
      "7": {
        "noblesse": [
          {"id":"style","name":"스타일","price":470000},
          {"id":"comfort","name":"컴포트","price":1190000},
          {"id":"smart","name":"스마트 커넥트","price":790000},
          {"id":"drivewise","name":"드라이브 와이즈","price":790000},
          {"id":"monitoring","name":"모니터링 팩","price":1270000},
          {"id":"hud","name":"HUD + 빌트인 캠 2","price":1270000},
          {"id":"sunroof","name":"듀얼 선루프","price":840000}
        ],
        "noblesse_outdoor": [
          {"id":"style","name":"스타일","price":470000},
          {"id":"smart","name":"스마트 커넥트","price":790000},
          {"id":"drivewise","name":"드라이브 와이즈","price":790000},
          {"id":"monitoring","name":"모니터링 팩","price":1270000},
          {"id":"hud","name":"HUD + 빌트인 캠 2","price":1270000},
          {"id":"sunroof","name":"듀얼 선루프","price":840000}
        ],
        "signature": [
          {"id":"style","name":"스타일","price":470000},
          {"id":"comfort","name":"컴포트","price":1190000},
          {"id":"smart","name":"스마트 커넥트","price":790000},
          {"id":"drivewise","name":"드라이브 와이즈","price":790000},
          {"id":"monitoring","name":"모니터링 팩","price":1270000},
          {"id":"hud","name":"HUD + 빌트인 캠 2","price":1270000},
          {"id":"bose","name":"BOSE 프리미엄 사운드","price":950000},
          {"id":"sunroof","name":"듀얼 선루프","price":840000}
        ],
        "xline": [
          {"id":"comfort","name":"컴포트","price":1190000},
          {"id":"smart","name":"스마트 커넥트","price":790000},
          {"id":"drivewise","name":"드라이브 와이즈","price":790000},
          {"id":"monitoring","name":"모니터링 팩","price":1270000},
          {"id":"hud","name":"HUD + 빌트인 캠 2","price":1270000},
          {"id":"bose","name":"BOSE 프리미엄 사운드","price":950000},
          {"id":"sunroof","name":"듀얼 선루프","price":840000},
          {"id":"xline_step","name":"X-Line 전용 사이드 스텝 / LED 테일게이트 램프","price":560000}
        ],
        "black": [
          {"id":"comfort","name":"컴포트","price":1190000},
          {"id":"smart","name":"스마트 커넥트","price":790000},
          {"id":"drivewise","name":"드라이브 와이즈","price":790000},
          {"id":"monitoring","name":"모니터링 팩","price":1270000},
          {"id":"hud","name":"HUD + 빌트인 캠 2","price":1270000},
          {"id":"bose","name":"BOSE 프리미엄 사운드","price":950000},
          {"id":"sunroof","name":"듀얼 선루프","price":840000}
        ],
        "highroof_noblesse": [
          {"id":"style","name":"스타일","price":470000,"note":"프로젝션 LED 헤드램프, LED 포그램프, 프론트 LED 턴시그널램프 · 19인치 휠은 기본"},
          {"id":"comfort","name":"컴포트(하이루프 7인승)","price":1190000,"note":"2열 다이내믹 바디케어시트, UV-C 살균 암레스트 수납함, 에어컨 광촉매 살균 시스템, 항균 처리 고성능 콤비 필터"},
          {"id":"drivewise_monitoring","name":"드라이브 와이즈 & 모니터링 팩","price":2060000,"note":"드라이브 와이즈와 모니터링 팩 묶음 · 고속도로 주행 보조 2, 서라운드 뷰, 후측방 모니터, 원격 스마트 주차 보조 등"},
          {"id":"smart_hud_cam","name":"스마트 커넥트 & HUD + 빌트인 캠 2","price":2060000,"note":"지문 인증 시스템, 디지털 센터 미러, 헤드업 디스플레이, 빌트인 캠 2, 증강현실 내비게이션"}
        ],
        "highroof_signature": [
          {"id":"style","name":"스타일","price":470000,"note":"프로젝션 LED 헤드램프, LED 포그램프, 프론트 LED 턴시그널램프 · 19인치 휠은 기본"},
          {"id":"comfort","name":"컴포트(하이루프 7인승)","price":1190000,"note":"2열 다이내믹 바디케어시트, UV-C 살균 암레스트 수납함, 에어컨 광촉매 살균 시스템, 항균 처리 고성능 콤비 필터"},
          {"id":"drivewise_monitoring","name":"드라이브 와이즈 & 모니터링 팩","price":2060000,"note":"드라이브 와이즈와 모니터링 팩 묶음 · 고속도로 주행 보조 2, 서라운드 뷰, 후측방 모니터, 원격 스마트 주차 보조 등"},
          {"id":"smart_hud_cam","name":"스마트 커넥트 & HUD + 빌트인 캠 2","price":2060000,"note":"지문 인증 시스템, 디지털 센터 미러, 헤드업 디스플레이, 빌트인 캠 2, 증강현실 내비게이션"},
          {"id":"bose","name":"BOSE 프리미엄 사운드","price":950000,"note":"BOSE 프리미엄 사운드(12스피커, 외장앰프) · 선택 시 도어타입 러기지 트레이 미적용"}
        ],
        "highroof_black": [
          {"id":"comfort","name":"컴포트(하이루프 7인승)","price":1190000,"note":"2열 다이내믹 바디케어시트, UV-C 살균 암레스트 수납함, 에어컨 광촉매 살균 시스템, 항균 처리 고성능 콤비 필터"},
          {"id":"drivewise_monitoring","name":"드라이브 와이즈 & 모니터링 팩","price":2060000,"note":"드라이브 와이즈와 모니터링 팩 묶음 · 고속도로 주행 보조 2, 서라운드 뷰, 후측방 모니터, 원격 스마트 주차 보조 등"},
          {"id":"smart_hud_cam","name":"스마트 커넥트 & HUD + 빌트인 캠 2","price":2060000,"note":"지문 인증 시스템, 디지털 센터 미러, 헤드업 디스플레이, 빌트인 캠 2, 증강현실 내비게이션"},
          {"id":"bose","name":"BOSE 프리미엄 사운드","price":950000,"note":"BOSE 프리미엄 사운드(12스피커, 외장앰프) · 선택 시 도어타입 러기지 트레이 미적용"}
        ]
      },
      "9": {
        "prestige": [
          {"id":"convenience","name":"컨비니언스","price":1100000},
          {"id":"style","name":"스타일","price":700000},
          {"id":"cluster","name":"12.3인치 클러스터","price":600000},
          {"id":"drivewise","name":"드라이브 와이즈","price":1200000,"requires":"cluster","note":"12.3인치 클러스터 적용 시"},
          {"id":"monitoring","name":"모니터링 팩","price":900000,"requires":"cluster","note":"12.3인치 클러스터 적용 시"}
        ],
        "noblesse": [
          {"id":"style","name":"스타일","price":700000},
          {"id":"comfort","name":"컴포트","price":1460000},
          {"id":"smart","name":"스마트 커넥트","price":750000},
          {"id":"drivewise","name":"드라이브 와이즈","price":750000},
          {"id":"monitoring","name":"모니터링 팩","price":1200000},
          {"id":"hud","name":"HUD + 빌트인 캠 2","price":1200000},
          {"id":"sunroof","name":"듀얼 선루프","price":800000}
        ],
        "signature": [
          {"id":"style","name":"스타일","price":700000},
          {"id":"comfort","name":"컴포트","price":1460000},
          {"id":"smart","name":"스마트 커넥트","price":750000},
          {"id":"drivewise","name":"드라이브 와이즈","price":750000},
          {"id":"monitoring","name":"모니터링 팩","price":1200000},
          {"id":"hud","name":"HUD + 빌트인 캠 2","price":1200000},
          {"id":"bose","name":"BOSE 프리미엄 사운드","price":900000},
          {"id":"sunroof","name":"듀얼 선루프","price":800000}
        ],
        "xline": [
          {"id":"comfort","name":"컴포트","price":1460000},
          {"id":"smart","name":"스마트 커넥트","price":750000},
          {"id":"drivewise","name":"드라이브 와이즈","price":750000},
          {"id":"monitoring","name":"모니터링 팩","price":1200000},
          {"id":"hud","name":"HUD + 빌트인 캠 2","price":1200000},
          {"id":"bose","name":"BOSE 프리미엄 사운드","price":900000},
          {"id":"sunroof","name":"듀얼 선루프","price":800000},
          {"id":"xline_step","name":"X-Line 전용 사이드 스텝 / LED 테일게이트 램프","price":570000}
        ],
        "black": [
          {"id":"comfort","name":"컴포트","price":1460000},
          {"id":"smart","name":"스마트 커넥트","price":750000},
          {"id":"drivewise","name":"드라이브 와이즈","price":750000},
          {"id":"monitoring","name":"모니터링 팩","price":1200000},
          {"id":"hud","name":"HUD + 빌트인 캠 2","price":1200000},
          {"id":"bose","name":"BOSE 프리미엄 사운드","price":900000},
          {"id":"sunroof","name":"듀얼 선루프","price":800000}
        ],
        "highroof_noblesse": [
          {"id":"style","name":"스타일","price":700000,"note":"19인치 휠 및 프로젝션 LED 헤드램프 등"},
          {"id":"comfort","name":"컴포트 (하이루프 9인승)","price":1460000},
          {"id":"drivewise_monitoring","name":"드라이브 와이즈 & 모니터링 팩","price":1950000},
          {"id":"smart_hud_cam","name":"스마트 커넥트 & HUD + 빌트인 캠 2","price":1950000}
        ],
        "highroof_signature": [
          {"id":"style","name":"스타일","price":700000,"note":"19인치 휠 및 프로젝션 LED 헤드램프 등"},
          {"id":"comfort","name":"컴포트 (하이루프 9인승)","price":1460000},
          {"id":"drivewise_monitoring","name":"드라이브 와이즈 & 모니터링 팩","price":1950000},
          {"id":"smart_hud_cam","name":"스마트 커넥트 & HUD + 빌트인 캠 2","price":1950000},
          {"id":"bose","name":"BOSE 프리미엄 사운드","price":900000}
        ],
        "highroof_black": [
          {"id":"comfort","name":"컴포트 (하이루프 9인승)","price":1460000},
          {"id":"drivewise_monitoring","name":"드라이브 와이즈 & 모니터링 팩","price":1950000},
          {"id":"smart_hud_cam","name":"스마트 커넥트 & HUD + 빌트인 캠 2","price":1950000},
          {"id":"bose","name":"BOSE 프리미엄 사운드","price":900000}
        ]
      }
    },
    "priceSources": ["https://www.kia.com/kr/vehicles/carnival/price","https://www.kia.com/content/dam/kwp/kr/ko/vehicles/pdf/price/price_carnival.pdf"]
  },

  ev9gt: {
    "brand": "KIA",
    "name": "The 2026 Kia EV9 GT",
    "displayName": "EV9 GT",
    "year": "2026년 10월 1일 공식 가격 기준",
    "type": "고성능 대형 전기 SUV · GT 4WD",
    "image": "ev9gt.png",
    "engineHelp": "기아 공식 EV9 GT 가격표 기준 99.8kWh 배터리와 374kW 듀얼 모터 4WD(전륜 139kW / 후륜 235kW) 구성입니다.",
    "trimHelp": "EV9 GT는 GT 4WD 단일 트림, 6인승으로 운영됩니다. 세제혜택 후 공식 판매가격을 사용합니다.",
    "tax": {"rate":0.07,"vatIncluded":true},
    "engines": [{"id":"gt","name":"GT","price":0,"sub":"99.8kWh · 374kW 듀얼 모터"}],
    "drivesByEngine": {"gt":[{"id":"4wd","name":"4WD","price":0,"sub":"전륜 139kW + 후륜 235kW · 기본"}]},
    "seats": [{"id":"6","name":"6인승","price":0,"sub":"2열 독립 프리미엄 릴렉션 시트 · 기본"}],
    "trimsByEngine": {"gt":[{"id":"gt","name":"GT","price":84740000,"sub":"세제혜택 후"}]},
    "colors": [
      {"id":"panthera_matte","name":"판테라 매트 메탈","price":490000,"color":"#454849","excludesOptions":["style_plus"]},
      {"id":"snow_white","name":"스노우 화이트 펄","price":100000,"color":"#F4F4EF"},
      {"id":"pebble_gray","name":"페블 그레이","price":0,"color":"#999A96"},
      {"id":"panthera_metal","name":"판테라 메탈","price":0,"color":"#4C5052"},
      {"id":"aurora_black","name":"오로라 블랙 펄","price":0,"color":"#151617"}
    ],
    "optionsByEngine": {
      "gt": {
        "gt": [{"id":"style_plus","name":"스타일 플러스","price":1980000,"excludesColors":["panthera_matte"],"note":"무광 외장 칼라 동시 선택 불가"},{"id":"dual_sunroof","name":"듀얼 선루프","price":1190000}]
      }
    },
    "evEngineIds": ["gt"],
    "evAcquisitionTaxReduction": 1400000
  },

  ev9: {
    "brand": "KIA",
    "name": "The 2026 EV9",
    "displayName": "EV9",
    "year": "2026년 12월 1일 기아 공식 가격 기준",
    "type": "대형 전기 SUV · Standard · Long Range",
    "image": "ev9.png",
    "engineHelp": "기아 공식 판매구조에 맞춰 2WD 스탠다드(76.1kWh), 2WD 롱레인지(99.8kWh), 4WD 롱레인지(99.8kWh)를 분리했습니다. EV9 GT는 별도 공식 모델이라 포함하지 않습니다.",
    "trimHelp": "세제혜택 후 7인승 기본가입니다. 6인승은 선택품목에서 고릅니다. 스위블과 릴렉션은 함께 적용할 수 없습니다.",
    "tax": {"rate":0.07,"vatIncluded":true},
    "engines": [
      {"id":"standard_2wd","name":"2WD 스탠다드","price":0,"sub":"76.1kWh · 싱글 모터 2WD"},
      {"id":"longrange_2wd","name":"2WD 롱레인지","price":0,"sub":"99.8kWh · 싱글 모터 2WD"},
      {"id":"longrange_4wd","name":"4WD 롱레인지","price":0,"sub":"99.8kWh · 듀얼 모터 4WD"}
    ],
    "drivesByEngine": {"standard_2wd":[{"id":"2wd","name":"2WD","price":0}],"longrange_2wd":[{"id":"2wd","name":"2WD","price":0}],"longrange_4wd":[{"id":"4wd","name":"4WD","price":0}]},
    "seats": [{"id":"7","name":"7인승","price":0,"sub":"기본 · 6인승 변경은 선택품목에서 적용"}],
    "trimsByEngine": {
      "standard_2wd": [
        {"id":"light","name":"라이트","price":61970000,"sub":"세제혜택 후"},
        {"id":"air","name":"에어","price":64120000,"sub":"세제혜택 후"},
        {"id":"earth","name":"어스","price":68910000,"sub":"세제혜택 후"}
      ],
      "longrange_2wd": [
        {"id":"light","name":"라이트","price":66420000,"sub":"세제혜택 후"},
        {"id":"air","name":"에어","price":68570000,"sub":"세제혜택 후"},
        {"id":"earth","name":"어스","price":73360000,"sub":"세제혜택 후"}
      ],
      "longrange_4wd": [
        {"id":"light","name":"라이트","price":69900000,"sub":"세제혜택 후"},
        {"id":"air","name":"에어","price":72050000,"sub":"세제혜택 후"},
        {"id":"earth","name":"어스","price":76890000,"sub":"세제혜택 후"},
        {"id":"gtline","name":"GT-Line","price":79170000,"sub":"세제혜택 후"}
      ]
    },
    "colors": [
      {"id":"snow_white","name":"스노우 화이트 펄","price":100000,"color":"#F4F4EF"},
      {"id":"pebble_gray","name":"페블 그레이","price":0,"color":"#999A96"},
      {"id":"panthera_metal","name":"판테라 메탈","price":0,"color":"#4C5052"},
      {"id":"aurora_black","name":"오로라 블랙 펄","price":0,"color":"#151617"},
      {"id":"iceberg_green","name":"아이스버그 그린","price":0,"color":"#9DACA4"},
      {"id":"ocean_blue","name":"오션 블루","price":0,"color":"#34596F"},
      {"id":"ivory_matte","name":"아이보리 매트 실버","price":490000,"color":"#C6C2B8","excludesOptions":["style"]}
    ],
    "optionsByEngine": {
      "standard_2wd": {
        "light": [
          {"id":"seat6","name":"6인승","price":490000,"seatLabel":"6인승"},
          {"id":"convenience","name":"컨비니언스","price":1090000},
          {"id":"hud","name":"헤드업 디스플레이","price":590000},
          {"id":"builtincam2","name":"빌트인 캠 2","price":590000},
          {"id":"monitoring_plus","name":"모니터링 플러스","price":1980000}
        ],
        "air": [
          {"id":"seat6","name":"6인승","price":490000,"seatLabel":"6인승"},
          {"id":"convenience","name":"컨비니언스","price":1090000},
          {"id":"hud","name":"헤드업 디스플레이","price":590000},
          {"id":"style","name":"스타일","price":1480000,"excludesColors":["ivory_matte"],"note":"무광 외장과 동시 선택 불가"},
          {"id":"meridian","name":"메리디안 프리미엄 사운드","price":1190000},
          {"id":"builtincam2","name":"빌트인 캠 2","price":590000},
          {"id":"dual_sunroof","name":"듀얼 선루프","price":1190000}
        ],
        "earth": [
          {"id":"seat6","name":"6인승","price":490000,"seatLabel":"6인승"},
          {"id":"style","name":"스타일","price":1480000,"excludesColors":["ivory_matte"],"note":"무광 외장과 동시 선택 불가"},
          {"id":"builtincam2","name":"빌트인 캠 2","price":590000},
          {"id":"dual_sunroof","name":"듀얼 선루프","price":1190000}
        ]
      },
      "longrange_2wd": {
        "light": [
          {"id":"seat6","name":"6인승","price":490000,"seatLabel":"6인승"},
          {"id":"convenience","name":"컨비니언스","price":1090000},
          {"id":"hud","name":"헤드업 디스플레이","price":590000},
          {"id":"wheel20","name":"20인치 휠","price":590000},
          {"id":"builtincam2","name":"빌트인 캠 2","price":590000},
          {"id":"monitoring_plus","name":"모니터링 플러스","price":1980000}
        ],
        "air": [
          {"id":"seat6","name":"6인승","price":490000,"seatLabel":"6인승"},
          {"id":"convenience","name":"컨비니언스","price":1090000},
          {"id":"hud","name":"헤드업 디스플레이","price":590000},
          {"id":"style","name":"스타일","price":1480000,"excludesColors":["ivory_matte"],"note":"무광 외장과 동시 선택 불가"},
          {"id":"wheel20","name":"20인치 휠","price":590000},
          {"id":"meridian","name":"메리디안 프리미엄 사운드","price":1190000},
          {"id":"builtincam2","name":"빌트인 캠 2","price":590000},
          {"id":"dual_sunroof","name":"듀얼 선루프","price":1190000}
        ],
        "earth": [
          {"id":"seat6","name":"6인승","price":490000,"seatLabel":"6인승"},
          {"id":"style","name":"스타일","price":1480000,"excludesColors":["ivory_matte"],"note":"무광 외장과 동시 선택 불가"},
          {"id":"wheel20","name":"20인치 휠","price":590000},
          {"id":"builtincam2","name":"빌트인 캠 2","price":590000},
          {"id":"dual_sunroof","name":"듀얼 선루프","price":1190000}
        ]
      },
      "longrange_4wd": {
        "light": [
          {"id":"seat6_swivel","name":"6인승 (스위블)","price":1140000,"seatLabel":"6인승 (스위블)"},
          {"id":"convenience","name":"컨비니언스","price":1090000},
          {"id":"hud","name":"헤드업 디스플레이","price":590000},
          {"id":"wheel21","name":"21인치 휠","price":1190000},
          {"id":"builtincam2","name":"빌트인 캠 2","price":590000},
          {"id":"monitoring_plus","name":"모니터링 플러스","price":1980000}
        ],
        "air": [
          {"id":"seat6_swivel","name":"6인승 (스위블)","price":1140000,"seatLabel":"6인승 (스위블)","excludes":["seat6_relax"]},
          {"id":"seat6_relax","name":"6인승 (릴렉션)","price":2470000,"excludes":["seat6_swivel"],"seatLabel":"6인승 (릴렉션)"},
          {"id":"convenience","name":"컨비니언스","price":1090000},
          {"id":"hud","name":"헤드업 디스플레이","price":590000},
          {"id":"style","name":"스타일","price":1480000,"excludesColors":["ivory_matte"],"note":"무광 외장과 동시 선택 불가"},
          {"id":"wheel21","name":"21인치 휠","price":1190000},
          {"id":"meridian","name":"메리디안 프리미엄 사운드","price":1190000},
          {"id":"builtincam2","name":"빌트인 캠 2","price":590000},
          {"id":"dual_sunroof","name":"듀얼 선루프","price":1190000}
        ],
        "earth": [
          {"id":"seat6_swivel","name":"6인승 (스위블)","price":1140000,"seatLabel":"6인승 (스위블)","excludes":["seat6_relax"]},
          {"id":"seat6_relax","name":"6인승 (릴렉션)","price":1980000,"excludes":["seat6_swivel"],"seatLabel":"6인승 (릴렉션)"},
          {"id":"style","name":"스타일","price":1480000,"excludesColors":["ivory_matte"],"note":"무광 외장과 동시 선택 불가"},
          {"id":"wheel21","name":"21인치 휠","price":1190000},
          {"id":"builtincam2","name":"빌트인 캠 2","price":590000},
          {"id":"dual_sunroof","name":"듀얼 선루프","price":1190000}
        ],
        "gtline": [
          {"id":"seat6_swivel","name":"6인승 (스위블)","price":1140000,"seatLabel":"6인승 (스위블)","excludes":["seat6_relax"]},
          {"id":"seat6_relax","name":"6인승 (릴렉션)","price":1980000,"excludes":["seat6_swivel"],"seatLabel":"6인승 (릴렉션)"},
          {"id":"style","name":"스타일","price":690000,"excludesColors":["ivory_matte"],"note":"무광 외장과 동시 선택 불가"},
          {"id":"builtincam2","name":"빌트인 캠 2","price":590000},
          {"id":"dual_sunroof","name":"듀얼 선루프","price":1190000},
          {"id":"hightech","name":"하이테크","price":1980000}
        ]
      }
    },
    "evEngineIds": ["standard_2wd","longrange_2wd","longrange_4wd"],
    "evAcquisitionTaxReduction": 1400000,
    "priceSources": ["https://www.kia.com/kr/vehicles/ev9/price"]
  },

  ev6: {
    "brand": "KIA",
    "name": "The 2027 EV6",
    "displayName": "EV6",
    "year": "2027년형 · 2026년 12월 1일 기아 공식 가격 기준",
    "type": "전기 크로스오버 · Standard · Long Range",
    "image": "ev6.png",
    "engineHelp": "스탠다드 63.0kWh와 롱레인지 84.0kWh 중 선택합니다. 듀얼 모터 4WD, 20인치 휠, 스마트 커넥트는 롱레인지 전용입니다.",
    "trimHelp": "라이트 · 에어 · 어스 · GT-Line의 세제혜택 후 공식 판매가격을 사용합니다. GT-Line은 롱레인지에서만 운영됩니다.",
    "tax": {"rate":0.07,"vatIncluded":true},
    "engines": [{"id":"standard","name":"스탠다드","price":0,"sub":"63.0kWh · 2WD 기본"},{"id":"longrange","name":"롱레인지","price":0,"sub":"84.0kWh · 2WD 기본"}],
    "drivesByEngine": {"standard":[{"id":"2wd","name":"2WD","price":0,"sub":"기본"}],"longrange":[{"id":"2wd","name":"2WD","price":0,"sub":"4WD는 선택품목에서 적용"}]},
    "seats": [{"id":"5","name":"5인승","price":0,"sub":"기본"}],
    "trimsByEngine": {
      "standard": [
        {"id":"light","name":"라이트","price":43600000,"sub":"세제혜택 후"},
        {"id":"air","name":"에어","price":48600000,"sub":"세제혜택 후"},
        {"id":"earth","name":"어스","price":52600000,"sub":"세제혜택 후"}
      ],
      "longrange": [
        {"id":"light","name":"라이트","price":47600000,"sub":"세제혜택 후"},
        {"id":"air","name":"에어","price":52600000,"sub":"세제혜택 후"},
        {"id":"earth","name":"어스","price":56600000,"sub":"세제혜택 후"},
        {"id":"gtline","name":"GT-Line","price":57200000,"sub":"세제혜택 후"}
      ]
    },
    "colors": [
      {"id":"snow_white","name":"스노우 화이트 펄","price":80000,"color":"#F5F5F0"},
      {"id":"aurora_black","name":"오로라 블랙 펄","price":0,"color":"#151617"},
      {"id":"runway_red","name":"런웨이 레드","price":0,"color":"#8B3032"},
      {"id":"interstellar_gray","name":"인터스텔라 그레이","price":0,"color":"#555A5C","allowedTrims":["light","air","earth"]},
      {"id":"ivory_matte","name":"아이보리 매트 실버","price":300000,"color":"#C6C2B8","allowedTrims":["light","air","earth"]},
      {"id":"moonscape_matte","name":"문스케이프 매트 그레이","price":300000,"color":"#767A7A","allowedTrims":["light","air","earth"]},
      {"id":"yacht_blue","name":"요트 블루","price":0,"color":"#2E536F","allowedTrims":["light","air","earth"]},
      {"id":"wolf_gray","name":"울프 그레이","price":0,"color":"#898D8F","allowedTrims":["gtline"]},
      {"id":"yacht_matte_blue","name":"요트 매트 블루","price":300000,"color":"#49667A","allowedTrims":["gtline"]}
    ],
    "optionsByEngine": {
      "standard": {
        "light": [
          {"id":"power_tailgate","name":"스마트 파워테일게이트","price":400000},
          {"id":"drivewise","name":"드라이브 와이즈","price":1100000},
          {"id":"convenience1","name":"컨비니언스 I","price":500000},
          {"id":"convenience2","name":"컨비니언스 II","price":900000}
        ],
        "air": [
          {"id":"drivewise","name":"드라이브 와이즈","price":650000},
          {"id":"comfort","name":"컴포트","price":1040000},
          {"id":"hightech","name":"하이테크","price":690000},
          {"id":"premium","name":"프리미엄","price":1040000},
          {"id":"monitoring","name":"모니터링","price":790000,"requires":"premium","note":"프리미엄 적용 시 선택 가능"},
          {"id":"builtincam","name":"빌트인 캠 2","price":450000}
        ],
        "earth": [
          {"id":"drivewise","name":"드라이브 와이즈","price":650000},
          {"id":"meridian","name":"메리디안 프리미엄 사운드","price":990000},
          {"id":"sunroof","name":"와이드 선루프","price":640000},
          {"id":"builtincam","name":"빌트인 캠 2","price":450000}
        ]
      },
      "longrange": {
        "light": [
          {"id":"power_tailgate","name":"스마트 파워테일게이트","price":400000},
          {"id":"drivewise","name":"드라이브 와이즈","price":1100000},
          {"id":"convenience1","name":"컨비니언스 I","price":500000},
          {"id":"convenience2","name":"컨비니언스 II","price":900000},
          {"id":"awd","name":"듀얼 모터 4WD","price":2470000,"driveLabel":"듀얼 모터 4WD"},
          {"id":"wheel20","name":"20인치 휠&타이어","price":400000}
        ],
        "air": [
          {"id":"drivewise","name":"드라이브 와이즈","price":650000},
          {"id":"comfort","name":"컴포트","price":1040000},
          {"id":"hightech","name":"하이테크","price":690000},
          {"id":"premium","name":"프리미엄","price":1040000},
          {"id":"monitoring","name":"모니터링","price":790000,"requires":"premium","note":"프리미엄 적용 시 선택 가능"},
          {"id":"builtincam","name":"빌트인 캠 2","price":450000},
          {"id":"awd","name":"듀얼 모터 4WD","price":2470000,"driveLabel":"듀얼 모터 4WD"},
          {"id":"smartconnect","name":"스마트 커넥트","price":650000},
          {"id":"wheel20","name":"20인치 휠&타이어","price":400000}
        ],
        "earth": [
          {"id":"drivewise","name":"드라이브 와이즈","price":650000},
          {"id":"meridian","name":"메리디안 프리미엄 사운드","price":990000},
          {"id":"sunroof","name":"와이드 선루프","price":640000},
          {"id":"builtincam","name":"빌트인 캠 2","price":450000},
          {"id":"awd","name":"듀얼 모터 4WD","price":2470000,"driveLabel":"듀얼 모터 4WD"},
          {"id":"smartconnect","name":"스마트 커넥트","price":700000},
          {"id":"wheel20","name":"20인치 휠&타이어","price":400000}
        ],
        "gtline": [
          {"id":"drivewise","name":"드라이브 와이즈","price":650000},
          {"id":"meridian","name":"메리디안 프리미엄 사운드","price":990000},
          {"id":"sunroof","name":"와이드 선루프","price":640000},
          {"id":"builtincam","name":"빌트인 캠 2","price":450000},
          {"id":"awd","name":"듀얼 모터 4WD","price":2470000,"driveLabel":"듀얼 모터 4WD"},
          {"id":"smartconnect","name":"스마트 커넥트","price":700000},
          {"id":"wheel20","name":"20인치 휠&타이어","price":400000},
          {"id":"suede","name":"스웨이드 컬렉션","price":450000}
        ]
      }
    },
    "evEngineIds": ["standard","longrange"],
    "evAcquisitionTaxReduction": 1400000,
    "priceSources": ["https://www.kia.com/kr/vehicles/ev6/price"]
  },

  ev3gt: {
    "brand": "KIA",
    "name": "The Kia EV3 GT",
    "displayName": "EV3 GT",
    "year": "2027년형 · 2026년 12월 1일 기아 공식 가격 기준",
    "type": "고성능 전기 SUV · GT 4WD Long Range",
    "image": "ev3gt.png",
    "engineHelp": "기아 공식 EV3 GT 가격표 기준 81.4kWh 롱레인지 배터리와 전륜 145kW + 후륜 70kW 듀얼 모터 4WD, 시스템 최고출력 215kW 구성입니다.",
    "trimHelp": "EV3 GT는 GT 단일 트림으로 운영되며 세제혜택 후 공식 판매가격 53,750,000원을 적용합니다.",
    "tax": {"rate":0.07,"vatIncluded":true},
    "engines": [{"id":"gt_longrange","name":"GT 롱레인지","price":0,"sub":"81.4kWh · 215kW 듀얼 모터"}],
    "drivesByEngine": {"gt_longrange":[{"id":"4wd","name":"4WD","price":0,"sub":"전륜 145kW + 후륜 70kW 듀얼 모터 · 기본"}]},
    "seats": [{"id":"5","name":"5인승","price":0,"sub":"기본"}],
    "trimsByEngine": {"gt_longrange":[{"id":"gt","name":"GT","price":53750000,"sub":"세제혜택 후"}]},
    "colors": [
      {"id":"ivory_matte","name":"아이보리 매트 실버","price":300000,"color":"#C6C2B8"},
      {"id":"snow_white","name":"스노우 화이트 펄","price":80000,"color":"#F5F5F0"},
      {"id":"ivory_silver","name":"아이보리 실버","price":0,"color":"#C9C7BF"},
      {"id":"adventurine_green","name":"어벤쳐린 그린","price":0,"color":"#66736A"},
      {"id":"frost_blue","name":"프로스트 블루","price":0,"color":"#8FA6B5"},
      {"id":"shale_gray","name":"셰일 그레이","price":0,"color":"#62696D"},
      {"id":"aurora_black","name":"오로라 블랙 펄","price":0,"color":"#151617"}
    ],
    "optionsByEngine": {
      "gt_longrange": {
        "gt": [
          {"id":"monitoring","name":"모니터링","price":1040000},
          {"id":"drivewise","name":"드라이브 와이즈","price":1090000},
          {"id":"sunroof","name":"와이드 선루프","price":640000},
          {"id":"builtincam","name":"빌트인 캠 2 플러스","price":450000},
          {"id":"hud","name":"헤드업 디스플레이","price":590000}
        ]
      }
    },
    "evEngineIds": ["gt_longrange"],
    "evAcquisitionTaxReduction": 1400000,
    "priceSources": ["https://www.kia.com/kr/vehicles/ev3-gt/price"]
  },

  ev4: {
    "brand": "KIA",
    "name": "The 2026 EV4",
    "displayName": "EV4",
    "year": "2026년 12월 1일 기아 공식 가격 기준",
    "type": "전기 세단 · Standard · Long Range",
    "image": "ev4.png",
    "engineHelp": "기아 공식 EV4 가격표 기준 스탠다드(58.3kWh)와 롱레인지(81.4kWh)를 선택합니다. 듀얼 모터 4WD는 롱레인지에서만 선택할 수 있습니다.",
    "trimHelp": "에어 · 어스 · GT-Line의 세제혜택 후 공식 판매가격을 사용합니다. 롱레인지 에어/어스의 듀얼 모터 4WD는 19인치 휠 & 타이어 적용 시 선택할 수 있습니다.",
    "tax": {"rate":0.07,"vatIncluded":true},
    "engines": [{"id":"standard","name":"스탠다드","price":0,"sub":"58.3kWh · 150kW · 2WD"},{"id":"longrange","name":"롱레인지","price":0,"sub":"81.4kWh · 150kW · 2WD / 듀얼 모터 4WD 선택 가능"}],
    "drivesByEngine": {"standard":[{"id":"2wd","name":"2WD","price":0,"sub":"스탠다드 공식 구성"}],"longrange":[{"id":"2wd","name":"2WD","price":0,"sub":"기본 구동 · 4WD는 선택품목에서 적용"}]},
    "seats": [{"id":"5","name":"5인승","price":0,"sub":"기본"}],
    "trimsByEngine": {
      "standard": [
        {"id":"air","name":"에어","price":40420000,"sub":"세제혜택 후"},
        {"id":"earth","name":"어스","price":45010000,"sub":"세제혜택 후"},
        {"id":"gtline","name":"GT-Line","price":46110000,"sub":"세제혜택 후"}
      ],
      "longrange": [
        {"id":"air","name":"에어","price":44620000,"sub":"세제혜택 후"},
        {"id":"earth","name":"어스","price":49210000,"sub":"세제혜택 후"},
        {"id":"gtline","name":"GT-Line","price":50310000,"sub":"세제혜택 후"}
      ]
    },
    "colors": [
      {"id":"snow_white","name":"스노우 화이트 펄","price":80000,"color":"#F4F4F1"},
      {"id":"ivory_silver","name":"아이보리 실버","price":0,"color":"#C9C6BD"},
      {"id":"shale_gray","name":"셰일 그레이","price":0,"color":"#55585A"},
      {"id":"aurora_black","name":"오로라 블랙 펄","price":0,"color":"#151617"},
      {"id":"morning_haze","name":"모닝 헤이즈","price":0,"color":"#95A2A1","excludesOptions":["aftermarket"]},
      {"id":"magma_red","name":"마그마 레드","price":0,"color":"#713335","excludesOptions":["aftermarket"]},
      {"id":"ivory_matte","name":"아이보리 매트 실버","price":300000,"color":"#C7C4BC","excludesOptions":["aftermarket"]},
      {"id":"yacht_matte_blue","name":"요트 매트 블루","price":300000,"color":"#31496A","allowedTrims":["gtline"]}
    ],
    "optionsByEngine": {
      "standard": {
        "air": [
          {"id":"style","name":"스타일","price":740000},
          {"id":"comfort","name":"컴포트","price":890000},
          {"id":"convenience","name":"컨비니언스","price":890000},
          {"id":"wheel19","name":"19인치 휠 & 타이어","price":490000},
          {"id":"monitoring","name":"모니터링","price":1040000},
          {"id":"drivewise","name":"드라이브 와이즈","price":1280000},
          {"id":"utility","name":"유틸리티","price":400000},
          {"id":"sunroof","name":"와이드 선루프","price":640000,"requires":"style","note":"스타일 적용 시 선택 가능"},
          {"id":"builtincam","name":"빌트인 캠 2 플러스","price":450000},
          {"id":"hud","name":"헤드업 디스플레이","price":590000,"requires":"monitoring","note":"모니터링 적용 시 선택 가능"}
        ],
        "earth": [
          {"id":"wheel19","name":"19인치 휠 & 타이어","price":490000},
          {"id":"drivewise","name":"드라이브 와이즈","price":1280000},
          {"id":"utility","name":"유틸리티","price":400000},
          {"id":"sunroof","name":"와이드 선루프","price":640000},
          {"id":"harman","name":"하만카돈 프리미엄 사운드","price":640000},
          {"id":"builtincam","name":"빌트인 캠 2 플러스","price":450000},
          {"id":"hud","name":"헤드업 디스플레이","price":590000}
        ],
        "gtline": [
          {"id":"drivewise","name":"드라이브 와이즈","price":1280000},
          {"id":"utility","name":"유틸리티","price":400000},
          {"id":"sunroof","name":"와이드 선루프","price":640000},
          {"id":"harman","name":"하만카돈 프리미엄 사운드","price":640000},
          {"id":"builtincam","name":"빌트인 캠 2 플러스","price":450000},
          {"id":"hud","name":"헤드업 디스플레이","price":590000}
        ]
      },
      "longrange": {
        "air": [
          {"id":"style","name":"스타일","price":740000},
          {"id":"comfort","name":"컴포트","price":890000},
          {"id":"convenience","name":"컨비니언스","price":890000},
          {"id":"wheel19","name":"19인치 휠 & 타이어","price":490000},
          {"id":"monitoring","name":"모니터링","price":1040000},
          {"id":"drivewise","name":"드라이브 와이즈","price":1280000},
          {"id":"utility","name":"유틸리티","price":400000},
          {"id":"sunroof","name":"와이드 선루프","price":640000,"requires":"style","excludes":["aftermarket"],"note":"스타일 적용 시 선택 가능 · 애프터마켓용 컬렉션과 동시 선택 불가"},
          {"id":"builtincam","name":"빌트인 캠 2 플러스","price":450000},
          {"id":"hud","name":"헤드업 디스플레이","price":590000,"requires":"monitoring","note":"모니터링 적용 시 선택 가능"},
          {"id":"awd","name":"듀얼 모터 4WD","price":2270000,"requires":"wheel19","excludes":["aftermarket"],"note":"19인치 휠 & 타이어 적용 시 선택 가능","driveLabel":"듀얼 모터 4WD"},
          {
            "id": "aftermarket",
            "name": "애프터마켓용 컬렉션",
            "price": 150000,
            "excludes": ["sunroof","awd"],
            "excludesColors": ["morning_haze","magma_red","ivory_matte","yacht_matte_blue"],
            "note": "와이드 선루프·듀얼 모터 4WD와 동시 선택 불가 · 지정 외/내장 컬러만 선택 가능"
          }
        ],
        "earth": [
          {"id":"wheel19","name":"19인치 휠 & 타이어","price":490000},
          {"id":"drivewise","name":"드라이브 와이즈","price":1280000},
          {"id":"utility","name":"유틸리티","price":400000},
          {"id":"sunroof","name":"와이드 선루프","price":640000,"excludes":["aftermarket"],"note":"애프터마켓용 컬렉션과 동시 선택 불가"},
          {"id":"harman","name":"하만카돈 프리미엄 사운드","price":640000},
          {"id":"builtincam","name":"빌트인 캠 2 플러스","price":450000},
          {"id":"hud","name":"헤드업 디스플레이","price":590000},
          {"id":"awd","name":"듀얼 모터 4WD","price":2270000,"requires":"wheel19","excludes":["aftermarket"],"note":"19인치 휠 & 타이어 적용 시 선택 가능","driveLabel":"듀얼 모터 4WD"},
          {
            "id": "aftermarket",
            "name": "애프터마켓용 컬렉션",
            "price": 150000,
            "excludes": ["sunroof","awd"],
            "excludesColors": ["morning_haze","magma_red","ivory_matte","yacht_matte_blue"],
            "note": "와이드 선루프·듀얼 모터 4WD와 동시 선택 불가 · 지정 외/내장 컬러만 선택 가능"
          }
        ],
        "gtline": [
          {"id":"drivewise","name":"드라이브 와이즈","price":1280000},
          {"id":"utility","name":"유틸리티","price":400000},
          {"id":"sunroof","name":"와이드 선루프","price":640000},
          {"id":"harman","name":"하만카돈 프리미엄 사운드","price":640000},
          {"id":"builtincam","name":"빌트인 캠 2 플러스","price":450000},
          {"id":"hud","name":"헤드업 디스플레이","price":590000},
          {"id":"awd","name":"듀얼 모터 4WD","price":2270000,"note":"GT-Line은 19인치 휠 & 타이어가 기본 적용되어 바로 선택 가능","driveLabel":"듀얼 모터 4WD"}
        ]
      }
    },
    "evEngineIds": ["standard","longrange"],
    "evAcquisitionTaxReduction": 1400000,
    "priceSources": ["https://www.kia.com/kr/vehicles/ev4/price"]
  },

  ev3: {
    "brand": "KIA",
    "name": "The 2026 EV3",
    "displayName": "EV3",
    "year": "2026년 12월 1일 기아 공식 가격 기준",
    "type": "전기 SUV · Standard · Long Range",
    "image": "ev3.png",
    "engineHelp": "기아 공식 EV3 가격표 기준 스탠다드(58.3kWh)와 롱레인지(81.4kWh)를 선택합니다. 롱레인지에서는 공식 선택품목으로 듀얼 모터 4WD를 선택할 수 있습니다.",
    "trimHelp": "에어 · 어스 · GT-Line의 세제혜택 후 공식 판매가격을 사용합니다. EV3 GT는 기아에서 별도 모델로 판매하므로 이 견적에는 포함하지 않습니다.",
    "tax": {"rate":0.07,"vatIncluded":true},
    "engines": [{"id":"standard","name":"스탠다드","price":0,"sub":"58.3kWh · 150kW · 2WD"},{"id":"longrange","name":"롱레인지","price":0,"sub":"81.4kWh · 150kW · 2WD / 듀얼 모터 4WD 선택 가능"}],
    "drivesByEngine": {"standard":[{"id":"2wd","name":"2WD","price":0,"sub":"스탠다드 공식 구성"}],"longrange":[{"id":"2wd","name":"2WD","price":0,"sub":"기본 구동 · 4WD는 선택품목에서 적용"}]},
    "seats": [{"id":"5","name":"5인승","price":0,"sub":"기본"}],
    "trimsByEngine": {
      "standard": [
        {"id":"air","name":"에어","price":39950000,"sub":"세제혜택 후"},
        {"id":"earth","name":"어스","price":43900000,"sub":"세제혜택 후"},
        {"id":"gtline","name":"GT-Line","price":44750000,"sub":"세제혜택 후"}
      ],
      "longrange": [
        {"id":"air","name":"에어","price":44150000,"sub":"세제혜택 후"},
        {"id":"earth","name":"어스","price":48100000,"sub":"세제혜택 후"},
        {"id":"gtline","name":"GT-Line","price":48950000,"sub":"세제혜택 후"}
      ]
    },
    "colors": [
      {"id":"adventurine_green","name":"어벤쳐린 그린","price":0,"color":"#66736A"},
      {"id":"snow_white","name":"스노우 화이트 펄","price":80000,"color":"#F5F5F0"},
      {"id":"ivory_matte","name":"아이보리 매트 실버","price":300000,"color":"#C9C5BA"},
      {"id":"isg","name":"아이보리 실버","price":0,"color":"#b4b4b2","code":"ISG"},
      {"id":"abp","name":"오로라 블랙 펄","price":0,"color":"#161619","code":"ABP"},
      {"id":"ebd","name":"셰일 그레이","price":0,"color":"#929597","code":"EBD"},
      {"id":"ebb","name":"프로스트 블루","price":0,"color":"#66839e","code":"EBB"}
    ],
    "optionsByEngine": {
      "standard": {
        "air": [
          {"id":"style","name":"스타일","price":940000},
          {"id":"comfort1","name":"컴포트 I","price":490000},
          {"id":"comfort2","name":"컴포트 II","price":890000,"requires":"comfort1","note":"컴포트 I 적용 시 선택 가능"},
          {"id":"convenience","name":"컨비니언스","price":1290000},
          {"id":"wheel19","name":"19인치 휠 & 타이어","price":490000},
          {"id":"monitoring","name":"모니터링","price":1040000},
          {"id":"drivewise","name":"드라이브 와이즈","price":1090000},
          {"id":"sunroof","name":"와이드 선루프","price":640000,"requires":"style","note":"스타일 적용 시 선택 가능"},
          {"id":"builtincam","name":"빌트인 캠 2 플러스","price":450000},
          {"id":"hud","name":"헤드업 디스플레이","price":590000},
          {"id":"aftermarket","name":"애프터마켓용 컬렉션","price":150000,"excludes":["sunroof"]}
        ],
        "earth": [
          {"id":"wheel19","name":"19인치 휠 & 타이어","price":490000},
          {"id":"monitoring","name":"모니터링","price":1040000},
          {"id":"drivewise","name":"드라이브 와이즈","price":1090000},
          {"id":"sunroof","name":"와이드 선루프","price":640000},
          {"id":"harman","name":"하만카돈 프리미엄 사운드","price":590000},
          {"id":"builtincam","name":"빌트인 캠 2 플러스","price":450000},
          {"id":"hud","name":"헤드업 디스플레이","price":590000},
          {"id":"aftermarket","name":"애프터마켓용 컬렉션","price":150000,"excludes":["sunroof"]}
        ],
        "gtline": [
          {"id":"monitoring","name":"모니터링","price":1040000},
          {"id":"drivewise","name":"드라이브 와이즈","price":1090000},
          {"id":"sunroof","name":"와이드 선루프","price":640000},
          {"id":"harman","name":"하만카돈 프리미엄 사운드","price":590000},
          {"id":"builtincam","name":"빌트인 캠 2 플러스","price":450000},
          {"id":"hud","name":"헤드업 디스플레이","price":590000}
        ]
      },
      "longrange": {
        "air": [
          {"id":"style","name":"스타일","price":940000},
          {"id":"comfort1","name":"컴포트 I","price":490000},
          {"id":"comfort2","name":"컴포트 II","price":890000,"requires":"comfort1","note":"컴포트 I 적용 시 선택 가능"},
          {"id":"convenience","name":"컨비니언스","price":1290000},
          {"id":"wheel19","name":"19인치 휠 & 타이어","price":490000},
          {"id":"awd","name":"듀얼 모터 4WD","price":2270000,"requires":"wheel19","note":"19인치 휠 & 타이어 적용 시 선택 가능","driveLabel":"듀얼 모터 4WD"},
          {"id":"monitoring","name":"모니터링","price":1040000},
          {"id":"drivewise","name":"드라이브 와이즈","price":1090000},
          {"id":"sunroof","name":"와이드 선루프","price":640000,"requires":"style","note":"스타일 적용 시 선택 가능"},
          {"id":"builtincam","name":"빌트인 캠 2 플러스","price":450000},
          {"id":"hud","name":"헤드업 디스플레이","price":590000},
          {"id":"aftermarket","name":"애프터마켓용 컬렉션","price":150000,"excludes":["sunroof","awd"]}
        ],
        "earth": [
          {"id":"wheel19","name":"19인치 휠 & 타이어","price":490000},
          {"id":"awd","name":"듀얼 모터 4WD","price":2270000,"requires":"wheel19","note":"19인치 휠 & 타이어 적용 시 선택 가능","driveLabel":"듀얼 모터 4WD"},
          {"id":"monitoring","name":"모니터링","price":1040000},
          {"id":"drivewise","name":"드라이브 와이즈","price":1090000},
          {"id":"sunroof","name":"와이드 선루프","price":640000},
          {"id":"harman","name":"하만카돈 프리미엄 사운드","price":590000},
          {"id":"builtincam","name":"빌트인 캠 2 플러스","price":450000},
          {"id":"hud","name":"헤드업 디스플레이","price":590000},
          {"id":"aftermarket","name":"애프터마켓용 컬렉션","price":150000,"excludes":["sunroof","awd"]}
        ],
        "gtline": [
          {"id":"awd","name":"듀얼 모터 4WD","price":2270000,"note":"GT-Line은 19인치 휠이 기본 적용되어 별도 휠 선택 없이 선택 가능","driveLabel":"듀얼 모터 4WD"},
          {"id":"monitoring","name":"모니터링","price":1040000},
          {"id":"drivewise","name":"드라이브 와이즈","price":1090000},
          {"id":"sunroof","name":"와이드 선루프","price":640000},
          {"id":"harman","name":"하만카돈 프리미엄 사운드","price":590000},
          {"id":"builtincam","name":"빌트인 캠 2 플러스","price":450000},
          {"id":"hud","name":"헤드업 디스플레이","price":590000}
        ]
      }
    },
    "evEngineIds": ["standard","longrange"],
    "evAcquisitionTaxReduction": 1400000,
    "priceSources": ["https://www.kia.com/kr/vehicles/ev3/price"]
  },

  ray: {
    "brand": "KIA",
    "name": "The 2027 Ray / Ray EV",
    "displayName": "레이 / 레이 EV",
    "year": "2027년형 · 2026년 12월 1일 기아 공식 가격 기준",
    "type": "경형 RV · 1.0 가솔린 · EV",
    "image": "ray.png",
    "engineHelp": "기아 공식 판매구조에 맞춰 가솔린 승용/1인승 밴/2인승 밴과 EV 4인승 승용/1인승 밴/2인승 밴을 한 차량에서 선택합니다.",
    "trimHelp": "선택한 용도에 따라 기아 공식 트림만 표시됩니다.",
    "tax": {"rate":0.04,"vatIncluded":true,"manualByEngine":true},
    "taxByEngine": {
      "gas_passenger": {"category":"light_passenger","rate":0.04,"reductionType":"light_passenger_750k","note":"경형 비영업용 승용: 4% 산출 후 최대 750,000원 감면"},
      "gas_van1": {"category":"light_van","rate":0.04,"reductionType":"light_van_full","note":"경형 승합/화물: 4% 산출 후 현행 특례에 따라 전액 면제"},
      "gas_van2": {"category":"light_van","rate":0.04,"reductionType":"light_van_full","note":"경형 승합/화물: 4% 산출 후 현행 특례에 따라 전액 면제"},
      "ev_passenger": {"category":"light_ev_passenger","rate":0.04,"reductionType":"ev_1400k","note":"경형 승용 EV: 4% 산출 후 전기차 감면 최대 1,400,000원 적용"},
      "ev_van1": {"category":"light_ev_van","rate":0.04,"reductionType":"light_van_full","note":"경형 EV 밴: 경형 승합/화물 특례 적용"},
      "ev_van2": {"category":"light_ev_van","rate":0.04,"reductionType":"light_van_full","note":"경형 EV 밴: 경형 승합/화물 특례 적용"}
    },
    "engines": [
      {"id":"gas_passenger","name":"1.0 가솔린 · 승용","price":0,"sub":"가솔린 승용"},
      {"id":"gas_van1","name":"1.0 가솔린 · 1인승 밴","price":0,"sub":"1인승 밴"},
      {"id":"gas_van2","name":"1.0 가솔린 · 2인승 밴","price":0,"sub":"2인승 밴"},
      {"id":"ev_passenger","name":"EV · 4인승 승용","price":0,"sub":"35.2kWh LFP 배터리"},
      {"id":"ev_van1","name":"EV · 1인승 밴","price":0,"sub":"35.2kWh LFP 배터리"},
      {"id":"ev_van2","name":"EV · 2인승 밴","price":0,"sub":"35.2kWh LFP 배터리"}
    ],
    "drivesByEngine": {
      "gas_passenger": [{"id":"2wd","name":"2WD","price":0}],
      "gas_van1": [{"id":"2wd","name":"2WD","price":0}],
      "gas_van2": [{"id":"2wd","name":"2WD","price":0}],
      "ev_passenger": [{"id":"2wd","name":"2WD","price":0}],
      "ev_van1": [{"id":"2wd","name":"2WD","price":0}],
      "ev_van2": [{"id":"2wd","name":"2WD","price":0}]
    },
    "seats": [{"id":"auto","name":"선택 모델 기준","price":0,"sub":"승용/밴 선택에 따라 자동"}],
    "trimsByEngine": {
      "gas_passenger": [
        {"id":"trendy","name":"트렌디","price":15550000},
        {"id":"prestige","name":"프레스티지","price":18150000},
        {"id":"signature","name":"시그니처","price":19550000},
        {"id":"xline","name":"X-Line","price":20600000,"sub":"X-Line 전용 외장 디자인"}
      ],
      "gas_van1": [{"id":"trendy","name":"트렌디","price":14800000},{"id":"prestige","name":"프레스티지","price":15400000},{"id":"prestige_special","name":"프레스티지 스페셜","price":15950000}],
      "gas_van2": [{"id":"trendy","name":"트렌디","price":14900000},{"id":"prestige","name":"프레스티지","price":15550000},{"id":"prestige_special","name":"프레스티지 스페셜","price":16100000}],
      "ev_passenger": [{"id":"light","name":"라이트","price":28520000},{"id":"air","name":"에어","price":30620000}],
      "ev_van1": [{"id":"light","name":"라이트","price":28070000},{"id":"air","name":"에어","price":28620000}],
      "ev_van2": [{"id":"light","name":"라이트","price":28170000},{"id":"air","name":"에어","price":28770000}]
    },
    "colors": [
      {"id":"clear_white","name":"클리어 화이트","price":0,"color":"#F1F1EA"},
      {"id":"astro_gray","name":"아스트로 그레이","price":0,"color":"#555A5D"},
      {"id":"aurora_black_pearl","name":"오로라 블랙 펄","price":0,"color":"#17191B"},
      {"id":"adventurous_green","name":"어드벤쳐러스 그린","price":0,"color":"#657064","excludedTrims":["xline"]},
      {"id":"milky_beige","name":"밀키 베이지","price":0,"color":"#D8CBB8","excludedTrims":["xline"]},
      {"id":"aeq","name":"아쿠아 민트","price":0,"color":"#99c2bf","code":"AEQ","excludedTrims":["xline"]}
    ],
    "optionsByEngine": {
      "gas_passenger": {
        "trendy": [
          {"id":"style","name":"스타일","price":500000},
          {"id":"wheel15","name":"15인치 전면가공 휠","price":500000},
          {"id":"comfort1","name":"컴포트 Ⅰ","price":600000},
          {"id":"drivewise","name":"드라이브 와이즈","price":300000},
          {"id":"display8","name":"8인치 디스플레이 오디오","price":500000,"excludes":["nav8"],"note":"8인치 내비게이션과 중복 선택 불가"},
          {"id":"nav8","name":"8인치 내비게이션","price":1450000,"excludes":["display8"],"note":"8인치 디스플레이 오디오와 중복 선택 불가"}
        ],
        "prestige": [
          {"id":"style","name":"스타일","price":500000},
          {"id":"wheel15","name":"15인치 전면가공 휠","price":400000},
          {"id":"comfort2","name":"컴포트 Ⅱ","price":300000},
          {"id":"drivewise","name":"드라이브 와이즈","price":300000},
          {"id":"nav8","name":"8인치 내비게이션","price":500000},
          {"id":"gray2","name":"그레이 투톤 패키지","price":460000,"allowedColors":["clear_white"],"note":"클리어 화이트 승용 전용"}
        ],
        "signature": [
          {"id":"style","name":"스타일","price":500000},
          {"id":"nav8","name":"8인치 내비게이션","price":500000},
          {"id":"gray2","name":"그레이 투톤 패키지","price":460000,"allowedColors":["clear_white"],"note":"클리어 화이트 승용 전용"}
        ],
        "xline": [{"id":"nav8","name":"8인치 내비게이션","price":500000},{"id":"black2","name":"블랙 투톤 패키지","price":460000}]
      },
      "gas_van1": {
        "trendy": [
          {"id":"smartkey","name":"버튼시동 스마트키","price":300000},
          {"id":"wheel15","name":"15인치 전면가공 휠","price":500000,"requires":"smartkey","note":"버튼시동 스마트키 적용 시 선택 가능"},
          {"id":"drivewise","name":"드라이브 와이즈","price":300000,"requires":"smartkey","note":"버튼시동 스마트키 적용 시 선택 가능"},
          {"id":"nav8","name":"8인치 내비게이션","price":1600000,"requires":"smartkey","note":"버튼시동 스마트키 적용 시 선택 가능"}
        ],
        "prestige": [
          {"id":"smartkey","name":"버튼시동 스마트키","price":300000},
          {"id":"wheel15","name":"15인치 전면가공 휠","price":500000,"requires":"smartkey"},
          {"id":"drivewise","name":"드라이브 와이즈","price":300000,"requires":"smartkey"},
          {"id":"nav8","name":"8인치 내비게이션","price":1500000,"requires":"smartkey"},
          {"id":"comfort","name":"컴포트","price":150000}
        ],
        "prestige_special": [
          {"id":"smartkey","name":"버튼시동 스마트키","price":300000},
          {"id":"style","name":"스타일","price":500000,"requires":"smartkey"},
          {"id":"wheel15","name":"15인치 전면가공 휠","price":500000,"requires":"smartkey"},
          {"id":"drivewise","name":"드라이브 와이즈","price":300000,"requires":"smartkey"},
          {"id":"nav8","name":"8인치 내비게이션","price":950000,"requires":"smartkey"},
          {"id":"comfort","name":"컴포트","price":150000}
        ]
      },
      "gas_van2": {
        "trendy": [
          {"id":"smartkey","name":"버튼시동 스마트키","price":300000},
          {"id":"wheel15","name":"15인치 전면가공 휠","price":500000,"requires":"smartkey"},
          {"id":"drivewise","name":"드라이브 와이즈","price":300000,"requires":"smartkey"},
          {"id":"nav8","name":"8인치 내비게이션","price":1600000,"requires":"smartkey"}
        ],
        "prestige": [
          {"id":"smartkey","name":"버튼시동 스마트키","price":300000},
          {"id":"wheel15","name":"15인치 전면가공 휠","price":500000,"requires":"smartkey"},
          {"id":"drivewise","name":"드라이브 와이즈","price":300000,"requires":"smartkey"},
          {"id":"nav8","name":"8인치 내비게이션","price":1500000,"requires":"smartkey"},
          {"id":"comfort","name":"컴포트","price":400000}
        ],
        "prestige_special": [
          {"id":"smartkey","name":"버튼시동 스마트키","price":300000},
          {"id":"style","name":"스타일","price":500000,"requires":"smartkey"},
          {"id":"wheel15","name":"15인치 전면가공 휠","price":500000,"requires":"smartkey"},
          {"id":"drivewise","name":"드라이브 와이즈","price":300000,"requires":"smartkey"},
          {"id":"nav8","name":"8인치 내비게이션","price":950000,"requires":"smartkey"},
          {"id":"comfort","name":"컴포트","price":400000}
        ]
      },
      "ev_passenger": {
        "light": [
          {"id":"style","name":"스타일","price":600000},
          {"id":"comfort1","name":"컴포트Ⅰ","price":600000},
          {"id":"comfort2","name":"컴포트Ⅱ","price":450000,"requires":"comfort1","note":"컴포트Ⅰ 적용 시 선택 가능"},
          {"id":"drivewise","name":"드라이브 와이즈","price":300000},
          {"id":"gray2","name":"그레이 투톤 패키지","price":460000,"allowedColors":["clear_white"],"note":"클리어 화이트 승용 전용"}
        ],
        "air": [{"id":"gray2","name":"그레이 투톤 패키지","price":460000,"allowedColors":["clear_white"],"note":"클리어 화이트 승용 전용"}]
      },
      "ev_van1": {
        "light": [{"id":"comfort1","name":"컴포트 Ⅰ","price":350000},{"id":"drivewise","name":"드라이브 와이즈","price":300000}],
        "air": [{"id":"style","name":"스타일","price":600000},{"id":"drivewise","name":"드라이브 와이즈","price":300000}]
      },
      "ev_van2": {
        "light": [{"id":"comfort1","name":"컴포트Ⅰ","price":400000},{"id":"drivewise","name":"드라이브 와이즈","price":300000}],
        "air": [{"id":"style","name":"스타일","price":600000},{"id":"comfort2","name":"컴포트Ⅱ","price":250000},{"id":"drivewise","name":"드라이브 와이즈","price":300000}]
      }
    },
    "priceSources": ["https://www.kia.com/kr/vehicles/ray/price","https://www.kia.com/kr/vehicles/ray-ev/price"],
    "seatsByEngine": {
      "gas_passenger": [{"id":"passenger","name":"승용","price":0}],
      "gas_van1": [{"id":"1","name":"1인승","price":0,"sub":"기본"}],
      "gas_van2": [{"id":"2","name":"2인승","price":0,"sub":"기본"}],
      "ev_passenger": [{"id":"4","name":"4인승","price":0,"sub":"기본"}],
      "ev_van1": [{"id":"1","name":"1인승","price":0,"sub":"기본"}],
      "ev_van2": [{"id":"2","name":"2인승","price":0,"sub":"기본"}]
    }
  },

  niro: {
    "brand": "KIA",
    "name": "The new Niro",
    "displayName": "니로 HEV",
    "year": "2027년형 · 2026년 10월 1일 공식 가격 기준",
    "type": "하이브리드 SUV · 1.6 HEV",
    "image": "niro.png",
    "engineHelp": "기아 공식 가격표 기준 스마트스트림 G1.6 하이브리드 엔진, 6단 DCT, 32kW 구동 모터 구성입니다. 현재 국내 공식 니로 판매 페이지의 HEV만 반영합니다.",
    "trimHelp": "트렌디 · 프레스티지 · 시그니처의 세제혜택 후 공식 판매가격과 선택품목을 반영합니다.",
    "tax": {"rate":0.07,"vatIncluded":true},
    "engines": [{"id":"hybrid16","name":"1.6 하이브리드","price":0,"sub":"스마트스트림 G1.6 하이브리드 · 6단 DCT · 32kW 구동 모터"}],
    "drivesByEngine": {"hybrid16":[{"id":"2wd","name":"2WD","price":0,"sub":"전륜구동"}]},
    "seats": [{"id":"5","name":"5인승","price":0,"sub":"기본"}],
    "trimsByEngine": {
      "hybrid16": [
        {"id":"trendy","name":"트렌디","price":29270000,"sub":"세제혜택 후"},
        {"id":"prestige","name":"프레스티지","price":32420000,"sub":"세제혜택 후"},
        {"id":"signature","name":"시그니처","price":35150000,"sub":"세제혜택 후"}
      ]
    },
    "colors": [
      {"id":"snow_white","name":"스노우 화이트 펄","price":80000,"color":"#F5F5F0"},
      {"id":"ivory_silver","name":"아이보리 실버","price":0,"color":"#C9C7BF"},
      {"id":"steel_gray","name":"스틸 그레이","price":0,"color":"#707577"},
      {"id":"cityscape_green","name":"시티스케이프 그린","price":0,"color":"#53655D"},
      {"id":"mineral_blue","name":"미네랄 블루","price":0,"color":"#42647C"},
      {"id":"interstellar_gray","name":"인터스텔라 그레이","price":0,"color":"#555A5C"},
      {"id":"aurora_black","name":"오로라 블랙 펄","price":0,"color":"#151617"}
    ],
    "optionsByEngine": {
      "hybrid16": {
        "trendy": [
          {"id":"convenience","name":"컨비니언스","price":650000},
          {"id":"wheel18","name":"18인치 휠","price":490000},
          {"id":"drivewise1","name":"드라이브 와이즈 Ⅰ","price":420000},
          {"id":"cluster","name":"12.3인치 클러스터 팩","price":1150000},
          {"id":"builtincam","name":"빌트인 캠 2 플러스","price":450000,"requires":"cluster","note":"12.3인치 클러스터 팩 적용 시 선택 가능"}
        ],
        "prestige": [
          {"id":"style","name":"스타일","price":970000},
          {"id":"wheel18","name":"18인치 휠","price":490000},
          {"id":"premium","name":"프리미엄","price":1240000},
          {"id":"drivewise1","name":"드라이브 와이즈 Ⅰ","price":420000},
          {"id":"cluster","name":"12.3인치 클러스터 팩","price":400000},
          {"id":"drivewise2","name":"드라이브 와이즈 Ⅱ","price":990000,"requires":"cluster","note":"12.3인치 클러스터 팩 적용 시 선택 가능"},
          {"id":"hud","name":"HUD","price":590000,"requires":"cluster","note":"12.3인치 클러스터 팩 적용 시 선택 가능"},
          {"id":"builtincam","name":"빌트인 캠 2 플러스","price":450000,"requires":"cluster","note":"12.3인치 클러스터 팩 적용 시 선택 가능"},
          {"id":"comfort","name":"컴포트","price":750000},
          {"id":"smartconnect","name":"스마트 커넥트","price":850000},
          {"id":"sunroof","name":"선루프 + LED 실내등","price":450000}
        ],
        "signature": [
          {"id":"style","name":"스타일","price":970000},
          {"id":"wheel18","name":"18인치 휠","price":490000},
          {"id":"premium","name":"프리미엄","price":1240000},
          {"id":"drivewise1","name":"드라이브 와이즈 Ⅰ","price":420000},
          {"id":"drivewise2","name":"드라이브 와이즈 Ⅱ","price":990000},
          {"id":"hud","name":"HUD","price":590000},
          {"id":"builtincam","name":"빌트인 캠 2 플러스","price":450000},
          {"id":"comfort","name":"컴포트","price":550000},
          {"id":"smartconnect","name":"스마트 커넥트","price":850000},
          {"id":"harman","name":"하만카돈 프리미엄 사운드","price":590000},
          {"id":"sunroof","name":"선루프 + LED 실내등","price":450000}
        ]
      }
    }
  },

  k5: {
    "brand": "KIA",
    "name": "The 2027 K5",
    "displayName": "K5 / K5 하이브리드",
    "year": "2027년형 · 2026년 12월 1일 기아 공식 가격 기준",
    "type": "중형 세단 · 2.0 가솔린 · 2.0 하이브리드",
    "image": "k5.png",
    "engineHelp": "자가용 2.0 가솔린, 1.6 가솔린 터보, 2.0 LPG와 2.0 하이브리드 중 선택합니다.",
    "trimHelp": "하이브리드는 세제혜택 후 가격입니다. 1.6 터보 전용 색상과 트림별 옵션 선행 조건을 반영했습니다.",
    "tax": {"rate":0.07,"vatIncluded":true},
    "engines": [
      {"id":"gas20","name":"2.0 가솔린","price":0,"sub":"스마트스트림 G2.0 · 6단 자동변속기"},
      {"id":"hybrid20","name":"2.0 하이브리드","price":0,"sub":"스마트스트림 G2.0 하이브리드 · 6AT · 38.6kW 구동모터"},
      {"id":"gas16t","name":"1.6 가솔린 터보","price":0,"sub":"8단 자동변속기"},
      {"id":"lpg20","name":"2.0 LPG","price":0,"sub":"자가용 · 6단 자동변속기"}
    ],
    "drivesByEngine": {
      "gas20": [{"id":"2wd","name":"2WD","price":0,"sub":"전륜구동"}],
      "hybrid20": [{"id":"2wd","name":"2WD","price":0,"sub":"전륜구동"}],
      "gas16t": [{"id":"2wd","name":"2WD","price":0,"sub":"기본"}],
      "lpg20": [{"id":"2wd","name":"2WD","price":0,"sub":"기본"}]
    },
    "seats": [{"id":"5","name":"5인승","price":0,"sub":"기본"}],
    "trimsByEngine": {
      "gas20": [
        {"id":"smart","name":"스마트 셀렉션","price":27630000},
        {"id":"prestige","name":"프레스티지","price":28920000},
        {"id":"best","name":"베스트 셀렉션","price":30140000},
        {"id":"noblesse","name":"노블레스","price":32440000},
        {"id":"signature","name":"시그니처","price":35580000}
      ],
      "hybrid20": [
        {"id":"prestige","name":"프레스티지","price":33340000,"sub":"세제혜택 후"},
        {"id":"best","name":"베스트 셀렉션","price":34430000,"sub":"세제혜택 후"},
        {"id":"noblesse","name":"노블레스","price":36700000,"sub":"세제혜택 후"},
        {"id":"signature","name":"시그니처","price":39640000,"sub":"세제혜택 후"}
      ],
      "gas16t": [
        {"id":"prestige","name":"프레스티지","price":29730000},
        {"id":"best","name":"베스트 셀렉션","price":30950000},
        {"id":"noblesse","name":"노블레스","price":33680000},
        {"id":"signature","name":"시그니처","price":36370000}
      ],
      "lpg20": [{"id":"prestige","name":"프레스티지","price":29610000},{"id":"noblesse","name":"노블레스","price":33230000},{"id":"signature","name":"시그니처","price":35480000}]
    },
    "colors": [
      {"id":"snow_white","name":"스노우 화이트 펄","price":80000,"color":"#F5F5F0"},
      {"id":"interstellar_gray","name":"인터스텔라 그레이","price":0,"color":"#555A5C"},
      {"id":"aurora_black","name":"오로라 블랙 펄","price":0,"color":"#151617"},
      {"id":"wolf_gray","name":"울프 그레이","price":0,"color":"#8A8D8F"},
      {"id":"yacht_blue","name":"요트 블루","price":0,"color":"#2E536F","allowedEngines":["gas16t"]},
      {"id":"klm","name":"문스케이프 매트 그레이","price":300000,"color":"#747779","code":"KLM","allowedEngines":["gas16t"]}
    ],
    "optionsByEngine": {
      "gas20": {
        "smart": [
          {"id":"cluster","name":"12.3인치 클러스터 팩","price":1300000},
          {"id":"drivewise","name":"드라이브 와이즈","price":1140000,"requires":"cluster","note":"12.3인치 클러스터 팩 필요"},
          {"id":"sunroof","name":"파노라마 선루프","price":1090000}
        ],
        "prestige": [
          {"id":"style","name":"스타일","price":890000},
          {"id":"comfort","name":"컴포트","price":990000},
          {"id":"drivewise","name":"드라이브 와이즈","price":450000},
          {"id":"cluster","name":"12.3인치 클러스터 팩","price":1040000},
          {"id":"hudcam","name":"HUD + 빌트인 캠 2","price":1090000,"requires":"cluster","note":"12.3인치 클러스터 팩 필요"},
          {"id":"sunroof","name":"파노라마 선루프","price":1090000}
        ],
        "best": [
          {"id":"style","name":"스타일","price":400000},
          {"id":"builtincam","name":"빌트인 캠 2","price":450000},
          {"id":"monitoring","name":"모니터링","price":1150000},
          {"id":"sunroof","name":"파노라마 선루프","price":1090000}
        ],
        "noblesse": [
          {"id":"style","name":"스타일","price":890000},
          {"id":"comfort","name":"컴포트","price":890000},
          {"id":"drivewise","name":"드라이브 와이즈","price":450000},
          {"id":"hudcam","name":"HUD + 빌트인 캠 2","price":1090000},
          {"id":"krell","name":"KRELL 프리미엄 사운드","price":590000},
          {"id":"sunroof","name":"파노라마 선루프","price":1090000}
        ],
        "signature": [
          {"id":"comfort","name":"컴포트","price":400000},
          {"id":"hudcam","name":"HUD + 빌트인 캠 2","price":1090000},
          {"id":"krell","name":"KRELL 프리미엄 사운드","price":590000},
          {"id":"blackfit","name":"블랙 핏","price":490000},
          {"id":"sunroof","name":"파노라마 선루프","price":1090000}
        ]
      },
      "hybrid20": {
        "prestige": [
          {"id":"style","name":"스타일","price":1090000},
          {"id":"comfort","name":"컴포트","price":990000},
          {"id":"drivewise","name":"드라이브 와이즈","price":450000},
          {"id":"cluster","name":"12.3인치 클러스터 팩","price":690000},
          {"id":"hudcam","name":"HUD + 빌트인 캠 2","price":1090000,"requires":"cluster","note":"12.3인치 클러스터 팩 필요"},
          {"id":"sunroof","name":"파노라마 선루프","price":1090000}
        ],
        "best": [
          {"id":"style","name":"스타일","price":700000},
          {"id":"builtincam","name":"빌트인 캠 2","price":450000},
          {"id":"monitoring","name":"모니터링","price":1150000},
          {"id":"sunroof","name":"파노라마 선루프","price":1090000}
        ],
        "noblesse": [
          {"id":"style","name":"스타일","price":890000},
          {"id":"comfort","name":"컴포트","price":890000},
          {"id":"drivewise","name":"드라이브 와이즈","price":450000},
          {"id":"hudcam","name":"HUD + 빌트인 캠 2","price":1090000},
          {"id":"krell","name":"KRELL 프리미엄 사운드","price":590000},
          {"id":"sunroof","name":"파노라마 선루프","price":1090000}
        ],
        "signature": [
          {"id":"style","name":"스타일","price":200000,"excludes":["blackfit"]},
          {"id":"comfort","name":"컴포트","price":400000},
          {"id":"hudcam","name":"HUD + 빌트인 캠 2","price":1090000},
          {"id":"krell","name":"KRELL 프리미엄 사운드","price":590000},
          {"id":"blackfit","name":"블랙 핏","price":690000,"excludes":["style"]},
          {"id":"sunroof","name":"파노라마 선루프","price":1090000}
        ]
      },
      "gas16t": {
        "prestige": [
          {"id":"style","name":"스타일","price":1190000},
          {"id":"comfort","name":"컴포트","price":990000},
          {"id":"drivewise","name":"드라이브 와이즈","price":450000},
          {"id":"cluster","name":"12.3인치 클러스터 팩","price":1040000},
          {"id":"hudcam","name":"HUD + 빌트인 캠 2","price":1090000,"requires":"cluster","note":"12.3인치 클러스터 팩 필요"},
          {"id":"sunroof","name":"파노라마 선루프","price":1090000}
        ],
        "best": [
          {"id":"style","name":"스타일","price":700000},
          {"id":"builtincam","name":"빌트인 캠 2","price":450000},
          {"id":"monitoring","name":"모니터링","price":1150000},
          {"id":"sunroof","name":"파노라마 선루프","price":1090000}
        ],
        "noblesse": [
          {"id":"style","name":"스타일","price":790000},
          {"id":"comfort","name":"컴포트","price":890000},
          {"id":"drivewise","name":"드라이브 와이즈","price":450000},
          {"id":"hudcam","name":"HUD + 빌트인 캠 2","price":1090000},
          {"id":"krell","name":"KRELL 프리미엄 사운드","price":590000},
          {"id":"sunroof","name":"파노라마 선루프","price":1090000}
        ],
        "signature": [
          {"id":"style","name":"스타일","price":300000,"excludes":["blackfit"]},
          {"id":"comfort","name":"컴포트","price":400000},
          {"id":"hudcam","name":"HUD + 빌트인 캠 2","price":1090000},
          {"id":"krell","name":"KRELL 프리미엄 사운드","price":590000},
          {"id":"blackfit","name":"블랙 핏","price":790000,"excludes":["style"]},
          {"id":"sunroof","name":"파노라마 선루프","price":1090000}
        ]
      },
      "lpg20": {
        "prestige": [{"id":"drivewise","name":"드라이브 와이즈","price":450000},{"id":"cluster","name":"12.3인치 클러스터 팩","price":1190000},{"id":"sunroof","name":"파노라마 선루프","price":1090000}],
        "noblesse": [
          {"id":"comfort","name":"컴포트","price":590000},
          {"id":"drivewise","name":"드라이브 와이즈","price":450000},
          {"id":"hudcam","name":"HUD + 빌트인 캠 2","price":1090000},
          {"id":"krell","name":"KRELL 프리미엄 사운드","price":590000},
          {"id":"sunroof","name":"파노라마 선루프","price":1090000}
        ],
        "signature": [
          {"id":"comfort","name":"컴포트","price":490000},
          {"id":"hudcam","name":"HUD + 빌트인 캠 2","price":1090000},
          {"id":"krell","name":"KRELL 프리미엄 사운드","price":590000},
          {"id":"sunroof","name":"파노라마 선루프","price":1090000}
        ]
      }
    },
    "priceSources": ["https://www.kia.com/kr/vehicles/k5/price"]
  },

  k8: {
    "brand": "KIA",
    "name": "The 2027 K8",
    "displayName": "K8 / K8 Hybrid",
    "year": "2027년형 · 2026년 12월 1일 기아 공식 가격 기준",
    "type": "준대형 세단 · 2.5 가솔린 · 1.6 터보 하이브리드",
    "image": "k8.png",
    "engineHelp": "2.5·3.5 가솔린과 1.6 터보 하이브리드, 자가용 3.5 LPG를 선택합니다. 하이브리드는 세제혜택 후 가격입니다.",
    "trimHelp": "3.5 가솔린은 노블레스부터 AWD 선택이 가능합니다. 시그니처 블랙은 인터스텔라 그레이 외장과 딥씨 네이비 투톤 내장 전용입니다.",
    "tax": {"rate":0.07,"vatIncluded":true},
    "engines": [
      {"id":"gas25","name":"2.5 가솔린","price":0,"sub":"스마트스트림 G2.5 GDI · 8단 자동변속기"},
      {"id":"hybrid16","name":"1.6 터보 하이브리드","price":0,"sub":"스마트스트림 터보 하이브리드 · 6AT · 47.7kW 구동 모터"},
      {"id":"gas35","name":"3.5 가솔린","price":0,"sub":"8단 자동변속기"},
      {"id":"lpg35","name":"3.5 LPG","price":0,"sub":"자가용 · 8단 자동변속기"}
    ],
    "drivesByEngine": {
      "gas25": [{"id":"2wd","name":"2WD","price":0,"sub":"전륜구동"}],
      "hybrid16": [{"id":"2wd","name":"2WD","price":0,"sub":"전륜구동"}],
      "gas35": [{"id":"2wd","name":"2WD","price":0,"sub":"기본"},{"id":"awd","name":"AWD","price":2180000,"sub":"노블레스 이상","allowedTrims":["noblesse","signature","signature_black"]}],
      "lpg35": [{"id":"2wd","name":"2WD","price":0,"sub":"기본"}]
    },
    "seats": [{"id":"5","name":"5인승","price":0,"sub":"기본"}],
    "trimsByEngine": {
      "gas25": [
        {"id":"noblesse_light","name":"노블레스 라이트","price":37310000},
        {"id":"best","name":"베스트 셀렉션","price":38850000},
        {"id":"noblesse","name":"노블레스","price":41430000},
        {"id":"signature","name":"시그니처","price":45020000},
        {"id":"signature_black","name":"시그니처 블랙","price":46600000,"sub":"전용 외장/내장 사양"}
      ],
      "hybrid16": [
        {"id":"noblesse_light","name":"노블레스 라이트","price":42670000,"sub":"세제혜택 후"},
        {"id":"best","name":"베스트 셀렉션","price":44200000,"sub":"세제혜택 후"},
        {"id":"noblesse","name":"노블레스","price":46780000,"sub":"세제혜택 후"},
        {"id":"signature","name":"시그니처","price":50380000,"sub":"세제혜택 후"},
        {"id":"signature_black","name":"시그니처 블랙","price":51750000,"sub":"세제혜택 후 · 전용 외장/내장 사양"}
      ],
      "gas35": [
        {"id":"noblesse_light","name":"노블레스 라이트","price":40430000},
        {"id":"best","name":"베스트 셀렉션","price":41720000},
        {"id":"noblesse","name":"노블레스","price":44300000},
        {"id":"signature","name":"시그니처","price":47890000},
        {"id":"signature_black","name":"시그니처 블랙","price":49470000}
      ],
      "lpg35": [{"id":"prestige","name":"프레스티지","price":37770000},{"id":"noblesse","name":"노블레스","price":41610000}]
    },
    "colors": [
      {"id":"snow_white","name":"스노우 화이트 펄","price":80000,"color":"#F5F5F0","excludedTrims":["signature_black"]},
      {"id":"ivory_silver","name":"아이보리 실버","price":0,"color":"#C9C7BF","excludedTrims":["signature_black"]},
      {"id":"moonscape_matte","name":"문스케이프 매트 그레이","price":400000,"color":"#767A7A","excludedTrims":["signature_black"],"allowedEngines":["gas25","gas35","hybrid16"]},
      {"id":"sunset_beige","name":"선셋 베이지","price":0,"color":"#B7A58C","excludedTrims":["signature_black"]},
      {"id":"interstellar_gray","name":"인터스텔라 그레이","price":0,"color":"#555A5C"},
      {"id":"aurora_black","name":"오로라 블랙 펄","price":0,"color":"#151617","excludedTrims":["signature_black"]}
    ],
    "optionsByEngine": {
      "gas25": {
        "noblesse_light": [{"id":"sunroof","name":"파노라마 선루프","price":1090000},{"id":"style","name":"스타일","price":1190000},{"id":"drivewise","name":"드라이브 와이즈","price":1090000}],
        "best": [
          {"id":"sunroof","name":"파노라마 선루프","price":1090000},
          {"id":"hud","name":"헤드업 디스플레이","price":840000},
          {"id":"style","name":"스타일","price":1780000},
          {"id":"drivewise","name":"드라이브 와이즈","price":640000},
          {"id":"smartconnect","name":"스마트 커넥트","price":540000}
        ],
        "noblesse": [
          {"id":"sunroof","name":"파노라마 선루프","price":1090000},
          {"id":"hud","name":"헤드업 디스플레이","price":840000},
          {"id":"meridian","name":"메리디안 프리미엄 사운드","price":1090000},
          {"id":"style","name":"스타일","price":1980000},
          {"id":"premium","name":"프리미엄","price":1090000},
          {"id":"smartconnect","name":"스마트 커넥트","price":540000}
        ],
        "signature": [
          {"id":"sunroof","name":"파노라마 선루프","price":1090000},
          {"id":"preview1","name":"프리뷰 전자제어 서스펜션 I","price":1090000,"excludes":["preview2"]},
          {"id":"preview2","name":"프리뷰 전자제어 서스펜션 II","price":1290000,"excludes":["preview1"]},
          {"id":"meridian","name":"메리디안 프리미엄 사운드","price":1090000},
          {"id":"premium","name":"프리미엄","price":1090000}
        ],
        "signature_black": [{"id":"sunroof","name":"파노라마 선루프","price":1090000},{"id":"meridian","name":"메리디안 프리미엄 사운드","price":1090000},{"id":"premium","name":"프리미엄","price":1090000}]
      },
      "hybrid16": {
        "noblesse_light": [{"id":"sunroof","name":"파노라마 선루프","price":1090000},{"id":"style","name":"스타일","price":1190000},{"id":"drivewise","name":"드라이브 와이즈","price":1090000}],
        "best": [
          {"id":"sunroof","name":"파노라마 선루프","price":1090000},
          {"id":"hud","name":"헤드업 디스플레이","price":840000},
          {"id":"style","name":"스타일","price":1780000},
          {"id":"drivewise","name":"드라이브 와이즈","price":640000},
          {"id":"smartconnect","name":"스마트 커넥트","price":540000}
        ],
        "noblesse": [
          {"id":"sunroof","name":"파노라마 선루프","price":1090000},
          {"id":"hud","name":"헤드업 디스플레이","price":840000},
          {"id":"meridian","name":"메리디안 프리미엄 사운드","price":1090000},
          {"id":"style","name":"스타일","price":1980000},
          {"id":"premium","name":"프리미엄","price":690000},
          {"id":"smartconnect","name":"스마트 커넥트","price":540000}
        ],
        "signature": [
          {"id":"sunroof","name":"파노라마 선루프","price":1090000},
          {"id":"preview1","name":"프리뷰 전자제어 서스펜션 I","price":1090000},
          {"id":"meridian","name":"메리디안 프리미엄 사운드","price":1090000},
          {"id":"premium","name":"프리미엄","price":690000}
        ],
        "signature_black": [{"id":"sunroof","name":"파노라마 선루프","price":1090000},{"id":"meridian","name":"메리디안 프리미엄 사운드","price":1090000},{"id":"premium","name":"프리미엄","price":690000}]
      },
      "gas35": {
        "noblesse_light": [{"id":"sunroof","name":"파노라마 선루프","price":1090000},{"id":"style","name":"스타일","price":1980000},{"id":"drivewise","name":"드라이브 와이즈","price":1090000}],
        "best": [
          {"id":"sunroof","name":"파노라마 선루프","price":1090000},
          {"id":"hud","name":"헤드업 디스플레이","price":840000},
          {"id":"style","name":"스타일","price":1780000},
          {"id":"drivewise","name":"드라이브 와이즈","price":640000},
          {"id":"smartconnect","name":"스마트 커넥트","price":540000}
        ],
        "noblesse": [
          {"id":"sunroof","name":"파노라마 선루프","price":1090000},
          {"id":"hud","name":"헤드업 디스플레이","price":840000},
          {"id":"meridian","name":"메리디안 프리미엄 사운드","price":1090000},
          {"id":"style","name":"스타일","price":1980000},
          {"id":"premium","name":"프리미엄","price":1090000},
          {"id":"smartconnect","name":"스마트 커넥트","price":540000}
        ],
        "signature": [
          {"id":"sunroof","name":"파노라마 선루프","price":1090000},
          {"id":"preview1","name":"프리뷰 전자제어 서스펜션 I","price":1090000,"excludes":["preview2"]},
          {"id":"preview2","name":"프리뷰 전자제어 서스펜션 II","price":1290000,"excludes":["preview1"]},
          {"id":"meridian","name":"메리디안 프리미엄 사운드","price":1090000},
          {"id":"premium","name":"프리미엄","price":1090000}
        ],
        "signature_black": [{"id":"sunroof","name":"파노라마 선루프","price":1090000},{"id":"meridian","name":"메리디안 프리미엄 사운드","price":1090000},{"id":"premium","name":"프리미엄","price":1090000}]
      },
      "lpg35": {
        "prestige": [
          {"id":"sunroof","name":"파노라마 선루프","price":1090000},
          {"id":"wheel","name":"전자식 룸미러 + 하이패스 + 18인치 전면가공 휠","price":590000},
          {"id":"comfort","name":"컴포트","price":1040000},
          {"id":"drivewise","name":"드라이브 와이즈","price":1090000}
        ],
        "noblesse": [
          {"id":"sunroof","name":"파노라마 선루프","price":1090000},
          {"id":"meridian","name":"메리디안 프리미엄 사운드","price":1090000},
          {"id":"drivewise","name":"드라이브 와이즈","price":1090000},
          {"id":"conv","name":"컨비니언스","price":1780000},
          {"id":"style","name":"스타일","price":1680000},
          {"id":"hudsmart","name":"헤드업 디스플레이 + 스마트 커넥트","price":1780000}
        ]
      }
    },
    "priceSources": ["https://www.kia.com/kr/vehicles/k8/price","https://www.kia.com/content/dam/kwp/kr/ko/vehicles/pdf/price/price_k8.pdf"]
  },

  k9: {
    "brand": "KIA",
    "name": "The 2026 K9",
    "displayName": "K9",
    "year": "2026년 10월 1일 공식 가격 기준",
    "type": "대형 세단 · 3.8 가솔린 · 3.3 가솔린 터보",
    "image": "k9.png",
    "engineHelp": "기아 공식 가격표 기준 3.8 가솔린과 3.3 가솔린 터보를 선택할 수 있습니다.",
    "trimHelp": "플래티넘 · 베스트 셀렉션Ⅰ · 마스터즈 · 베스트 셀렉션Ⅱ 공식 판매가격을 반영합니다. 베스트 셀렉션Ⅰ/마스터즈/베스트 셀렉션Ⅱ는 공식 기본품목에 AWD가 포함되어 있습니다.",
    "tax": {"rate":0.07,"vatIncluded":true},
    "engines": [{"id":"gas38","name":"3.8 가솔린","price":0,"sub":"V6 람다Ⅱ 개선 3.8 GDI · 8단 자동변속기"},{"id":"gas33t","name":"3.3 가솔린 터보","price":0,"sub":"V6 람다Ⅱ 개선 3.3 T-GDI · 프리뷰 전자제어 서스펜션"}],
    "drivesByEngine": {
      "gas38": [{"id":"trim_default","name":"트림 기본 구성","price":0,"sub":"플래티넘 2WD 기본 · 상위 트림 AWD 포함"}],
      "gas33t": [{"id":"trim_default","name":"트림 기본 구성","price":0,"sub":"플래티넘 2WD 기본 · 상위 트림 AWD 포함"}]
    },
    "seats": [{"id":"5","name":"5인승","price":0,"sub":"기본"}],
    "trimsByEngine": {
      "gas38": [
        {"id":"platinum","name":"플래티넘","price":60340000},
        {"id":"best1","name":"베스트 셀렉션Ⅰ","price":68990000,"sub":"AWD 포함"},
        {"id":"masters","name":"마스터즈","price":75200000,"sub":"AWD 포함"},
        {"id":"best2","name":"베스트 셀렉션Ⅱ","price":82290000,"sub":"AWD 포함"}
      ],
      "gas33t": [
        {"id":"platinum","name":"플래티넘","price":66880000},
        {"id":"best1","name":"베스트 셀렉션Ⅰ","price":74750000,"sub":"AWD 포함"},
        {"id":"masters","name":"마스터즈","price":79940000,"sub":"AWD 포함"},
        {"id":"best2","name":"베스트 셀렉션Ⅱ","price":87030000,"sub":"AWD 포함"}
      ]
    },
    "colors": [
      {"id":"panthera_metal","name":"판테라 메탈","price":0,"color":"#4C5052"},
      {"id":"deep_chroma_blue","name":"딥 크로마 블루","price":0,"color":"#253A50"},
      {"id":"pebble_gray","name":"페블 그레이","price":0,"color":"#9A9B96"},
      {"id":"aurora_black","name":"오로라 블랙 펄","price":0,"color":"#151617"},
      {"id":"snow_white","name":"스노우 화이트 펄","price":80000,"color":"#F5F5F0"}
    ],
    "optionsByEngine": {
      "gas38": {
        "platinum": [
          {"id":"sunroof","name":"선루프","price":790000},
          {"id":"builtincam","name":"빌트인 캠","price":740000},
          {"id":"monitoring","name":"모니터링 팩","price":1780000},
          {"id":"comfort","name":"컴포트 팩","price":1190000},
          {"id":"wheel19","name":"19인치 휠 & 타이어","price":790000},
          {"id":"hud","name":"헤드업 디스플레이","price":1190000},
          {"id":"awd","name":"AWD","price":2470000}
        ],
        "best1": [
          {"id":"sunroof","name":"선루프","price":790000},
          {"id":"builtincam","name":"빌트인 캠","price":740000},
          {"id":"premium","name":"프리미엄 팩","price":3260000},
          {"id":"lexicon","name":"Lexicon 프리미엄 사운드","price":1380000},
          {"id":"vip","name":"VIP 컬렉션","price":2570000},
          {"id":"preview","name":"프리뷰 전자제어 서스펜션","price":990000},
          {"id":"rear_monitor","name":"뒷좌석 듀얼 모니터","price":2470000}
        ],
        "masters": [
          {"id":"sunroof","name":"선루프","price":790000},
          {"id":"builtincam","name":"빌트인 캠","price":740000},
          {"id":"premium","name":"프리미엄 팩","price":3260000},
          {"id":"lexicon","name":"Lexicon 프리미엄 사운드","price":1380000},
          {"id":"vip","name":"VIP 컬렉션","price":2570000},
          {"id":"rear_monitor","name":"뒷좌석 듀얼 모니터","price":2470000}
        ],
        "best2": [{"id":"sunroof","name":"선루프","price":790000},{"id":"builtincam","name":"빌트인 캠","price":740000},{"id":"rear_monitor","name":"뒷좌석 듀얼 모니터","price":2470000}]
      },
      "gas33t": {
        "platinum": [
          {"id":"sunroof","name":"선루프","price":790000},
          {"id":"builtincam","name":"빌트인 캠","price":740000},
          {"id":"monitoring","name":"모니터링 팩","price":1780000},
          {"id":"comfort","name":"컴포트 팩","price":1190000},
          {"id":"hud","name":"헤드업 디스플레이","price":1190000},
          {"id":"awd","name":"AWD","price":2470000}
        ],
        "best1": [
          {"id":"sunroof","name":"선루프","price":790000},
          {"id":"builtincam","name":"빌트인 캠","price":740000},
          {"id":"premium","name":"프리미엄 팩","price":3260000},
          {"id":"lexicon","name":"Lexicon 프리미엄 사운드","price":1380000},
          {"id":"vip","name":"VIP 컬렉션","price":2570000},
          {"id":"rear_monitor","name":"뒷좌석 듀얼 모니터","price":2470000}
        ],
        "masters": [
          {"id":"sunroof","name":"선루프","price":790000},
          {"id":"builtincam","name":"빌트인 캠","price":740000},
          {"id":"premium","name":"프리미엄 팩","price":3260000},
          {"id":"lexicon","name":"Lexicon 프리미엄 사운드","price":1380000},
          {"id":"vip","name":"VIP 컬렉션","price":2570000},
          {"id":"rear_monitor","name":"뒷좌석 듀얼 모니터","price":2470000}
        ],
        "best2": [{"id":"sunroof","name":"선루프","price":790000},{"id":"builtincam","name":"빌트인 캠","price":740000},{"id":"rear_monitor","name":"뒷좌석 듀얼 모니터","price":2470000}]
      }
    }
  },

  tasman: {
    "brand": "KIA",
    "name": "The 2027 Tasman",
    "displayName": "타스만",
    "year": "2027년형 · 2026년 12월 1일 기아 공식 가격 기준",
    "type": "픽업 · 2.5 가솔린 터보",
    "image": "tasman.png",
    "engineHelp": "기아 공식 가격표의 스마트스트림 G2.5 T-GDI 엔진 및 8단 자동변속기 기준입니다.",
    "trimHelp": "다이내믹 · 어드벤처 · 베스트 셀렉션 · 익스트림 · X-Pro 공식 판매가격과 선택품목을 반영합니다.",
    "tax": {"rate":0.05,"vatIncluded":true},
    "engines": [{"id":"gas25t","name":"2.5 가솔린 터보","price":0,"sub":"스마트스트림 G2.5 T-GDI · 8단 자동변속기"}],
    "drivesByEngine": {
      "gas25t": [
        {"id":"2wd","name":"2WD","price":0,"sub":"전자식 4WD는 선택품목에서 추가","allowedTrims":["dynamic","adventure","extreme"]},
        {"id":"4wd","name":"전자식 4WD","price":0,"sub":"기본 적용","allowedTrims":["best","xpro"]}
      ]
    },
    "seats": [{"id":"5","name":"5인승","price":0,"sub":"기본"}],
    "trimsByEngine": {
      "gas25t": [
        {"id":"dynamic","name":"다이내믹","price":35000000},
        {"id":"adventure","name":"어드벤처","price":41200000},
        {"id":"best","name":"베스트 셀렉션","price":43500000,"sub":"전자식 4WD 기본 포함"},
        {"id":"extreme","name":"익스트림","price":45050000},
        {"id":"xpro","name":"X-Pro","price":52550000,"sub":"전자식 4WD 기본 포함"}
      ]
    },
    "colors": [
      {"id":"snow_white","name":"스노우 화이트 펄","price":80000,"color":"#F5F5F0","excludedTrims":["best"]},
      {"id":"steel_gray","name":"스틸 그레이","price":0,"color":"#6F7476"},
      {"id":"interstellar_gray","name":"인터스텔라 그레이","price":0,"color":"#555A5C"},
      {"id":"cityscape_green","name":"시티스케이프 그린","price":0,"color":"#53655D"},
      {"id":"aurora_black","name":"오로라 블랙 펄","price":0,"color":"#151617"},
      {"id":"tan_beige","name":"탠 베이지","price":0,"color":"#B6A58D","allowedTrims":["best","xpro"]},
      {"id":"ud","name":"클리어 화이트","price":0,"color":"#f2f2ef","code":"UD","allowedTrims":["best"]}
    ],
    "optionsByEngine": {
      "gas25t": {
        "dynamic": [
          {"id":"4wd","name":"전자식 4WD","price":2650000,"driveLabel":"전자식 4WD"},
          {"id":"style","name":"스타일","price":750000},
          {"id":"convenience","name":"컨비니언스","price":500000},
          {"id":"nav","name":"12.3인치 내비게이션","price":900000,"requires":"convenience","note":"컨비니언스 적용 시 선택 가능"},
          {"id":"cluster","name":"12.3인치 클러스터","price":600000,"requires":"nav","note":"12.3인치 내비게이션 적용 시 선택 가능"},
          {"id":"drivewise","name":"드라이브 와이즈","price":1500000,"requires":"cluster","note":"12.3인치 클러스터 적용 시 선택 가능"}
        ],
        "adventure": [
          {"id":"4wd","name":"전자식 4WD","price":2650000,"driveLabel":"전자식 4WD"},
          {"id":"style","name":"스타일","price":750000},
          {"id":"cluster","name":"12.3인치 클러스터","price":600000,"note":"공식 가격표: 내비게이션 적용 시 선택 가능"},
          {"id":"drivewise","name":"드라이브 와이즈","price":1500000,"requires":"cluster","note":"12.3인치 클러스터 적용 시 선택 가능"},
          {"id":"monitoring","name":"모니터링","price":1200000},
          {"id":"hightech","name":"하이테크","price":950000},
          {"id":"harman","name":"하만카돈 프리미엄 사운드","price":600000},
          {"id":"sunroof","name":"선루프","price":500000}
        ],
        "best": [
          {"id":"style","name":"스타일","price":750000},
          {"id":"cluster","name":"12.3인치 클러스터","price":600000,"note":"공식 가격표: 내비게이션 적용 시 선택 가능"},
          {"id":"drivewise","name":"드라이브 와이즈","price":1500000,"requires":"cluster","note":"12.3인치 클러스터 적용 시 선택 가능"},
          {"id":"hightech","name":"하이테크","price":950000},
          {"id":"harman","name":"하만카돈 프리미엄 사운드","price":600000},
          {"id":"sunroof","name":"선루프","price":500000},
          {"id":"bodycolor","name":"바디칼라 클래딩","price":200000,"allowedColors":["ud","tan_beige"]}
        ],
        "extreme": [
          {"id":"4wd","name":"전자식 4WD","price":2650000,"driveLabel":"전자식 4WD"},
          {"id":"drivewise","name":"드라이브 와이즈","price":1500000,"note":"공식 가격표: 12.3인치 클러스터 적용 시 선택 가능"},
          {"id":"monitoring","name":"모니터링","price":1200000},
          {"id":"hightech","name":"하이테크","price":950000},
          {"id":"harman","name":"하만카돈 프리미엄 사운드","price":600000},
          {"id":"sunroof","name":"선루프","price":500000}
        ],
        "xpro": [
          {"id":"drivewise","name":"드라이브 와이즈","price":1500000},
          {"id":"hightech","name":"하이테크","price":950000},
          {"id":"harman","name":"하만카돈 프리미엄 사운드","price":600000},
          {"id":"sunroof","name":"선루프","price":500000}
        ]
      }
    },
    "priceSources": ["https://www.kia.com/kr/vehicles/tasman/price"]
  },

  seltos: {
    "brand": "KIA",
    "name": "The 2027 Seltos",
    "displayName": "2027 셀토스",
    "year": "2027년형 · 2026년 10월 15일 공식 가격표 · 10월 19일 확인",
    "type": "소형 SUV",
    "image": "seltos.png",
    "engineHelp": "2027 셀토스의 1.6 가솔린 터보와 하이브리드를 선택합니다. 파워트레인별 공식 트림가격과 선택품목을 반영합니다.",
    "trimHelp": "하이브리드는 친환경차 세제혜택 후 판매가격입니다. 투톤 색상은 시그니처/X-Line에서 선택하며 투톤루프 비용 300,000원을 색상 단계에서 한 번만 반영합니다. 파노라마 선루프와 동시 선택할 수 없습니다. 트렌디의 컨비니언스에는 오토 플러시 도어핸들이 포함됩니다.",
    "tax": {"rate":0.07,"vatIncluded":true},
    "engines": [{"id":"gas16","name":"1.6 가솔린 터보","price":0,"sub":"스마트스트림 G1.6 T-GDI · 8AT"},{"id":"hybrid","name":"하이브리드","price":0,"sub":"스마트스트림 G1.6 하이브리드 · 6단 DCT"}],
    "drivesByEngine": {
      "gas16": [
        {"id":"2wd","name":"2WD","price":0,"sub":"전륜구동"},
        {"id":"4wd","name":"전자식 4WD","price":1980000,"sub":"+1,980,000원","requiresOptionByTrim":{"trendy":"style"},"note":"트렌디는 스타일 적용 시 선택 가능"}
      ],
      "hybrid": [{"id":"2wd","name":"2WD","price":0,"sub":"전륜구동"}]
    },
    "seats": [{"id":"5","name":"5인승","price":0,"sub":"기본"}],
    "trimsByEngine": {
      "gas16": [
        {"id":"trendy","name":"트렌디","price":25750000,"sub":"2027년형 · 1.6 가솔린 터보 · 파노라믹 와이드 디스플레이/풀오토 에어컨 기본"},
        {"id":"prestige","name":"프레스티지","price":29380000,"sub":"2027년형 · 1.6 가솔린 터보 · 오토 플러시 도어핸들/2열 에어벤트 기본"},
        {"id":"signature","name":"시그니처","price":31750000,"sub":"2027년형 · 1.6 가솔린 터보 · 디지털 키 2/100W USB 기본"},
        {"id":"xline","name":"X-Line","price":32930000,"sub":"2027년형 · 1.6 가솔린 터보 · 디지털 키 2/100W USB 기본"}
      ],
      "hybrid": [
        {"id":"trendy","name":"트렌디","price":29730000,"sub":"세제혜택 후 · 파노라믹 와이드 디스플레이/풀오토 에어컨 기본"},
        {"id":"prestige","name":"프레스티지","price":33130000,"sub":"세제혜택 후 · 오토 플러시 도어핸들/2열 에어벤트 기본"},
        {"id":"signature","name":"시그니처","price":35500000,"sub":"세제혜택 후 · 디지털 키 2/100W USB 기본"},
        {"id":"xline","name":"X-Line","price":36660000,"sub":"세제혜택 후 · 디지털 키 2/100W USB 기본"}
      ]
    },
    "colors": [
      {"id":"snow_white","name":"스노우 화이트 펄","price":80000,"color":"#F5F5F0"},
      {"id":"iceberg_green","name":"아이스버그 그린","price":0,"color":"#A8B6AE"},
      {"id":"gravity_gray","name":"그래비티 그레이","price":0,"color":"#5D6163"},
      {"id":"ivory_silver","name":"아이보리 실버","price":0,"color":"#C9C7BF"},
      {"id":"frost_blue","name":"프로스트 블루","price":0,"color":"#8FA6B5"},
      {"id":"fusion_black","name":"퓨전 블랙","price":0,"color":"#151718"},
      {"id":"black_snow_white","name":"퓨전 블랙 + 스노우 화이트 펄","price":300000,"color":"#F5F5F0","allowedTrims":["signature","xline"],"excludesOptions":["sunroof"]},
      {"id":"black_iceberg_green","name":"퓨전 블랙 + 아이스버그 그린","price":300000,"color":"#A8B6AE","allowedTrims":["signature","xline"],"excludesOptions":["sunroof"]},
      {"id":"ivory_matte","name":"아이보리 매트 실버","price":300000,"color":"#C6C2B8","allowedTrims":["xline"]},
      {"id":"magma_matte_red","name":"마그마 매트 레드","price":300000,"color":"#8A3E3B","allowedTrims":["xline"]}
    ],
    "optionsByEngine": {
      "gas16": {
        "trendy": [
          {"id":"style","name":"스타일","price":1090000},
          {"id":"convenience","name":"컨비니언스","price":990000,"note":"오토 플러시 도어핸들, 프리미엄 바이오 인조가죽시트, 1열 통풍시트, 1열 시트백 포켓, 하이패스 자동결제 시스템"},
          {"id":"nav","name":"12.3인치 내비게이션","price":790000},
          {"id":"builtincam","name":"빌트인 캠 2 플러스","price":450000,"note":"12.3인치 내비게이션 적용 시","requires":"nav"},
          {"id":"cluster","name":"12.3인치 클러스터","price":400000,"note":"12.3인치 내비게이션 적용 시","requires":"nav"},
          {"id":"drivewise","name":"드라이브 와이즈","price":1190000,"note":"12.3인치 클러스터 적용 시","requires":"cluster"}
        ],
        "prestige": [
          {"id":"style","name":"스타일","price":890000},
          {"id":"builtincam","name":"빌트인 캠 2 플러스","price":450000},
          {"id":"cluster","name":"12.3인치 클러스터","price":400000},
          {"id":"drivewise","name":"드라이브 와이즈","price":1190000,"note":"12.3인치 클러스터 적용 시","requires":"cluster"},
          {"id":"monitoring","name":"모니터링","price":1040000,"note":"12.3인치 클러스터 적용 시","requires":"cluster"},
          {"id":"hud","name":"헤드업 디스플레이","price":590000,"note":"12.3인치 클러스터 적용 시","requires":"cluster"},
          {"id":"comfort","name":"컴포트","price":990000,"note":"1열 이중접합 차음 글라스, 앰비언트 라이트, 러기지 커버링 쉘프, 2열 열선시트, 2열 센터 암레스트 슬라이딩 컵홀더, 동승석 파워시트/전동식 허리지지대, 스마트 파워테일게이트"},
          {"id":"sunroof","name":"파노라마 선루프","price":1090000,"excludesColors":["black_snow_white","black_iceberg_green"],"note":"투톤 외장 색상과 동시 선택 불가 · 투톤루프 비용은 색상에서 한 번만 반영"}
        ],
        "signature": [
          {"id":"style","name":"스타일","price":890000},
          {"id":"builtincam","name":"빌트인 캠 2 플러스","price":450000},
          {"id":"drivewise","name":"드라이브 와이즈","price":790000},
          {"id":"monitoring","name":"모니터링","price":1040000},
          {"id":"hud","name":"헤드업 디스플레이","price":590000},
          {"id":"comfort","name":"컴포트","price":400000,"note":"1열 이중접합 차음 글라스, 앰비언트 라이트, 러기지 커버링 쉘프, 2열 열선시트, 2열 센터 암레스트 슬라이딩 컵홀더"},
          {"id":"harman","name":"하만카돈 프리미엄 사운드","price":890000},
          {"id":"sunroof","name":"파노라마 선루프","price":1090000,"excludesColors":["black_snow_white","black_iceberg_green"],"note":"투톤 외장 색상과 동시 선택 불가 · 투톤루프 비용은 색상에서 한 번만 반영"}
        ],
        "xline": [
          {"id":"builtincam","name":"빌트인 캠 2 플러스","price":450000},
          {"id":"drivewise","name":"드라이브 와이즈","price":790000},
          {"id":"monitoring","name":"모니터링","price":1040000},
          {"id":"hud","name":"헤드업 디스플레이","price":590000},
          {"id":"comfort","name":"컴포트","price":400000,"note":"1열 이중접합 차음 글라스, 앰비언트 라이트, 러기지 커버링 쉘프, 2열 열선시트, 2열 센터 암레스트 슬라이딩 컵홀더"},
          {"id":"harman","name":"하만카돈 프리미엄 사운드","price":890000},
          {"id":"sunroof","name":"파노라마 선루프","price":1090000,"excludesColors":["black_snow_white","black_iceberg_green"],"note":"투톤 외장 색상과 동시 선택 불가 · 투톤루프 비용은 색상에서 한 번만 반영"}
        ]
      },
      "hybrid": {
        "trendy": [
          {"id":"style","name":"스타일","price":1090000},
          {"id":"convenience","name":"컨비니언스","price":990000,"note":"오토 플러시 도어핸들, 프리미엄 바이오 인조가죽시트, 1열 통풍시트, 1열 시트백 포켓, 하이패스 자동결제 시스템"},
          {"id":"nav","name":"12.3인치 내비게이션","price":540000},
          {"id":"builtincam","name":"빌트인 캠 2 플러스","price":450000,"note":"12.3인치 내비게이션 적용 시","requires":"nav"},
          {"id":"cluster","name":"12.3인치 클러스터","price":400000,"note":"12.3인치 내비게이션 적용 시","requires":"nav"},
          {"id":"drivewise","name":"드라이브 와이즈","price":1190000,"note":"12.3인치 클러스터 적용 시","requires":"cluster"}
        ],
        "prestige": [
          {"id":"style","name":"스타일","price":890000},
          {"id":"builtincam","name":"빌트인 캠 2 플러스","price":450000},
          {"id":"cluster","name":"12.3인치 클러스터","price":400000},
          {"id":"drivewise","name":"드라이브 와이즈","price":1190000,"note":"12.3인치 클러스터 적용 시","requires":"cluster"},
          {"id":"monitoring","name":"모니터링","price":1040000,"note":"12.3인치 클러스터 적용 시","requires":"cluster"},
          {"id":"hud","name":"헤드업 디스플레이","price":590000,"note":"12.3인치 클러스터 적용 시","requires":"cluster"},
          {"id":"comfort","name":"컴포트","price":990000,"note":"1열 이중접합 차음 글라스, 앰비언트 라이트, 러기지 커버링 쉘프, 2열 열선시트, 2열 센터 암레스트 슬라이딩 컵홀더, 동승석 파워시트/전동식 허리지지대, 스마트 파워테일게이트"},
          {"id":"v2l","name":"실내 V2L","price":690000},
          {"id":"sunroof","name":"파노라마 선루프","price":1090000,"excludesColors":["black_snow_white","black_iceberg_green"],"note":"투톤 외장 색상과 동시 선택 불가 · 투톤루프 비용은 색상에서 한 번만 반영"}
        ],
        "signature": [
          {"id":"style","name":"스타일","price":890000},
          {"id":"builtincam","name":"빌트인 캠 2 플러스","price":450000},
          {"id":"drivewise","name":"드라이브 와이즈","price":790000},
          {"id":"monitoring","name":"모니터링","price":1040000},
          {"id":"hud","name":"헤드업 디스플레이","price":590000},
          {"id":"comfort","name":"컴포트","price":400000,"note":"1열 이중접합 차음 글라스, 앰비언트 라이트, 러기지 커버링 쉘프, 2열 열선시트, 2열 센터 암레스트 슬라이딩 컵홀더"},
          {"id":"harman","name":"하만카돈 프리미엄 사운드","price":890000},
          {"id":"v2l","name":"실내 V2L","price":690000},
          {"id":"sunroof","name":"파노라마 선루프","price":1090000,"excludesColors":["black_snow_white","black_iceberg_green"],"note":"투톤 외장 색상과 동시 선택 불가 · 투톤루프 비용은 색상에서 한 번만 반영"}
        ],
        "xline": [
          {"id":"builtincam","name":"빌트인 캠 2 플러스","price":450000},
          {"id":"drivewise","name":"드라이브 와이즈","price":790000},
          {"id":"monitoring","name":"모니터링","price":1040000},
          {"id":"hud","name":"헤드업 디스플레이","price":590000},
          {"id":"comfort","name":"컴포트","price":400000,"note":"1열 이중접합 차음 글라스, 앰비언트 라이트, 러기지 커버링 쉘프, 2열 열선시트, 2열 센터 암레스트 슬라이딩 컵홀더"},
          {"id":"harman","name":"하만카돈 프리미엄 사운드","price":890000},
          {"id":"v2l","name":"실내 V2L","price":690000},
          {"id":"sunroof","name":"파노라마 선루프","price":1090000,"excludesColors":["black_snow_white","black_iceberg_green"],"note":"투톤 외장 색상과 동시 선택 불가 · 투톤루프 비용은 색상에서 한 번만 반영"}
        ]
      }
    }
  },

  g80: {
    "brand": "GENESIS",
    "name": "2028 G80 / G80 Hybrid",
    "displayName": "제네시스 G80 / 하이브리드",
    "year": "2026년 12월 17일 제네시스 국내 가격표 기준",
    "type": "럭셔리 대형 세단",
    "image": "g80.png",
    "engineHelp": "2.5 터보와 하이브리드는 후륜구동 또는 AWD를 선택할 수 있습니다. 3.5 터보와 블랙은 AWD가 기본입니다. 서라운드 뷰와 후측방 모니터가 기본 적용됩니다.",
    "trimHelp": "선택한 엔진과 패키지의 기본가격입니다. 휠·내장 디자인과 선택품목을 더해 예상 견적을 계산합니다.",
    "hiddenSections": ["seat","trim"],
    "tax": {"rate":0.07,"vatIncluded":true},
    "engines": [
      {"id":"gas25","name":"가솔린 2.5 터보","price":0,"sub":"8단 자동 · 2WD / AWD"},
      {"id":"gas35","name":"가솔린 3.5 터보","price":0,"sub":"8단 자동 · AWD · 프리뷰 전자제어 서스펜션 기본"},
      {"id":"hybrid25","name":"2.5 터보 하이브리드","price":0,"sub":"7단 자동 · 59.1kW 모터 · 시스템 352PS"},
      {"id":"black25","name":"G80 블랙 2.5 터보","price":0,"sub":"가솔린 · AWD"},
      {"id":"black35","name":"G80 블랙 3.5 터보","price":0,"sub":"가솔린 · AWD"},
      {"id":"blackhev","name":"G80 하이브리드 블랙","price":0,"sub":"2.5 터보 하이브리드 · AWD"}
    ],
    "seats": [{"id":"5","name":"5인승","price":0,"sub":"기본"}],
    "colors": [
      {"id":"uyuni_white","name":"우유니 화이트","price":0,"color":"#f1f1ed","code":"UYH","excludedTrims":["black"]},
      {"id":"sss","name":"세빌 실버","price":0,"color":"#bfbfbc","code":"SSS","excludedTrims":["black"]},
      {"id":"ncm","name":"마칼루 그레이","price":0,"color":"#595959","code":"NCM","excludedTrims":["black"]},
      {"id":"vik_black","name":"비크 블랙","price":0,"color":"#111214","code":"PH3","excludedTrims":["black"]},
      {"id":"ura","name":"태즈먼 블루","price":0,"color":"#243847","code":"URA","excludedTrims":["black"]},
      {"id":"ggy","name":"바덴 그레이","price":0,"color":"#858784","code":"GGY","excludedTrims":["black"]},
      {"id":"asa","name":"세레스 블루","price":0,"color":"#55657c","code":"ASA","excludedTrims":["black"]},
      {"id":"ewa","name":"밀로스 블루","price":0,"color":"#657b91","code":"EWA","excludedTrims":["black"]},
      {"id":"nbu","name":"로포텐 블루","price":0,"color":"#293343","code":"NBU","excludedTrims":["black"]},
      {"id":"wh3","name":"오크니 브라운","price":0,"color":"#67504b","code":"WH3","excludedTrims":["black"]},
      {"id":"nae","name":"세이셸 베이지","price":0,"color":"#c2b2a0","code":"NAE","excludedTrims":["black"]},
      {"id":"brd","name":"바롤로 레드","price":0,"color":"#652937","code":"BRD","excludedTrims":["black"]},
      {"id":"mpe","name":"마칼루 그레이 매트","price":1000000,"color":"#5a5a5c","code":"MPE","excludedTrims":["black"]},
      {"id":"nxx","name":"비크 블랙 · 블랙 전용","price":0,"color":"#101113","code":"NXX","allowedTrims":["black"]}
    ],
    "extraChoiceGroups": [
      {
        "id": "wheel",
        "title": "휠 & 타이어",
        "summaryLabel": "휠 & 타이어",
        "step": "5",
        "help": "스포츠 및 블랙은 전용 20인치 휠이 기본입니다.",
        "position": "afterColor",
        "items": [
          {"id":"18","name":"18인치 다이아몬드 컷팅 휠","price":0,"sub":"피렐리 · 기본","allowedEngines":["gas25"],"allowedTrims":["base"]},
          {"id":"19a","name":"19인치 리얼 스틸 그레이 (A)","price":1200000,"sub":"콘티넨탈","allowedEngines":["gas25"],"allowedTrims":["base"]},
          {"id":"19b","name":"19인치 다이아몬드 컷팅 (B)","price":1200000,"sub":"콘티넨탈","allowedEngines":["gas25"],"allowedTrims":["base"]},
          {"id":"20a","name":"20인치 미디엄 메탈릭 그레이 (A)","price":3000000,"sub":"피렐리 · 프리뷰 서스펜션","allowedEngines":["gas25"],"allowedTrims":["base"]},
          {"id":"20c","name":"20인치 미디엄 메탈릭 그레이 (C)","price":3000000,"sub":"피렐리 · 프리뷰 서스펜션","allowedEngines":["gas25"],"allowedTrims":["base"]},
          {"id":"19a","name":"19인치 리얼 스틸 그레이 (A)","price":0,"sub":"콘티넨탈","allowedEngines":["gas35"],"allowedTrims":["base"]},
          {"id":"19b","name":"19인치 다이아몬드 컷팅 (B)","price":0,"sub":"콘티넨탈","allowedEngines":["gas35"],"allowedTrims":["base"]},
          {"id":"20a","name":"20인치 미디엄 메탈릭 그레이 (A)","price":700000,"sub":"피렐리 · 프리뷰 서스펜션","allowedEngines":["gas35"],"allowedTrims":["base"]},
          {"id":"20c","name":"20인치 미디엄 메탈릭 그레이 (C)","price":700000,"sub":"피렐리 · 프리뷰 서스펜션","allowedEngines":["gas35"],"allowedTrims":["base"]},
          {"id":"18","name":"18인치 다이아몬드 컷팅 휠","price":0,"sub":"피렐리 · 기본","allowedEngines":["hybrid25"],"allowedTrims":["base"]},
          {"id":"19a","name":"19인치 리얼 스틸 그레이 (A)","price":2900000,"sub":"콘티넨탈 · 프리뷰 서스펜션 · 듀얼밸브 쇽업소버","allowedEngines":["hybrid25"],"allowedTrims":["base"]},
          {"id":"19b","name":"19인치 다이아몬드 컷팅 (B)","price":2900000,"sub":"콘티넨탈 · 프리뷰 서스펜션 · 듀얼밸브 쇽업소버","allowedEngines":["hybrid25"],"allowedTrims":["base"]},
          {"id":"20a","name":"20인치 미디엄 메탈릭 그레이 (A)","price":3600000,"sub":"피렐리 · 프리뷰 서스펜션 · 듀얼밸브 쇽업소버","allowedEngines":["hybrid25"],"allowedTrims":["base"]},
          {"id":"20c","name":"20인치 미디엄 메탈릭 그레이 (C)","price":3600000,"sub":"피렐리 · 프리뷰 서스펜션 · 듀얼밸브 쇽업소버","allowedEngines":["hybrid25"],"allowedTrims":["base"]}
        ]
      },
      {
        "id": "interior",
        "title": "내장 디자인",
        "summaryLabel": "내장 디자인",
        "step": "6",
        "help": "세부 내장 색상과 가니쉬 조합은 제네시스 견적에서 확인하세요.",
        "position": "afterColor",
        "items": [
          {"id":"standard","name":"스탠다드 디자인","price":0,"sub":"인조가죽","allowedTrims":["base"]},
          {"id":"leather","name":"천연 가죽 패키지","price":1350000,"allowedTrims":["base"]},
          {"id":"signature1","name":"시그니처 디자인 셀렉션 Ⅰ","price":2850000,"allowedTrims":["base"]},
          {"id":"signature2","name":"시그니처 디자인 셀렉션 Ⅱ","price":4350000,"sub":"프라임 나파가죽","allowedTrims":["base"]},
          {"id":"sport","name":"스포츠 스탠다드","price":0,"sub":"천연가죽","allowedTrims":["sport"]},
          {"id":"sport_select","name":"스포츠 디자인 셀렉션","price":2700000,"sub":"프라임 나파가죽","allowedTrims":["sport"]}
        ]
      }
    ],
    "priceSources": ["https://www.genesis.com/kr/ko/support/download-center/genesis-models.html","https://www.hyundaimotorgroup.com/ko/news/genesis-g80-hybrid-launch"],
    "trimHelpByEngine": {"hybrid25":"2WD 18인치 기본형은 세제혜택 후 6,780만 원입니다. 빌트인 캠(파퓰러 포함), 19·20인치 휠 또는 AWD 선택 시 혜택 전 6,880만 원을 기준으로 계산합니다. 최종 혜택은 제네시스 견적에서 확인하세요."},
    "drivesByEngine": {
      "gas25": [{"id":"2wd","name":"2WD","price":0,"sub":"후륜구동"},{"id":"awd","name":"AWD","price":2800000,"sub":"사륜구동"}],
      "gas35": [{"id":"awd","name":"AWD","price":0,"sub":"트림 기본 사양"}],
      "hybrid25": [{"id":"2wd","name":"2WD","price":0,"sub":"후륜구동"},{"id":"awd","name":"AWD","price":2800000,"sub":"사륜구동"}],
      "black25": [{"id":"awd","name":"AWD","price":0,"sub":"트림 기본 사양"}],
      "black35": [{"id":"awd","name":"AWD","price":0,"sub":"트림 기본 사양"}],
      "blackhev": [{"id":"awd","name":"AWD","price":0,"sub":"트림 기본 사양"}]
    },
    "trimsByEngine": {
      "gas25": [{"id":"base","name":"스탠다드","price":61850000,"sub":"18인치 휠 기본"},{"id":"sport","name":"스포츠 패키지","price":67200000,"sub":"20인치 스포츠 휠 · 프리뷰 전자제어 서스펜션 · 스포츠 천연가죽"}],
      "gas35": [{"id":"base","name":"스탠다드","price":71250000,"sub":"AWD · 19인치 휠 기본"},{"id":"sport","name":"스포츠 패키지","price":78200000,"sub":"20인치 썸머 타이어 · 후륜 조향 · e-LSD · 뱅앤올룹슨 기본"}],
      "hybrid25": [
        {
          "id": "base",
          "name": "하이브리드",
          "price": 67800000,
          "sub": "2WD 18인치 · 빌트인 캠 미적용 · 세제혜택 후",
          "priceRules": [
            {"drives":["awd"],"price":68800000,"sub":"AWD · 세제혜택 전 기준"},
            {"extra":{"wheel":["19a","19b","20a","20c"]},"price":68800000,"sub":"19·20인치 휠 · 세제혜택 전 기준"},
            {"anyOptions":["builtincam","popular"],"price":68800000,"sub":"빌트인 캠 적용 · 세제혜택 전 기준"}
          ]
        }
      ],
      "black25": [{"id":"black","name":"블랙","price":86050000,"sub":"AWD · 전용 20인치 휠 · 전용 프라임 나파가죽"}],
      "black35": [{"id":"black","name":"블랙","price":90350000,"sub":"AWD · 전용 20인치 휠 · 전용 프라임 나파가죽"}],
      "blackhev": [{"id":"black","name":"블랙","price":96250000,"sub":"AWD · 전용 20인치 휠 · 전용 프라임 나파가죽"}]
    },
    "optionsByEngine": {
      "gas25": {
        "base": [
          {"id":"sunroof","name":"파노라마 선루프","price":1400000},
          {"id":"popular","name":"파퓰러 패키지","price":3650000,"includes":["assist","builtincam"],"note":"드라이빙 어시스턴스와 빌트인 캠 포함"},
          {"id":"assist","name":"드라이빙 어시스턴스 패키지","price":2950000},
          {"id":"builtincam","name":"빌트인 캠 패키지","price":850000,"note":"빌트인 캠 2 · 보조배터리 · 증강현실 내비게이션"},
          {"id":"comfort","name":"컴포트 패키지","price":4500000},
          {"id":"preview","name":"프리뷰 전자제어 서스펜션","price":1100000,"allowedExtra":{"wheel":["18","19a","19b"]}},
          {"id":"bno","name":"뱅앤올룹슨 사운드 패키지","price":1900000,"note":"18스피커 · ANC-R"},
          {"id":"wheel_cap","name":"플로팅 휠 캡 & 타이어 밸브 캡","price":120000},
          {"id":"rear_display","name":"후석 스마트 엔터테인먼트 시스템","price":3500000},
          {"id":"ppf","name":"차량 보호 필름","price":450000},
          {"id":"mat","name":"프로텍션 매트 패키지 (1·2열)","price":200000},
          {"id":"led","name":"LED 메탈 패키지","price":700000}
        ],
        "sport": [
          {"id":"sunroof","name":"파노라마 선루프","price":1400000},
          {"id":"popular","name":"파퓰러 패키지","price":3650000,"includes":["assist","builtincam"],"note":"드라이빙 어시스턴스와 빌트인 캠 포함"},
          {"id":"assist","name":"드라이빙 어시스턴스 패키지","price":2950000},
          {"id":"builtincam","name":"빌트인 캠 패키지","price":850000,"note":"빌트인 캠 2 · 보조배터리 · 증강현실 내비게이션"},
          {"id":"comfort","name":"컴포트 패키지","price":4500000},
          {"id":"bno","name":"뱅앤올룹슨 사운드 패키지","price":1900000,"note":"18스피커 · ANC-R"},
          {"id":"wheel_cap","name":"플로팅 휠 캡 & 타이어 밸브 캡","price":120000},
          {"id":"rear_display","name":"후석 스마트 엔터테인먼트 시스템","price":3500000},
          {"id":"ppf","name":"차량 보호 필름","price":450000},
          {"id":"mat","name":"프로텍션 매트 패키지 (1·2열)","price":200000},
          {"id":"led","name":"LED 메탈 패키지","price":700000}
        ]
      },
      "gas35": {
        "base": [
          {"id":"sunroof","name":"파노라마 선루프","price":1400000},
          {"id":"popular","name":"파퓰러 패키지","price":3650000,"includes":["assist","builtincam"],"note":"드라이빙 어시스턴스와 빌트인 캠 포함"},
          {"id":"assist","name":"드라이빙 어시스턴스 패키지","price":2950000},
          {"id":"builtincam","name":"빌트인 캠 패키지","price":850000,"note":"빌트인 캠 2 · 보조배터리 · 증강현실 내비게이션"},
          {"id":"comfort","name":"컴포트 패키지","price":4500000},
          {"id":"bno","name":"뱅앤올룹슨 사운드 패키지","price":1900000,"note":"18스피커 · ANC-R"},
          {"id":"wheel_cap","name":"플로팅 휠 캡 & 타이어 밸브 캡","price":120000},
          {"id":"rear_display","name":"후석 스마트 엔터테인먼트 시스템","price":3500000},
          {"id":"ppf","name":"차량 보호 필름","price":450000},
          {"id":"mat","name":"프로텍션 매트 패키지 (1·2열)","price":200000},
          {"id":"led","name":"LED 메탈 패키지","price":700000}
        ],
        "sport": [
          {"id":"sunroof","name":"파노라마 선루프","price":1400000},
          {"id":"popular","name":"파퓰러 패키지","price":3650000,"includes":["assist","builtincam"],"note":"드라이빙 어시스턴스와 빌트인 캠 포함"},
          {"id":"assist","name":"드라이빙 어시스턴스 패키지","price":2950000},
          {"id":"builtincam","name":"빌트인 캠 패키지","price":850000,"note":"빌트인 캠 2 · 보조배터리 · 증강현실 내비게이션"},
          {"id":"comfort","name":"컴포트 패키지","price":4500000},
          {"id":"wheel_cap","name":"플로팅 휠 캡 & 타이어 밸브 캡","price":120000},
          {"id":"rear_display","name":"후석 스마트 엔터테인먼트 시스템","price":3500000},
          {"id":"ppf","name":"차량 보호 필름","price":450000},
          {"id":"mat","name":"프로텍션 매트 패키지 (1·2열)","price":200000},
          {"id":"led","name":"LED 메탈 패키지","price":700000}
        ]
      },
      "hybrid25": {
        "base": [
          {"id":"vision","name":"비전 루프 (롤 블라인드 포함)","price":1300000},
          {"id":"popular","name":"파퓰러 패키지","price":3650000,"includes":["assist","builtincam"],"note":"드라이빙 어시스턴스와 빌트인 캠 포함"},
          {"id":"assist","name":"드라이빙 어시스턴스 패키지","price":2950000},
          {"id":"builtincam","name":"빌트인 캠 패키지","price":850000,"note":"빌트인 캠 2 · 보조배터리 · 증강현실 내비게이션"},
          {"id":"comfort","name":"컴포트 패키지","price":3950000},
          {"id":"door","name":"도어 컴포트 패키지","price":1700000},
          {"id":"rearsteer","name":"능동형 후륜 조향","price":1500000,"allowedExtra":{"wheel":["19a","19b","20a","20c"]},"note":"19·20인치 휠 전용"},
          {"id":"bno","name":"뱅앤올룹슨 사운드 패키지","price":1900000,"note":"17스피커 · ANC-R"},
          {"id":"wheel_cap","name":"플로팅 휠 캡 & 타이어 밸브 캡","price":120000},
          {"id":"rear_display","name":"후석 스마트 엔터테인먼트 시스템","price":3500000,"requiresAll":["comfort","door"],"note":"컴포트와 도어 컴포트 패키지 필요"},
          {"id":"ppf","name":"차량 보호 필름","price":450000},
          {"id":"mat","name":"프로텍션 매트 패키지 (1·2열)","price":200000},
          {"id":"led","name":"LED 메탈 패키지","price":700000}
        ]
      },
      "black25": {
        "black": [
          {"id":"sunroof","name":"파노라마 선루프","price":1400000},
          {"id":"rear_display","name":"후석 스마트 엔터테인먼트 시스템","price":3500000},
          {"id":"ppf","name":"차량 보호 필름","price":450000},
          {"id":"mat","name":"프로텍션 매트 패키지 (1·2열)","price":200000},
          {"id":"led","name":"블랙 전용 LED 메탈 패키지","price":700000}
        ]
      },
      "black35": {
        "black": [
          {"id":"sunroof","name":"파노라마 선루프","price":1400000},
          {"id":"rear_display","name":"후석 스마트 엔터테인먼트 시스템","price":3500000},
          {"id":"ppf","name":"차량 보호 필름","price":450000},
          {"id":"mat","name":"프로텍션 매트 패키지 (1·2열)","price":200000},
          {"id":"led","name":"블랙 전용 LED 메탈 패키지","price":700000}
        ]
      },
      "blackhev": {
        "black": [
          {"id":"vision","name":"비전 루프 (롤 블라인드 포함)","price":1300000},
          {"id":"rear_display","name":"후석 스마트 엔터테인먼트 시스템","price":3500000},
          {"id":"ppf","name":"차량 보호 필름","price":450000},
          {"id":"mat","name":"프로텍션 매트 패키지 (1·2열)","price":200000},
          {"id":"led","name":"블랙 전용 LED 메탈 패키지","price":700000}
        ]
      }
    }
  },

  grandeur: {
    "brand": "HYUNDAI",
    "name": "The new GRANDEUR",
    "displayName": "더 뉴 그랜저",
    "year": "2026년 현대자동차 공식 가격표 기준",
    "type": "준대형 세단",
    "image": "grandeur.png",
    "engineHelp": "가솔린 2.5, 가솔린 3.5, LPG 3.5, 하이브리드 1.6 터보를 한 화면에서 선택할 수 있습니다.",
    "trimHelp": "파워트레인에 따라 공식 판매 트림과 가격이 자동으로 변경됩니다. 하이브리드는 세제혜택 후 판매가격을 기준으로 표시합니다.",
    "tax": {"rate":0.07,"vatIncluded":true},
    "engines": [
      {"id":"gas25","name":"가솔린 2.5","price":0,"sub":"스마트스트림 가솔린 2.5 · 198PS · 25.3kgf·m"},
      {"id":"gas35","name":"가솔린 3.5","price":0,"sub":"스마트스트림 가솔린 3.5 · 300PS · 36.6kgf·m"},
      {"id":"lpg35","name":"LPG 3.5","price":0,"sub":"스마트스트림 LPG 3.5 · 240PS · 32.0kgf·m"},
      {"id":"hybrid","name":"하이브리드 1.6 터보","price":0,"sub":"스마트스트림 가솔린 1.6 터보 하이브리드 · 세제혜택 후 가격"}
    ],
    "drivesByEngine": {
      "gas25": [{"id":"2wd","name":"2WD","price":0,"sub":"전륜구동"}],
      "gas35": [{"id":"2wd","name":"2WD","price":0,"sub":"전륜구동"},{"id":"htrac","name":"HTRAC","price":2200000,"sub":"+2,200,000원 · 가솔린 3.5 선택 시"}],
      "lpg35": [{"id":"2wd","name":"2WD","price":0,"sub":"전륜구동"}],
      "hybrid": [{"id":"2wd","name":"2WD","price":0,"sub":"전륜구동"}]
    },
    "seats": [{"id":"5","name":"5인승","price":0,"sub":"기본"}],
    "trimsByEngine": {
      "gas25": [
        {"id":"premium","name":"프리미엄","price":42450000,"sub":"가솔린 2.5 기준"},
        {"id":"exclusive","name":"익스클루시브","price":46940000,"sub":"가솔린 2.5 기준"},
        {"id":"calligraphy","name":"캘리그래피","price":53100000,"sub":"가솔린 2.5 기준"},
        {"id":"black_ink","name":"Black Ink","price":54000000,"sub":"가솔린 2.5 기준 · 블랙 전용 디자인"}
      ],
      "gas35": [
        {"id":"premium","name":"프리미엄","price":44910000,"sub":"가솔린 3.5 공식가격"},
        {"id":"exclusive","name":"익스클루시브","price":49410000,"sub":"가솔린 3.5 공식가격"},
        {"id":"calligraphy","name":"캘리그래피","price":55570000,"sub":"가솔린 3.5 공식가격"},
        {"id":"black_ink","name":"Black Ink","price":56470000,"sub":"가솔린 3.5 공식가격 · 블랙 전용 디자인"}
      ],
      "lpg35": [{"id":"premium","name":"프리미엄","price":43930000,"sub":"LPG 3.5"},{"id":"exclusive","name":"익스클루시브","price":48420000,"sub":"LPG 3.5"}],
      "hybrid": [
        {"id":"premium","name":"프리미엄","price":48330000,"sub":"세제혜택 후"},
        {"id":"exclusive","name":"익스클루시브","price":52820000,"sub":"세제혜택 후"},
        {"id":"calligraphy","name":"캘리그래피","price":58990000,"sub":"세제혜택 후"},
        {"id":"black_ink","name":"Black Ink","price":59890000,"sub":"세제혜택 후 · 블랙 전용 디자인"}
      ]
    },
    "colors": [
      {"id":"transmission_blue","name":"트랜스미션 블루 펄","price":0,"color":"#5d6975","allowedTrims":["premium","exclusive","calligraphy"]},
      {"id":"aero_silver","name":"에어로 실버 메탈릭","price":0,"color":"#a8aaab","allowedTrims":["premium","exclusive","calligraphy"]},
      {"id":"nocturne_gray","name":"녹턴 그레이 메탈릭","price":0,"color":"#55575a","allowedTrims":["premium","exclusive","calligraphy"]},
      {"id":"abyss_black","name":"어비스 블랙 펄","price":0,"color":"#111214","allowedTrims":["premium","exclusive","calligraphy"]},
      {"id":"biophilic_blue","name":"바이오필릭 블루 펄","price":0,"color":"#263b4b","allowedTrims":["premium","exclusive","calligraphy"]},
      {"id":"artisanal_burgundy","name":"어비스 버건디 펄","price":0,"color":"#58373a","allowedTrims":["premium","exclusive","calligraphy"]},
      {"id":"serenity_white","name":"세레니티 화이트 펄","price":100000,"color":"#f2f1ed","allowedTrims":["premium","exclusive","calligraphy"]},
      {"id":"nocturne_gray_matte","name":"녹턴 그레이 매트","price":300000,"color":"#666666","allowedTrims":["premium","exclusive","calligraphy"]},
      {"id":"transmission_blue_matte","name":"트랜스미션 블루 매트","price":300000,"color":"#64717a","allowedTrims":["premium","exclusive","calligraphy"]},
      {"id":"artisanal_burgundy_matte","name":"어비스 버건디 매트","price":300000,"color":"#604447","allowedTrims":["premium","exclusive","calligraphy"]},
      {"id":"abyss_black","name":"어비스 블랙 펄","price":0,"color":"#111214","allowedTrims":["black_ink"]},
      {"id":"serenity_white","name":"세레니티 화이트 펄","price":100000,"color":"#f2f1ed","allowedTrims":["black_ink"]}
    ],
    "optionsByEngine": {
      "gas25": {
        "premium": [
          {"id":"sunroof","name":"파노라마 선루프","price":1200000,"excludes":["blackroof"]},
          {"id":"builtincam","name":"빌트인 캠 2 Plus","price":650000},
          {"id":"smartsense1","name":"현대 스마트센스Ⅰ","price":1400000},
          {"id":"parking","name":"파킹 어시스트","price":1700000},
          {"id":"premium_choice","name":"프리미엄 초이스","price":1200000},
          {"id":"essential","name":"H Genuine Accessories · Essential Acc. 패키지","price":110000,"requires":"premium_choice","note":"프리미엄 초이스 선택 시"},
          {"id":"ledmetal","name":"H Genuine Accessories · LED 메탈 패키지","price":540000},
          {"id":"airpurifier","name":"H Genuine Accessories · 빌트인 공기청정기 2.0","price":590000},
          {"id":"blackroof","name":"H Genuine Accessories · 블랙 루프 스킨","price":370000,"excludes":["sunroof"],"note":"파노라마 선루프와 동시 선택 불가"},
          {"id":"film1","name":"H Genuine Accessories · 차량 보호 필름 1","price":410000},
          {"id":"film2","name":"H Genuine Accessories · 차량 보호 필름 2","price":400000}
        ],
        "exclusive": [
          {"id":"sunroof","name":"파노라마 선루프","price":1200000,"excludes":["blackroof"]},
          {"id":"builtincam","name":"빌트인 캠 2 Plus","price":650000},
          {"id":"platinum","name":"플래티넘","price":2050000},
          {"id":"smartsense2","name":"현대 스마트센스Ⅱ","price":1400000},
          {"id":"seatcomfort1","name":"시트 컴포트Ⅰ","price":1200000},
          {"id":"bose","name":"BOSE 프리미엄 사운드 패키지","price":1200000},
          {"id":"wheel20","name":"20인치 알로이 휠 & 타이어","price":250000,"requires":"platinum","note":"플래티넘 선택 시"},
          {"id":"essential","name":"H Genuine Accessories · Essential Acc. 패키지","price":110000},
          {"id":"sputter20","name":"H Genuine Accessories · 20인치 고휘도 스퍼터링 휠","price":950000,"requires":"wheel20","note":"20인치 알로이 휠 & 타이어 선택 시"},
          {"id":"ledmetal","name":"H Genuine Accessories · LED 메탈 패키지","price":540000},
          {"id":"airpurifier","name":"H Genuine Accessories · 빌트인 공기청정기 2.0","price":590000},
          {"id":"blackroof","name":"H Genuine Accessories · 블랙 루프 스킨","price":370000,"excludes":["sunroof"],"note":"파노라마 선루프와 동시 선택 불가"},
          {"id":"film1","name":"H Genuine Accessories · 차량 보호 필름 1","price":410000},
          {"id":"film2","name":"H Genuine Accessories · 차량 보호 필름 2","price":400000}
        ],
        "calligraphy": [
          {"id":"sunroof","name":"파노라마 선루프","price":1200000,"excludes":["smartvision","blackroof"]},
          {"id":"builtincam","name":"빌트인 캠 2 Plus","price":650000},
          {"id":"wheel20_calli","name":"20인치 알로이 휠 & 타이어(캘리그래피)","price":450000},
          {"id":"seatcomfortplus","name":"시트 컴포트 플러스","price":1500000},
          {"id":"smartvision","name":"스마트 비전 루프","price":1800000,"excludes":["sunroof","blackroof"],"note":"파노라마 선루프와 중복 선택 불가"},
          {"id":"smartcard","name":"H Genuine Accessories · 스마트 카드키","price":150000},
          {"id":"essential","name":"H Genuine Accessories · Essential Acc. 패키지","price":110000},
          {"id":"sputter20","name":"H Genuine Accessories · 20인치 고휘도 스퍼터링 휠","price":950000,"requires":"wheel20_calli","note":"20인치 알로이 휠 & 타이어 선택 시"},
          {"id":"ledmetal","name":"H Genuine Accessories · LED 메탈 패키지","price":540000},
          {"id":"airpurifier","name":"H Genuine Accessories · 빌트인 공기청정기 2.0","price":590000},
          {"id":"blackroof","name":"H Genuine Accessories · 블랙 루프 스킨","price":370000,"excludes":["sunroof","smartvision"],"note":"파노라마 선루프·스마트 비전 루프와 동시 선택 불가"},
          {"id":"film1","name":"H Genuine Accessories · 차량 보호 필름 1","price":410000},
          {"id":"film2","name":"H Genuine Accessories · 차량 보호 필름 2","price":400000}
        ],
        "black_ink": [
          {"id":"sunroof","name":"파노라마 선루프","price":1200000,"excludes":["smartvision","blackroof"]},
          {"id":"builtincam","name":"빌트인 캠 2 Plus","price":650000},
          {"id":"seatcomfortplus","name":"시트 컴포트 플러스","price":1500000},
          {"id":"smartvision","name":"스마트 비전 루프","price":1800000,"excludes":["sunroof","blackroof"],"note":"파노라마 선루프와 중복 선택 불가"},
          {"id":"smartcard","name":"H Genuine Accessories · 스마트 카드키","price":150000},
          {"id":"essential","name":"H Genuine Accessories · Essential Acc. 패키지","price":110000},
          {"id":"ledmetal","name":"H Genuine Accessories · LED 메탈 패키지","price":540000},
          {"id":"airpurifier","name":"H Genuine Accessories · 빌트인 공기청정기 2.0","price":590000},
          {"id":"blackroof","name":"H Genuine Accessories · 블랙 루프 스킨","price":370000,"excludes":["sunroof","smartvision"],"note":"파노라마 선루프·스마트 비전 루프와 동시 선택 불가"},
          {"id":"film1","name":"H Genuine Accessories · 차량 보호 필름 1","price":410000},
          {"id":"film2","name":"H Genuine Accessories · 차량 보호 필름 2","price":400000}
        ]
      },
      "gas35": {
        "premium": [
          {"id":"sunroof","name":"파노라마 선루프","price":1200000,"excludes":["blackroof"]},
          {"id":"builtincam","name":"빌트인 캠 2 Plus","price":650000},
          {"id":"smartsense1","name":"현대 스마트센스Ⅰ","price":1400000},
          {"id":"parking","name":"파킹 어시스트","price":1700000},
          {"id":"premium_choice","name":"프리미엄 초이스","price":1200000},
          {"id":"essential","name":"H Genuine Accessories · Essential Acc. 패키지","price":110000,"requires":"premium_choice","note":"프리미엄 초이스 선택 시"},
          {"id":"ledmetal","name":"H Genuine Accessories · LED 메탈 패키지","price":540000},
          {"id":"airpurifier","name":"H Genuine Accessories · 빌트인 공기청정기 2.0","price":590000},
          {"id":"blackroof","name":"H Genuine Accessories · 블랙 루프 스킨","price":370000,"excludes":["sunroof"]},
          {"id":"film1","name":"H Genuine Accessories · 차량 보호 필름 1","price":410000},
          {"id":"film2","name":"H Genuine Accessories · 차량 보호 필름 2","price":400000}
        ],
        "exclusive": [
          {"id":"sunroof","name":"파노라마 선루프","price":1200000,"excludes":["blackroof"]},
          {"id":"builtincam","name":"빌트인 캠 2 Plus","price":650000},
          {"id":"platinum","name":"플래티넘","price":2050000},
          {"id":"smartsense2","name":"현대 스마트센스Ⅱ","price":1400000},
          {"id":"seatcomfort1","name":"시트 컴포트Ⅰ","price":1200000},
          {"id":"bose","name":"BOSE 프리미엄 사운드 패키지","price":1200000},
          {"id":"wheel20","name":"20인치 알로이 휠 & 타이어","price":250000,"requires":"platinum","note":"플래티넘 선택 시"},
          {"id":"essential","name":"H Genuine Accessories · Essential Acc. 패키지","price":110000},
          {"id":"sputter20","name":"H Genuine Accessories · 20인치 고휘도 스퍼터링 휠","price":950000,"requires":"wheel20","note":"20인치 알로이 휠 & 타이어 선택 시"},
          {"id":"ledmetal","name":"H Genuine Accessories · LED 메탈 패키지","price":540000},
          {"id":"airpurifier","name":"H Genuine Accessories · 빌트인 공기청정기 2.0","price":590000},
          {"id":"blackroof","name":"H Genuine Accessories · 블랙 루프 스킨","price":370000,"excludes":["sunroof"]},
          {"id":"film1","name":"H Genuine Accessories · 차량 보호 필름 1","price":410000},
          {"id":"film2","name":"H Genuine Accessories · 차량 보호 필름 2","price":400000}
        ],
        "calligraphy": [
          {"id":"sunroof","name":"파노라마 선루프","price":1200000,"excludes":["smartvision","blackroof"]},
          {"id":"builtincam","name":"빌트인 캠 2 Plus","price":650000},
          {"id":"wheel20_calli","name":"20인치 알로이 휠 & 타이어(캘리그래피)","price":450000},
          {"id":"seatcomfortplus","name":"시트 컴포트 플러스","price":1500000},
          {"id":"smartvision","name":"스마트 비전 루프","price":1800000,"excludes":["sunroof","blackroof"]},
          {"id":"smartcard","name":"H Genuine Accessories · 스마트 카드키","price":150000},
          {"id":"essential","name":"H Genuine Accessories · Essential Acc. 패키지","price":110000},
          {"id":"sputter20","name":"H Genuine Accessories · 20인치 고휘도 스퍼터링 휠","price":950000,"requires":"wheel20_calli","note":"20인치 알로이 휠 & 타이어 선택 시"},
          {"id":"ledmetal","name":"H Genuine Accessories · LED 메탈 패키지","price":540000},
          {"id":"airpurifier","name":"H Genuine Accessories · 빌트인 공기청정기 2.0","price":590000},
          {"id":"blackroof","name":"H Genuine Accessories · 블랙 루프 스킨","price":370000,"excludes":["sunroof","smartvision"]},
          {"id":"film1","name":"H Genuine Accessories · 차량 보호 필름 1","price":410000},
          {"id":"film2","name":"H Genuine Accessories · 차량 보호 필름 2","price":400000}
        ],
        "black_ink": [
          {"id":"sunroof","name":"파노라마 선루프","price":1200000,"excludes":["smartvision","blackroof"]},
          {"id":"builtincam","name":"빌트인 캠 2 Plus","price":650000},
          {"id":"seatcomfortplus","name":"시트 컴포트 플러스","price":1500000},
          {"id":"smartvision","name":"스마트 비전 루프","price":1800000,"excludes":["sunroof","blackroof"]},
          {"id":"smartcard","name":"H Genuine Accessories · 스마트 카드키","price":150000},
          {"id":"essential","name":"H Genuine Accessories · Essential Acc. 패키지","price":110000},
          {"id":"ledmetal","name":"H Genuine Accessories · LED 메탈 패키지","price":540000},
          {"id":"airpurifier","name":"H Genuine Accessories · 빌트인 공기청정기 2.0","price":590000},
          {"id":"blackroof","name":"H Genuine Accessories · 블랙 루프 스킨","price":370000,"excludes":["sunroof","smartvision"]},
          {"id":"film1","name":"H Genuine Accessories · 차량 보호 필름 1","price":410000},
          {"id":"film2","name":"H Genuine Accessories · 차량 보호 필름 2","price":400000}
        ]
      },
      "lpg35": {
        "premium": [
          {"id":"sunroof","name":"파노라마 선루프","price":1200000,"excludes":["blackroof"]},
          {"id":"builtincam","name":"빌트인 캠 2 Plus","price":650000},
          {"id":"smartsense1","name":"현대 스마트센스Ⅰ","price":1400000},
          {"id":"parking","name":"파킹 어시스트","price":1700000},
          {"id":"premium_choice","name":"프리미엄 초이스","price":1200000},
          {"id":"essential","name":"H Genuine Accessories · Essential Acc. 패키지","price":110000,"requires":"premium_choice"},
          {"id":"ledmetal","name":"H Genuine Accessories · LED 메탈 패키지","price":540000},
          {"id":"airpurifier","name":"H Genuine Accessories · 빌트인 공기청정기 2.0","price":590000},
          {"id":"blackroof","name":"H Genuine Accessories · 블랙 루프 스킨","price":370000,"excludes":["sunroof"]},
          {"id":"film1","name":"H Genuine Accessories · 차량 보호 필름 1","price":410000},
          {"id":"film2","name":"H Genuine Accessories · 차량 보호 필름 2","price":400000}
        ],
        "exclusive": [
          {"id":"sunroof","name":"파노라마 선루프","price":1200000,"excludes":["blackroof"]},
          {"id":"builtincam","name":"빌트인 캠 2 Plus","price":650000},
          {"id":"platinum_lpg","name":"플래티넘(LPG 3.5)","price":1650000},
          {"id":"smartsense2","name":"현대 스마트센스Ⅱ","price":1400000},
          {"id":"bose","name":"BOSE 프리미엄 사운드 패키지","price":1200000},
          {"id":"essential","name":"H Genuine Accessories · Essential Acc. 패키지","price":110000},
          {"id":"ledmetal","name":"H Genuine Accessories · LED 메탈 패키지","price":540000},
          {"id":"airpurifier","name":"H Genuine Accessories · 빌트인 공기청정기 2.0","price":590000},
          {"id":"blackroof","name":"H Genuine Accessories · 블랙 루프 스킨","price":370000,"excludes":["sunroof"]},
          {"id":"film1","name":"H Genuine Accessories · 차량 보호 필름 1","price":410000},
          {"id":"film2","name":"H Genuine Accessories · 차량 보호 필름 2","price":400000}
        ]
      },
      "hybrid": {
        "premium": [
          {"id":"sunroof","name":"파노라마 선루프","price":1200000,"excludes":["blackroof"]},
          {"id":"builtincam","name":"빌트인 캠 2 Plus","price":650000},
          {"id":"smartsense1","name":"현대 스마트센스Ⅰ","price":1400000},
          {"id":"parking","name":"파킹 어시스트","price":1700000},
          {"id":"premium_choice","name":"프리미엄 초이스","price":1200000},
          {"id":"essential","name":"H Genuine Accessories · Essential Acc. 패키지","price":110000,"requires":"premium_choice"},
          {"id":"ledmetal","name":"H Genuine Accessories · LED 메탈 패키지","price":540000},
          {"id":"airpurifier","name":"H Genuine Accessories · 빌트인 공기청정기 2.0","price":590000},
          {"id":"blackroof","name":"H Genuine Accessories · 블랙 루프 스킨","price":370000,"excludes":["sunroof"]},
          {"id":"film1","name":"H Genuine Accessories · 차량 보호 필름 1","price":410000},
          {"id":"film2","name":"H Genuine Accessories · 차량 보호 필름 2","price":400000}
        ],
        "exclusive": [
          {"id":"sunroof","name":"파노라마 선루프","price":1200000,"excludes":["blackroof"]},
          {"id":"builtincam","name":"빌트인 캠 2 Plus","price":650000,"excludes":["seatcomfort2"]},
          {"id":"platinum","name":"플래티넘","price":2050000},
          {"id":"smartsense2","name":"현대 스마트센스Ⅱ","price":1400000},
          {"id":"seatcomfort2","name":"시트 컴포트Ⅱ","price":1850000,"excludes":["builtincam"],"note":"빌트인 캠 2 Plus와 동시 선택 불가"},
          {"id":"bose","name":"BOSE 프리미엄 사운드 패키지","price":1200000},
          {"id":"wheel20","name":"20인치 알로이 휠 & 타이어","price":250000,"requires":"platinum","note":"플래티넘 선택 시"},
          {"id":"essential","name":"H Genuine Accessories · Essential Acc. 패키지","price":110000},
          {"id":"sputter20","name":"H Genuine Accessories · 20인치 고휘도 스퍼터링 휠","price":950000,"requires":"wheel20","note":"20인치 알로이 휠 & 타이어 선택 시"},
          {"id":"ledmetal","name":"H Genuine Accessories · LED 메탈 패키지","price":540000},
          {"id":"airpurifier","name":"H Genuine Accessories · 빌트인 공기청정기 2.0","price":590000},
          {"id":"blackroof","name":"H Genuine Accessories · 블랙 루프 스킨","price":370000,"excludes":["sunroof"]},
          {"id":"film1","name":"H Genuine Accessories · 차량 보호 필름 1","price":410000},
          {"id":"film2","name":"H Genuine Accessories · 차량 보호 필름 2","price":400000}
        ],
        "calligraphy": [
          {"id":"sunroof","name":"파노라마 선루프","price":1200000,"excludes":["smartvision","blackroof"]},
          {"id":"builtincam","name":"빌트인 캠 2 Plus","price":650000},
          {"id":"wheel20_calli","name":"20인치 알로이 휠 & 타이어(캘리그래피)","price":450000},
          {"id":"seatcomfortplus","name":"시트 컴포트 플러스","price":1500000},
          {"id":"smartvision","name":"스마트 비전 루프","price":1800000,"excludes":["sunroof","blackroof"]},
          {"id":"smartcard","name":"H Genuine Accessories · 스마트 카드키","price":150000},
          {"id":"essential","name":"H Genuine Accessories · Essential Acc. 패키지","price":110000},
          {"id":"sputter20","name":"H Genuine Accessories · 20인치 고휘도 스퍼터링 휠","price":950000,"requires":"wheel20_calli","note":"20인치 알로이 휠 & 타이어 선택 시"},
          {"id":"ledmetal","name":"H Genuine Accessories · LED 메탈 패키지","price":540000},
          {"id":"airpurifier","name":"H Genuine Accessories · 빌트인 공기청정기 2.0","price":590000},
          {"id":"blackroof","name":"H Genuine Accessories · 블랙 루프 스킨","price":370000,"excludes":["sunroof","smartvision"]},
          {"id":"film1","name":"H Genuine Accessories · 차량 보호 필름 1","price":410000},
          {"id":"film2","name":"H Genuine Accessories · 차량 보호 필름 2","price":400000}
        ],
        "black_ink": [
          {"id":"sunroof","name":"파노라마 선루프","price":1200000,"excludes":["smartvision","blackroof"]},
          {"id":"builtincam","name":"빌트인 캠 2 Plus","price":650000},
          {"id":"seatcomfortplus","name":"시트 컴포트 플러스","price":1500000},
          {"id":"smartvision","name":"스마트 비전 루프","price":1800000,"excludes":["sunroof","blackroof"]},
          {"id":"smartcard","name":"H Genuine Accessories · 스마트 카드키","price":150000},
          {"id":"essential","name":"H Genuine Accessories · Essential Acc. 패키지","price":110000},
          {"id":"ledmetal","name":"H Genuine Accessories · LED 메탈 패키지","price":540000},
          {"id":"airpurifier","name":"H Genuine Accessories · 빌트인 공기청정기 2.0","price":590000},
          {"id":"blackroof","name":"H Genuine Accessories · 블랙 루프 스킨","price":370000,"excludes":["sunroof","smartvision"]},
          {"id":"film1","name":"H Genuine Accessories · 차량 보호 필름 1","price":410000},
          {"id":"film2","name":"H Genuine Accessories · 차량 보호 필름 2","price":400000}
        ]
      }
    }
  },

  sonata: {
    "brand": "HYUNDAI",
    "name": "2027 SONATA The Edge",
    "displayName": "2027 쏘나타 디 엣지",
    "year": "2027년형 · 2026년 11월 1일 공식 가격표 · 11월 6일 확인",
    "type": "중형 세단",
    "image": "sonata.png",
    "engineHelp": "가솔린 2.0, 가솔린 1.6 터보, LPi 2.0, N Line 2.5 터보, 하이브리드 2.0을 선택합니다. 블랙 N Line은 가솔린 2.0/1.6 터보 및 하이브리드의 트림에서 선택합니다.",
    "trimHelp": "2027년형 공식 가격입니다. 하이브리드는 블랙 N Line을 포함해 세제혜택 후 가격입니다. 블랙 N Line 외장은 어비스 블랙 펄/세레니티 화이트 펄만 선택 가능합니다. 익스클루시브에 카멜 내장, S에 동승석 전동시트가 적용됩니다.",
    "tax": {"rate":0.07,"vatIncluded":true},
    "engines": [
      {"id":"gas20","name":"가솔린 2.0","price":0,"sub":"스마트스트림 가솔린 2.0"},
      {"id":"gas16t","name":"가솔린 1.6 터보","price":0,"sub":"스마트스트림 가솔린 1.6 T-GDi"},
      {"id":"lpi20","name":"LPi 2.0","price":0,"sub":"자가용 LPi 2.0"},
      {"id":"nline25t","name":"N Line 2.5 터보","price":0,"sub":"N Line · 2.5 터보 퍼포먼스"},
      {"id":"hybrid20","name":"Hybrid 2.0","price":0,"sub":"블랙 N Line 포함 세제혜택 후"}
    ],
    "drives": [{"id":"2wd","name":"2WD","price":0,"sub":"전륜구동"}],
    "seats": [{"id":"5","name":"5인승","price":0,"sub":"기본"}],
    "trimsByEngine": {
      "gas20": [
        {"id":"premium","name":"프리미엄","price":28760000,"sub":"2027년형 공식 판매가격"},
        {"id":"s","name":"S","price":30280000,"sub":"2027년형 공식 판매가격 · 동승석 전동시트 기본"},
        {"id":"exclusive","name":"익스클루시브","price":33210000,"sub":"2027년형 공식 판매가격 · 카멜 내장 추가"},
        {"id":"inspiration","name":"인스퍼레이션","price":36150000,"sub":"2027년형 공식 판매가격"},
        {"id":"black-n-line","name":"블랙 N Line","price":36750000,"sub":"2027년형 공식 판매가격 · 외장 블랙/화이트 전용"}
      ],
      "gas16t": [
        {"id":"premium","name":"프리미엄","price":29430000,"sub":"2027년형 공식 판매가격"},
        {"id":"s","name":"S","price":30950000,"sub":"2027년형 공식 판매가격 · 동승석 전동시트 기본"},
        {"id":"exclusive","name":"익스클루시브","price":33880000,"sub":"2027년형 공식 판매가격 · 카멜 내장 추가"},
        {"id":"inspiration","name":"인스퍼레이션","price":36810000,"sub":"2027년형 공식 판매가격"},
        {"id":"black-n-line","name":"블랙 N Line","price":37410000,"sub":"2027년형 공식 판매가격 · 외장 블랙/화이트 전용"}
      ],
      "lpi20": [
        {"id":"premium","name":"프리미엄","price":29610000,"sub":"2027년형 공식 판매가격"},
        {"id":"exclusive","name":"익스클루시브","price":33710000,"sub":"2027년형 공식 판매가격 · 카멜 내장 추가"},
        {"id":"inspiration","name":"인스퍼레이션","price":36400000,"sub":"2027년형 공식 판매가격"}
      ],
      "nline25t": [{"id":"nline","name":"N Line","price":39410000,"sub":"2027년형 공식 판매가격"}],
      "hybrid20": [
        {"id":"premium","name":"프리미엄","price":33280000,"sub":"세제혜택 후"},
        {"id":"s","name":"S","price":34500000,"sub":"세제혜택 후 · 동승석 전동시트 기본"},
        {"id":"exclusive","name":"익스클루시브","price":37420000,"sub":"세제혜택 후 · 카멜 내장 추가"},
        {"id":"inspiration","name":"인스퍼레이션","price":40520000,"sub":"세제혜택 후"},
        {"id":"black-n-line","name":"블랙 N Line","price":41120000,"sub":"세제혜택 후 · 외장 블랙/화이트 전용"}
      ]
    },
    "colors": [
      {"id":"serenity_white","name":"세레니티 화이트 펄","price":100000,"color":"#f1f0ec"},
      {"id":"nocturne_gray","name":"녹턴 그레이 메탈릭","price":0,"color":"#55575a","allowedTrims":["premium","s","exclusive","inspiration","nline"],"note":"블랙 N Line 트림 선택 불가"},
      {"id":"abyss_black","name":"어비스 블랙 펄","price":0,"color":"#111214"},
      {"id":"bio_philic_blue","name":"바이오 필릭 블루 펄","price":0,"color":"#809a9b","allowedTrims":["premium","s","exclusive","inspiration","nline"],"note":"블랙 N Line 트림 선택 불가"},
      {"id":"transmission_blue","name":"트랜스미션 블루 펄","price":0,"color":"#596978","allowedTrims":["premium","s","exclusive","inspiration","nline"],"note":"블랙 N Line 트림 선택 불가"},
      {"id":"ultimate_red","name":"얼티메이트 레드 메탈릭","price":0,"color":"#7f2527","allowedTrims":["premium","s","exclusive","inspiration","nline"],"note":"블랙 N Line 트림 선택 불가"},
      {
        "id": "nocturne_gray_matte",
        "name": "녹턴 그레이 매트",
        "price": 300000,
        "color": "#5d5f60",
        "allowedTrims": ["premium","s","exclusive","inspiration","nline"],
        "note": "블랙 N Line 트림 선택 불가"
      },
      {"id":"aero_silver_matte","name":"에어로 실버 매트","price":300000,"color":"#a5a7a6","allowedTrims":["premium","s","exclusive","inspiration","nline"],"note":"블랙 N Line 트림 선택 불가"}
    ],
    "optionsByEngine": {
      "gas20": {
        "premium": [
          {"id":"builtincam","name":"빌트인 캠 2, 증강현실 내비게이션","price":450000,"requires":"navi1","note":"인포테인먼트 내비 선택 시"},
          {"id":"navi1","name":"인포테인먼트 내비Ⅰ","price":1400000},
          {"id":"parking1","name":"파킹 어시스트Ⅰ","price":980000,"requires":"navi1","note":"인포테인먼트 내비 선택 시"},
          {"id":"smartsense1","name":"현대 스마트센스Ⅰ","price":450000},
          {"id":"comfort1","name":"컴포트Ⅰ(1열 편의)","price":640000},
          {"id":"comfort2","name":"컴포트Ⅱ(2열 편의)","price":670000},
          {"id":"hipass","name":"하이패스","price":200000},
          {"id":"ledplus","name":"LED 라이팅 플러스 패키지","price":250000}
        ],
        "s": [
          {"id":"builtincam","name":"빌트인 캠 2, 증강현실 내비게이션","price":450000},
          {"id":"parking1","name":"파킹 어시스트Ⅰ","price":980000},
          {"id":"hud","name":"헤드업 디스플레이","price":700000,"requires":"parking1","note":"파킹 어시스트 선택 시"},
          {"id":"exterior1","name":"익스테리어 디자인Ⅰ","price":640000},
          {"id":"ledplus","name":"LED 라이팅 플러스 패키지","price":250000}
        ],
        "exclusive": [
          {"id":"builtincam","name":"빌트인 캠 2, 증강현실 내비게이션","price":450000},
          {"id":"platinum1","name":"플래티넘Ⅰ","price":1300000},
          {"id":"comfort2","name":"컴포트Ⅱ(2열 편의)","price":670000},
          {"id":"exterior1","name":"익스테리어 디자인Ⅰ","price":640000},
          {"id":"ledplus","name":"LED 라이팅 플러스 패키지","price":250000}
        ],
        "inspiration": [
          {"id":"builtincam","name":"빌트인 캠 2, 증강현실 내비게이션","price":450000},
          {"id":"sunroof","name":"파노라마 선루프","price":1190000},
          {"id":"bose","name":"BOSE 프리미엄 사운드(12스피커, 외장앰프)","price":640000},
          {"id":"ledplus","name":"LED 라이팅 플러스 패키지","price":250000}
        ],
        "black-n-line": [
          {"id":"builtincam","name":"빌트인 캠 2, 증강현실 내비게이션","price":450000},
          {"id":"sunroof","name":"파노라마 선루프","price":1190000},
          {"id":"bose","name":"BOSE 프리미엄 사운드(12스피커, 외장앰프)","price":640000},
          {"id":"ledplus","name":"LED 라이팅 플러스 패키지","price":250000}
        ]
      },
      "gas16t": {
        "premium": [
          {"id":"builtincam","name":"빌트인 캠 2, 증강현실 내비게이션","price":450000,"requires":"navi1","note":"인포테인먼트 내비 선택 시"},
          {"id":"navi1","name":"인포테인먼트 내비Ⅰ","price":1400000},
          {"id":"parking1","name":"파킹 어시스트Ⅰ","price":980000,"requires":"navi1","note":"인포테인먼트 내비 선택 시"},
          {"id":"smartsense1","name":"현대 스마트센스Ⅰ","price":450000},
          {"id":"comfort1","name":"컴포트Ⅰ(1열 편의)","price":640000},
          {"id":"comfort2","name":"컴포트Ⅱ(2열 편의)","price":670000},
          {"id":"hipass","name":"하이패스","price":200000},
          {"id":"ledplus","name":"LED 라이팅 플러스 패키지","price":250000}
        ],
        "s": [
          {"id":"builtincam","name":"빌트인 캠 2, 증강현실 내비게이션","price":450000},
          {"id":"parking1","name":"파킹 어시스트Ⅰ","price":980000},
          {"id":"hud","name":"헤드업 디스플레이","price":700000,"requires":"parking1","note":"파킹 어시스트 선택 시"},
          {"id":"exterior1","name":"익스테리어 디자인Ⅰ","price":640000},
          {"id":"ledplus","name":"LED 라이팅 플러스 패키지","price":250000}
        ],
        "exclusive": [
          {"id":"builtincam","name":"빌트인 캠 2, 증강현실 내비게이션","price":450000},
          {"id":"platinum1","name":"플래티넘Ⅰ","price":1300000},
          {"id":"comfort2","name":"컴포트Ⅱ(2열 편의)","price":670000},
          {"id":"exterior1","name":"익스테리어 디자인Ⅰ","price":640000},
          {"id":"ledplus","name":"LED 라이팅 플러스 패키지","price":250000}
        ],
        "inspiration": [
          {"id":"builtincam","name":"빌트인 캠 2, 증강현실 내비게이션","price":450000},
          {"id":"sunroof","name":"파노라마 선루프","price":1190000},
          {"id":"bose","name":"BOSE 프리미엄 사운드(12스피커, 외장앰프)","price":640000},
          {"id":"ledplus","name":"LED 라이팅 플러스 패키지","price":250000}
        ],
        "black-n-line": [
          {"id":"builtincam","name":"빌트인 캠 2, 증강현실 내비게이션","price":450000},
          {"id":"sunroof","name":"파노라마 선루프","price":1190000},
          {"id":"bose","name":"BOSE 프리미엄 사운드(12스피커, 외장앰프)","price":640000},
          {"id":"ledplus","name":"LED 라이팅 플러스 패키지","price":250000}
        ]
      },
      "lpi20": {
        "premium": [
          {"id":"builtincam","name":"빌트인 캠 2, 증강현실 내비게이션","price":450000,"requires":"navi1","note":"인포테인먼트 내비 선택 시"},
          {"id":"navi1","name":"인포테인먼트 내비Ⅰ","price":1400000},
          {"id":"parking2","name":"파킹 어시스트Ⅱ","price":680000,"requires":"navi1","note":"인포테인먼트 내비 선택 시"},
          {"id":"smartsense1","name":"현대 스마트센스Ⅰ","price":450000},
          {"id":"comfort1","name":"컴포트Ⅰ(1열 편의)","price":640000},
          {"id":"comfort3","name":"컴포트Ⅲ(2열 편의)","price":570000},
          {"id":"hipass","name":"하이패스","price":200000}
        ],
        "exclusive": [
          {"id":"builtincam","name":"빌트인 캠 2, 증강현실 내비게이션","price":450000},
          {"id":"platinum1","name":"플래티넘Ⅰ","price":1300000},
          {"id":"comfort3","name":"컴포트Ⅲ(2열 편의)","price":570000},
          {"id":"exterior2","name":"익스테리어 디자인Ⅱ","price":450000}
        ],
        "inspiration": [
          {"id":"builtincam","name":"빌트인 캠 2, 증강현실 내비게이션","price":450000},
          {"id":"sunroof","name":"파노라마 선루프","price":1190000},
          {"id":"bose","name":"BOSE 프리미엄 사운드(12스피커, 외장앰프)","price":640000}
        ]
      },
      "nline25t": {
        "nline": [
          {"id":"builtincam","name":"빌트인 캠 2, 증강현실 내비게이션","price":450000},
          {"id":"sunroof","name":"파노라마 선루프","price":1190000},
          {"id":"parking2","name":"파킹 어시스트Ⅱ","price":680000},
          {"id":"hud","name":"헤드업 디스플레이","price":700000,"requires":"parking2","note":"파킹 어시스트 선택 시"},
          {"id":"comfort4","name":"컴포트Ⅳ(2열 편의)","price":640000},
          {"id":"ledplus","name":"LED 라이팅 플러스 패키지","price":250000},
          {"id":"n_brake_wheel","name":"[N 퍼포먼스 파츠]모노블록 브레이크 & 19인치 경량 휠 패키지","price":1960000,"excludes":["n_wheel"]},
          {"id":"n_wheel","name":"[N 퍼포먼스 파츠]19인치 블랙 경량 휠 & 리얼 카본 휠캡","price":870000,"excludes":["n_brake_wheel"]},
          {"id":"n_suspension","name":"[N 퍼포먼스 파츠]N 퍼포먼스 서스펜션","price":940000}
        ]
      },
      "hybrid20": {
        "premium": [
          {"id":"builtincam","name":"빌트인 캠 2, 증강현실 내비게이션","price":450000,"requires":"navi2","note":"인포테인먼트 내비 선택 시"},
          {"id":"navi2","name":"인포테인먼트 내비Ⅱ","price":1060000},
          {"id":"parking1","name":"파킹 어시스트Ⅰ","price":980000,"requires":"navi2","note":"인포테인먼트 내비 선택 시"},
          {"id":"smartsense1","name":"현대 스마트센스Ⅰ","price":450000},
          {"id":"comfort1","name":"컴포트Ⅰ(1열 편의)","price":640000},
          {"id":"comfort2","name":"컴포트Ⅱ(2열 편의)","price":670000},
          {"id":"hipass","name":"하이패스","price":200000},
          {"id":"ledplus","name":"LED 라이팅 플러스 패키지","price":250000}
        ],
        "s": [
          {"id":"builtincam","name":"빌트인 캠 2, 증강현실 내비게이션","price":450000},
          {"id":"parking1","name":"파킹 어시스트Ⅰ","price":980000},
          {"id":"hud","name":"헤드업 디스플레이","price":700000,"requires":"parking1","note":"파킹 어시스트 선택 시"},
          {"id":"exterior3","name":"익스테리어 디자인Ⅲ","price":400000},
          {"id":"ledplus","name":"LED 라이팅 플러스 패키지","price":250000}
        ],
        "exclusive": [
          {"id":"builtincam","name":"빌트인 캠 2, 증강현실 내비게이션","price":450000},
          {"id":"platinum1","name":"플래티넘Ⅰ","price":1300000},
          {"id":"comfort2","name":"컴포트Ⅱ(2열 편의)","price":670000},
          {"id":"exterior1","name":"익스테리어 디자인Ⅰ","price":640000},
          {"id":"ledplus","name":"LED 라이팅 플러스 패키지","price":250000}
        ],
        "inspiration": [
          {"id":"builtincam","name":"빌트인 캠 2, 증강현실 내비게이션","price":450000},
          {"id":"sunroof","name":"파노라마 선루프","price":1190000},
          {"id":"bose","name":"BOSE 프리미엄 사운드(12스피커, 외장앰프)","price":640000},
          {"id":"ledplus","name":"LED 라이팅 플러스 패키지","price":250000}
        ],
        "black-n-line": [
          {"id":"builtincam","name":"빌트인 캠 2, 증강현실 내비게이션","price":450000},
          {"id":"sunroof","name":"파노라마 선루프","price":1190000},
          {"id":"bose","name":"BOSE 프리미엄 사운드(12스피커, 외장앰프)","price":640000},
          {"id":"ledplus","name":"LED 라이팅 플러스 패키지","price":250000}
        ]
      }
    }
  },

  palisade: {
    "brand": "HYUNDAI",
    "name": "The all-new PALISADE",
    "displayName": "디 올 뉴 팰리세이드",
    "year": "2027년형 · 2026년 12월 현대자동차 공식 가격 기준",
    "type": "대형 SUV",
    "image": "palisade.png",
    "engineHelp": "가솔린 2.5 터보와 하이브리드 2.5 터보를 선택할 수 있습니다.",
    "trimHelp": "7인승/9인승에 따라 차량가격과 일부 선택품목 가격이 다르게 적용됩니다.",
    "tax": {"rate":0.07,"vatIncluded":true},
    "engines": [{"id":"gas25","name":"가솔린 2.5 터보","price":0,"sub":"281PS · 43.0kgf·m · 8단 자동변속기"},{"id":"hev25","name":"하이브리드 2.5 터보","price":0,"sub":"54.0kW 모터 · 6단 자동변속기 · 세제혜택 반영"}],
    "seats": [{"id":"7","name":"7인승","price":0,"sub":"2열 독립시트"},{"id":"9","name":"9인승","price":0,"sub":"1열 센터시트 · 2열 6:4 분할시트"}],
    "drivesByEngineAndSeat": {
      "gas25": {
        "7": [{"id":"2wd","name":"2WD","price":0,"sub":"전륜구동"},{"id":"htrac","name":"HTRAC","price":2400000,"sub":"+2,400,000원"}],
        "9": [{"id":"2wd","name":"2WD","price":0,"sub":"전륜구동"},{"id":"htrac","name":"HTRAC","price":2280000,"sub":"+2,280,000원"}]
      },
      "hev25": {
        "7": [{"id":"2wd","name":"2WD","price":0,"sub":"전륜구동"},{"id":"htrac","name":"HTRAC","price":2400000,"sub":"+2,400,000원"}],
        "9": [{"id":"2wd","name":"2WD","price":0,"sub":"전륜구동"},{"id":"htrac","name":"HTRAC","price":2280000,"sub":"+2,280,000원"}]
      }
    },
    "trimsByEngineAndSeat": {
      "gas25": {
        "7": [
          {"id":"exclusive","name":"익스클루시브","price":46100000,"sub":"가솔린 2.5 터보 · 7인승"},
          {"id":"hpick","name":"H-Pick","price":52030000,"sub":"가솔린 2.5 터보 · 7인승"},
          {"id":"calligraphy","name":"캘리그래피","price":58070000,"sub":"나파가죽 · HUD · BOSE"},
          {"id":"blackink","name":"블랙 잉크","price":59770000,"sub":"블랙 잉크 전용 디자인"},
          {"id":"xrt","name":"XRT","price":53820000,"sub":"XRT 전용 외장·내장"},
          {"id":"highroof","name":"하이루프","price":75300000,"sub":"하이루프 전용 사양"}
        ],
        "9": [
          {"id":"exclusive","name":"익스클루시브","price":44780000,"sub":"가솔린 2.5 터보 · 9인승"},
          {"id":"hpick","name":"H-Pick","price":50400000,"sub":"가솔린 2.5 터보 · 9인승"},
          {"id":"calligraphy","name":"캘리그래피","price":56060000,"sub":"나파가죽 · HUD · BOSE"},
          {"id":"blackink","name":"블랙 잉크","price":57670000,"sub":"블랙 잉크 전용 디자인"},
          {"id":"xrt","name":"XRT","price":52110000,"sub":"XRT 전용 외장·내장"},
          {"id":"highroof","name":"하이루프","price":72440000,"sub":"하이루프 전용 사양"}
        ]
      },
      "hev25": {
        "7": [
          {"id":"exclusive","name":"익스클루시브","price":51400000,"sub":"세제혜택 후 판매가격","priceRules":[{"drives":["htrac"],"price":52400000,"sub":"HTRAC 선택 시 세제혜택 미적용 · 구동 추가금 별도"}]},
          {"id":"hpick","name":"H-Pick","price":58320000,"sub":"7인승 공식 판매가격"},
          {"id":"calligraphy","name":"캘리그래피","price":64360000,"sub":"7인승 공식 판매가격"},
          {"id":"blackink","name":"블랙 잉크","price":66060000,"sub":"7인승 공식 판매가격"},
          {"id":"highroof","name":"하이루프","price":81590000,"sub":"7인승 공식 판매가격"}
        ],
        "9": [
          {"id":"exclusive","name":"익스클루시브","price":50770000,"sub":"9인승 공식 판매가격"},
          {"id":"hpick","name":"H-Pick","price":56400000,"sub":"9인승 공식 판매가격"},
          {"id":"calligraphy","name":"캘리그래피","price":62060000,"sub":"9인승 공식 판매가격"},
          {"id":"blackink","name":"블랙 잉크","price":63670000,"sub":"9인승 공식 판매가격"},
          {"id":"highroof","name":"하이루프","price":78440000,"sub":"9인승 공식 판매가격"}
        ]
      }
    },
    "colors": [
      {"id":"abyss_black","name":"어비스 블랙 펄","price":0,"color":"#111214"},
      {"id":"shimmering_silver","name":"쉬머링 실버 메탈릭","price":0,"color":"#a7a9aa","excludedTrims":["blackink","highroof"]},
      {"id":"cast_iron_brown","name":"캐스트 아이언 브라운 펄","price":0,"color":"#65574e","excludedTrims":["blackink","highroof"]},
      {"id":"titan_charcoal","name":"타이탄 차콜 펄","price":0,"color":"#4f5253","excludedTrims":["blackink","highroof"]},
      {"id":"classy_blue","name":"클래지 블루 펄","price":0,"color":"#34465c","excludedTrims":["blackink","highroof"]},
      {"id":"ecotronic_gray","name":"에코트로닉 그레이 펄","price":0,"color":"#66696a","excludedTrims":["blackink","highroof"]},
      {"id":"robust_emerald","name":"로버스트 에메랄드 펄","price":0,"color":"#243d39","allowedTrims":["calligraphy"]},
      {"id":"creamy_white","name":"크리미 화이트 펄","price":100000,"priceBySeat":{"7":100000,"9":90000},"color":"#f1f0e9"}
    ],
    "options": {
      "xrt": [
        {"id":"sunroof","name":"듀얼 와이드 선루프","priceBySeat":{"7":900000,"9":850000}},
        {"id":"builtincam","name":"빌트인 캠 2 Plus, 증강현실 내비게이션","priceBySeat":{"7":700000,"9":660000}},
        {"id":"comfort_xrt","name":"컴포트 XRT","priceBySeat":{"7":1650000,"9":1330000}},
        {"id":"lifestyle","name":"H Genuine Accessories · 라이프 스타일","priceBySeat":{"7":700000,"9":630000}},
        {"id":"side_step","name":"H Genuine Accessories · 사이드 스텝","priceBySeat":{"7":450000,"9":430000}},
        {"id":"air_cleaner","name":"H Genuine Accessories · 빌트인 공기청정기","priceBySeat":{"7":550000,"9":520000}}
      ],
      "highroof": [
        {"id":"builtincam","name":"빌트인 캠 2 Plus, 증강현실 내비게이션","priceBySeat":{"7":700000,"9":660000}},
        {"id":"bodycare","name":"2열 다이내믹 바디케어 시트","price":800000,"allowedSeats":["7"],"excludes":["vip2"]},
        {"id":"vip2","name":"VIP 패키지Ⅱ","price":3930000,"allowedSeats":["7"],"excludes":["bodycare"],"note":"2열 다이내믹 바디케어 시트와 중복 선택 불가"},
        {"id":"side_step","name":"H Genuine Accessories · 사이드 스텝","priceBySeat":{"7":450000,"9":430000}}
      ]
    },
    "optionsByEngineAndSeat": {
      "gas25": {
        "7": {
          "exclusive": [
            {"id":"sunroof","name":"듀얼 와이드 선루프","price":900000},
            {"id":"builtincam","name":"빌트인 캠 2 Plus, 증강현실 내비게이션","price":700000},
            {"id":"parking","name":"파킹 어시스트","price":1190000},
            {"id":"comfort","name":"컴포트","price":1400000},
            {"id":"side_step","name":"H Genuine Accessories · 사이드 스텝","price":450000},
            {"id":"air_cleaner","name":"H Genuine Accessories · 빌트인 공기청정기","price":550000},
            {"id":"mat1","name":"H Genuine Accessories · 프로텍션 매트 패키지 1","price":250000,"excludes":["mat2"]},
            {"id":"mat2","name":"H Genuine Accessories · 프로텍션 매트 패키지 2","price":170000,"excludes":["mat1"]}
          ],
          "hpick": [
            {"id":"sunroof","name":"듀얼 와이드 선루프","price":900000},
            {"id":"builtincam","name":"빌트인 캠 2 Plus, 증강현실 내비게이션","price":700000},
            {"id":"comfort_plus","name":"컴포트 플러스(7인승)","price":2200000},
            {"id":"bose","name":"BOSE 프리미엄 사운드","price":700000},
            {"id":"side_step","name":"H Genuine Accessories · 사이드 스텝","price":450000},
            {"id":"air_cleaner","name":"H Genuine Accessories · 빌트인 공기청정기","price":550000},
            {"id":"film1","name":"H Genuine Accessories · 차량 보호 필름 1","price":410000},
            {"id":"film2","name":"H Genuine Accessories · 차량 보호 필름 2","price":400000},
            {"id":"mat1","name":"H Genuine Accessories · 프로텍션 매트 패키지 1","price":250000,"excludes":["mat2","lifestyle"]},
            {"id":"mat2","name":"H Genuine Accessories · 프로텍션 매트 패키지 2","price":170000,"excludes":["mat1"]},
            {"id":"lifestyle","name":"H Genuine Accessories · 라이프스타일(7인승)","price":700000,"excludes":["mat1"]}
          ],
          "calligraphy": [
            {"id":"sunroof","name":"듀얼 와이드 선루프","price":900000},
            {"id":"builtincam","name":"빌트인 캠 2 Plus, 증강현실 내비게이션","price":700000},
            {"id":"bodycare","name":"2열 다이내믹 바디케어 시트","price":800000},
            {"id":"preview","name":"프리뷰 전자제어 서스펜션","price":1300000},
            {"id":"side_step","name":"H Genuine Accessories · 사이드 스텝","price":450000},
            {"id":"air_cleaner","name":"H Genuine Accessories · 빌트인 공기청정기","price":550000},
            {"id":"film1","name":"H Genuine Accessories · 차량 보호 필름 1","price":410000},
            {"id":"film2","name":"H Genuine Accessories · 차량 보호 필름 2","price":400000},
            {"id":"mat1","name":"H Genuine Accessories · 프로텍션 매트 패키지 1","price":250000,"excludes":["mat2","lifestyle"]},
            {"id":"mat2","name":"H Genuine Accessories · 프로텍션 매트 패키지 2","price":170000,"excludes":["mat1"]},
            {"id":"lifestyle","name":"H Genuine Accessories · 라이프스타일(7인승)","price":700000,"excludes":["mat1"]},
            {"id":"vip1","name":"VIP 패키지 Ⅰ","price":6700000,"excludes":["mat1","mat2"],"note":"프로텍션 매트 패키지와 중복 선택 불가"}
          ],
          "blackink": [
            {"id":"sunroof","name":"듀얼 와이드 선루프","price":900000},
            {"id":"builtincam","name":"빌트인 캠 2 Plus, 증강현실 내비게이션","price":700000},
            {"id":"bodycare","name":"2열 다이내믹 바디케어 시트","price":800000},
            {"id":"side_step","name":"H Genuine Accessories · 사이드 스텝","price":450000},
            {"id":"air_cleaner","name":"H Genuine Accessories · 빌트인 공기청정기","price":550000},
            {"id":"film1","name":"H Genuine Accessories · 차량 보호 필름 1","price":410000},
            {"id":"film2","name":"H Genuine Accessories · 차량 보호 필름 2","price":400000},
            {"id":"mat1","name":"H Genuine Accessories · 프로텍션 매트 패키지 1","price":250000,"excludes":["mat2","lifestyle"]},
            {"id":"mat2","name":"H Genuine Accessories · 프로텍션 매트 패키지 2","price":170000,"excludes":["mat1"]},
            {"id":"lifestyle","name":"H Genuine Accessories · 라이프스타일(7인승)","price":700000,"excludes":["mat1"]}
          ]
        },
        "9": {
          "exclusive": [
            {"id":"sunroof","name":"듀얼 와이드 선루프","price":850000},
            {"id":"builtincam","name":"빌트인 캠 2 Plus, 증강현실 내비게이션","price":660000},
            {"id":"parking","name":"파킹 어시스트","price":1130000},
            {"id":"comfort","name":"컴포트","price":1330000},
            {"id":"side_step","name":"H Genuine Accessories · 사이드 스텝","price":430000},
            {"id":"air_cleaner","name":"H Genuine Accessories · 빌트인 공기청정기","price":520000},
            {"id":"mat1","name":"H Genuine Accessories · 프로텍션 매트 패키지 1","price":240000,"excludes":["mat2"]},
            {"id":"mat2","name":"H Genuine Accessories · 프로텍션 매트 패키지 2","price":160000,"excludes":["mat1"]}
          ],
          "hpick": [
            {"id":"sunroof","name":"듀얼 와이드 선루프","price":850000},
            {"id":"builtincam","name":"빌트인 캠 2 Plus, 증강현실 내비게이션","price":660000},
            {"id":"comfort_plus","name":"컴포트 플러스(9인승)","price":1850000},
            {"id":"bose","name":"BOSE 프리미엄 사운드","price":660000},
            {"id":"side_step","name":"H Genuine Accessories · 사이드 스텝","price":430000},
            {"id":"air_cleaner","name":"H Genuine Accessories · 빌트인 공기청정기","price":520000},
            {"id":"film1","name":"H Genuine Accessories · 차량 보호 필름 1","price":390000},
            {"id":"film2","name":"H Genuine Accessories · 차량 보호 필름 2","price":380000},
            {"id":"mat1","name":"H Genuine Accessories · 프로텍션 매트 패키지 1","price":240000,"excludes":["mat2","lifestyle"]},
            {"id":"mat2","name":"H Genuine Accessories · 프로텍션 매트 패키지 2","price":160000,"excludes":["mat1"]},
            {"id":"lifestyle","name":"H Genuine Accessories · 라이프스타일(9인승)","price":630000,"excludes":["mat1"]}
          ],
          "calligraphy": [
            {"id":"sunroof","name":"듀얼 와이드 선루프","price":850000},
            {"id":"builtincam","name":"빌트인 캠 2 Plus, 증강현실 내비게이션","price":660000},
            {"id":"preview","name":"프리뷰 전자제어 서스펜션","price":1230000},
            {"id":"side_step","name":"H Genuine Accessories · 사이드 스텝","price":430000},
            {"id":"air_cleaner","name":"H Genuine Accessories · 빌트인 공기청정기","price":520000},
            {"id":"film1","name":"H Genuine Accessories · 차량 보호 필름 1","price":390000},
            {"id":"film2","name":"H Genuine Accessories · 차량 보호 필름 2","price":380000},
            {"id":"mat1","name":"H Genuine Accessories · 프로텍션 매트 패키지 1","price":240000,"excludes":["mat2","lifestyle"]},
            {"id":"mat2","name":"H Genuine Accessories · 프로텍션 매트 패키지 2","price":160000,"excludes":["mat1"]},
            {"id":"lifestyle","name":"H Genuine Accessories · 라이프스타일(9인승)","price":630000,"excludes":["mat1"]}
          ],
          "blackink": [
            {"id":"sunroof","name":"듀얼 와이드 선루프","price":850000},
            {"id":"builtincam","name":"빌트인 캠 2 Plus, 증강현실 내비게이션","price":660000},
            {"id":"side_step","name":"H Genuine Accessories · 사이드 스텝","price":430000},
            {"id":"air_cleaner","name":"H Genuine Accessories · 빌트인 공기청정기","price":520000},
            {"id":"film1","name":"H Genuine Accessories · 차량 보호 필름 1","price":390000},
            {"id":"film2","name":"H Genuine Accessories · 차량 보호 필름 2","price":380000},
            {"id":"mat1","name":"H Genuine Accessories · 프로텍션 매트 패키지 1","price":240000,"excludes":["mat2","lifestyle"]},
            {"id":"mat2","name":"H Genuine Accessories · 프로텍션 매트 패키지 2","price":160000,"excludes":["mat1"]},
            {"id":"lifestyle","name":"H Genuine Accessories · 라이프스타일(9인승)","price":630000,"excludes":["mat1"]}
          ]
        }
      },
      "hev25": {
        "7": {
          "exclusive": [
            {"id":"sunroof","name":"듀얼 와이드 선루프","price":900000},
            {"id":"builtincam","name":"빌트인 캠 2 Plus, 증강현실 내비게이션","price":700000},
            {"id":"parking","name":"파킹 어시스트","price":1190000},
            {"id":"comfort","name":"컴포트","price":1400000},
            {"id":"side_step","name":"H Genuine Accessories · 사이드 스텝","price":450000},
            {"id":"air_cleaner","name":"H Genuine Accessories · 빌트인 공기청정기","price":550000},
            {"id":"mat1","name":"H Genuine Accessories · 프로텍션 매트 패키지 1","price":250000,"excludes":["mat2"]},
            {"id":"mat2","name":"H Genuine Accessories · 프로텍션 매트 패키지 2","price":170000,"excludes":["mat1"]}
          ],
          "hpick": [
            {"id":"sunroof","name":"듀얼 와이드 선루프","price":900000},
            {"id":"builtincam","name":"빌트인 캠 2 Plus, 증강현실 내비게이션","price":700000},
            {"id":"comfort_plus","name":"컴포트 플러스(7인승)","price":2200000},
            {"id":"bose","name":"BOSE 프리미엄 사운드","price":700000},
            {"id":"side_step","name":"H Genuine Accessories · 사이드 스텝","price":450000},
            {"id":"air_cleaner","name":"H Genuine Accessories · 빌트인 공기청정기","price":550000},
            {"id":"film1","name":"H Genuine Accessories · 차량 보호 필름 1","price":410000},
            {"id":"film2","name":"H Genuine Accessories · 차량 보호 필름 2","price":400000},
            {"id":"mat1","name":"H Genuine Accessories · 프로텍션 매트 패키지 1","price":250000,"excludes":["mat2","lifestyle_hev"]},
            {"id":"mat2","name":"H Genuine Accessories · 프로텍션 매트 패키지 2","price":170000,"excludes":["mat1"]},
            {"id":"lifestyle_hev","name":"H Genuine Accessories · 라이프스타일(HEV)","price":1100000,"excludes":["mat1"]}
          ],
          "calligraphy": [
            {"id":"sunroof","name":"듀얼 와이드 선루프","price":900000},
            {"id":"builtincam","name":"빌트인 캠 2 Plus, 증강현실 내비게이션","price":700000},
            {"id":"bodycare","name":"2열 다이내믹 바디케어 시트","price":800000},
            {"id":"preview","name":"프리뷰 전자제어 서스펜션","price":1300000},
            {"id":"side_step","name":"H Genuine Accessories · 사이드 스텝","price":450000},
            {"id":"air_cleaner","name":"H Genuine Accessories · 빌트인 공기청정기","price":550000},
            {"id":"film1","name":"H Genuine Accessories · 차량 보호 필름 1","price":410000},
            {"id":"film2","name":"H Genuine Accessories · 차량 보호 필름 2","price":400000},
            {"id":"mat1","name":"H Genuine Accessories · 프로텍션 매트 패키지 1","price":250000,"excludes":["mat2","lifestyle_hev"]},
            {"id":"mat2","name":"H Genuine Accessories · 프로텍션 매트 패키지 2","price":170000,"excludes":["mat1"]},
            {"id":"lifestyle_hev","name":"H Genuine Accessories · 라이프스타일(HEV)","price":1100000,"excludes":["mat1"]},
            {"id":"vip1","name":"VIP 패키지 Ⅰ","price":6700000,"excludes":["mat1","mat2"],"note":"프로텍션 매트 패키지와 중복 선택 불가"}
          ],
          "blackink": [
            {"id":"sunroof","name":"듀얼 와이드 선루프","price":900000},
            {"id":"builtincam","name":"빌트인 캠 2 Plus, 증강현실 내비게이션","price":700000},
            {"id":"bodycare","name":"2열 다이내믹 바디케어 시트","price":800000},
            {"id":"side_step","name":"H Genuine Accessories · 사이드 스텝","price":450000},
            {"id":"air_cleaner","name":"H Genuine Accessories · 빌트인 공기청정기","price":550000},
            {"id":"film1","name":"H Genuine Accessories · 차량 보호 필름 1","price":410000},
            {"id":"film2","name":"H Genuine Accessories · 차량 보호 필름 2","price":400000},
            {"id":"mat1","name":"H Genuine Accessories · 프로텍션 매트 패키지 1","price":250000,"excludes":["mat2","lifestyle_hev"]},
            {"id":"mat2","name":"H Genuine Accessories · 프로텍션 매트 패키지 2","price":170000,"excludes":["mat1"]},
            {"id":"lifestyle_hev","name":"H Genuine Accessories · 라이프스타일(HEV)","price":1100000,"excludes":["mat1"]}
          ]
        },
        "9": {
          "exclusive": [
            {"id":"sunroof","name":"듀얼 와이드 선루프","price":850000},
            {"id":"builtincam","name":"빌트인 캠 2 Plus, 증강현실 내비게이션","price":660000},
            {"id":"parking","name":"파킹 어시스트","price":1130000},
            {"id":"comfort","name":"컴포트","price":1330000},
            {"id":"side_step","name":"H Genuine Accessories · 사이드 스텝","price":430000},
            {"id":"air_cleaner","name":"H Genuine Accessories · 빌트인 공기청정기","price":520000},
            {"id":"mat1","name":"H Genuine Accessories · 프로텍션 매트 패키지 1","price":240000,"excludes":["mat2"]},
            {"id":"mat2","name":"H Genuine Accessories · 프로텍션 매트 패키지 2","price":160000,"excludes":["mat1"]}
          ],
          "hpick": [
            {"id":"sunroof","name":"듀얼 와이드 선루프","price":850000},
            {"id":"builtincam","name":"빌트인 캠 2 Plus, 증강현실 내비게이션","price":660000},
            {"id":"comfort_plus","name":"컴포트 플러스(9인승)","price":1850000},
            {"id":"bose","name":"BOSE 프리미엄 사운드","price":660000},
            {"id":"side_step","name":"H Genuine Accessories · 사이드 스텝","price":430000},
            {"id":"air_cleaner","name":"H Genuine Accessories · 빌트인 공기청정기","price":520000},
            {"id":"film1","name":"H Genuine Accessories · 차량 보호 필름 1","price":390000},
            {"id":"film2","name":"H Genuine Accessories · 차량 보호 필름 2","price":380000},
            {"id":"mat1","name":"H Genuine Accessories · 프로텍션 매트 패키지 1","price":240000,"excludes":["mat2","lifestyle_hev"]},
            {"id":"mat2","name":"H Genuine Accessories · 프로텍션 매트 패키지 2","price":160000,"excludes":["mat1"]},
            {"id":"lifestyle_hev","name":"H Genuine Accessories · 라이프스타일(HEV 9인승)","price":1050000,"excludes":["mat1"]}
          ],
          "calligraphy": [
            {"id":"sunroof","name":"듀얼 와이드 선루프","price":850000},
            {"id":"builtincam","name":"빌트인 캠 2 Plus, 증강현실 내비게이션","price":660000},
            {"id":"preview","name":"프리뷰 전자제어 서스펜션","price":1230000},
            {"id":"side_step","name":"H Genuine Accessories · 사이드 스텝","price":430000},
            {"id":"air_cleaner","name":"H Genuine Accessories · 빌트인 공기청정기","price":520000},
            {"id":"film1","name":"H Genuine Accessories · 차량 보호 필름 1","price":390000},
            {"id":"film2","name":"H Genuine Accessories · 차량 보호 필름 2","price":380000},
            {"id":"mat1","name":"H Genuine Accessories · 프로텍션 매트 패키지 1","price":240000,"excludes":["mat2","lifestyle_hev"]},
            {"id":"mat2","name":"H Genuine Accessories · 프로텍션 매트 패키지 2","price":160000,"excludes":["mat1"]},
            {"id":"lifestyle_hev","name":"H Genuine Accessories · 라이프스타일(HEV 9인승)","price":1050000,"excludes":["mat1"]}
          ],
          "blackink": [
            {"id":"sunroof","name":"듀얼 와이드 선루프","price":850000},
            {"id":"builtincam","name":"빌트인 캠 2 Plus, 증강현실 내비게이션","price":660000},
            {"id":"side_step","name":"H Genuine Accessories · 사이드 스텝","price":430000},
            {"id":"air_cleaner","name":"H Genuine Accessories · 빌트인 공기청정기","price":520000},
            {"id":"film1","name":"H Genuine Accessories · 차량 보호 필름 1","price":390000},
            {"id":"film2","name":"H Genuine Accessories · 차량 보호 필름 2","price":380000},
            {"id":"mat1","name":"H Genuine Accessories · 프로텍션 매트 패키지 1","price":240000,"excludes":["mat2","lifestyle_hev"]},
            {"id":"mat2","name":"H Genuine Accessories · 프로텍션 매트 패키지 2","price":160000,"excludes":["mat1"]},
            {"id":"lifestyle_hev","name":"H Genuine Accessories · 라이프스타일(HEV 9인승)","price":1050000,"excludes":["mat1"]}
          ]
        }
      }
    },
    "priceSources": [
      "https://www.hyundai.com/kr/ko/e/vehicles/the-all-new-palisade/price",
      "https://www.hyundai.com/kr/ko/e/vehicles/the-all-new-palisade-hybrid/price",
      "https://www.hyundai.com/contents/repn-car/catalog/palisade-hev-2027-price.pdf"
    ],
    "trimHelpByEngine": {"hev25":"7인승 익스클루시브는 2WD일 때 세제혜택 후 5,140만 원입니다. HTRAC은 혜택 전 기본가 5,240만 원과 구동 추가금 240만 원을 합산합니다. 9인승은 별도 판매가격을 적용합니다."}
  },

  santafe: {
    "brand": "HYUNDAI",
    "name": "The new SANTA FE",
    "displayName": "더 뉴 싼타페",
    "year": "2026년 12월 18일 가격표 · 12월 28일 현대자동차 공식 판매가 확인",
    "type": "중형 SUV",
    "image": "santafe.png",
    "engineHelp": "가솔린 2.5 터보는 습식 8단 DCT, 하이브리드 1.6 터보는 6단 자동변속기입니다. 5인승 기본가에 인승과 구동 추가금이 별도로 합산됩니다.",
    "trimHelp": "6인승은 104만 원, 7인승은 69만 원을 추가합니다. HTRAC 및 험로주행모드는 250만 원입니다.",
    "tax": {"rate":0.07,"vatIncluded":true},
    "engines": [{"id":"gas25","name":"가솔린 2.5 터보","price":0,"sub":"스마트스트림 2.5 터보 · 습식 8단 DCT"},{"id":"hev16","name":"하이브리드 1.6 터보","price":0,"sub":"차세대 1.6 터보 하이브리드 · 6단 자동"}],
    "seats": [
      {"id":"5","name":"5인승","price":0,"sub":"기본"},
      {"id":"6","name":"6인승","price":1040000,"sub":"+1,040,000원 · 2열 전동 독립시트 및 3열 시트"},
      {"id":"7","name":"7인승","price":690000,"sub":"+690,000원 · 3열 시트"}
    ],
    "drivesByEngine": {
      "gas25": [{"id":"2wd","name":"2WD","price":0,"sub":"전륜구동 기본"},{"id":"htrac","name":"HTRAC","price":2500000,"sub":"+2,500,000원 · HTRAC 및 험로주행모드"}],
      "hev16": [{"id":"2wd","name":"2WD","price":0,"sub":"하이브리드 전륜구동 기본"},{"id":"awd","name":"HTRAC (AWD)","price":2500000,"sub":"4WD · 2WD 세제혜택 미적용"}]
    },
    "trimsByEngine": {
      "gas25": [
        {"id":"exclusive","name":"익스클루시브","price":38560000,"sub":"개별소비세 5%"},
        {"id":"hpick","name":"H-Pick","price":42290000,"sub":"개별소비세 5% · 17인치 플레오스 커넥트 기본"},
        {"id":"xrt","name":"XRT","price":43790000,"sub":"개별소비세 5% · XRT 전용 외장·내장"},
        {"id":"calligraphy","name":"캘리그래피","price":48090000,"sub":"개별소비세 5% · 나파가죽·전용 디자인"},
        {"id":"blackink","name":"블랙 잉크","price":48590000,"sub":"개별소비세 5% · 블랙 잉크 전용 디자인"}
      ],
      "hev16": [
        {"id":"exclusive","name":"익스클루시브","price":42140000,"sub":"2WD · 세제혜택 후","priceRules":[{"drives":["awd"],"price":43140000,"sub":"세제혜택 전 · HTRAC 비용은 구동 항목에 별도 반영"}]},
        {"id":"hpick","name":"H-Pick","price":45930000,"sub":"2WD · 세제혜택 후","priceRules":[{"drives":["awd"],"price":46930000,"sub":"세제혜택 전 · HTRAC 비용은 구동 항목에 별도 반영"}]},
        {"id":"xrt","name":"XRT","price":47430000,"sub":"2WD · 세제혜택 후","priceRules":[{"drives":["awd"],"price":48430000,"sub":"세제혜택 전 · HTRAC 비용은 구동 항목에 별도 반영"}]},
        {"id":"calligraphy","name":"캘리그래피","price":51390000,"sub":"2WD · 세제혜택 후","priceRules":[{"drives":["awd"],"price":52390000,"sub":"세제혜택 전 · HTRAC 비용은 구동 항목에 별도 반영"}]},
        {"id":"blackink","name":"블랙 잉크","price":51890000,"sub":"2WD · 세제혜택 후","priceRules":[{"drives":["awd"],"price":52890000,"sub":"세제혜택 전 · HTRAC 비용은 구동 항목에 별도 반영"}]}
      ]
    },
    "colors": [
      {"id":"creamy_white","code":"WW2","name":"크리미 화이트 펄","price":100000,"color":"#f4f2ea"},
      {"id":"creamy_white_matte","code":"WWM","name":"크리미 화이트 매트","price":300000,"color":"#e6e3da","note":"무광"},
      {"id":"quantum_silver","code":"QGP","name":"퀀텀 실버 펄","price":0,"color":"#9da8ac","excludedTrims":["blackink"]},
      {"id":"ecotronic_gray","code":"PE2","name":"에코트로닉 그레이 펄","price":0,"color":"#676f72","excludedTrims":["blackink"]},
      {"id":"ecotronic_gray_matte","code":"NET","name":"에코트로닉 그레이 매트","price":300000,"color":"#777e7d","note":"무광","excludedTrims":["blackink"]},
      {"id":"mudstone_gray","code":"STG","name":"머드스톤 그레이 메탈릭","price":0,"color":"#58595a","excludedTrims":["blackink"]},
      {"id":"agave_green","code":"GPA","name":"아가베 그린 메탈릭","price":0,"color":"#465447","excludedTrims":["blackink"]},
      {"id":"baja_sand","code":"SSB","name":"바하 샌드","price":0,"color":"#b8ac93","excludedTrims":["blackink"]},
      {"id":"abyss_black","code":"A2B","name":"어비스 블랙 펄","price":0,"color":"#141517"}
    ],
    "optionsByEngine": {
      "gas25": {
        "exclusive": [
          {"id":"pleos17","name":"플레오스 커넥트 17인치","price":750000,"note":"멀티존 음성 wake up 포함"},
          {"id":"hud","name":"헤드업 디스플레이","price":650000,"requires":"pleos17","note":"플레오스 커넥트 17인치 선행"},
          {"id":"builtincam","name":"빌트인 캠 2 Plus","price":700000,"requires":"pleos17","note":"플레오스 커넥트 17인치 선행 · 실시간 영상 보기 지원"},
          {"id":"platinum","name":"플래티넘","price":600000,"note":"디지털 키 2 · 듀얼 스마트폰 무선 충전"},
          {"id":"sunroof_rack","name":"듀얼 와이드 선루프 + 루프랙","price":1200000},
          {"id":"exterior","name":"익스테리어 디자인","price":1050000,"note":"20인치 휠, 전면 LED 센터램프, 다이내믹 웰컴 라이트"},
          {"id":"mat1","name":"프로텍션 매트 패키지 Ⅰ","price":230000,"excludes":["mat2","matx","life"]},
          {"id":"mat2","name":"프로텍션 매트 패키지 Ⅱ","price":150000,"excludes":["mat1","matx"]},
          {"id":"matx","name":"프로텍션 매트 패키지 (XRT 디자인)","price":150000,"excludes":["mat1","mat2"]},
          {"id":"life","name":"라이프 스타일","price":490000,"excludes":["mat1"]},
          {"id":"air","name":"빌트인 공기청정기","price":530000},
          {"id":"step","name":"사이드 스텝","price":450000,"excludes":["black_step"]},
          {"id":"black_step","name":"블랙 사이드 스텝","price":500000,"excludes":["step"]},
          {"id":"luggage","name":"러기지 패키지","price":120000},
          {"id":"brakes","name":"알콘 모노블록 브레이크 & 20인치 블랙 휠 패키지","price":2700000,"requires":"exterior","note":"익스테리어 디자인 적용 시 선택 가능","excludes":["nwheel"]},
          {"id":"nwheel","name":"20인치 블랙 휠","price":800000,"requires":"exterior","note":"익스테리어 디자인 적용 시 선택 가능","excludes":["brakes"]}
        ],
        "hpick": [
          {"id":"sunroof","name":"듀얼 와이드 선루프","price":1100000},
          {"id":"builtincam","name":"빌트인 캠 2 Plus","price":700000,"note":"실시간 영상 보기 지원"},
          {"id":"digitalkey","name":"디지털 키 2","price":400000},
          {"id":"bose","name":"BOSE 프리미엄 사운드","price":700000,"note":"12스피커·외장 앰프"},
          {"id":"comfort","name":"컴포트","price":950000,"note":"에르고 모션 시트, 1열 릴렉션 컴포트 시트 등"},
          {"id":"exterior","name":"익스테리어 디자인","price":1050000,"note":"20인치 휠, 전면 LED 센터램프, 다이내믹 웰컴 라이트"},
          {"id":"interior","name":"인테리어 디자인","price":950000,"note":"천연가죽 시트·스웨이드 내장재·앰비언트 무드램프 등"},
          {"id":"mat1","name":"프로텍션 매트 패키지 Ⅰ","price":230000,"excludes":["mat2","matx","life"]},
          {"id":"mat2","name":"프로텍션 매트 패키지 Ⅱ","price":150000,"excludes":["mat1","matx"]},
          {"id":"matx","name":"프로텍션 매트 패키지 (XRT 디자인)","price":150000,"excludes":["mat1","mat2"]},
          {"id":"life","name":"라이프 스타일","price":490000,"excludes":["mat1"]},
          {"id":"air","name":"빌트인 공기청정기","price":530000},
          {"id":"step","name":"사이드 스텝","price":450000,"excludes":["black_step"]},
          {"id":"black_step","name":"블랙 사이드 스텝","price":500000,"excludes":["step"]},
          {"id":"luggage","name":"러기지 패키지","price":120000},
          {"id":"brakes","name":"알콘 모노블록 브레이크 & 20인치 블랙 휠 패키지","price":2700000,"requires":"exterior","note":"익스테리어 디자인 적용 시 선택 가능","excludes":["nwheel"]},
          {"id":"nwheel","name":"20인치 블랙 휠","price":800000,"requires":"exterior","note":"익스테리어 디자인 적용 시 선택 가능","excludes":["brakes"]}
        ],
        "xrt": [
          {"id":"sunroof","name":"듀얼 와이드 선루프","price":1100000},
          {"id":"builtincam","name":"빌트인 캠 2 Plus","price":700000,"note":"실시간 영상 보기 지원"},
          {"id":"digitalkey","name":"디지털 키 2","price":400000},
          {"id":"bose","name":"BOSE 프리미엄 사운드","price":700000,"note":"12스피커·외장 앰프"},
          {"id":"comfort","name":"컴포트","price":950000,"note":"운전석 에르고 모션 시트 등"},
          {"id":"life","name":"라이프 스타일 (XRT 전용)","price":360000},
          {"id":"air","name":"빌트인 공기청정기","price":530000},
          {"id":"step","name":"사이드 스텝","price":450000,"excludes":["black_step"]},
          {"id":"black_step","name":"블랙 사이드 스텝","price":500000,"excludes":["step"]},
          {"id":"luggage","name":"러기지 패키지","price":120000}
        ],
        "calligraphy": [
          {"id":"sunroof","name":"듀얼 와이드 선루프","price":1100000},
          {"id":"builtincam","name":"빌트인 캠 2 Plus","price":700000,"note":"실시간 영상 보기 지원"},
          {"id":"bose","name":"BOSE 프리미엄 사운드","price":700000,"note":"12스피커·외장 앰프"},
          {"id":"digitalmirror","name":"디지털 센터 미러","price":600000},
          {"id":"mat1","name":"프로텍션 매트 패키지 Ⅰ","price":230000,"excludes":["mat2","matx","life"]},
          {"id":"mat2","name":"프로텍션 매트 패키지 Ⅱ","price":150000,"excludes":["mat1","matx"]},
          {"id":"matx","name":"프로텍션 매트 패키지 (XRT 디자인)","price":150000,"excludes":["mat1","mat2"]},
          {"id":"film1","name":"차량 보호 필름 Ⅰ","price":410000},
          {"id":"film2","name":"차량 보호 필름 Ⅱ","price":400000},
          {"id":"life","name":"라이프 스타일","price":490000,"excludes":["mat1"]},
          {"id":"air","name":"빌트인 공기청정기","price":530000},
          {"id":"step","name":"사이드 스텝","price":450000,"excludes":["black_step"]},
          {"id":"black_step","name":"블랙 사이드 스텝","price":500000,"excludes":["step"]},
          {"id":"luggage","name":"러기지 패키지","price":120000},
          {"id":"brakes","name":"알콘 모노블록 브레이크 & 21인치 블랙 휠 패키지","price":2750000,"excludes":["nwheel"]},
          {"id":"nwheel","name":"21인치 블랙 휠","price":850000,"excludes":["brakes"]}
        ],
        "blackink": [
          {"id":"sunroof","name":"듀얼 와이드 선루프","price":1100000},
          {"id":"builtincam","name":"빌트인 캠 2 Plus","price":700000,"note":"실시간 영상 보기 지원"},
          {"id":"bose","name":"BOSE 프리미엄 사운드","price":700000,"note":"12스피커·외장 앰프"},
          {"id":"digitalmirror","name":"디지털 센터 미러","price":600000},
          {"id":"mat1","name":"프로텍션 매트 패키지 Ⅰ","price":230000,"excludes":["mat2","matx","life"]},
          {"id":"mat2","name":"프로텍션 매트 패키지 Ⅱ","price":150000,"excludes":["mat1","matx"]},
          {"id":"matx","name":"프로텍션 매트 패키지 (XRT 디자인)","price":150000,"excludes":["mat1","mat2"]},
          {"id":"film1","name":"차량 보호 필름 Ⅰ","price":410000},
          {"id":"film2","name":"차량 보호 필름 Ⅱ","price":400000},
          {"id":"life","name":"라이프 스타일","price":490000,"excludes":["mat1"]},
          {"id":"air","name":"빌트인 공기청정기","price":530000},
          {"id":"step","name":"사이드 스텝","price":450000,"excludes":["black_step"]},
          {"id":"black_step","name":"블랙 사이드 스텝","price":500000,"excludes":["step"]},
          {"id":"luggage","name":"러기지 패키지","price":120000},
          {"id":"brakes","name":"알콘 모노블록 브레이크 & 21인치 블랙 휠 패키지","price":2750000,"excludes":["nwheel"]},
          {"id":"nwheel","name":"21인치 블랙 휠","price":850000,"excludes":["brakes"]}
        ]
      },
      "hev16": {
        "exclusive": [
          {"id":"pleos17","name":"플레오스 커넥트 17인치","price":750000,"note":"멀티존 음성 wake up 포함"},
          {"id":"hud","name":"헤드업 디스플레이","price":650000,"requires":"pleos17","note":"플레오스 커넥트 17인치 선행"},
          {"id":"builtincam","name":"빌트인 캠 2 Plus","price":700000,"requires":"pleos17","note":"플레오스 커넥트 17인치 선행 · 실시간 영상 보기 지원"},
          {"id":"platinum","name":"플래티넘","price":600000,"note":"디지털 키 2 · 듀얼 스마트폰 무선 충전"},
          {"id":"sunroof_rack","name":"듀얼 와이드 선루프 + 루프랙","price":1200000},
          {"id":"exterior","name":"익스테리어 디자인","price":1050000,"note":"20인치 휠, 전면 LED 센터램프, 다이내믹 웰컴 라이트"},
          {"id":"mat1","name":"프로텍션 매트 패키지 Ⅰ","price":230000,"excludes":["mat2","matx","life"]},
          {"id":"mat2","name":"프로텍션 매트 패키지 Ⅱ","price":150000,"excludes":["mat1","matx"]},
          {"id":"matx","name":"프로텍션 매트 패키지 (XRT 디자인)","price":150000,"excludes":["mat1","mat2"]},
          {"id":"life","name":"라이프 스타일","price":490000,"excludes":["mat1"]},
          {"id":"air","name":"빌트인 공기청정기","price":530000},
          {"id":"step","name":"사이드 스텝","price":450000,"excludes":["black_step"]},
          {"id":"black_step","name":"블랙 사이드 스텝","price":500000,"excludes":["step"]},
          {"id":"luggage","name":"러기지 패키지","price":120000}
        ],
        "hpick": [
          {"id":"sunroof","name":"듀얼 와이드 선루프","price":1100000},
          {"id":"builtincam","name":"빌트인 캠 2 Plus","price":700000,"note":"실시간 영상 보기 지원"},
          {"id":"digitalkey","name":"디지털 키 2","price":400000},
          {"id":"bose","name":"BOSE 프리미엄 사운드","price":700000,"note":"12스피커·외장 앰프"},
          {"id":"comfort","name":"컴포트","price":950000,"note":"에르고 모션 시트, 1열 릴렉션 컴포트 시트 등"},
          {"id":"exterior","name":"익스테리어 디자인","price":1050000,"note":"20인치 휠, 전면 LED 센터램프, 다이내믹 웰컴 라이트"},
          {"id":"interior","name":"인테리어 디자인","price":950000,"note":"천연가죽 시트·스웨이드 내장재·앰비언트 무드램프 등"},
          {"id":"mat1","name":"프로텍션 매트 패키지 Ⅰ","price":230000,"excludes":["mat2","matx","life"]},
          {"id":"mat2","name":"프로텍션 매트 패키지 Ⅱ","price":150000,"excludes":["mat1","matx"]},
          {"id":"matx","name":"프로텍션 매트 패키지 (XRT 디자인)","price":150000,"excludes":["mat1","mat2"]},
          {"id":"life","name":"라이프 스타일","price":490000,"excludes":["mat1"]},
          {"id":"air","name":"빌트인 공기청정기","price":530000},
          {"id":"step","name":"사이드 스텝","price":450000,"excludes":["black_step"]},
          {"id":"black_step","name":"블랙 사이드 스텝","price":500000,"excludes":["step"]},
          {"id":"luggage","name":"러기지 패키지","price":120000}
        ],
        "xrt": [
          {"id":"sunroof","name":"듀얼 와이드 선루프","price":1100000},
          {"id":"builtincam","name":"빌트인 캠 2 Plus","price":700000,"note":"실시간 영상 보기 지원"},
          {"id":"digitalkey","name":"디지털 키 2","price":400000},
          {"id":"bose","name":"BOSE 프리미엄 사운드","price":700000,"note":"12스피커·외장 앰프"},
          {"id":"comfort","name":"컴포트","price":950000,"note":"운전석 에르고 모션 시트 등"},
          {"id":"life","name":"라이프 스타일 (XRT 전용)","price":360000},
          {"id":"air","name":"빌트인 공기청정기","price":530000},
          {"id":"step","name":"사이드 스텝","price":450000,"excludes":["black_step"]},
          {"id":"black_step","name":"블랙 사이드 스텝","price":500000,"excludes":["step"]},
          {"id":"luggage","name":"러기지 패키지","price":120000}
        ],
        "calligraphy": [
          {"id":"sunroof","name":"듀얼 와이드 선루프","price":1100000},
          {"id":"builtincam","name":"빌트인 캠 2 Plus","price":700000,"note":"실시간 영상 보기 지원"},
          {"id":"bose","name":"BOSE 프리미엄 사운드","price":700000,"note":"12스피커·외장 앰프"},
          {"id":"digitalmirror","name":"디지털 센터 미러","price":600000},
          {"id":"mat1","name":"프로텍션 매트 패키지 Ⅰ","price":230000,"excludes":["mat2","matx","life"]},
          {"id":"mat2","name":"프로텍션 매트 패키지 Ⅱ","price":150000,"excludes":["mat1","matx"]},
          {"id":"matx","name":"프로텍션 매트 패키지 (XRT 디자인)","price":150000,"excludes":["mat1","mat2"]},
          {"id":"film1","name":"차량 보호 필름 Ⅰ","price":410000},
          {"id":"film2","name":"차량 보호 필름 Ⅱ","price":400000},
          {"id":"life","name":"라이프 스타일","price":490000,"excludes":["mat1"]},
          {"id":"air","name":"빌트인 공기청정기","price":530000},
          {"id":"step","name":"사이드 스텝","price":450000,"excludes":["black_step"]},
          {"id":"black_step","name":"블랙 사이드 스텝","price":500000,"excludes":["step"]},
          {"id":"luggage","name":"러기지 패키지","price":120000}
        ],
        "blackink": [
          {"id":"sunroof","name":"듀얼 와이드 선루프","price":1100000},
          {"id":"builtincam","name":"빌트인 캠 2 Plus","price":700000,"note":"실시간 영상 보기 지원"},
          {"id":"bose","name":"BOSE 프리미엄 사운드","price":700000,"note":"12스피커·외장 앰프"},
          {"id":"digitalmirror","name":"디지털 센터 미러","price":600000},
          {"id":"mat1","name":"프로텍션 매트 패키지 Ⅰ","price":230000,"excludes":["mat2","matx","life"]},
          {"id":"mat2","name":"프로텍션 매트 패키지 Ⅱ","price":150000,"excludes":["mat1","matx"]},
          {"id":"matx","name":"프로텍션 매트 패키지 (XRT 디자인)","price":150000,"excludes":["mat1","mat2"]},
          {"id":"film1","name":"차량 보호 필름 Ⅰ","price":410000},
          {"id":"film2","name":"차량 보호 필름 Ⅱ","price":400000},
          {"id":"life","name":"라이프 스타일","price":490000,"excludes":["mat1"]},
          {"id":"air","name":"빌트인 공기청정기","price":530000},
          {"id":"step","name":"사이드 스텝","price":450000,"excludes":["black_step"]},
          {"id":"black_step","name":"블랙 사이드 스텝","price":500000,"excludes":["step"]},
          {"id":"luggage","name":"러기지 패키지","price":120000}
        ]
      }
    },
    "priceSources": [
      "https://www.hyundai.com/kr/ko/e/vehicles/the-new-santafe/price",
      "https://www.hyundai.com/kr/ko/e/vehicles/the-new-santafe-hybrid/price",
      "https://www.hyundai.com/contents/repn-car/html/homepage/price/mx5-hev-4wd_2027_price.content"
    ],
    "trimHelpByEngine": {"hev16":"2WD는 세제혜택 후 가격입니다. HTRAC 선택 시 세제혜택 전 기본가에 구동 추가금 250만 원을 한 번 더합니다. 6인승은 104만 원, 7인승은 69만 원을 추가합니다."},
    "extraChoiceGroups": [
      {
        "id": "cabin",
        "title": "내장 색상",
        "summaryLabel": "내장 색상",
        "step": "5",
        "help": "H-Pick의 인테리어 디자인 옵션과 아가베 그린 외장 선택에 따라 내장 조합이 달라집니다.",
        "position": "afterColor",
        "items": [
          {"id":"black","name":"블랙 원톤","price":0,"allowedTrims":["exclusive","hpick","calligraphy"]},
          {"id":"gray","name":"머드 그레이 / 슈퍼소닉 그레이 투톤","price":0,"allowedTrims":["exclusive","hpick"],"withoutOptions":["interior"]},
          {"id":"brown","name":"블랙 / 인레이 소일 브라운 투톤","price":0,"allowedTrims":["hpick"],"withOptions":["interior"],"excludedColors":["agave_green"]},
          {"id":"green","name":"블랙 / 아가베 그린 투톤","price":0,"allowedTrims":["hpick"],"withOptions":["interior"]},
          {"id":"brown_nappa","name":"블랙 / 인레이 소일 브라운 투톤","price":0,"allowedTrims":["calligraphy"],"excludedColors":["agave_green"]},
          {"id":"green_nappa","name":"블랙 / 아가베 그린 투톤","price":0,"allowedTrims":["calligraphy"]},
          {"id":"xrt_black","name":"XRT 전용 블랙 원톤","price":0,"allowedTrims":["xrt"]},
          {"id":"xrt_brown","name":"XRT 전용 블랙 / 인레이 소일 브라운 투톤","price":0,"allowedTrims":["xrt"],"excludedColors":["agave_green"]},
          {"id":"ink","name":"블랙 잉크 전용 블랙 원톤","price":0,"allowedTrims":["blackink"]}
        ]
      }
    ]
  },

  avante: {
    "brand": "HYUNDAI",
    "name": "The all-new AVANTE",
    "displayName": "디 올 뉴 아반떼",
    "year": "2026년 11월 1일 공식 가격표 · 11월 6일 확인",
    "type": "준중형 세단",
    "image": "avante.png",
    "engineHelp": "현행 8세대 디 올 뉴 아반떼는 가솔린 2.0과 1.6 하이브리드 두 파워트레인으로 운영됩니다.",
    "trimHelp": "Modern / Premium / Inspiration 및 각 트림의 추천 구성을 선택할 수 있습니다. 하이브리드는 세제혜택 적용 후 가격입니다. 추천 구성은 기존 트림에 표시된 옵션을 포함한 조합이며, 포함 옵션은 추가 선택 목록에서 제외했습니다.",
    "tax": {"rate":0.07,"vatIncluded":true},
    "engines": [{"id":"gas20","name":"가솔린 2.0","price":0,"sub":"스마트스트림 가솔린 2.0 · 스마트스트림 IVT"},{"id":"hev16","name":"하이브리드 1.6","price":0,"sub":"스마트스트림 가솔린 1.6 하이브리드 · 45kW 모터 · 6단 DCT"}],
    "drives": [{"id":"2wd","name":"2WD","price":0,"sub":"전륜구동"}],
    "seats": [{"id":"5","name":"5인승","price":0,"sub":"기본"}],
    "trimsByEngine": {
      "gas20": [
        {"id":"modern","name":"Modern","price":23980000,"sub":"현대 공식 판매가격"},
        {"id":"modern-best-pick","name":"Modern · 추천 구성","price":25590000,"sub":"컨비니언스Ⅰ + 현대 스마트센스Ⅰ 포함","baseTrimId":"modern","includedOptionIds":["convenience1","smartsense1"]},
        {"id":"premium","name":"Premium","price":27710000,"sub":"현대 공식 판매가격"},
        {
          "id": "premium-best-pick",
          "name": "Premium · 추천 구성",
          "price": 29870000,
          "sub": "플레오스 커넥트 14.6인치 + 9.9인치 슬림 디스플레이 + 현대 스마트센스Ⅱ + 플래티넘Ⅰ 포함",
          "baseTrimId": "premium",
          "includedOptionIds": ["pleos146","smartsense2","platinum1"]
        },
        {"id":"inspiration","name":"Inspiration","price":31520000,"sub":"현대 공식 판매가격"},
        {
          "id": "inspiration-best-pick",
          "name": "Inspiration · 추천 구성",
          "price": 33070000,
          "sub": "플래티넘Ⅱ + 빌트인 캠 2 Plus 포함",
          "baseTrimId": "inspiration",
          "includedOptionIds": ["platinum2","builtincam"]
        }
      ],
      "hev16": [
        {"id":"modern","name":"Modern","price":29420000,"sub":"세제혜택 적용 후"},
        {
          "id": "modern-best-pick",
          "name": "Modern · 추천 구성",
          "price": 30830000,
          "sub": "세제혜택 적용 후 · 컨비니언스Ⅱ + 현대 스마트센스Ⅰ 포함",
          "baseTrimId": "modern",
          "includedOptionIds": ["convenience2","smartsense1"]
        },
        {"id":"premium","name":"Premium","price":32610000,"sub":"세제혜택 적용 후"},
        {
          "id": "premium-best-pick",
          "name": "Premium · 추천 구성",
          "price": 34770000,
          "sub": "세제혜택 적용 후 · 플레오스 커넥트 14.6인치 + 9.9인치 슬림 디스플레이 + 현대 스마트센스Ⅱ + 플래티넘Ⅰ 포함",
          "baseTrimId": "premium",
          "includedOptionIds": ["pleos146","smartsense2","platinum1"]
        },
        {"id":"inspiration","name":"Inspiration","price":35990000,"sub":"세제혜택 적용 후"},
        {
          "id": "inspiration-best-pick",
          "name": "Inspiration · 추천 구성",
          "price": 37540000,
          "sub": "세제혜택 적용 후 · 플래티넘Ⅱ + 빌트인 캠 2 Plus 포함",
          "baseTrimId": "inspiration",
          "includedOptionIds": ["platinum2","builtincam"]
        }
      ]
    },
    "colors": [
      {"id":"abyss_black","name":"어비스 블랙 펄","price":0,"color":"#111214"},
      {"id":"raptor_gray_matte","name":"랩터 그레이 매트","price":300000,"color":"#6d6d69"},
      {"id":"kodiak_blue_matte","name":"코디악 블루 매트","price":300000,"color":"#3f4d55"},
      {"id":"graphene_green","name":"그라펜 그린 펄","price":0,"color":"#435149"},
      {"id":"quantum_silver","name":"퀀텀 실버 펄","price":0,"color":"#a6a8a8"},
      {"id":"volcanic_red","name":"볼케닉 레드 펄","price":0,"color":"#812c2d"},
      {"id":"goyo_copper","name":"고요 카퍼 펄","price":0,"color":"#8a6654"},
      {"id":"serenity_white","name":"세레니티 화이트 펄","price":0,"color":"#f1f0eb"},
      {"id":"amazon_gray","name":"아마존 그레이 메탈릭","price":0,"color":"#5b615f"}
    ],
    "optionsByEngine": {
      "gas20": {
        "modern-best-pick": [
          {"id":"slim_display","name":"9.9인치 슬림 디스플레이","price":350000},
          {"id":"wheel17_1","name":"17인치 알로이 휠 & 타이어Ⅰ","price":320000},
          {"id":"lighting","name":"H Genuine Accessories · 라이팅 플러스 패키지","price":150000},
          {"id":"film1","name":"H Genuine Accessories · 차량 보호 필름 1","price":300000},
          {"id":"film2","name":"H Genuine Accessories · 차량 보호 필름 2","price":420000}
        ],
        "premium-best-pick": [
          {"id":"sunroof","name":"와이드 선루프","price":900000},
          {"id":"exterior","name":"익스테리어 디자인","price":1400000},
          {"id":"comfort","name":"컴포트","price":760000},
          {"id":"wheel17_2","name":"17인치 알로이 휠 & 타이어Ⅱ","price":300000},
          {"id":"lighting","name":"H Genuine Accessories · 라이팅 플러스 패키지","price":150000},
          {"id":"film1","name":"H Genuine Accessories · 차량 보호 필름 1","price":300000},
          {"id":"film2","name":"H Genuine Accessories · 차량 보호 필름 2","price":420000}
        ],
        "inspiration-best-pick": [
          {"id":"sunroof","name":"와이드 선루프","price":900000},
          {"id":"parking1","name":"파킹 어시스트Ⅰ","price":800000,"excludes":["parking2"]},
          {"id":"parking2","name":"파킹 어시스트Ⅱ","price":1300000,"excludes":["parking1"]},
          {"id":"wheel18","name":"18인치 알로이 휠 & 타이어","price":500000},
          {"id":"bno","name":"Audio by BANG & OLUFSEN 사운드","price":1100000},
          {"id":"lighting","name":"H Genuine Accessories · 라이팅 플러스 패키지","price":150000},
          {"id":"film1","name":"H Genuine Accessories · 차량 보호 필름 1","price":300000},
          {"id":"film2","name":"H Genuine Accessories · 차량 보호 필름 2","price":420000}
        ],
        "modern": [
          {"id":"slim_display","name":"9.9인치 슬림 디스플레이","price":350000},
          {"id":"convenience1","name":"컨비니언스Ⅰ","price":650000},
          {"id":"smartsense1","name":"현대 스마트센스Ⅰ","price":960000},
          {"id":"wheel17_1","name":"17인치 알로이 휠 & 타이어Ⅰ","price":320000},
          {"id":"lighting","name":"H Genuine Accessories · 라이팅 플러스 패키지","price":150000},
          {"id":"film1","name":"H Genuine Accessories · 차량 보호 필름 1","price":300000},
          {"id":"film2","name":"H Genuine Accessories · 차량 보호 필름 2","price":420000}
        ],
        "premium": [
          {"id":"sunroof","name":"와이드 선루프","price":900000},
          {"id":"pleos146","name":"플레오스 커넥트 14.6인치 + 9.9인치 슬림 디스플레이","price":830000},
          {"id":"smartsense2","name":"현대 스마트센스Ⅱ","price":400000},
          {"id":"exterior","name":"익스테리어 디자인","price":1400000},
          {"id":"platinum1","name":"플래티넘Ⅰ","price":930000},
          {"id":"comfort","name":"컴포트","price":760000},
          {"id":"wheel17_2","name":"17인치 알로이 휠 & 타이어Ⅱ","price":300000},
          {"id":"lighting","name":"H Genuine Accessories · 라이팅 플러스 패키지","price":150000},
          {"id":"film1","name":"H Genuine Accessories · 차량 보호 필름 1","price":300000},
          {"id":"film2","name":"H Genuine Accessories · 차량 보호 필름 2","price":420000}
        ],
        "inspiration": [
          {"id":"sunroof","name":"와이드 선루프","price":900000},
          {"id":"platinum2","name":"플래티넘Ⅱ","price":900000},
          {"id":"builtincam","name":"빌트인 캠 2 Plus","price":650000},
          {"id":"parking1","name":"파킹 어시스트Ⅰ","price":800000,"excludes":["parking2"]},
          {"id":"parking2","name":"파킹 어시스트Ⅱ","price":1300000,"excludes":["parking1"]},
          {"id":"wheel18","name":"18인치 알로이 휠 & 타이어","price":500000},
          {"id":"bno","name":"Audio by BANG & OLUFSEN 사운드","price":1100000},
          {"id":"lighting","name":"H Genuine Accessories · 라이팅 플러스 패키지","price":150000},
          {"id":"film1","name":"H Genuine Accessories · 차량 보호 필름 1","price":300000},
          {"id":"film2","name":"H Genuine Accessories · 차량 보호 필름 2","price":420000}
        ]
      },
      "hev16": {
        "modern-best-pick": [
          {"id":"slim_display","name":"9.9인치 슬림 디스플레이","price":350000},
          {"id":"lighting","name":"H Genuine Accessories · 라이팅 플러스 패키지","price":150000},
          {"id":"film1","name":"H Genuine Accessories · 차량 보호 필름 1","price":300000},
          {"id":"film2","name":"H Genuine Accessories · 차량 보호 필름 2","price":420000}
        ],
        "premium-best-pick": [
          {"id":"sunroof","name":"와이드 선루프","price":900000},
          {"id":"exterior","name":"익스테리어 디자인","price":1400000},
          {"id":"comfort","name":"컴포트","price":760000},
          {"id":"lighting","name":"H Genuine Accessories · 라이팅 플러스 패키지","price":150000},
          {"id":"film1","name":"H Genuine Accessories · 차량 보호 필름 1","price":300000},
          {"id":"film2","name":"H Genuine Accessories · 차량 보호 필름 2","price":420000}
        ],
        "inspiration-best-pick": [
          {"id":"sunroof","name":"와이드 선루프","price":900000},
          {"id":"parking1","name":"파킹 어시스트Ⅰ","price":800000,"excludes":["parking2"]},
          {"id":"parking2","name":"파킹 어시스트Ⅱ","price":1300000,"excludes":["parking1"]},
          {"id":"wheel18","name":"18인치 알로이 휠 & 타이어","price":500000},
          {"id":"bno","name":"Audio by BANG & OLUFSEN 사운드","price":1100000},
          {"id":"lighting","name":"H Genuine Accessories · 라이팅 플러스 패키지","price":150000},
          {"id":"film1","name":"H Genuine Accessories · 차량 보호 필름 1","price":300000},
          {"id":"film2","name":"H Genuine Accessories · 차량 보호 필름 2","price":420000}
        ],
        "modern": [
          {"id":"slim_display","name":"9.9인치 슬림 디스플레이","price":350000},
          {"id":"convenience2","name":"컨비니언스Ⅱ","price":450000},
          {"id":"smartsense1","name":"현대 스마트센스Ⅰ","price":960000},
          {"id":"lighting","name":"H Genuine Accessories · 라이팅 플러스 패키지","price":150000},
          {"id":"film1","name":"H Genuine Accessories · 차량 보호 필름 1","price":300000},
          {"id":"film2","name":"H Genuine Accessories · 차량 보호 필름 2","price":420000}
        ],
        "premium": [
          {"id":"sunroof","name":"와이드 선루프","price":900000},
          {"id":"pleos146","name":"플레오스 커넥트 14.6인치 + 9.9인치 슬림 디스플레이","price":830000},
          {"id":"smartsense2","name":"현대 스마트센스Ⅱ","price":400000},
          {"id":"exterior","name":"익스테리어 디자인","price":1400000},
          {"id":"platinum1","name":"플래티넘Ⅰ","price":930000},
          {"id":"comfort","name":"컴포트","price":760000},
          {"id":"lighting","name":"H Genuine Accessories · 라이팅 플러스 패키지","price":150000},
          {"id":"film1","name":"H Genuine Accessories · 차량 보호 필름 1","price":300000},
          {"id":"film2","name":"H Genuine Accessories · 차량 보호 필름 2","price":420000}
        ],
        "inspiration": [
          {"id":"sunroof","name":"와이드 선루프","price":900000},
          {"id":"platinum2","name":"플래티넘Ⅱ","price":900000},
          {"id":"builtincam","name":"빌트인 캠 2 Plus","price":650000},
          {"id":"parking1","name":"파킹 어시스트Ⅰ","price":800000,"excludes":["parking2"]},
          {"id":"parking2","name":"파킹 어시스트Ⅱ","price":1300000,"excludes":["parking1"]},
          {"id":"wheel18","name":"18인치 알로이 휠 & 타이어","price":500000},
          {"id":"bno","name":"Audio by BANG & OLUFSEN 사운드","price":1100000},
          {"id":"lighting","name":"H Genuine Accessories · 라이팅 플러스 패키지","price":150000},
          {"id":"film1","name":"H Genuine Accessories · 차량 보호 필름 1","price":300000},
          {"id":"film2","name":"H Genuine Accessories · 차량 보호 필름 2","price":420000}
        ]
      }
    }
  },

  tucson: {
    "brand": "HYUNDAI",
    "name": "The all-new TUCSON",
    "displayName": "디 올 뉴 투싼",
    "year": "5세대 완전변경 · 2026년 10월 21일 공식 가격표 · 10월 22일 확인",
    "type": "준중형 SUV",
    "image": "tucson.png",
    "engineHelp": "디 올 뉴 투싼의 1.6 가솔린 터보(8단 자동변속기)와 1.6 터보 하이브리드(6단 자동변속기)를 선택합니다. H-Pick/익스클루시브/인스퍼레이션/XRT 4개 트림으로 운영합니다.",
    "trimHelp": "하이브리드는 공식 세제혜택 후 판매가격입니다. 플레오스 커넥트 12.9인치, 9에어백, 서라운드 뷰 모니터, 페달 오조작 안전 보조가 기본입니다. 인스퍼레이션은 17인치 디스플레이 기본이며, 익스클루시브/XRT는 커넥트 플러스에서 선택합니다. 가솔린 H-Pick의 듀얼 풀오토 에어컨은 컴포트I 선택 시 적용됩니다.",
    "tax": {"rate":0.07,"vatIncluded":true},
    "engines": [
      {"id":"gas16t","name":"가솔린 1.6 터보","price":0,"sub":"스마트스트림 가솔린 1.6 터보 · 193PS · 8단 자동변속기"},
      {"id":"hev16t","name":"Hybrid 1.6 터보","price":0,"sub":"1.6 터보 하이브리드 · 시스템 최고출력 245PS · 6단 자동변속기"}
    ],
    "drivesByEngine": {
      "gas16t": [{"id":"2wd","name":"2WD","price":0,"sub":"전륜구동"},{"id":"htrac","name":"HTRAC + 그라운드 뷰","price":2400000,"sub":"전자식 AWD · 험로 주행 모드 · +2,400,000원"}],
      "hev16t": [{"id":"2wd","name":"2WD","price":0,"sub":"전륜구동"},{"id":"htrac","name":"HTRAC + 그라운드 뷰","price":2400000,"sub":"전자식 AWD · 험로 주행 모드 · +2,400,000원"}]
    },
    "seats": [{"id":"5","name":"5인승","price":0,"sub":"기본"}],
    "trimsByEngine": {
      "gas16t": [
        {"id":"hpick","name":"H-Pick","price":31400000,"sub":"플레오스 커넥트 12.9인치 · 17인치 휠 · 서라운드 뷰 기본"},
        {"id":"exclusive","name":"익스클루시브","price":35300000,"sub":"통풍/전동시트 · 스마트 파워 테일게이트 · 가솔린 18인치/HEV 17인치 휠"},
        {"id":"inspiration","name":"인스퍼레이션","price":37900000,"sub":"플레오스 커넥트 17인치 · 천연가죽 시트 · 현대 스마트센스 기본"},
        {"id":"xrt","name":"XRT","price":36800000,"sub":"XRT 전용 내외장 · 18인치 블랙 휠 · 프로텍션 매트 기본"}
      ],
      "hev16t": [
        {"id":"hpick","name":"H-Pick","price":36150000,"sub":"세제혜택 후 · 플레오스 커넥트 12.9인치 · 17인치 휠 · 서라운드 뷰 기본"},
        {"id":"exclusive","name":"익스클루시브","price":39900000,"sub":"세제혜택 후 · 통풍/전동시트 · 스마트 파워 테일게이트 · 가솔린 18인치/HEV 17인치 휠"},
        {"id":"inspiration","name":"인스퍼레이션","price":42700000,"sub":"세제혜택 후 · 플레오스 커넥트 17인치 · 천연가죽 시트 · 현대 스마트센스 기본"},
        {"id":"xrt","name":"XRT","price":41650000,"sub":"세제혜택 후 · XRT 전용 내외장 · 18인치 블랙 휠 · 프로텍션 매트 기본"}
      ]
    },
    "colors": [
      {"id":"serenity_white","name":"세레니티 화이트 펄","price":100000,"color":"#f1f0ec","code":"W6H"},
      {"id":"shimmering_silver","name":"쉬머링 실버 메탈릭","price":0,"color":"#a6a8aa","code":"R2T"},
      {"id":"goyo_copper","name":"고요 카퍼 펄","price":0,"color":"#887b68","code":"VC2"},
      {"id":"driftwood_gray","name":"드리프트우드 그레이 메탈릭","price":0,"color":"#8a8881","code":"DGM"},
      {"id":"ecotronic_gray","name":"에코트로닉 그레이 펄","price":0,"color":"#626669","code":"PE2"},
      {"id":"phantom_black","name":"팬텀 블랙 펄","price":0,"color":"#111214","code":"TCM"},
      {"id":"redrock_orange_matte","name":"레드록 오렌지 매트","price":300000,"color":"#ae563e","code":"RRP"},
      {"id":"driftwood_gray_matte","name":"드리프트우드 그레이 매트","price":300000,"color":"#85847d","code":"DDM"}
    ],
    "optionsByEngine": {
      "gas16t": {
        "hpick": [
          {"id":"sunroof","name":"파노라마 선루프 + 루프랙","price":1200000},
          {"id":"exterior1","name":"익스테리어 디자인I","price":600000,"note":"18인치 알로이 휠 & 타이어, 전/후면 LED 센터램프"},
          {"id":"hipass","name":"하이패스","price":200000},
          {"id":"smartsense","name":"현대 스마트센스","price":500000,"note":"전방 충돌방지 보조 확장, 고속도로 주행 보조 2, 후측방 충돌방지 보조(주행)"},
          {"id":"comfort1","name":"컴포트I(가솔린)","price":790000,"note":"운전석 전동시트(8way)/럼버서포트, 1열 통풍시트 · 듀얼 풀오토 에어컨 포함"},
          {"id":"luggage","name":"러기지 패키지","price":130000,"note":"러기지 스크린, 러기지 네트"},
          {"id":"ppf1","name":"차량 보호 필름 1","price":300000,"note":"프론트 범퍼 사이드, 리어 범퍼 사이드"},
          {"id":"ppf2","name":"차량 보호 필름 2","price":420000,"note":"도어 중앙부/엣지/컵/스텝, 주유구 도어, 사이드 미러"},
          {"id":"protection_mat","name":"프로텍션 매트 패키지","price":160000,"note":"1열/2열 플로어 프로텍션 매트(XRT 디자인) · XRT는 기본 적용"},
          {"id":"black_sidestep","name":"블랙 사이드 스텝","price":480000}
        ],
        "exclusive": [
          {"id":"sunroof","name":"파노라마 선루프","price":1100000},
          {"id":"exterior2","name":"익스테리어 디자인II","price":850000,"note":"20인치 알로이 휠 & 타이어, 전/후면 LED 센터램프"},
          {"id":"smartsense","name":"현대 스마트센스","price":500000,"note":"전방 충돌방지 보조 확장, 고속도로 주행 보조 2, 후측방 충돌방지 보조(주행)"},
          {"id":"comfort2","name":"컴포트II","price":690000,"note":"운전석 자세 메모리/릴랙션 시트, 동승석 전동시트/릴랙션 시트/워크인, 2열 열선"},
          {"id":"connectplus","name":"커넥트 플러스","price":950000,"note":"플레오스 커넥트 17인치, 듀얼 스마트폰 무선 충전, 디지털 키 2"},
          {"id":"smart_exterior","name":"스마트 익스테리어","price":1350000,"requires":"connectplus","note":"커넥트 플러스 선택 시 · 빌트인 캠 2 Plus 및 외장 디자인 포함"},
          {"id":"luggage","name":"러기지 패키지","price":130000,"note":"러기지 스크린, 러기지 네트"},
          {"id":"ppf1","name":"차량 보호 필름 1","price":300000,"note":"프론트 범퍼 사이드, 리어 범퍼 사이드"},
          {"id":"ppf2","name":"차량 보호 필름 2","price":420000,"note":"도어 중앙부/엣지/컵/스텝, 주유구 도어, 사이드 미러"},
          {"id":"protection_mat","name":"프로텍션 매트 패키지","price":160000,"note":"1열/2열 플로어 프로텍션 매트(XRT 디자인) · XRT는 기본 적용"},
          {"id":"black_sidestep","name":"블랙 사이드 스텝","price":480000}
        ],
        "xrt": [
          {"id":"sunroof","name":"파노라마 선루프","price":1100000},
          {"id":"smartsense","name":"현대 스마트센스","price":500000,"note":"전방 충돌방지 보조 확장, 고속도로 주행 보조 2, 후측방 충돌방지 보조(주행)"},
          {"id":"comfort2","name":"컴포트II","price":690000,"note":"운전석 자세 메모리/릴랙션 시트, 동승석 전동시트/릴랙션 시트/워크인, 2열 열선"},
          {"id":"connectplus","name":"커넥트 플러스","price":950000,"note":"플레오스 커넥트 17인치, 듀얼 스마트폰 무선 충전, 디지털 키 2"},
          {"id":"builtincam","name":"빌트인 캠 2 Plus","price":650000,"requires":"connectplus","note":"커넥트 플러스 선택 시"},
          {"id":"bang_olufsen","name":"Audio by BANG & OLUFSEN 사운드","price":1100000,"note":"12스피커, 외장 앰프"},
          {"id":"luggage","name":"러기지 패키지","price":130000,"note":"러기지 스크린, 러기지 네트"},
          {"id":"ppf1","name":"차량 보호 필름 1","price":300000,"note":"프론트 범퍼 사이드, 리어 범퍼 사이드"},
          {"id":"ppf2","name":"차량 보호 필름 2","price":420000,"note":"도어 중앙부/엣지/컵/스텝, 주유구 도어, 사이드 미러"},
          {"id":"black_sidestep","name":"블랙 사이드 스텝","price":480000}
        ],
        "inspiration": [
          {"id":"sunroof","name":"파노라마 선루프","price":1100000},
          {"id":"exterior3","name":"익스테리어 디자인III","price":1050000,"note":"20인치 알로이 휠 & 미쉐린 타이어, Full LED 헤드램프(2 THIN LENS 프로젝션 타입/지능형 헤드램프 포함)"},
          {"id":"convenience","name":"컨비니언스","price":950000,"note":"헤드업 디스플레이, 디지털 키 2"},
          {"id":"builtincam","name":"빌트인 캠 2 Plus","price":650000},
          {"id":"bang_olufsen","name":"Audio by BANG & OLUFSEN 사운드","price":1100000,"note":"12스피커, 외장 앰프"},
          {"id":"luggage","name":"러기지 패키지","price":130000,"note":"러기지 스크린, 러기지 네트"},
          {"id":"ppf1","name":"차량 보호 필름 1","price":300000,"note":"프론트 범퍼 사이드, 리어 범퍼 사이드"},
          {"id":"ppf2","name":"차량 보호 필름 2","price":420000,"note":"도어 중앙부/엣지/컵/스텝, 주유구 도어, 사이드 미러"},
          {"id":"lifestyle","name":"H Genuine Accessories 라이프스타일","price":300000,"note":"러기지 매트, LED 테일게이트 램프 · 인스퍼레이션 전용"},
          {"id":"protection_mat","name":"프로텍션 매트 패키지","price":160000,"note":"1열/2열 플로어 프로텍션 매트(XRT 디자인) · XRT는 기본 적용"},
          {"id":"black_sidestep","name":"블랙 사이드 스텝","price":480000}
        ]
      },
      "hev16t": {
        "hpick": [
          {"id":"sunroof","name":"파노라마 선루프 + 루프랙","price":1200000},
          {"id":"exterior1","name":"익스테리어 디자인I","price":600000,"note":"18인치 알로이 휠 & 타이어, 전/후면 LED 센터램프"},
          {"id":"hipass","name":"하이패스","price":200000},
          {"id":"smartsense","name":"현대 스마트센스","price":500000,"note":"전방 충돌방지 보조 확장, 고속도로 주행 보조 2, 후측방 충돌방지 보조(주행)"},
          {"id":"comfort1","name":"컴포트I(하이브리드)","price":540000,"note":"운전석 전동시트(8way)/럼버서포트, 1열 통풍시트 · 듀얼 풀오토 에어컨은 기본 적용"},
          {"id":"luggage","name":"러기지 패키지","price":130000,"note":"러기지 스크린, 러기지 네트"},
          {"id":"ppf1","name":"차량 보호 필름 1","price":300000,"note":"프론트 범퍼 사이드, 리어 범퍼 사이드"},
          {"id":"ppf2","name":"차량 보호 필름 2","price":420000,"note":"도어 중앙부/엣지/컵/스텝, 주유구 도어, 사이드 미러"},
          {"id":"protection_mat","name":"프로텍션 매트 패키지","price":160000,"note":"1열/2열 플로어 프로텍션 매트(XRT 디자인) · XRT는 기본 적용"},
          {"id":"black_sidestep","name":"블랙 사이드 스텝","price":480000}
        ],
        "exclusive": [
          {"id":"sunroof","name":"파노라마 선루프","price":1100000},
          {"id":"exterior1","name":"익스테리어 디자인I","price":600000,"note":"18인치 알로이 휠 & 타이어, 전/후면 LED 센터램프"},
          {"id":"smartsense","name":"현대 스마트센스","price":500000,"note":"전방 충돌방지 보조 확장, 고속도로 주행 보조 2, 후측방 충돌방지 보조(주행)"},
          {"id":"comfort2","name":"컴포트II","price":690000,"note":"운전석 자세 메모리/릴랙션 시트, 동승석 전동시트/릴랙션 시트/워크인, 2열 열선"},
          {"id":"connectplus","name":"커넥트 플러스","price":950000,"note":"플레오스 커넥트 17인치, 듀얼 스마트폰 무선 충전, 디지털 키 2"},
          {"id":"smart_exterior","name":"스마트 익스테리어","price":1350000,"requires":"connectplus","note":"커넥트 플러스 선택 시 · 빌트인 캠 2 Plus 및 외장 디자인 포함"},
          {"id":"luggage","name":"러기지 패키지","price":130000,"note":"러기지 스크린, 러기지 네트"},
          {"id":"ppf1","name":"차량 보호 필름 1","price":300000,"note":"프론트 범퍼 사이드, 리어 범퍼 사이드"},
          {"id":"ppf2","name":"차량 보호 필름 2","price":420000,"note":"도어 중앙부/엣지/컵/스텝, 주유구 도어, 사이드 미러"},
          {"id":"protection_mat","name":"프로텍션 매트 패키지","price":160000,"note":"1열/2열 플로어 프로텍션 매트(XRT 디자인) · XRT는 기본 적용"},
          {"id":"black_sidestep","name":"블랙 사이드 스텝","price":480000}
        ],
        "xrt": [
          {"id":"sunroof","name":"파노라마 선루프","price":1100000},
          {"id":"smartsense","name":"현대 스마트센스","price":500000,"note":"전방 충돌방지 보조 확장, 고속도로 주행 보조 2, 후측방 충돌방지 보조(주행)"},
          {"id":"comfort2","name":"컴포트II","price":690000,"note":"운전석 자세 메모리/릴랙션 시트, 동승석 전동시트/릴랙션 시트/워크인, 2열 열선"},
          {"id":"connectplus","name":"커넥트 플러스","price":950000,"note":"플레오스 커넥트 17인치, 듀얼 스마트폰 무선 충전, 디지털 키 2"},
          {"id":"builtincam","name":"빌트인 캠 2 Plus","price":650000,"requires":"connectplus","note":"커넥트 플러스 선택 시"},
          {"id":"bang_olufsen","name":"Audio by BANG & OLUFSEN 사운드","price":1100000,"note":"12스피커, 외장 앰프"},
          {"id":"luggage","name":"러기지 패키지","price":130000,"note":"러기지 스크린, 러기지 네트"},
          {"id":"ppf1","name":"차량 보호 필름 1","price":300000,"note":"프론트 범퍼 사이드, 리어 범퍼 사이드"},
          {"id":"ppf2","name":"차량 보호 필름 2","price":420000,"note":"도어 중앙부/엣지/컵/스텝, 주유구 도어, 사이드 미러"},
          {"id":"black_sidestep","name":"블랙 사이드 스텝","price":480000}
        ],
        "inspiration": [
          {"id":"sunroof","name":"파노라마 선루프","price":1100000},
          {"id":"exterior3","name":"익스테리어 디자인III","price":1050000,"note":"20인치 알로이 휠 & 미쉐린 타이어, Full LED 헤드램프(2 THIN LENS 프로젝션 타입/지능형 헤드램프 포함)"},
          {"id":"convenience","name":"컨비니언스","price":950000,"note":"헤드업 디스플레이, 디지털 키 2"},
          {"id":"builtincam","name":"빌트인 캠 2 Plus","price":650000},
          {"id":"bang_olufsen","name":"Audio by BANG & OLUFSEN 사운드","price":1100000,"note":"12스피커, 외장 앰프"},
          {"id":"luggage","name":"러기지 패키지","price":130000,"note":"러기지 스크린, 러기지 네트"},
          {"id":"ppf1","name":"차량 보호 필름 1","price":300000,"note":"프론트 범퍼 사이드, 리어 범퍼 사이드"},
          {"id":"ppf2","name":"차량 보호 필름 2","price":420000,"note":"도어 중앙부/엣지/컵/스텝, 주유구 도어, 사이드 미러"},
          {"id":"lifestyle","name":"H Genuine Accessories 라이프스타일","price":300000,"note":"러기지 매트, LED 테일게이트 램프 · 인스퍼레이션 전용"},
          {"id":"protection_mat","name":"프로텍션 매트 패키지","price":160000,"note":"1열/2열 플로어 프로텍션 매트(XRT 디자인) · XRT는 기본 적용"},
          {"id":"black_sidestep","name":"블랙 사이드 스텝","price":480000}
        ]
      }
    }
  },

  kona: {
    "brand": "HYUNDAI",
    "name": "KONA",
    "displayName": "코나",
    "year": "현대자동차 공식 홈페이지 최신 가격표 기준",
    "type": "소형 SUV",
    "image": "kona.png",
    "engineHelp": "가솔린 1.6 터보, 가솔린 2.0, 1.6 하이브리드, Electric Standard, Electric Long Range를 한 화면에서 선택할 수 있습니다.",
    "trimHelp": "파워트레인에 따라 현대자동차 공식 판매 트림과 가격이 자동으로 변경됩니다. Electric은 세제혜택 후 판매가격을 사용하며 국비·지자체 보조금은 차량가격에서 자동 차감하지 않습니다.",
    "tax": {"rate":0.07,"vatIncluded":true},
    "engines": [
      {"id":"gas16t","name":"가솔린 1.6 터보","price":0,"sub":"스마트스트림 가솔린 1.6 터보 · 8단 자동변속기"},
      {"id":"gas20","name":"가솔린 2.0","price":0,"sub":"스마트스트림 가솔린 2.0 · IVT"},
      {"id":"hev16","name":"Hybrid 1.6","price":0,"sub":"1.6 하이브리드 · 32kW 모터 · 6단 DCT"},
      {"id":"ev_std","name":"Electric Standard","price":0,"sub":"48.6kWh · 99kW/135PS · 공식 세제혜택 후 가격"},
      {"id":"ev_long","name":"Electric Long Range","price":0,"sub":"Long Range · 150kW/204PS · 공식 세제혜택 후 가격"}
    ],
    "drivesByEngine": {
      "gas16t": [{"id":"2wd","name":"2WD","price":0,"sub":"전륜구동"},{"id":"htrac","name":"HTRAC","price":2030000,"sub":"+2,030,000원 · Premium/Inspiration 계열 선택 가능"}],
      "gas20": [{"id":"2wd","name":"2WD","price":0,"sub":"전륜구동"}],
      "hev16": [{"id":"2wd","name":"2WD","price":0,"sub":"하이브리드 전륜구동"}],
      "ev_std": [{"id":"2wd","name":"2WD","price":0,"sub":"전륜구동"}],
      "ev_long": [{"id":"2wd","name":"2WD","price":0,"sub":"전륜구동"}]
    },
    "seats": [{"id":"5","name":"5인승","price":0,"sub":"기본"}],
    "trimsByEngine": {
      "gas16t": [
        {"id":"modern","name":"Modern","price":24630000},
        {"id":"hpick","name":"H-Pick","price":26850000},
        {"id":"premium","name":"Premium","price":29150000},
        {"id":"inspiration","name":"Inspiration","price":31460000},
        {"id":"blackexterior","name":"Black Exterior","price":31810000},
        {"id":"nline","name":"N Line","price":32450000}
      ],
      "gas20": [{"id":"modern","name":"Modern","price":23930000},{"id":"hpick","name":"H-Pick","price":26250000}],
      "hev16": [
        {"id":"modern","name":"Modern","price":29380000,"sub":"세제혜택 후"},
        {"id":"hpick","name":"H-Pick","price":31200000,"sub":"세제혜택 후"},
        {"id":"premium","name":"Premium","price":33670000,"sub":"세제혜택 후"},
        {"id":"inspiration","name":"Inspiration","price":35630000,"sub":"세제혜택 후"},
        {"id":"blackexterior","name":"Black Exterior","price":36030000,"sub":"세제혜택 후"},
        {"id":"nline","name":"N Line","price":36670000,"sub":"세제혜택 후"}
      ],
      "ev_std": [{"id":"evalue","name":"E-Value +","price":41520000,"sub":"Standard · 세제혜택 후"},{"id":"premium","name":"Premium","price":43570000,"sub":"Standard · 세제혜택 후"}],
      "ev_long": [
        {"id":"modernplus","name":"Modern Plus","price":45660000,"sub":"Long Range · 세제혜택 후"},
        {"id":"premium","name":"Premium","price":46570000,"sub":"Long Range · 세제혜택 후"},
        {"id":"inspiration","name":"Inspiration","price":49920000,"sub":"Long Range · 세제혜택 후"},
        {"id":"blackexterior","name":"Black Exterior","price":50250000,"sub":"Long Range · 세제혜택 후"},
        {"id":"nline","name":"N Line","price":50860000,"sub":"Long Range · 세제혜택 후"}
      ]
    },
    "colors": [
      {"id":"abyss_black","name":"어비스 블랙 펄","price":0,"color":"#111214"},
      {"id":"atlas_white","name":"아틀라스 화이트","price":0,"color":"#f1f0eb"},
      {"id":"cyber_gray","name":"사이버 그레이 메탈릭","price":0,"color":"#73777a"},
      {"id":"ecotronic_gray","name":"에코트로닉 그레이 펄","price":0,"color":"#5c6062"},
      {"id":"ultimate_red","name":"얼티메이트 레드 메탈릭","price":0,"color":"#812c2e"},
      {"id":"mirage_green","name":"미라지 그린","price":0,"color":"#85928b"},
      {"id":"meta_blue","name":"메타블루 펄","price":0,"color":"#40536b"}
    ],
    "optionsByEngine": {
      "gas16t": {
        "modern": [
          {"id":"navi1","name":"내비게이션 패키지Ⅰ","price":550000},
          {"id":"smartsense1","name":"현대 스마트센스Ⅰ","price":1100000},
          {"id":"comfort_choice","name":"컴포트 초이스","price":400000},
          {"id":"hipass","name":"하이패스","price":200000}
        ],
        "hpick": [
          {"id":"best","name":"베스트 셀렉션","price":790000,"includes":["smartsense3","cluster"]},
          {"id":"style_lite","name":"스타일 Lite","price":490000},
          {"id":"smartsense3","name":"현대 스마트센스Ⅲ","price":550000,"excludes":["best"]},
          {"id":"cluster","name":"클러스터(12.3인치 컬러 LCD)","price":400000,"excludes":["best"]},
          {"id":"parking","name":"파킹어시스트","price":990000,"requires":"cluster"},
          {"id":"convenience","name":"컨비니언스","price":400000},
          {"id":"builtincam","name":"빌트인 캠 2, 증강현실 내비게이션","price":450000},
          {"id":"hipass","name":"하이패스","price":200000}
        ],
        "premium": [
          {"id":"best","name":"베스트 셀렉션","price":790000,"includes":["smartsense3","cluster"]},
          {"id":"smartsense3","name":"현대 스마트센스Ⅲ","price":550000,"excludes":["best"]},
          {"id":"cluster","name":"클러스터(12.3인치 컬러 LCD)","price":400000,"excludes":["best"]},
          {"id":"parking","name":"파킹어시스트","price":990000,"requires":"cluster"},
          {"id":"seatplus","name":"시트플러스","price":490000},
          {"id":"wheel19","name":"19인치 알로이 휠 & 타이어","price":250000},
          {"id":"interior_color","name":"실내 컬러 패키지","price":200000},
          {"id":"sunroof","name":"와이드 선루프","price":590000},
          {"id":"builtincam","name":"빌트인 캠 2, 증강현실 내비게이션","price":450000}
        ],
        "inspiration": [
          {"id":"parking","name":"파킹어시스트","price":990000},
          {"id":"bose","name":"BOSE 프리미엄 사운드","price":590000},
          {"id":"two_tone","name":"투톤 컬러 루프","price":300000,"excludes":["sunroof"]},
          {"id":"interior_color","name":"실내 컬러 패키지","price":200000,"excludes":["eco"]},
          {"id":"eco","name":"에코패키지","price":200000,"excludes":["interior_color"]},
          {"id":"sunroof","name":"와이드 선루프","price":590000,"excludes":["two_tone"]},
          {"id":"builtincam","name":"빌트인 캠 2, 증강현실 내비게이션","price":450000}
        ],
        "blackexterior": [
          {"id":"parking","name":"파킹어시스트","price":990000},
          {"id":"bose","name":"BOSE 프리미엄 사운드","price":590000},
          {"id":"sunroof","name":"와이드 선루프","price":590000},
          {"id":"builtincam","name":"빌트인 캠 2, 증강현실 내비게이션","price":450000}
        ],
        "nline": [
          {"id":"parking","name":"파킹어시스트","price":990000},
          {"id":"bose","name":"BOSE 프리미엄 사운드","price":590000},
          {"id":"two_tone","name":"투톤 컬러 루프","price":300000,"excludes":["sunroof"]},
          {"id":"sunroof","name":"와이드 선루프","price":590000,"excludes":["two_tone"]},
          {"id":"builtincam","name":"빌트인 캠 2, 증강현실 내비게이션","price":450000},
          {"id":"alcantara","name":"N Performance · 알칸타라 인테리어 패키지","price":370000}
        ]
      },
      "gas20": {
        "modern": [
          {"id":"navi1","name":"내비게이션 패키지Ⅰ","price":550000},
          {"id":"smartsense1","name":"현대 스마트센스Ⅰ","price":1100000},
          {"id":"comfort_choice","name":"컴포트 초이스","price":400000},
          {"id":"hipass","name":"하이패스","price":200000}
        ],
        "hpick": [
          {"id":"best","name":"베스트 셀렉션","price":790000,"includes":["smartsense3","cluster"]},
          {"id":"style_lite","name":"스타일 Lite","price":490000},
          {"id":"smartsense3","name":"현대 스마트센스Ⅲ","price":550000,"excludes":["best"]},
          {"id":"cluster","name":"클러스터(12.3인치 컬러 LCD)","price":400000,"excludes":["best"]},
          {"id":"parking","name":"파킹어시스트","price":990000,"requires":"cluster"},
          {"id":"convenience","name":"컨비니언스","price":400000},
          {"id":"builtincam","name":"빌트인 캠 2, 증강현실 내비게이션","price":450000},
          {"id":"hipass","name":"하이패스","price":200000}
        ]
      },
      "hev16": {
        "modern": [
          {"id":"hipass","name":"하이패스","price":200000},
          {"id":"navi2","name":"내비게이션 패키지Ⅱ","price":300000},
          {"id":"smartsense1","name":"현대 스마트센스Ⅰ","price":1100000},
          {"id":"comfort_choice","name":"컴포트 초이스","price":400000}
        ],
        "hpick": [
          {"id":"hipass","name":"하이패스","price":200000},
          {"id":"best","name":"베스트 셀렉션","price":790000,"includes":["smartsense3","cluster"]},
          {"id":"smartsense3","name":"현대 스마트센스Ⅲ","price":550000,"excludes":["best"]},
          {"id":"cluster","name":"클러스터(12.3인치 컬러 LCD)","price":400000,"excludes":["best"]},
          {"id":"style1","name":"스타일Ⅰ","price":640000},
          {"id":"parking","name":"파킹어시스트","price":990000,"requires":"cluster"},
          {"id":"convenience","name":"컨비니언스","price":400000},
          {"id":"builtincam","name":"빌트인 캠 2, 증강현실 내비게이션","price":450000}
        ],
        "premium": [
          {"id":"sunroof","name":"와이드 선루프","price":590000},
          {"id":"builtincam","name":"빌트인 캠 2, 증강현실 내비게이션","price":450000},
          {"id":"parking","name":"파킹어시스트","price":990000},
          {"id":"bose","name":"BOSE 프리미엄 사운드","price":590000},
          {"id":"two_tone","name":"투톤 컬러 루프","price":300000,"excludes":["sunroof"]},
          {"id":"interior_color","name":"실내 컬러 패키지","price":200000,"excludes":["eco"]},
          {"id":"eco","name":"에코패키지","price":200000,"excludes":["interior_color"]}
        ],
        "inspiration": [
          {"id":"sunroof","name":"와이드 선루프","price":590000,"excludes":["two_tone"]},
          {"id":"builtincam","name":"빌트인 캠 2, 증강현실 내비게이션","price":450000},
          {"id":"parking","name":"파킹어시스트","price":990000},
          {"id":"bose","name":"BOSE 프리미엄 사운드","price":590000},
          {"id":"two_tone","name":"투톤 컬러 루프","price":300000,"excludes":["sunroof"]},
          {"id":"interior_color","name":"실내 컬러 패키지","price":200000,"excludes":["eco"]},
          {"id":"eco","name":"에코패키지","price":200000,"excludes":["interior_color"]}
        ],
        "blackexterior": [
          {"id":"sunroof","name":"와이드 선루프","price":590000},
          {"id":"builtincam","name":"빌트인 캠 2, 증강현실 내비게이션","price":450000},
          {"id":"parking","name":"파킹어시스트","price":990000},
          {"id":"bose","name":"BOSE 프리미엄 사운드","price":590000}
        ],
        "nline": [
          {"id":"sunroof","name":"와이드 선루프","price":590000,"excludes":["two_tone"]},
          {"id":"builtincam","name":"빌트인 캠 2, 증강현실 내비게이션","price":450000},
          {"id":"parking","name":"파킹어시스트","price":990000},
          {"id":"bose","name":"BOSE 프리미엄 사운드","price":590000},
          {"id":"two_tone","name":"투톤 컬러 루프","price":300000,"excludes":["sunroof"]},
          {"id":"alcantara","name":"N Performance · 알칸타라 인테리어 패키지","price":370000}
        ]
      },
      "ev_std": {
        "evalue": [{"id":"hipass","name":"하이패스","price":200000},{"id":"comfort2","name":"컴포트2","price":980000}],
        "premium": [
          {"id":"smartsense2","name":"현대 스마트센스Ⅱ","price":490000},
          {"id":"seatplus","name":"시트플러스","price":490000},
          {"id":"convenience","name":"컨비니언스","price":750000},
          {"id":"parking","name":"파킹어시스트","price":990000},
          {"id":"hud","name":"헤드업 디스플레이","price":590000}
        ]
      },
      "ev_long": {
        "modernplus": [{"id":"smartsense2","name":"현대 스마트센스Ⅱ","price":490000},{"id":"style2","name":"스타일Ⅱ","price":890000},{"id":"hipass","name":"하이패스","price":200000}],
        "premium": [
          {"id":"smartsense2","name":"현대 스마트센스Ⅱ","price":490000},
          {"id":"seatplus","name":"시트플러스","price":490000},
          {"id":"style2","name":"스타일Ⅱ","price":890000},
          {"id":"convenience","name":"컨비니언스","price":750000},
          {"id":"hud","name":"헤드업 디스플레이","price":590000},
          {"id":"sunroof","name":"와이드 선루프","price":590000},
          {"id":"builtincam","name":"빌트인 캠 2, 증강현실 내비게이션","price":450000},
          {"id":"parking","name":"파킹어시스트","price":990000}
        ],
        "inspiration": [
          {"id":"sunroof","name":"와이드 선루프","price":590000,"excludes":["two_tone"]},
          {"id":"builtincam","name":"빌트인 캠 2, 증강현실 내비게이션","price":450000},
          {"id":"parking","name":"파킹어시스트","price":990000},
          {"id":"bose","name":"BOSE 프리미엄 사운드","price":590000},
          {"id":"two_tone","name":"투톤 컬러 루프","price":300000,"excludes":["sunroof"]},
          {"id":"interior_color","name":"실내 컬러 패키지","price":200000,"excludes":["eco"]},
          {"id":"eco","name":"에코패키지","price":200000,"excludes":["interior_color"]}
        ],
        "blackexterior": [
          {"id":"sunroof","name":"와이드 선루프","price":590000},
          {"id":"builtincam","name":"빌트인 캠 2, 증강현실 내비게이션","price":450000},
          {"id":"parking","name":"파킹어시스트","price":990000},
          {"id":"bose","name":"BOSE 프리미엄 사운드","price":590000}
        ],
        "nline": [
          {"id":"sunroof","name":"와이드 선루프","price":590000,"excludes":["two_tone"]},
          {"id":"builtincam","name":"빌트인 캠 2, 증강현실 내비게이션","price":450000},
          {"id":"parking","name":"파킹어시스트","price":990000},
          {"id":"bose","name":"BOSE 프리미엄 사운드","price":590000},
          {"id":"two_tone","name":"투톤 컬러 루프","price":300000,"excludes":["sunroof"]},
          {"id":"alcantara","name":"N Performance · 알칸타라 인테리어 패키지","price":370000}
        ]
      }
    },
    "evEngineIds": ["ev_std","ev_long"],
    "evAcquisitionTaxReduction": 1400000
  },

  ioniq5: {
    "brand": "HYUNDAI",
    "name": "IONIQ 5",
    "displayName": "아이오닉 5",
    "year": "2027 IONIQ 5 · 현대자동차 공식 가격표 기준",
    "type": "중형 전기 SUV",
    "image": "ioniq5.png",
    "engineHelp": "63.0kWh Standard와 84.0kWh Long Range를 선택합니다. 국비·지자체 보조금은 자동 차감하지 않습니다.",
    "trimHelp": "현대자동차 2027 IONIQ 5 공식 가격표의 세제혜택 후 판매가격과 공식 선택품목 가격을 반영합니다.",
    "tax": {"rate":0.07,"vatIncluded":true},
    "engines": [{"id":"ev_std","name":"Standard 63.0kWh","price":0,"sub":"63.0kWh · 2WD"},{"id":"ev_long","name":"Long Range 84.0kWh","price":0,"sub":"84.0kWh · 2WD / HTRAC"}],
    "drivesByEngine": {
      "ev_std": [{"id":"2wd","name":"2WD","price":0,"sub":"후륜구동"}],
      "ev_long": [{"id":"2wd","name":"2WD","price":0,"sub":"후륜구동"},{"id":"htrac","name":"HTRAC","price":2470000,"sub":"+2,470,000원"}]
    },
    "seats": [{"id":"5","name":"5인승","price":0,"sub":"기본"}],
    "trimsByEngine": {
      "ev_std": [{"id":"evalue","name":"E-Value +","price":47350000,"sub":"세제혜택 후 · 세제혜택 전 49,810,000원"}],
      "ev_long": [
        {"id":"elite","name":"E-Lite","price":50640000,"sub":"세제혜택 후 · 세제혜택 전 53,270,000원"},
        {"id":"modern","name":"Modern","price":52900000,"sub":"세제혜택 후 · 세제혜택 전 55,650,000원"},
        {"id":"premium","name":"Premium","price":58250000,"sub":"세제혜택 후 · 세제혜택 전 61,270,000원"},
        {"id":"nline","name":"N Line","price":59450000,"sub":"세제혜택 후 · 세제혜택 전 62,540,000원"},
        {"id":"inspiration","name":"Inspiration","price":61280000,"sub":"세제혜택 후 · 세제혜택 전 64,470,000원"}
      ]
    },
    "colors": [
      {"id":"lucid_blue","name":"루시드 블루 펄","price":0,"color":"#536779"},
      {"id":"atlas_white","name":"아틀라스 화이트","price":100000,"color":"#f0efea"},
      {"id":"cyber_gray","name":"사이버 그레이 메탈릭","price":0,"color":"#707477"},
      {"id":"ecotronic_gray","name":"에코트로닉 그레이 펄","price":0,"color":"#565b5d"},
      {"id":"digital_teal","name":"디지털 틸그린 펄","price":0,"color":"#405d5a"},
      {"id":"gravity_gold_matte","name":"그래비티 골드 매트","price":300000,"color":"#aaa18e"},
      {"id":"celadon_gray_matte","name":"셀라돈 그레이 매트","price":300000,"color":"#777c78","excludedTrims":["nline"]},
      {"id":"frosted_brown_matte","name":"프로스티드 브라운 매트","price":300000,"color":"#74675f","excludedTrims":["nline"]},
      {"id":"ultimate_red","name":"얼티메이트 레드 메탈릭","price":0,"color":"#852b2c","allowedTrims":["nline"]}
    ],
    "optionsByEngine": {
      "ev_std": {
        "evalue": [
          {"id":"smartsense","name":"현대 스마트센스","price":1100000},
          {"id":"comfort_choice","name":"컴포트 초이스","price":1100000},
          {"id":"builtincam_pkg","name":"빌트인 캠 2 패키지","price":600000,"requires":"comfort_choice","note":"컴포트 초이스 선택 시"}
        ]
      },
      "ev_long": {
        "elite": [],
        "modern": [
          {"id":"comfort","name":"컴포트","price":1500000},
          {"id":"smartsense","name":"현대 스마트센스","price":1100000},
          {"id":"style","name":"스타일","price":1200000},
          {"id":"parking","name":"파킹 어시스트","price":1500000,"requires":"style","note":"스타일 선택 시"},
          {"id":"hipass","name":"하이패스 패키지","price":250000},
          {"id":"builtincam","name":"빌트인 캠 2, 증강현실 내비게이션","price":450000,"requires":"hipass","note":"하이패스 패키지 선택 시"}
        ],
        "premium": [
          {"id":"digital_center","name":"디지털 센터 미러","price":500000},
          {"id":"builtincam","name":"빌트인 캠 2, 증강현실 내비게이션","price":450000},
          {"id":"wheel20","name":"20인치 휠 & 미쉐린 타이어","price":490000},
          {"id":"parking","name":"파킹 어시스트","price":1500000},
          {"id":"platinum","name":"플래티넘","price":1100000},
          {"id":"comfort_plus","name":"컴포트 플러스","price":600000},
          {"id":"visionroof","name":"비전루프","price":740000}
        ],
        "nline": [
          {"id":"digital_center","name":"디지털 센터 미러","price":500000},
          {"id":"builtincam","name":"빌트인 캠 2, 증강현실 내비게이션","price":450000},
          {"id":"parking","name":"파킹 어시스트","price":1500000},
          {"id":"digital_side","name":"디지털 사이드 미러","price":1380000,"requires":"parking","note":"파킹 어시스트 선택 시"},
          {"id":"platinum","name":"플래티넘","price":1100000},
          {"id":"comfort_plus","name":"컴포트 플러스","price":600000},
          {"id":"visionroof","name":"비전루프","price":740000},
          {"id":"alcantara","name":"알칸타라/천연가죽 시트","price":400000}
        ],
        "inspiration": [
          {"id":"digital_center","name":"디지털 센터 미러","price":500000},
          {"id":"builtincam","name":"빌트인 캠 2, 증강현실 내비게이션","price":450000},
          {"id":"wheel20","name":"20인치 휠 & 미쉐린 타이어","price":490000},
          {"id":"digital_side","name":"디지털 사이드 미러","price":1380000},
          {"id":"visionroof","name":"비전루프","price":740000}
        ]
      }
    },
    "evEngineIds": ["ev_std","ev_long"],
    "evAcquisitionTaxReduction": 1400000
  },

  ioniq6: {
    "brand": "HYUNDAI",
    "name": "The new IONIQ 6",
    "displayName": "더 뉴 아이오닉 6",
    "year": "2026년 10월 1일 현대자동차 공식 가격표 기준",
    "type": "전기 세단",
    "image": "ioniq6.png",
    "engineHelp": "63.0kWh Standard와 84.0kWh Long Range를 선택합니다. 구매보조금은 지역과 시점에 따라 달라지므로 자동 차감하지 않습니다.",
    "trimHelp": "현대자동차 공식 가격표의 세제혜택 후 판매가격을 사용합니다. IONIQ 6 N은 별도 고성능 차종이므로 포함하지 않습니다.",
    "tax": {"rate":0.07,"vatIncluded":true},
    "engines": [{"id":"ev_std","name":"Standard 63.0kWh","price":0,"sub":"63.0kWh · 2WD"},{"id":"ev_long","name":"Long Range 84.0kWh","price":0,"sub":"84.0kWh · 2WD / HTRAC"}],
    "drivesByEngine": {
      "ev_std": [{"id":"2wd","name":"2WD","price":0,"sub":"후륜구동"}],
      "ev_long": [{"id":"2wd","name":"2WD","price":0,"sub":"후륜구동"},{"id":"htrac","name":"HTRAC","price":2470000,"sub":"+2,470,000원 · 전륜 모터 추가"}]
    },
    "seats": [{"id":"5","name":"5인승","price":0,"sub":"기본"}],
    "trimsByEngine": {
      "ev_std": [
        {"id":"evalue","name":"E-Value +","price":48560000,"sub":"세제혜택 후 · 세제혜택 전 51,090,000원"},
        {"id":"exclusive","name":"Exclusive","price":50950000,"sub":"세제혜택 후 · 세제혜택 전 53,600,000원"},
        {"id":"prestige","name":"Prestige","price":55530000,"sub":"세제혜택 후 · 세제혜택 전 58,420,000원"}
      ],
      "ev_long": [
        {"id":"elite","name":"E-Lite","price":50640000,"sub":"세제혜택 후 · 세제혜택 전 53,270,000원"},
        {"id":"exclusive","name":"Exclusive","price":55150000,"sub":"세제혜택 후 · 세제혜택 전 58,020,000원"},
        {"id":"exclusive_nline","name":"Exclusive N Line","price":57450000,"sub":"세제혜택 후 · 세제혜택 전 60,440,000원"},
        {"id":"prestige","name":"Prestige","price":59730000,"sub":"세제혜택 후 · 세제혜택 전 62,830,000원"},
        {"id":"prestige_nline","name":"Prestige N Line","price":61320000,"sub":"세제혜택 후 · 세제혜택 전 64,510,000원"}
      ]
    },
    "colors": [
      {"id":"abyss_black","name":"어비스 블랙 펄","price":0,"color":"#111214"},
      {"id":"serenity_white","name":"세레니티 화이트 펄","price":0,"color":"#f1f0eb"},
      {"id":"nocturne_gray","name":"녹턴 그레이 메탈릭","price":0,"color":"#62666a"},
      {"id":"biophilic_blue","name":"바이오필릭 블루 펄","price":0,"color":"#354858"},
      {"id":"gravity_gold_matte","name":"그래비티 골드 매트","price":300000,"color":"#aaa18e"},
      {"id":"nocturne_gray_matte","name":"녹턴 그레이 매트","price":300000,"color":"#747777"},
      {"id":"ultimate_red","name":"얼티메이트 레드 메탈릭","price":0,"color":"#842b2e","allowedTrims":["exclusive_nline","prestige_nline"]}
    ],
    "optionsByEngine": {
      "ev_std": {
        "evalue": [
          {"id":"builtincam","name":"빌트인 캠 2 Plus","price":600000},
          {"id":"comfort_choice","name":"컴포트 초이스","price":1200000},
          {"id":"smartsense1","name":"현대 스마트센스Ⅰ","price":1480000},
          {"id":"film1","name":"H Genuine Accessories · 차량 보호 필름 Ⅰ","price":380000},
          {"id":"film2","name":"H Genuine Accessories · 차량 보호 필름 Ⅱ","price":400000}
        ],
        "exclusive": [
          {"id":"builtincam","name":"빌트인 캠 2 Plus","price":600000},
          {"id":"sunroof","name":"와이드 선루프","price":640000},
          {"id":"wheel20","name":"20인치 휠 & 피렐리 타이어","price":590000},
          {"id":"convenience","name":"컨비니언스","price":690000},
          {"id":"smartsense2","name":"현대 스마트센스Ⅱ","price":1510000},
          {"id":"parking","name":"파킹 어시스트","price":800000},
          {"id":"comfort_plus","name":"컴포트 플러스","price":680000},
          {"id":"platinum","name":"플래티넘","price":710000},
          {"id":"film1","name":"H Genuine Accessories · 차량 보호 필름 Ⅰ","price":380000},
          {"id":"film2","name":"H Genuine Accessories · 차량 보호 필름 Ⅱ","price":400000}
        ],
        "prestige": [
          {"id":"builtincam","name":"빌트인 캠 2 Plus","price":600000},
          {"id":"digital_side","name":"디지털 사이드 미러","price":1380000},
          {"id":"hightech","name":"하이테크 플러스","price":950000},
          {"id":"film1","name":"H Genuine Accessories · 차량 보호 필름 Ⅰ","price":380000},
          {"id":"film2","name":"H Genuine Accessories · 차량 보호 필름 Ⅱ","price":400000}
        ]
      },
      "ev_long": {
        "elite": [
          {"id":"wheel20","name":"20인치 휠 & 피렐리 타이어","price":590000},
          {"id":"film1","name":"H Genuine Accessories · 차량 보호 필름 Ⅰ","price":380000},
          {"id":"film2","name":"H Genuine Accessories · 차량 보호 필름 Ⅱ","price":400000}
        ],
        "exclusive": [
          {"id":"builtincam","name":"빌트인 캠 2 Plus","price":600000},
          {"id":"sunroof","name":"와이드 선루프","price":640000},
          {"id":"wheel20","name":"20인치 휠 & 피렐리 타이어","price":590000},
          {"id":"convenience","name":"컨비니언스","price":690000},
          {"id":"smartsense2","name":"현대 스마트센스Ⅱ","price":1510000},
          {"id":"parking","name":"파킹 어시스트","price":800000},
          {"id":"comfort_plus","name":"컴포트 플러스","price":680000},
          {"id":"platinum","name":"플래티넘","price":710000},
          {"id":"film1","name":"H Genuine Accessories · 차량 보호 필름 Ⅰ","price":380000},
          {"id":"film2","name":"H Genuine Accessories · 차량 보호 필름 Ⅱ","price":400000}
        ],
        "exclusive_nline": [
          {"id":"builtincam","name":"빌트인 캠 2 Plus","price":600000},
          {"id":"sunroof","name":"와이드 선루프","price":640000},
          {"id":"wheel20","name":"20인치 휠 & 피렐리 타이어","price":590000},
          {"id":"convenience","name":"컨비니언스","price":690000},
          {"id":"smartsense2","name":"현대 스마트센스Ⅱ","price":1510000},
          {"id":"parking","name":"파킹 어시스트","price":800000},
          {"id":"comfort_plus","name":"컴포트 플러스","price":680000},
          {"id":"film1","name":"H Genuine Accessories · 차량 보호 필름 Ⅰ","price":380000},
          {"id":"film2","name":"H Genuine Accessories · 차량 보호 필름 Ⅱ","price":400000}
        ],
        "prestige": [
          {"id":"builtincam","name":"빌트인 캠 2 Plus","price":600000},
          {"id":"wheel20","name":"20인치 휠 & 피렐리 타이어","price":590000},
          {"id":"digital_side","name":"디지털 사이드 미러","price":1380000},
          {"id":"hightech","name":"하이테크 플러스","price":950000},
          {"id":"film1","name":"H Genuine Accessories · 차량 보호 필름 Ⅰ","price":380000},
          {"id":"film2","name":"H Genuine Accessories · 차량 보호 필름 Ⅱ","price":400000}
        ],
        "prestige_nline": [
          {"id":"builtincam","name":"빌트인 캠 2 Plus","price":600000},
          {"id":"sunroof","name":"와이드 선루프","price":640000},
          {"id":"wheel20","name":"20인치 휠 & 피렐리 타이어","price":590000},
          {"id":"digital_side","name":"디지털 사이드 미러","price":1380000},
          {"id":"hightech","name":"하이테크 플러스","price":950000},
          {"id":"suede","name":"스웨이드 내장재","price":300000,"requires":"hightech","note":"하이테크 플러스 선택 시"},
          {"id":"alcantara","name":"알칸타라/천연가죽 시트","price":400000},
          {"id":"film1","name":"H Genuine Accessories · 차량 보호 필름 Ⅰ","price":380000},
          {"id":"film2","name":"H Genuine Accessories · 차량 보호 필름 Ⅱ","price":400000}
        ]
      }
    },
    "evEngineIds": ["ev_std","ev_long"],
    "evAcquisitionTaxReduction": 1400000
  },

  ioniq9: {
    "brand": "HYUNDAI",
    "name": "IONIQ 9",
    "displayName": "아이오닉 9",
    "year": "2027 IONIQ 9 · 현대자동차 공식 가격표 기준",
    "type": "대형 전기 SUV",
    "image": "ioniq9.png",
    "engineHelp": "110.3kWh 배터리의 IONIQ 9입니다. 2WD, 항속형 AWD(HTRACⅠ), 성능형 AWD(HTRACⅡ)를 선택할 수 있습니다.",
    "trimHelp": "7인승과 6인승의 공식 판매가격이 서로 달라 인승 선택에 따라 Exclusive / Prestige / Calligraphy 가격이 자동 변경됩니다. 국비·지자체 보조금은 자동 차감하지 않습니다.",
    "tax": {"rate":0.07,"vatIncluded":true},
    "engines": [{"id":"ev110","name":"110.3kWh Electric","price":0,"sub":"E-GMP · 110.3kWh 리튬이온 배터리"}],
    "drivesByEngine": {
      "ev110": [
        {"id":"2wd","name":"2WD","price":0,"sub":"항속형 후륜구동 · 160kW"},
        {"id":"htrac1","name":"HTRACⅠ","price":2800000,"sub":"항속형 AWD · 66kW 전륜 모터 추가"},
        {"id":"htrac2","name":"HTRACⅡ","price":3700000,"sub":"성능형 AWD · 157kW 전륜 모터 추가"}
      ]
    },
    "seats": [{"id":"7","name":"7인승","price":0,"sub":"2열 6:4 분할 폴딩 시트"},{"id":"6","name":"6인승","price":0,"sub":"2열 스위블링 독립 시트"}],
    "trimsBySeat": {
      "6": [
        {"id":"exclusive","name":"Exclusive","price":68170000,"sub":"세제혜택 후 · 세제혜택 전 71,710,000원"},
        {"id":"prestige","name":"Prestige","price":73740000,"sub":"세제혜택 후 · 세제혜택 전 77,570,000원"},
        {"id":"calligraphy","name":"Calligraphy","price":79600000,"sub":"세제혜택 후 · 세제혜택 전 83,740,000원"}
      ],
      "7": [
        {"id":"exclusive","name":"Exclusive","price":67590000,"sub":"세제혜택 후 · 세제혜택 전 71,100,000원"},
        {"id":"prestige","name":"Prestige","price":73250000,"sub":"세제혜택 후 · 세제혜택 전 77,050,000원"},
        {"id":"calligraphy","name":"Calligraphy","price":78110000,"sub":"세제혜택 후 · 세제혜택 전 82,170,000원"}
      ]
    },
    "colors": [
      {"id":"abyss_black","name":"어비스 블랙 펄","price":0,"color":"#111214"},
      {"id":"serenity_white","name":"세레니티 화이트 펄","price":0,"color":"#f2f1ec"},
      {"id":"nocturne_gray","name":"녹턴 그레이 메탈릭","price":0,"color":"#62666a"},
      {"id":"celadon_gray","name":"셀라돈 그레이 메탈릭","price":0,"color":"#7c827e"},
      {"id":"ionosphere_green","name":"이오노스피어 그린 펄","price":0,"color":"#52635e"},
      {"id":"nocturne_gray_matte","name":"녹턴 그레이 매트","price":200000,"color":"#747777"},
      {"id":"celadon_gray_matte","name":"셀라돈 그레이 매트","price":200000,"color":"#888d88","allowedTrims":["calligraphy"]}
    ],
    "optionsBySeat": {
      "6": {
        "exclusive": [
          {"id":"parking","name":"파킹 어시스트","price":1350000},
          {"id":"bose","name":"BOSE 프리미엄 사운드","price":1190000},
          {"id":"convenience6","name":"6인승 컨비니언스 플러스","price":400000},
          {"id":"relax1_2","name":"1열 릴랙션 컴포트 + 2열 프리미엄 릴랙션 시트","price":1300000},
          {"id":"sunroof","name":"파노라마 선루프","price":1190000},
          {"id":"builtincam","name":"빌트인 캠 2 + 증강현실 내비게이션","price":590000},
          {"id":"sidestep","name":"H Genuine Accessories · 사이드 스텝","price":450000}
        ],
        "prestige": [
          {"id":"wheel21","name":"21인치 휠 & 타이어","price":1000000},
          {"id":"platinum","name":"플래티넘","price":1100000},
          {"id":"comfortplus","name":"컴포트 플러스","price":630000},
          {"id":"digital_side","name":"컴팩트 디지털 사이드 미러","price":1380000},
          {"id":"relax2","name":"2열 프리미엄 릴랙션 시트","price":1000000},
          {"id":"sunroof","name":"파노라마 선루프","price":1190000},
          {"id":"builtincam","name":"빌트인 캠 2 + 증강현실 내비게이션","price":590000},
          {"id":"sidestep","name":"H Genuine Accessories · 사이드 스텝","price":450000}
        ],
        "calligraphy": [
          {"id":"wheel19","name":"19인치 휠 & 타이어","price":-1000000,"excludes":["blackink"]},
          {"id":"digital_side","name":"컴팩트 디지털 사이드 미러","price":1380000},
          {"id":"bodycare2","name":"2열 다이내믹 바디케어 시트","price":800000},
          {"id":"blackink","name":"블랙잉크","price":400000,"excludes":["wheel19"]},
          {"id":"sunroof","name":"파노라마 선루프","price":1190000},
          {"id":"builtincam","name":"빌트인 캠 2 + 증강현실 내비게이션","price":590000},
          {"id":"sidestep","name":"H Genuine Accessories · 사이드 스텝","price":450000},
          {"id":"rear_entertainment","name":"H Genuine Accessories · 후석 스마트 엔터테인먼트 시스템","price":2770000}
        ]
      },
      "7": {
        "exclusive": [
          {"id":"parking","name":"파킹 어시스트","price":1350000},
          {"id":"bose","name":"BOSE 프리미엄 사운드","price":1190000},
          {"id":"convenience7","name":"7인승 컨비니언스 플러스","price":600000},
          {"id":"sunroof","name":"파노라마 선루프","price":1190000},
          {"id":"builtincam","name":"빌트인 캠 2 + 증강현실 내비게이션","price":590000},
          {"id":"sidestep","name":"H Genuine Accessories · 사이드 스텝","price":450000}
        ],
        "prestige": [
          {"id":"wheel21","name":"21인치 휠 & 타이어","price":1000000},
          {"id":"platinum","name":"플래티넘","price":1100000},
          {"id":"comfortplus","name":"컴포트 플러스","price":630000},
          {"id":"digital_side","name":"컴팩트 디지털 사이드 미러","price":1380000},
          {"id":"sunroof","name":"파노라마 선루프","price":1190000},
          {"id":"builtincam","name":"빌트인 캠 2 + 증강현실 내비게이션","price":590000},
          {"id":"sidestep","name":"H Genuine Accessories · 사이드 스텝","price":450000}
        ],
        "calligraphy": [
          {"id":"wheel19","name":"19인치 휠 & 타이어","price":-1000000,"excludes":["blackink"]},
          {"id":"digital_side","name":"컴팩트 디지털 사이드 미러","price":1380000},
          {"id":"blackink","name":"블랙잉크","price":400000,"excludes":["wheel19"]},
          {"id":"sunroof","name":"파노라마 선루프","price":1190000},
          {"id":"builtincam","name":"빌트인 캠 2 + 증강현실 내비게이션","price":590000},
          {"id":"sidestep","name":"H Genuine Accessories · 사이드 스텝","price":450000}
        ]
      }
    },
    "evEngineIds": ["ev110"],
    "evAcquisitionTaxReduction": 1400000
  },

  gv60: {
    "brand": "GENESIS",
    "name": "GV60",
    "displayName": "GV60 / 마그마",
    "year": "2026년 12월 제네시스 국내 가격표 기준",
    "type": "프리미엄 전기 SUV",
    "image": "gv60.png",
    "engineHelp": "스탠다드 2WD·AWD, 퍼포먼스 AWD, 마그마 AWD 중 선택합니다.",
    "trimHelp": "스탠다드는 세제혜택 후 예상 기본가이며 퍼포먼스 및 마그마는 친환경차 세제혜택을 차감하지 않습니다. 옵션에 따른 최종 세제혜택은 정식 견적을 확인하세요.",
    "tax": {"rate":0.07,"vatIncluded":true},
    "engines": [
      {"id":"std2wd","name":"Standard 2WD","price":0,"sub":"84kWh · 168kW · 세제혜택 후 64,900,000원"},
      {"id":"stdawd","name":"Standard AWD","price":0,"sub":"84kWh · 234kW · 세제혜택 후 68,520,000원"},
      {"id":"perfawd","name":"Performance AWD","price":0,"sub":"84kWh · 최대 360kW(부스트) · 세제혜택 미적용 76,680,000원"},
      {"id":"magma","name":"GV60 마그마 AWD","price":0,"sub":"84.0kWh · 448kW 듀얼 모터 · e-LSD"}
    ],
    "drivesByEngine": {
      "std2wd": [{"id":"2wd","name":"2WD","price":0,"sub":"후륜구동"}],
      "stdawd": [{"id":"awd","name":"AWD","price":0,"sub":"스탠다드 AWD"}],
      "perfawd": [{"id":"awd","name":"AWD","price":0,"sub":"퍼포먼스 AWD"}],
      "magma": [{"id":"awd","name":"AWD","price":0,"sub":"듀얼 모터 사륜구동 기본"}]
    },
    "seats": [{"id":"5","name":"5인승","price":0,"sub":"기본"}],
    "trimsByEngine": {
      "std2wd": [{"id":"standard","name":"Standard 2WD","price":64900000,"sub":"공식 세제혜택 후 판매가격"}],
      "stdawd": [{"id":"standard","name":"Standard AWD","price":68520000,"sub":"공식 BTO 세제혜택 후 기본 견적 · 10,000원 단위 반올림"}],
      "perfawd": [{"id":"performance","name":"Performance AWD","price":76680000,"sub":"공식 BTO 친환경차 세제혜택 미적용 · 개별소비세 5.0% 기준"}],
      "magma": [{"id":"magma","name":"GV60 마그마","price":97880000,"sub":"21인치 주조 휠 · 피렐리 썸머 타이어"}]
    },
    "colors": [
      {"id":"uyuni","name":"우유니 화이트","price":0,"color":"#f2f2f0"},
      {"id":"savile","name":"세빌 실버","price":0,"color":"#a5a7a8"},
      {"id":"makalu","name":"마칼루 그레이","price":0,"color":"#5d6163"},
      {"id":"vik","name":"비크 블랙","price":0,"color":"#111214"},
      {"id":"ceres","name":"세레스 블루","price":0,"color":"#38536a"},
      {"id":"tromso","name":"트롬소 그린","price":0,"color":"#40534c"},
      {"id":"ft7","name":"마테호른 화이트 매트","price":700000,"color":"#eeeae1","code":"FT7"},
      {"id":"mpe","name":"마칼루 그레이 매트","price":700000,"color":"#676766","code":"MPE"},
      {"id":"msa","name":"세레스 블루 매트","price":700000,"color":"#516471","code":"MSA"},
      {"id":"8mb","name":"마그마 오렌지","price":1000000,"color":"#f55425","code":"8MB","allowedEngines":["magma"]}
    ],
    "optionsByEngine": {
      "std2wd": {
        "standard": [
          {"id":"popular1","name":"파퓰러 패키지 Ⅰ","price":4700000,"includes":["hud","conv","drive1"],"excludes":["popular2"]},
          {"id":"popular2","name":"파퓰러 패키지 Ⅱ","price":6800000,"includes":["hud","conv","drive1","rear","cam"],"excludes":["popular1"]},
          {"id":"hud","name":"헤드업 디스플레이","price":1300000},
          {"id":"mirror","name":"디지털 사이드 미러","price":1500000,"requires":"drive1","note":"파퓰러 패키지 또는 드라이빙 어시스턴스 Ⅰ 필요"},
          {"id":"roof","name":"비전 루프","price":1000000},
          {"id":"conv","name":"컨비니언스 패키지","price":2000000},
          {"id":"tech","name":"하이테크 패키지","price":850000},
          {"id":"drive1","name":"드라이빙 어시스턴스 패키지 Ⅰ","price":1950000},
          {"id":"drive2","name":"드라이빙 어시스턴스 패키지 Ⅱ","price":2000000},
          {"id":"rear","name":"2열 컴포트 패키지","price":850000},
          {"id":"bang","name":"뱅앤올룹슨 사운드 패키지","price":1800000},
          {"id":"cam","name":"빌트인 캠 패키지","price":1500000},
          {"id":"film","name":"차량 보호 필름","price":410000},
          {"id":"mats","name":"프로텍션 매트 패키지","price":250000},
          {"id":"cap","name":"플로팅 휠 캡","price":90000}
        ]
      },
      "stdawd": {
        "standard": [
          {"id":"popular1","name":"파퓰러 패키지 Ⅰ","price":4700000,"includes":["hud","conv","drive1"],"excludes":["popular2"]},
          {"id":"popular2","name":"파퓰러 패키지 Ⅱ","price":6800000,"includes":["hud","conv","drive1","rear","cam"],"excludes":["popular1"]},
          {"id":"hud","name":"헤드업 디스플레이","price":1300000},
          {"id":"mirror","name":"디지털 사이드 미러","price":1500000,"requires":"drive1","note":"파퓰러 패키지 또는 드라이빙 어시스턴스 Ⅰ 필요"},
          {"id":"roof","name":"비전 루프","price":1000000},
          {"id":"conv","name":"컨비니언스 패키지","price":2000000},
          {"id":"tech","name":"하이테크 패키지","price":850000},
          {"id":"drive1","name":"드라이빙 어시스턴스 패키지 Ⅰ","price":1950000},
          {"id":"drive2","name":"드라이빙 어시스턴스 패키지 Ⅱ","price":2000000},
          {"id":"rear","name":"2열 컴포트 패키지","price":850000},
          {"id":"bang","name":"뱅앤올룹슨 사운드 패키지","price":1800000},
          {"id":"cam","name":"빌트인 캠 패키지","price":1500000},
          {"id":"film","name":"차량 보호 필름","price":410000},
          {"id":"mats","name":"프로텍션 매트 패키지","price":250000},
          {"id":"cap","name":"플로팅 휠 캡","price":90000}
        ]
      },
      "perfawd": {
        "performance": [
          {"id":"popular1","name":"파퓰러 패키지 Ⅰ","price":4700000,"includes":["hud","conv","drive1"],"excludes":["popular2"]},
          {"id":"popular2","name":"파퓰러 패키지 Ⅱ","price":6800000,"includes":["hud","conv","drive1","rear","cam"],"excludes":["popular1"]},
          {"id":"hud","name":"헤드업 디스플레이","price":1300000},
          {"id":"mirror","name":"디지털 사이드 미러","price":1500000,"requires":"drive1","note":"파퓰러 패키지 또는 드라이빙 어시스턴스 Ⅰ 필요"},
          {"id":"roof","name":"비전 루프","price":1000000},
          {"id":"conv","name":"컨비니언스 패키지","price":2000000},
          {"id":"tech","name":"하이테크 패키지","price":850000},
          {"id":"drive1","name":"드라이빙 어시스턴스 패키지 Ⅰ","price":1950000},
          {"id":"drive2","name":"드라이빙 어시스턴스 패키지 Ⅱ","price":2000000},
          {"id":"rear","name":"2열 컴포트 패키지","price":850000},
          {"id":"bang","name":"뱅앤올룹슨 사운드 패키지","price":1800000},
          {"id":"cam","name":"빌트인 캠 패키지","price":1500000},
          {"id":"film","name":"차량 보호 필름","price":410000},
          {"id":"mats","name":"프로텍션 매트 패키지","price":250000},
          {"id":"cap","name":"플로팅 휠 캡","price":90000}
        ]
      },
      "magma": {"magma":[{"id":"film","name":"차량 보호 필름","price":410000},{"id":"mats","name":"프로텍션 매트 패키지","price":250000}]}
    },
    "evEngineIds": ["std2wd","stdawd"],
    "evAcquisitionTaxReduction": 1400000,
    "priceSources": ["https://www.genesis.com/kr/ko/support/download-center/genesis-models.html"],
    "extraChoiceGroups": [
      {
        "id": "wheel",
        "title": "휠 & 타이어",
        "summaryLabel": "휠 & 타이어",
        "step": "5",
        "help": "",
        "position": "afterColor",
        "items": [
          {"id":"19","name":"19인치 다크 매트 그레이","price":0,"allowedEngines":["std2wd","stdawd"]},
          {"id":"20","name":"20인치 라이트 실버 · 프리뷰 포함","price":2300000,"allowedEngines":["stdawd"]},
          {"id":"21","name":"21인치 다크 메탈릭 글로시 그레이","price":0,"allowedEngines":["perfawd"]},
          {"id":"cast0","name":"21인치 매트 주조 휠 · 마그마 캘리퍼","price":0,"allowedEngines":["magma"]},
          {"id":"forge0","name":"21인치 경량 단조 휠 · 마그마 캘리퍼","price":3700000,"allowedEngines":["magma"]},
          {"id":"cast1","name":"21인치 매트 주조 휠 · 블랙 캘리퍼","price":0,"allowedEngines":["magma"]},
          {"id":"forge1","name":"21인치 경량 단조 휠 · 블랙 캘리퍼","price":3700000,"allowedEngines":["magma"]}
        ]
      },
      {
        "id": "interior",
        "title": "내장 디자인",
        "summaryLabel": "내장 디자인",
        "step": "6",
        "help": "",
        "position": "afterColor",
        "items": [
          {"id":"base","name":"스탠다드 디자인","price":0,"allowedEngines":["std2wd","stdawd","perfawd"]},
          {"id":"sig1","name":"시그니쳐 디자인 셀렉션 Ⅰ","price":1500000,"allowedEngines":["std2wd","stdawd","perfawd"]},
          {"id":"sig2","name":"시그니쳐 디자인 셀렉션 Ⅱ","price":2200000,"allowedEngines":["std2wd","stdawd","perfawd"]},
          {"id":"suede","name":"시그니쳐 디자인 셀렉션 Ⅱ · 스웨이드","price":2700000,"allowedEngines":["std2wd","stdawd","perfawd"]},
          {"id":"magma","name":"스웨이드 + 가죽 콤비 버킷 시트","price":0,"allowedEngines":["magma"]}
        ]
      }
    ]
  },

  electrified_gv70: {
    "brand": "GENESIS",
    "name": "Electrified GV70",
    "displayName": "Electrified GV70",
    "year": "2026년 12월 제네시스 국내 가격표 기준",
    "type": "프리미엄 전기 SUV",
    "image": "electrified-gv70.png",
    "engineHelp": "전기모터 + AWD가 기본입니다. 제네시스 공식 BTO의 세제혜택 후 예상 견적 금액을 기준으로 계산합니다.",
    "trimHelp": "Electrified GV70은 단일 기본 모델에 휠·패키지·선택품목을 조합하는 BTO 구조입니다. 국비·지자체 보조금은 자동 차감하지 않습니다.",
    "tax": {"rate":0.07,"vatIncluded":true},
    "engines": [{"id":"ev","name":"전기모터","price":0,"sub":"듀얼 모터"}],
    "drivesByEngine": {"ev":[{"id":"awd","name":"AWD","price":0,"sub":"기본"}]},
    "seats": [{"id":"5","name":"5인승","price":0,"sub":"기본"}],
    "trimsByEngine": {"ev":[{"id":"base19","name":"기본 모델 · 19인치","price":75800000,"sub":"공식 BTO 세제혜택 후 예상가격"},{"id":"base20","name":"기본 모델 · 20인치","price":76560000,"sub":"공식 BTO 세제혜택 후 예상가격"}]},
    "colors": [
      {"id":"uyuni","name":"우유니 화이트","price":0,"color":"#f2f2f0"},
      {"id":"savile","name":"세빌 실버","price":0,"color":"#a5a7a8"},
      {"id":"makalu","name":"마칼루 그레이","price":0,"color":"#5d6163"},
      {"id":"vik","name":"비크 블랙","price":0,"color":"#111214"},
      {"id":"ceres","name":"세레스 블루","price":0,"color":"#38536a"},
      {"id":"tromso","name":"트롬소 그린","price":0,"color":"#40534c"},
      {"id":"ft7","name":"마테호른 화이트 매트","price":700000,"color":"#eeeae1","code":"FT7"},
      {"id":"mpe","name":"마칼루 그레이 매트","price":700000,"color":"#676766","code":"MPE"},
      {"id":"msa","name":"세레스 블루 매트","price":700000,"color":"#516471","code":"MSA"}
    ],
    "optionsByEngine": {
      "ev": {
        "base19": [
          {"id":"popular2","name":"파퓰러 패키지 II","price":6600000},
          {"id":"prestige","name":"프레스티지 패키지","price":11600000},
          {"id":"hud","name":"헤드업 디스플레이","price":1300000},
          {"id":"sunroof","name":"파노라마 선루프","price":1400000},
          {"id":"convenience","name":"컨비니언스 패키지","price":2200000},
          {"id":"drive1","name":"드라이빙 어시스턴스 패키지 I","price":1950000},
          {"id":"drive2","name":"드라이빙 어시스턴스 패키지 II","price":2000000},
          {"id":"rearcomfort","name":"2열 컴포트 패키지","price":1000000},
          {"id":"bang","name":"뱅앤올룹슨 사운드 패키지","price":1700000},
          {"id":"builtincam","name":"빌트인 캠 패키지","price":850000}
        ],
        "base20": [
          {"id":"popular2","name":"파퓰러 패키지 II","price":6600000},
          {"id":"prestige","name":"프레스티지 패키지","price":11600000},
          {"id":"hud","name":"헤드업 디스플레이","price":1300000},
          {"id":"sunroof","name":"파노라마 선루프","price":1400000},
          {"id":"convenience","name":"컨비니언스 패키지","price":2200000},
          {"id":"drive1","name":"드라이빙 어시스턴스 패키지 I","price":1950000},
          {"id":"drive2","name":"드라이빙 어시스턴스 패키지 II","price":2000000},
          {"id":"rearcomfort","name":"2열 컴포트 패키지","price":1000000},
          {"id":"bang","name":"뱅앤올룹슨 사운드 패키지","price":1700000},
          {"id":"builtincam","name":"빌트인 캠 패키지","price":850000}
        ]
      }
    },
    "evEngineIds": ["ev"],
    "evAcquisitionTaxReduction": 1400000,
    "priceSources": ["https://www.genesis.com/kr/ko/support/download-center/genesis-models.html"]
  },

  electrified_g80: {
    "brand": "GENESIS",
    "name": "Electrified G80",
    "displayName": "Electrified G80",
    "year": "2026년 12월 제네시스 국내 가격표 기준",
    "type": "프리미엄 전기 세단",
    "image": "electrified-g80.png",
    "engineHelp": "전기모터와 AWD가 기본입니다. 19인치 디쉬 타입 휠이 기본 적용됩니다.",
    "trimHelp": "제네시스 공식 BTO의 세제혜택 후 기본 판매가격을 기준으로 계산합니다. 국비·지자체 보조금은 자동 차감하지 않습니다.",
    "tax": {"rate":0.07,"vatIncluded":true},
    "engines": [{"id":"ev","name":"전기모터","price":0,"sub":"듀얼 모터"}],
    "drivesByEngine": {"ev":[{"id":"awd","name":"AWD","price":0,"sub":"기본 · DAS 적용"}]},
    "seats": [{"id":"5","name":"5인승","price":0,"sub":"기본"}],
    "trimsByEngine": {"ev":[{"id":"base","name":"기본 모델 · 19인치","price":84790000,"sub":"세제혜택 후 · 세제혜택 전 89,080,000원"}]},
    "colors": [
      {"id":"uyuni","name":"우유니 화이트","price":0,"color":"#f2f1ed"},
      {"id":"vik","name":"비크 블랙","price":0,"color":"#111214"},
      {"id":"makalu_gray","name":"마칼루 그레이","price":0,"color":"#62676b"},
      {"id":"tasman_blue","name":"태즈먼 블루","price":0,"color":"#41586c"},
      {"id":"sss","name":"세빌 실버","price":0,"color":"#bcbdbc","code":"SSS"},
      {"id":"nrb","name":"카프리 블루","price":0,"color":"#1b273e","code":"NRB"},
      {"id":"neb","name":"마티라 블루","price":700000,"color":"#498296","code":"NEB"},
      {"id":"mpe","name":"마칼루 그레이 매트","price":700000,"color":"#676766","code":"MPE"}
    ],
    "optionsByEngine": {
      "ev": {
        "base": [
          {"id":"signature","name":"시그니쳐 디자인 셀렉션","price":3000000},
          {"id":"popular","name":"파퓰러 패키지","price":5400000,"note":"HUD + 드라이빙 어시스턴스 I/II + 빌트인 캠 패키지"},
          {"id":"rear_steer","name":"후륜 조향 시스템","price":1500000},
          {"id":"convenience","name":"컨비니언스 패키지","price":1600000},
          {"id":"convenience_rear","name":"컨비니언스 패키지 + 2열 컴포트 패키지","price":6100000,"excludes":["convenience"]},
          {"id":"builtincam","name":"빌트인 캠 패키지","price":850000,"note":"빌트인 캠 2 + 증강현실 내비게이션"}
        ]
      }
    },
    "evEngineIds": ["ev"],
    "evAcquisitionTaxReduction": 1400000,
    "priceSources": ["https://www.genesis.com/kr/ko/support/download-center/genesis-models.html"]
  },

  g70: {
    "brand": "GENESIS",
    "name": "G70",
    "displayName": "G70",
    "year": "2026년 12월 1일 제네시스 국내 가격표 기준",
    "type": "럭셔리 스포츠 세단",
    "image": "g70.png",
    "engineHelp": "2.5 터보는 기본형과 스포츠 패키지, 3.3 터보는 기본형과 그래파이트 에디션을 선택할 수 있습니다.",
    "trimHelp": "선택한 엔진의 2WD 가격입니다. 3.3 터보는 19인치 휠과 전자제어 서스펜션이 기본입니다. AWD 추가금은 247만 원입니다.",
    "tax": {"rate":0.07,"vatIncluded":true},
    "engines": [{"id":"gas25","name":"가솔린 2.5 터보","price":0,"sub":"2,497cc · 304PS"},{"id":"gas33","name":"가솔린 3.3 터보","price":0,"sub":"3,342cc · 370PS · 엔진 가격은 트림에 포함"}],
    "drivesByEngine": {
      "gas25": [{"id":"2wd","name":"2WD (후륜)","price":0,"sub":"기본"},{"id":"awd","name":"AWD","price":2470000,"sub":"+2,470,000원"}],
      "gas33": [{"id":"2wd","name":"2WD (후륜)","price":0,"sub":"기본"},{"id":"awd","name":"AWD","price":2470000,"sub":"+2,470,000원"}]
    },
    "seats": [{"id":"5","name":"5인승","price":0,"sub":"기본"}],
    "trimsByEngine": {
      "gas25": [{"id":"base","name":"기본 모델","price":45500000,"sub":"18인치 휠 기본"},{"id":"sport","name":"스포츠 패키지","price":48860000,"sub":"19인치 전용 휠 · 전자제어 서스펜션 · 스포츠 천연가죽"}],
      "gas33": [{"id":"base","name":"기본 모델","price":50450000,"sub":"19인치 휠 · 전자제어 서스펜션"},{"id":"graphite","name":"그래파이트 에디션","price":58750000,"sub":"19인치 다크 스퍼터링 휠 · 썸머 타이어 · 전용 나파가죽"}]
    },
    "colors": [
      {"id":"uyuni_white","name":"우유니 화이트","price":0,"color":"#f1f1ed","code":"UYH"},
      {"id":"sss","name":"세빌 실버","price":0,"color":"#bfbfbc","code":"SSS"},
      {"id":"ncm","name":"마칼루 그레이","price":0,"color":"#595959","code":"NCM"},
      {"id":"vik_black","name":"비크 블랙","price":0,"color":"#111214","code":"PH3"},
      {"id":"ura","name":"태즈먼 블루","price":0,"color":"#243847","code":"URA"},
      {"id":"nrb","name":"카프리 블루","price":0,"color":"#273664","code":"NRB"},
      {"id":"asa","name":"세레스 블루","price":0,"color":"#55657c","code":"ASA","allowedTrims":["graphite"]},
      {"id":"mpe","name":"마칼루 그레이 매트","price":690000,"color":"#5a5a5c","code":"MPE"},
      {"id":"smt","name":"본드 실버 매트","price":690000,"color":"#9a9a98","code":"SMT"}
    ],
    "optionsByEngine": {
      "gas25": {
        "base": [
          {"id":"popular","name":"파퓰러 패키지","price":4100000,"includes":["convenience","hightech","drive"]},
          {"id":"sunroof","name":"와이드 선루프","price":790000},
          {"id":"ecs","name":"전자제어 서스펜션","price":990000},
          {"id":"convenience","name":"컨비니언스 패키지","price":1290000,"excludes":["popular"]},
          {"id":"hightech","name":"하이테크 패키지","price":1580000,"excludes":["popular"]},
          {"id":"lexicon","name":"렉시콘 사운드 패키지","price":1190000},
          {"id":"drive","name":"드라이빙 어시스턴스 패키지","price":1680000,"excludes":["popular"]},
          {"id":"wheel19","name":"19인치 다이아몬드 컷팅 휠 & 미쉐린 타이어","price":690000},
          {"id":"leather","name":"천연 가죽 패키지","price":1190000,"excludes":["interior"]},
          {"id":"interior","name":"시그니쳐 디자인 셀렉션","price":2370000,"excludes":["leather"]},
          {"id":"film","name":"차량 보호 필름","price":400000},
          {"id":"cap","name":"플로팅 휠 캡","price":90000},
          {"id":"alcantara","name":"알칸타라 인테리어 패키지","price":430000}
        ],
        "sport": [
          {"id":"popular","name":"파퓰러 패키지","price":4100000,"includes":["convenience","hightech","drive"]},
          {"id":"sunroof","name":"와이드 선루프","price":790000},
          {"id":"convenience","name":"컨비니언스 패키지","price":1290000,"excludes":["popular"]},
          {"id":"hightech","name":"하이테크 패키지","price":1580000,"excludes":["popular"]},
          {"id":"lexicon","name":"렉시콘 사운드 패키지","price":1190000},
          {"id":"drive","name":"드라이빙 어시스턴스 패키지","price":1680000,"excludes":["popular"]},
          {"id":"summer","name":"19인치 미쉐린 썸머 타이어 변경","price":0},
          {"id":"interior","name":"스포츠 디자인 셀렉션","price":1480000},
          {"id":"film","name":"차량 보호 필름","price":400000},
          {"id":"cap","name":"플로팅 휠 캡","price":90000},
          {"id":"alcantara","name":"알칸타라 인테리어 패키지","price":430000}
        ]
      },
      "gas33": {
        "base": [
          {"id":"popular","name":"파퓰러 패키지","price":4100000,"includes":["convenience","hightech","drive"]},
          {"id":"sunroof","name":"와이드 선루프","price":790000},
          {"id":"convenience","name":"컨비니언스 패키지","price":1290000,"excludes":["popular"]},
          {"id":"hightech","name":"하이테크 패키지","price":1580000,"excludes":["popular"]},
          {"id":"lexicon","name":"렉시콘 사운드 패키지","price":1190000},
          {"id":"drive","name":"드라이빙 어시스턴스 패키지","price":1680000,"excludes":["popular"]},
          {"id":"leather","name":"천연 가죽 패키지","price":1190000,"excludes":["interior"]},
          {"id":"interior","name":"시그니쳐 디자인 셀렉션","price":2370000,"excludes":["leather"]},
          {"id":"film","name":"차량 보호 필름","price":400000},
          {"id":"cap","name":"플로팅 휠 캡","price":90000},
          {"id":"alcantara","name":"알칸타라 인테리어 패키지","price":430000}
        ],
        "graphite": [{"id":"sunroof","name":"와이드 선루프","price":790000}]
      }
    },
    "priceSources": ["https://www.genesis.com/kr/ko/support/download-center/genesis-models.html"]
  },

  g90: {
    "brand": "GENESIS",
    "name": "G90",
    "displayName": "G90",
    "year": "2026년 12월 제네시스 국내 가격표 기준",
    "type": "플래그십 럭셔리 세단",
    "image": "g90.png",
    "engineHelp": "가솔린 3.5 터보 또는 가솔린 3.5 터보 48V 일렉트릭 슈퍼차저를 선택합니다.",
    "trimHelp": "제네시스 공식 BTO의 기본가격 97,480,000원을 기준으로 엔진·구동·휠·시트·패키지를 더하는 구조입니다. Long Wheel Base는 별도 모델이라 이번 G90 일반형에는 포함하지 않았습니다.",
    "tax": {"rate":0.07,"vatIncluded":true},
    "engines": [
      {"id":"gas35","name":"가솔린 3.5 터보","price":0,"sub":"3,470cc · 380PS"},
      {"id":"gas35esc","name":"가솔린 3.5 터보 48V 일렉트릭 슈퍼차저","price":6000000,"sub":"3,470cc · 415PS · +6,000,000원"}
    ],
    "drivesByEngine": {
      "gas35": [{"id":"2wd","name":"2WD","price":0,"sub":"후륜구동 · 기본"},{"id":"awd","name":"AWD","price":3500000,"sub":"+3,500,000원"}],
      "gas35esc": [{"id":"2wd","name":"2WD","price":0,"sub":"후륜구동 · 기본"},{"id":"awd","name":"AWD","price":3500000,"sub":"+3,500,000원"}]
    },
    "seats": [{"id":"5","name":"스탠다드 시트 (5인승)","price":0,"sub":"기본"},{"id":"4","name":"퍼스트 클래스 VIP 시트 (4인승)","price":3400000,"sub":"+3,400,000원"}],
    "trimsByEngine": {"gas35":[{"id":"base","name":"기본 모델","price":97480000,"sub":"개별소비세 5.0% 기준"}],"gas35esc":[{"id":"base","name":"기본 모델","price":97480000,"sub":"엔진 추가금은 엔진 선택에서 반영"}]},
    "colors": [
      {"id":"uyuni","name":"우유니 화이트","price":0,"color":"#f1f1ed"},
      {"id":"vik","name":"비크 블랙","price":0,"color":"#111214"},
      {"id":"maui","name":"마우이 블랙","price":0,"color":"#151516"},
      {"id":"sss","name":"세빌 실버","price":0,"color":"#bcbdbc","code":"SSS"},
      {"id":"ncm","name":"마칼루 그레이","price":0,"color":"#595959","code":"NCM"},
      {"id":"nrb","name":"카프리 블루","price":0,"color":"#1b273e","code":"NRB"},
      {"id":"ura","name":"태즈먼 블루","price":0,"color":"#243847","code":"URA"},
      {"id":"mpe","name":"마칼루 그레이 매트","price":800000,"color":"#5a5a5c","code":"MPE"}
    ],
    "optionsByEngine": {
      "gas35": {
        "base": [
          {"id":"wheel21","name":"21인치 다이아몬드 컷팅 휠","price":1200000},
          {"id":"signature","name":"시그니쳐 디자인 셀렉션","price":5500000},
          {"id":"popular","name":"파퓰러 컬렉션","price":5600000,"note":"앞좌석 컴포트 + 뒷좌석 컴포트 I"},
          {"id":"popular_rear2","name":"파퓰러 컬렉션 + 뒷좌석 컴포트 패키지 II","price":8000000,"excludes":["popular"]},
          {"id":"premium","name":"프리미엄 컬렉션","price":17100000,"excludes":["popular","popular_rear2"]},
          {"id":"prestige","name":"프레스티지 컬렉션","price":23000000,"excludes":["popular","popular_rear2","premium"]},
          {"id":"rearcomfort1","name":"뒷좌석 컴포트 패키지 I","price":3500000},
          {"id":"airsuspension","name":"멀티 챔버 에어 서스펜션","price":3500000},
          {"id":"builtincam","name":"빌트인 캠 패키지","price":800000}
        ]
      },
      "gas35esc": {
        "base": [
          {"id":"wheel21","name":"21인치 다이아몬드 컷팅 휠","price":1200000},
          {"id":"signature","name":"시그니쳐 디자인 셀렉션","price":5500000},
          {"id":"popular","name":"파퓰러 컬렉션","price":5600000,"note":"앞좌석 컴포트 + 뒷좌석 컴포트 I"},
          {"id":"popular_rear2","name":"파퓰러 컬렉션 + 뒷좌석 컴포트 패키지 II","price":8000000,"excludes":["popular"]},
          {"id":"premium","name":"프리미엄 컬렉션","price":17100000,"excludes":["popular","popular_rear2"]},
          {"id":"prestige","name":"프레스티지 컬렉션","price":23000000,"excludes":["popular","popular_rear2","premium"]},
          {"id":"rearcomfort1","name":"뒷좌석 컴포트 패키지 I","price":3500000},
          {"id":"airsuspension","name":"멀티 챔버 에어 서스펜션","price":3500000},
          {"id":"builtincam","name":"빌트인 캠 패키지","price":800000}
        ]
      }
    },
    "priceSources": ["https://www.genesis.com/kr/ko/support/download-center/genesis-models.html"]
  },

  gv70: {
    "brand": "GENESIS",
    "name": "GV70",
    "displayName": "GV70",
    "year": "2026년 12월 제네시스 국내 가격표 기준",
    "type": "럭셔리 중형 SUV",
    "image": "gv70.png",
    "engineHelp": "가솔린 2.5 터보와 가솔린 3.5 터보를 선택할 수 있습니다.",
    "trimHelp": "기본 모델, 스포츠, 그래파이트 중 선택합니다. 그래파이트는 필수 휠과 내장 가격을 포함합니다. 3.5 터보 엔진 추가금 550만 원은 별도로 합산합니다.",
    "tax": {"rate":0.07,"vatIncluded":true},
    "engines": [
      {"id":"gas25","name":"가솔린 2.5 터보","price":0,"sub":"2,497cc · 304PS · 43.0kgf·m"},
      {"id":"gas35","name":"가솔린 3.5 터보","price":5500000,"sub":"3,470cc · 380PS · 54.0kgf·m · +5,500,000원"}
    ],
    "drivesByEngine": {
      "gas25": [{"id":"2wd","name":"2WD (후륜)","price":0,"sub":"기본"},{"id":"awd","name":"AWD","price":3000000,"sub":"터레인 모드 포함 · +3,000,000원"}],
      "gas35": [{"id":"2wd","name":"2WD (후륜)","price":0,"sub":"기본"},{"id":"awd","name":"AWD","price":3000000,"sub":"터레인 모드 포함 · +3,000,000원"}]
    },
    "seats": [{"id":"5","name":"5인승","price":0,"sub":"기본"}],
    "trimsByEngine": {
      "gas25": [
        {"id":"base","name":"기본 모델","price":54730000,"sub":"2.5T · 2WD · 19인치 기본 구성"},
        {"id":"sport","name":"스포츠 패키지","price":57530000,"sub":"19인치 기본"},
        {"id":"graphite","name":"그래파이트 패키지","price":63780000,"sub":"패키지 310 + 21인치 365 + 전용 내장 230만 원 포함"}
      ],
      "gas35": [
        {"id":"base","name":"기본 모델","price":54730000,"sub":"3.5T 추가금은 엔진 선택에서 반영"},
        {"id":"sport","name":"스포츠 패키지","price":58080000,"sub":"21인치·프리뷰·e-LSD 기본"},
        {"id":"graphite","name":"그래파이트 패키지","price":60680000,"sub":"패키지 365 + 전용 내장 230만 원 포함. 21인치 기본"}
      ]
    },
    "colors": [
      {"id":"uyuni_white","name":"우유니 화이트","price":0,"color":"#f2f1ed"},
      {"id":"savile_silver","name":"세빌 실버","price":0,"color":"#a4a6a6","excludedTrims":["graphite"]},
      {"id":"makalu_gray","name":"마칼루 그레이","price":0,"color":"#606467"},
      {"id":"vik_black","name":"비크 블랙","price":0,"color":"#111214","excludedTrims":["graphite"]},
      {"id":"tromso_green","name":"트롬소 그린","price":0,"color":"#3d514b","excludedTrims":["graphite"]},
      {"id":"ceres_blue","name":"세레스 블루","price":0,"color":"#355269","excludedTrims":["graphite"]},
      {"id":"bering_blue","name":"베링 블루","price":0,"color":"#486476"},
      {"id":"ft7","name":"마테호른 화이트 매트","price":700000,"color":"#eeeae1","code":"FT7","allowedTrims":["base","sport"]},
      {"id":"mpe","name":"마칼루 그레이 매트","price":700000,"color":"#676766","code":"MPE","allowedTrims":["base","sport"]},
      {"id":"msa","name":"세레스 블루 매트","price":700000,"color":"#516471","code":"MSA","allowedTrims":["graphite"]}
    ],
    "extraChoiceGroups": [
      {
        "id": "wheel",
        "title": "휠 & 타이어",
        "summaryLabel": "휠 & 타이어",
        "step": "5",
        "help": "",
        "position": "afterColor",
        "items": [
          {"id":"19","name":"19인치 다크 하이퍼 실버","price":0,"allowedEngines":["gas25"],"allowedTrims":["base"]},
          {"id":"19g","name":"19인치 다크 메탈릭 글로시 그레이","price":300000,"allowedEngines":["gas25"],"allowedTrims":["base"]},
          {"id":"19g","name":"19인치 다크 메탈릭 글로시 그레이","price":0,"allowedEngines":["gas35"],"allowedTrims":["base"]},
          {"id":"21","name":"21인치 다크 스퍼터링 · 프리뷰 포함","price":2300000,"allowedEngines":["gas25"],"allowedTrims":["base"]},
          {"id":"21","name":"21인치 다크 스퍼터링","price":1200000,"allowedEngines":["gas35"],"allowedTrims":["base"]},
          {"id":"sport19","name":"19인치 스포츠","price":0,"allowedEngines":["gas25"],"allowedTrims":["sport"]},
          {"id":"sport19e","name":"19인치 스포츠 · e-LSD","price":350000,"allowedEngines":["gas25"],"allowedTrims":["sport"]},
          {"id":"sport21","name":"21인치 스포츠 · 프리뷰 및 e-LSD 포함","price":3650000,"allowedEngines":["gas25"],"allowedTrims":["sport"]},
          {"id":"sport21","name":"21인치 그래파이트 · 필수 포함","price":0,"allowedEngines":["gas25"],"allowedTrims":["graphite"]},
          {"id":"sport21","name":"21인치 전용 휠 · 레드 캘리퍼","price":0,"allowedEngines":["gas35"],"allowedTrims":["sport","graphite"]},
          {"id":"summer","name":"21인치 전용 휠 · 썸머 타이어","price":0,"allowedEngines":["gas35"],"allowedTrims":["sport","graphite"]}
        ]
      },
      {
        "id": "interior",
        "title": "내장 디자인",
        "summaryLabel": "내장 디자인",
        "step": "6",
        "help": "",
        "position": "afterColor",
        "items": [
          {"id":"standard","name":"스탠다드 디자인","price":0,"allowedTrims":["base"]},
          {"id":"signature1","name":"시그니쳐 디자인 셀렉션 Ⅰ","price":1700000,"allowedTrims":["base"]},
          {"id":"signature2","name":"시그니쳐 디자인 셀렉션 Ⅱ","price":3000000,"allowedTrims":["base"]},
          {"id":"sport","name":"스포츠 스탠다드 디자인","price":0,"allowedTrims":["sport"]},
          {"id":"sport1","name":"스포츠 디자인 셀렉션 Ⅰ","price":2300000,"allowedTrims":["sport"]},
          {"id":"sport2","name":"스포츠 디자인 셀렉션 Ⅱ","price":2300000,"allowedTrims":["sport"]},
          {"id":"graphite","name":"그래파이트 디자인 셀렉션 · 필수 포함","price":0,"allowedTrims":["graphite"]}
        ]
      }
    ],
    "options": {
      "base": [
        {"id":"popular1","name":"파퓰러 패키지 I","price":2950000,"includes":["hud","drive1"],"note":"HUD + 드라이빙 어시스턴스 패키지 I","excludes":["popular2","prestige"]},
        {
          "id": "popular2",
          "name": "파퓰러 패키지 II",
          "price": 6600000,
          "includes": ["hud","drive1","rearcomfort","drive2","builtincam"],
          "note": "HUD + 드라이빙 I + 2열 컴포트 + 드라이빙 II + 빌트인 캠",
          "excludes": ["popular1","prestige"]
        },
        {
          "id": "prestige",
          "name": "프레스티지 패키지",
          "price": 11900000,
          "includes": ["hud","sunroof","drive1","rearcomfort","drive2","convenience","bang","builtincam"],
          "note": "공식 패키지 구성",
          "excludes": ["popular1","popular2"]
        },
        {"id":"hud","name":"헤드업 디스플레이","price":1300000},
        {"id":"drive1","name":"드라이빙 어시스턴스 패키지 I","price":1950000},
        {"id":"rearcomfort","name":"2열 컴포트 패키지","price":1100000},
        {"id":"drive2","name":"드라이빙 어시스턴스 패키지 II","price":2000000},
        {"id":"builtincam","name":"빌트인 캠 패키지","price":850000},
        {"id":"preview","name":"프리뷰 전자제어 서스펜션","price":1100000,"allowedEngines":["gas25"],"allowedExtra":{"wheel":["19","19g","sport19","sport19e"]}},
        {"id":"sunroof","name":"파노라마 선루프","price":1400000},
        {"id":"convenience","name":"컨비니언스 패키지","price":2500000},
        {"id":"bang","name":"뱅앤올룹슨 사운드 패키지","price":1700000},
        {"id":"forged","name":"21인치 단조 휠","price":2800000,"allowedExtra":{"wheel":["sport21","summer"]},"note":"스포츠·그래파이트 전용 21인치 휠 선택 시"},
        {"id":"film","name":"차량 보호 필름","price":450000},
        {"id":"mats","name":"프로텍션 매트 패키지","price":250000}
      ],
      "sport": [
        {"id":"popular1","name":"파퓰러 패키지 I","price":2950000,"includes":["hud","drive1"],"note":"HUD + 드라이빙 어시스턴스 패키지 I","excludes":["popular2","prestige"]},
        {
          "id": "popular2",
          "name": "파퓰러 패키지 II",
          "price": 6600000,
          "includes": ["hud","drive1","rearcomfort","drive2","builtincam"],
          "note": "HUD + 드라이빙 I + 2열 컴포트 + 드라이빙 II + 빌트인 캠",
          "excludes": ["popular1","prestige"]
        },
        {
          "id": "prestige",
          "name": "프레스티지 패키지",
          "price": 11900000,
          "includes": ["hud","sunroof","drive1","rearcomfort","drive2","convenience","bang","builtincam"],
          "note": "공식 패키지 구성",
          "excludes": ["popular1","popular2"]
        },
        {"id":"hud","name":"헤드업 디스플레이","price":1300000},
        {"id":"drive1","name":"드라이빙 어시스턴스 패키지 I","price":1950000},
        {"id":"rearcomfort","name":"2열 컴포트 패키지","price":1100000},
        {"id":"drive2","name":"드라이빙 어시스턴스 패키지 II","price":2000000},
        {"id":"builtincam","name":"빌트인 캠 패키지","price":850000},
        {"id":"preview","name":"프리뷰 전자제어 서스펜션","price":1100000,"allowedEngines":["gas25"],"allowedExtra":{"wheel":["19","19g","sport19","sport19e"]}},
        {"id":"sunroof","name":"파노라마 선루프","price":1400000},
        {"id":"convenience","name":"컨비니언스 패키지","price":2500000},
        {"id":"bang","name":"뱅앤올룹슨 사운드 패키지","price":1700000},
        {"id":"forged","name":"21인치 단조 휠","price":2800000,"allowedExtra":{"wheel":["sport21","summer"]},"note":"스포츠·그래파이트 전용 21인치 휠 선택 시"},
        {"id":"film","name":"차량 보호 필름","price":450000},
        {"id":"mats","name":"프로텍션 매트 패키지","price":250000}
      ],
      "graphite": [
        {"id":"popular1","name":"파퓰러 패키지 I","price":2950000,"includes":["hud","drive1"],"note":"HUD + 드라이빙 어시스턴스 패키지 I","excludes":["popular2","prestige"]},
        {
          "id": "popular2",
          "name": "파퓰러 패키지 II",
          "price": 6600000,
          "includes": ["hud","drive1","rearcomfort","drive2","builtincam"],
          "note": "HUD + 드라이빙 I + 2열 컴포트 + 드라이빙 II + 빌트인 캠",
          "excludes": ["popular1","prestige"]
        },
        {
          "id": "prestige",
          "name": "프레스티지 패키지",
          "price": 11900000,
          "includes": ["hud","sunroof","drive1","rearcomfort","drive2","convenience","bang","builtincam"],
          "note": "공식 패키지 구성",
          "excludes": ["popular1","popular2"]
        },
        {"id":"hud","name":"헤드업 디스플레이","price":1300000},
        {"id":"drive1","name":"드라이빙 어시스턴스 패키지 I","price":1950000},
        {"id":"rearcomfort","name":"2열 컴포트 패키지","price":1100000},
        {"id":"drive2","name":"드라이빙 어시스턴스 패키지 II","price":2000000},
        {"id":"builtincam","name":"빌트인 캠 패키지","price":850000},
        {"id":"preview","name":"프리뷰 전자제어 서스펜션","price":1100000,"allowedEngines":["gas25"],"allowedExtra":{"wheel":["19","19g","sport19","sport19e"]}},
        {"id":"sunroof","name":"파노라마 선루프","price":1400000},
        {"id":"convenience","name":"컨비니언스 패키지","price":2500000},
        {"id":"bang","name":"뱅앤올룹슨 사운드 패키지","price":1700000},
        {"id":"forged","name":"21인치 단조 휠","price":2800000,"allowedExtra":{"wheel":["sport21","summer"]},"note":"스포츠·그래파이트 전용 21인치 휠 선택 시"},
        {"id":"film","name":"차량 보호 필름","price":450000},
        {"id":"mats","name":"프로텍션 매트 패키지","price":250000}
      ]
    },
    "priceSources": ["https://www.genesis.com/kr/ko/support/download-center/genesis-models.html"]
  },

  gv80: {
    "brand": "GENESIS",
    "name": "2027 GV80 / GV80 Hybrid",
    "displayName": "GV80 / GV80 Hybrid",
    "year": "2027년형 · 2026년 10월 6일 제네시스 공식 BTO 확인",
    "type": "럭셔리 대형 SUV",
    "image": "gv80.png",
    "engineHelp": "2027 GV80 가솔린 2.5 터보, 가솔린 3.5 터보, 2.5 터보 하이브리드를 선택합니다. 3.5 터보는 AWD와 20인치 휠이 기본 포함됩니다.",
    "trimHelp": "제네시스 공식 BTO 개별소비세 5.0% 기준입니다. 가솔린 기본가격 69,850,000원, 하이브리드 기본가격 76,800,000원에 구동·인승·내장·선택품목을 더합니다. 하이브리드 친환경차 세제혜택은 확인되지 않아 임의 차감하지 않습니다.",
    "tax": {"rate":0.07,"vatIncluded":true},
    "engines": [
      {"id":"gas25","name":"가솔린 2.5 터보","price":0,"sub":"2,497cc · 304PS · 8단 자동변속기"},
      {"id":"gas35","name":"가솔린 3.5 터보","price":9200000,"sub":"AWD · 20인치 휠 포함 · +9,200,000원"},
      {"id":"hybrid25","name":"2.5 터보 하이브리드","price":0,"sub":"시스템 합산 352PS · 7단 자동변속기 · 개별소비세 5.0% 기준"}
    ],
    "drivesByEngine": {
      "gas25": [{"id":"2wd","name":"2WD (후륜)","price":0,"sub":"기본"},{"id":"awd","name":"AWD","price":3700000,"sub":"+3,700,000원"}],
      "gas35": [{"id":"awd","name":"AWD","price":0,"sub":"3.5 터보 구성에 기본 포함"}],
      "hybrid25": [{"id":"2wd","name":"2WD (후륜)","price":0,"sub":"기본"},{"id":"awd","name":"AWD","price":3700000,"sub":"+3,700,000원"}]
    },
    "seats": [{"id":"5","name":"5인승","price":0,"sub":"기본"},{"id":"6","name":"6인승","price":2500000,"sub":"+2,500,000원"},{"id":"7","name":"7인승","price":1000000,"sub":"+1,000,000원"}],
    "trimsByEngine": {
      "gas25": [{"id":"base","name":"기본 모델","price":69850000,"sub":"2.5T · 2WD · 5인승 · 19인치 휠"}],
      "gas35": [{"id":"base","name":"기본 모델","price":69850000,"sub":"3.5T/AWD/20인치 휠 추가금은 엔진 선택에서 반영"}],
      "hybrid25": [{"id":"base","name":"기본 모델","price":76800000,"sub":"하이브리드 · 2WD · 5인승 · 19인치 휠 · 세제혜택 임의 차감 없음"}]
    },
    "colors": [
      {"id":"uyuni_white","name":"우유니 화이트","price":0,"color":"#f2f1ed"},
      {"id":"savile_silver","name":"세빌 실버","price":0,"color":"#a4a6a6"},
      {"id":"makalu_gray","name":"마칼루 그레이","price":0,"color":"#606467"},
      {"id":"vik_black","name":"비크 블랙","price":0,"color":"#111214"},
      {"id":"ceres_blue","name":"세레스 블루","price":0,"color":"#355269"},
      {"id":"tromso_green","name":"트롬소 그린","price":0,"color":"#4e5b4a"},
      {"id":"bering_blue","name":"베링 블루","price":0,"color":"#486476"},
      {"id":"cardiff_green","name":"카디프 그린","price":0,"color":"#25443a"},
      {"id":"seychelles_beige","name":"세이셸 베이지","price":0,"color":"#b7aa93"},
      {"id":"matterhorn_white_matte","name":"마테호른 화이트 매트","price":1000000,"color":"#f1efea"},
      {"id":"makalu_gray_matte","name":"마칼루 그레이 매트","price":1000000,"color":"#666969"},
      {"id":"ceres_blue_matte","name":"세레스 블루 매트","price":1000000,"color":"#3c5267"},
      {"id":"brunswick_green_matte","name":"브런즈윅 그린 매트","price":1000000,"color":"#354b43"}
    ],
    "extraChoiceGroups": [
      {
        "id": "interior",
        "step": "5",
        "position": "afterColor",
        "title": "내장 디자인을 선택해주세요",
        "help": "2027 GV80 가솔린/하이브리드 공통 공식 BTO 내장 가격입니다. 시그니처 디자인 셀렉션Ⅱ의 세부 가니쉬는 추가금 없이 계약 시 선택합니다.",
        "summaryLabel": "내장 디자인",
        "items": [
          {"id":"interior_b","name":"스탠다드 디자인 · 옵시디언 블랙 모노톤","price":0},
          {"id":"interior_c","name":"스탠다드 디자인 · 울트라마린 블루/트래버틴 베이지 투톤","price":0},
          {"id":"interior_d","name":"천연 가죽 패키지 · 옵시디언 블랙 모노톤","price":1350000},
          {"id":"interior_e","name":"천연 가죽 패키지 · 울트라마린 블루/트래버틴 베이지 투톤","price":1350000},
          {"id":"interior_f","name":"시그니처 디자인 셀렉션 I · 옵시디언 블랙 모노톤","price":2850000},
          {"id":"interior_g","name":"시그니처 디자인 셀렉션 I · 울트라마린 블루/트래버틴 베이지 투톤","price":2850000},
          {"id":"interior_h","name":"시그니처 디자인 셀렉션 I · 울트라마린 블루/바하 베이지 투톤","price":2850000},
          {"id":"interior_i","name":"시그니처 디자인 셀렉션 II · 옵시디언 블랙 모노톤","price":4350000},
          {"id":"interior_j","name":"시그니처 디자인 셀렉션 II · 울트라마린 블루/트래버틴 베이지 투톤","price":4350000},
          {"id":"interior_k","name":"시그니처 디자인 셀렉션 II · 울트라마린 블루/바하 베이지 투톤","price":4350000},
          {"id":"interior_l","name":"시그니처 디자인 셀렉션 II · 슬레이트 그레이/ 새들 브라운 투톤","price":4350000},
          {"id":"interior_m","name":"시그니처 디자인 셀렉션 II · 옵시디언 블랙/타이가 그린 투톤","price":4350000}
        ]
      }
    ],
    "optionsByEngine": {
      "gas25": {
        "base": [
          {"id":"wheel20","name":"20인치 미디엄 메탈릭 그레이 휠","price":1300000,"excludes":["wheel22"]},
          {"id":"wheel22","name":"22인치 다크 메탈릭 글로시 그레이 + 블랙 패드 프린팅 휠","price":2500000,"excludes":["wheel20"]},
          {"id":"popular","name":"파퓰러 패키지","price":4100000,"excludes":["hud","drive_assist"],"note":"헤드업 디스플레이 + 드라이빙 어시스턴스 패키지 포함"},
          {"id":"hud","name":"헤드업 디스플레이","price":1300000,"excludes":["popular"]},
          {"id":"sunroof","name":"파노라마 선루프","price":1400000},
          {"id":"hightech","name":"하이테크 패키지","price":1300000},
          {"id":"front_comfort","name":"앞좌석 컴포트 패키지","price":1600000},
          {"id":"drive_assist","name":"드라이빙 어시스턴스 패키지","price":2950000,"excludes":["popular"]},
          {"id":"rear_comfort","name":"뒷좌석 컴포트 패키지","price":2900000,"note":"선택 인승에 따라 세부 시트 구성이 달라집니다."},
          {"id":"bang_olufsen","name":"뱅앤올룹슨 사운드 패키지","price":1900000},
          {"id":"builtincam","name":"빌트인 캠 패키지","price":850000},
          {"id":"rear_entertainment","name":"후석 스마트 엔터테인먼트 시스템","price":3000000},
          {"id":"ppf","name":"차량 보호 필름","price":500000},
          {"id":"mat2","name":"프로텍션 매트 패키지 - 1/2열","price":200000,"excludes":["mat3"]},
          {"id":"mat3","name":"프로텍션 매트 패키지 - 1/2/3열","price":250000,"allowedSeats":["6","7"],"excludes":["mat2"]},
          {"id":"floating_cap","name":"플로팅 휠 캡","price":90000},
          {"id":"trailer_hitch","name":"트레일러 히치","price":1550000},
          {"id":"cupholder","name":"2열 냉온장 컵홀더","price":800000,"allowedSeats":["6"]},
          {"id":"power_sidestep","name":"전동식 사이드 스텝","price":2450000,"excludes":["fixed_sidestep"]},
          {"id":"fixed_sidestep","name":"고정식 사이드 스텝","price":490000,"excludes":["power_sidestep"]}
        ]
      },
      "gas35": {
        "base": [
          {"id":"wheel22","name":"22인치 다크 메탈릭 글로시 그레이 + 블랙 패드 프린팅 휠","price":1200000,"note":"기본 20인치 휠 대비 추가금"},
          {"id":"popular","name":"파퓰러 패키지","price":4100000,"excludes":["hud","drive_assist"],"note":"헤드업 디스플레이 + 드라이빙 어시스턴스 패키지 포함"},
          {"id":"hud","name":"헤드업 디스플레이","price":1300000,"excludes":["popular"]},
          {"id":"sunroof","name":"파노라마 선루프","price":1400000},
          {"id":"hightech","name":"하이테크 패키지","price":1300000},
          {"id":"front_comfort","name":"앞좌석 컴포트 패키지","price":1600000},
          {"id":"drive_assist","name":"드라이빙 어시스턴스 패키지","price":2950000,"excludes":["popular"]},
          {"id":"rear_comfort","name":"뒷좌석 컴포트 패키지","price":2900000,"note":"선택 인승에 따라 세부 시트 구성이 달라집니다."},
          {"id":"bang_olufsen","name":"뱅앤올룹슨 사운드 패키지","price":1900000},
          {"id":"builtincam","name":"빌트인 캠 패키지","price":850000},
          {"id":"rear_entertainment","name":"후석 스마트 엔터테인먼트 시스템","price":3000000},
          {"id":"ppf","name":"차량 보호 필름","price":500000},
          {"id":"mat2","name":"프로텍션 매트 패키지 - 1/2열","price":200000,"excludes":["mat3"]},
          {"id":"mat3","name":"프로텍션 매트 패키지 - 1/2/3열","price":250000,"allowedSeats":["6","7"],"excludes":["mat2"]},
          {"id":"floating_cap","name":"플로팅 휠 캡","price":90000},
          {"id":"trailer_hitch","name":"트레일러 히치","price":1550000},
          {"id":"cupholder","name":"2열 냉온장 컵홀더","price":800000,"allowedSeats":["6"]},
          {"id":"power_sidestep","name":"전동식 사이드 스텝","price":2450000,"excludes":["fixed_sidestep"]},
          {"id":"fixed_sidestep","name":"고정식 사이드 스텝","price":490000,"excludes":["power_sidestep"]}
        ]
      },
      "hybrid25": {
        "base": [
          {"id":"wheel20","name":"20인치 미디엄 메탈릭 그레이 휠","price":1300000,"excludes":["wheel22"]},
          {"id":"wheel22","name":"22인치 다크 메탈릭 글로시 그레이 + 블랙 패드 프린팅 휠","price":2500000,"excludes":["wheel20"]},
          {"id":"popular","name":"파퓰러 패키지","price":4100000,"excludes":["hud","drive_assist"],"note":"헤드업 디스플레이 + 드라이빙 어시스턴스 패키지 포함"},
          {"id":"hud","name":"헤드업 디스플레이","price":1300000,"excludes":["popular"]},
          {"id":"sunroof","name":"파노라마 선루프","price":1400000},
          {"id":"hightech","name":"하이테크 패키지","price":2100000},
          {"id":"front_comfort","name":"앞좌석 컴포트 패키지","price":1600000},
          {"id":"drive_assist","name":"드라이빙 어시스턴스 패키지","price":2950000,"excludes":["popular"]},
          {"id":"rear_comfort","name":"뒷좌석 컴포트 패키지","price":2500000,"note":"선택 인승에 따라 세부 시트 구성이 달라집니다."},
          {"id":"bang_olufsen","name":"뱅앤올룹슨 사운드 패키지","price":1900000},
          {"id":"builtincam","name":"빌트인 캠 패키지","price":850000},
          {"id":"rear_entertainment","name":"후석 스마트 엔터테인먼트 시스템","price":3000000},
          {"id":"ppf","name":"차량 보호 필름","price":500000},
          {"id":"mat2","name":"프로텍션 매트 패키지 - 1/2열","price":200000,"excludes":["mat3"]},
          {"id":"mat3","name":"프로텍션 매트 패키지 - 1/2/3열","price":250000,"allowedSeats":["6","7"],"excludes":["mat2"]},
          {"id":"floating_cap","name":"플로팅 휠 캡","price":90000},
          {"id":"trailer_hitch","name":"트레일러 히치","price":1550000},
          {"id":"cupholder","name":"2열 냉온장 컵홀더","price":800000,"allowedSeats":["6"]},
          {"id":"fixed_sidestep","name":"고정식 사이드 스텝","price":490000}
        ]
      }
    }
  },

  nexo: {
    "brand": "HYUNDAI",
    "name": "NEXO",
    "displayName": "디 올 뉴 넥쏘",
    "year": "2027 NEXO · 2026년 10월 1일 현대자동차 공식 가격표 기준",
    "type": "수소전기 SUV",
    "image": "nexo.png",
    "engineHelp": "150kW 수소연료전지 시스템과 2WD가 기본입니다. 국비·지자체 수소차 보조금은 지역과 시점에 따라 달라지므로 자동 차감하지 않습니다.",
    "trimHelp": "현대자동차 2027 NEXO 공식 가격표의 세제혜택 후 판매가격과 트림별 공식 선택품목을 반영합니다.",
    "tax": {"rate":0.07,"vatIncluded":true},
    "engines": [{"id":"fcev","name":"수소전기 150kW","price":0,"sub":"150kW 구동모터 · 수소연료전지 시스템"}],
    "drivesByEngine": {"fcev":[{"id":"2wd","name":"2WD","price":0,"sub":"전륜구동 · 기본"}]},
    "seats": [{"id":"5","name":"5인승","price":0,"sub":"기본"}],
    "trimsByEngine": {
      "fcev": [
        {"id":"modern","name":"모던","price":76470000,"sub":"세제혜택 후 · 세제혜택 전 80,447,000원"},
        {"id":"exclusive","name":"익스클루시브","price":79370000,"sub":"세제혜택 후 · 세제혜택 전 83,497,000원"},
        {"id":"prestige","name":"프레스티지","price":83790000,"sub":"세제혜택 후 · 세제혜택 전 88,147,000원"}
      ]
    },
    "colors": [
      {"id":"ecotronic_gray","name":"에코트로닉 그레이 펄","price":0,"color":"#62676a"},
      {"id":"creamy_white","name":"크리미 화이트 펄","price":0,"color":"#f2f1eb"},
      {"id":"goyo_copper","name":"고요 카퍼 펄","price":0,"color":"#8a6758"},
      {"id":"amazon_gray","name":"아마존 그레이 메탈릭","price":0,"color":"#5a605e"},
      {"id":"phantom_black","name":"팬텀 블랙 펄","price":0,"color":"#111214"},
      {"id":"ocean_indigo_matte","name":"오션 인디고 매트","price":0,"color":"#485761"}
    ],
    "optionsByEngine": {
      "fcev": {
        "modern": [
          {"id":"builtincam","name":"빌트인 캠 2 Plus + 증강현실 내비게이션","price":600000},
          {"id":"smartsense","name":"현대 스마트센스","price":680000},
          {"id":"comfortplus","name":"컴포트 플러스","price":1530000}
        ],
        "exclusive": [
          {"id":"builtincam","name":"빌트인 캠 2 Plus + 증강현실 내비게이션","price":600000},
          {"id":"v2l","name":"실내/외 V2L","price":850000},
          {"id":"parking","name":"파킹 어시스트","price":950000},
          {"id":"bno","name":"Audio by BANG & OLUFSEN 사운드","price":1150000},
          {"id":"wheel19","name":"19인치 알로이 휠 & 타이어","price":250000}
        ],
        "prestige": [
          {"id":"builtincam","name":"빌트인 캠 2 Plus + 증강현실 내비게이션","price":600000},
          {"id":"v2l","name":"실내/외 V2L","price":850000},
          {"id":"visionroof","name":"비전 루프","price":900000},
          {"id":"digital_side","name":"디지털 사이드 미러","price":1380000},
          {"id":"camera","name":"카메라 패키지","price":750000,"note":"디지털 센터 미러 + 운전자 모니터링 시스템"},
          {"id":"rear_entertainment","name":"H Genuine Accessories · 후석 스마트 엔터테인먼트 시스템","price":2770000}
        ]
      }
    },
    "ecoTaxEngineIds": ["fcev"],
    "ecoAcquisitionTaxReduction": 1400000
  },

  ev4gt: {
    "brand": "KIA",
    "name": "EV4 GT",
    "displayName": "EV4 GT",
    "year": "2026년 12월 국내 공식 가격표 기준",
    "type": "고성능 전기 세단",
    "image": "https://www.kia.com/content/dam/kwp/kr/ko/vehicles/represent/krct295/ev4-gt_s_ebd.png?imwidth=800",
    "priceSources": ["https://www.kia.com/kr/vehicles/ev4-gt/price"],
    "engineHelp": "전·후륜 듀얼 모터 4WD가 기본입니다. 구매 보조금은 차감하지 않습니다.",
    "trimHelp": "세제혜택 후 판매가격입니다.",
    "tax": {"rate":0.07,"vatIncluded":true},
    "engines": [{"id":"gt","name":"EV4 GT 듀얼 모터","price":0,"sub":"81.4kWh · 215kW"}],
    "drivesByEngine": {"gt":[{"id":"4wd","name":"4WD","price":0,"sub":"듀얼 모터 기본"}]},
    "seats": [{"id":"5","name":"5인승","price":0,"sub":"기본"}],
    "trimsByEngine": {"gt":[{"id":"gt","name":"GT","price":55170000,"sub":"4WD · 81.4kWh"}]},
    "colors": [
      {"id":"ebd","name":"셰일 그레이","price":0,"color":"#929597","code":"EBD"},
      {"id":"swp","name":"스노우 화이트 펄","price":80000,"color":"#f5f5f0","code":"SWP"},
      {"id":"abp","name":"오로라 블랙 펄","price":0,"color":"#161619","code":"ABP"},
      {"id":"ovr","name":"마그마 레드","price":0,"color":"#641a24","code":"OVR"},
      {"id":"acy","name":"요트 매트 블루","price":300000,"color":"#294765","code":"ACY"}
    ],
    "optionsByEngine": {
      "gt": {
        "gt": [
          {"id":"drivewise","name":"드라이브 와이즈","price":1280000},
          {"id":"utility","name":"유틸리티","price":400000},
          {"id":"sunroof","name":"와이드 선루프","price":640000},
          {"id":"cam","name":"빌트인 캠 2 플러스","price":450000},
          {"id":"hud","name":"헤드업 디스플레이","price":590000}
        ]
      }
    },
    "evEngineIds": ["gt"],
    "evAcquisitionTaxReduction": 1400000
  },

  ev5gt: {
    "brand": "KIA",
    "name": "EV5 GT",
    "displayName": "EV5 GT",
    "year": "2026년 12월 국내 공식 가격표 기준",
    "type": "고성능 전기 SUV",
    "image": "https://www.kia.com/content/dam/kwp/kr/ko/vehicles/represent/krov332/ev5-gt_q_mrm.png?imwidth=800",
    "priceSources": ["https://www.kia.com/kr/vehicles/ev5-gt/price"],
    "engineHelp": "전·후륜 듀얼 모터 4WD가 기본입니다. 구매 보조금은 차감하지 않습니다.",
    "trimHelp": "세제혜택 후 판매가격입니다. 투톤루프는 외장 색상에서 선택하며 파노라마 선루프와 함께 적용할 수 없습니다.",
    "tax": {"rate":0.07,"vatIncluded":true},
    "engines": [{"id":"gt","name":"EV5 GT 듀얼 모터","price":0,"sub":"81.4kWh · 225kW"}],
    "drivesByEngine": {"gt":[{"id":"4wd","name":"4WD","price":0,"sub":"듀얼 모터 기본"}]},
    "seats": [{"id":"5","name":"5인승","price":0,"sub":"기본"}],
    "trimsByEngine": {"gt":[{"id":"gt","name":"GT","price":56840000,"sub":"4WD · 81.4kWh"}]},
    "colors": [
      {"id":"fsb","name":"퓨전 블랙","price":0,"color":"#141416","code":"FSB"},
      {"id":"swp","name":"스노우 화이트 펄","price":80000,"color":"#f5f5f0","code":"SWP"},
      {"id":"isg","name":"아이보리 실버","price":0,"color":"#b4b4b2","code":"ISG"},
      {"id":"kdg","name":"그래비티 그레이","price":0,"color":"#44464c","code":"KDG"},
      {"id":"mrm","name":"마그마 매트 레드","price":300000,"color":"#7b2635","code":"MRM"},
      {"id":"cas","name":"퓨전 블랙 + 스노우 화이트 펄 (투톤루프)","price":400000,"color":"#efefed","code":"CAS","excludesOptions":["sunroof"]}
    ],
    "optionsByEngine": {
      "gt": {
        "gt": [
          {"id":"smart","name":"스마트 커넥트","price":740000},
          {"id":"monitor","name":"모니터링","price":1380000},
          {"id":"cam","name":"빌트인 캠 2 플러스","price":450000},
          {"id":"sunroof","name":"파노라마 선루프","price":1090000,"excludesColors":["cas"],"note":"투톤루프와 동시 선택 불가"}
        ]
      }
    },
    "evEngineIds": ["gt"],
    "evAcquisitionTaxReduction": 1400000
  },

  ev6gt: {
    "brand": "KIA",
    "name": "EV6 GT",
    "displayName": "EV6 GT",
    "year": "2026년 12월 국내 공식 가격표 기준",
    "type": "고성능 전기 크로스오버",
    "image": "https://www.kia.com/content/dam/kwp/kr/ko/vehicles/represent/krcv325/ev6-gt_s_c7s.png?imwidth=800",
    "priceSources": ["https://www.kia.com/kr/vehicles/ev6-gt/price"],
    "engineHelp": "전·후륜 듀얼 모터 4WD가 기본입니다. 구매 보조금은 차감하지 않습니다.",
    "trimHelp": "기아 표시 판매가격 기준입니다. 취득세 감면 자격은 별도 확인이 필요해 감면 전 금액으로 표시합니다.",
    "tax": {"rate":0.07,"vatIncluded":true},
    "engines": [{"id":"gt","name":"EV6 GT 듀얼 모터","price":0,"sub":"84.0kWh · 448kW"}],
    "drivesByEngine": {"gt":[{"id":"4wd","name":"4WD","price":0,"sub":"듀얼 모터 기본"}]},
    "seats": [{"id":"5","name":"5인승","price":0,"sub":"기본"}],
    "trimsByEngine": {"gt":[{"id":"gt","name":"GT","price":73210000,"sub":"4WD · 84.0kWh"}]},
    "colors": [
      {"id":"c7s","name":"울프 그레이","price":0,"color":"#989995","code":"C7S"},
      {"id":"swp","name":"스노우 화이트 펄","price":80000,"color":"#f5f5f0","code":"SWP"},
      {"id":"abp","name":"오로라 블랙 펄","price":0,"color":"#161619","code":"ABP"},
      {"id":"cr5","name":"런웨이 레드","price":0,"color":"#951b31","code":"CR5"},
      {"id":"dum","name":"요트 매트 블루","price":300000,"color":"#294765","code":"DUM"}
    ],
    "optionsByEngine": {"gt":{"gt":[{"id":"sunroof","name":"와이드 선루프","price":640000},{"id":"smart","name":"스마트 커넥트","price":1300000},{"id":"led","name":"LED 라이팅 패키지","price":280000}]}}
  },

  ev5: {
    "brand": "KIA",
    "name": "EV5",
    "displayName": "EV5",
    "year": "2026년 12월 국내 공식 가격표 기준",
    "type": "전기 SUV · 스탠다드 / 롱레인지",
    "image": "https://www.kia.com/content/dam/kwp/kr/ko/vehicles/represent/krov331/ev5_s_swp.png?imwidth=800",
    "priceSources": ["https://www.kia.com/kr/vehicles/ev5/price"],
    "engineHelp": "롱레인지는 듀얼 모터 4WD를 선택할 수 있습니다. 구매 보조금은 차감하지 않습니다.",
    "trimHelp": "세제혜택 후 가격입니다. GT-Line의 투톤루프는 외장 색상에서 선택합니다. 파노라마 선루프와 동시 선택할 수 없습니다.",
    "tax": {"rate":0.07,"vatIncluded":true},
    "engines": [{"id":"standard","name":"스탠다드","price":0,"sub":"60.3kWh"},{"id":"longrange","name":"롱레인지","price":0,"sub":"81.4kWh"}],
    "drivesByEngine": {
      "standard": [{"id":"2wd","name":"2WD","price":0,"sub":"기본"}],
      "longrange": [{"id":"2wd","name":"2WD","price":0,"sub":"기본"},{"id":"4wd","name":"듀얼 모터 4WD","price":2370000,"sub":"롱레인지 전용"}]
    },
    "seats": [{"id":"5","name":"5인승","price":0,"sub":"기본"}],
    "trimsByEngine": {
      "standard": [{"id":"air","name":"에어","price":41830000},{"id":"earth","name":"어스","price":45580000},{"id":"gtline","name":"GT-Line","price":46680000,"sub":"19인치 휠 기본"}],
      "longrange": [{"id":"air","name":"에어","price":46030000},{"id":"earth","name":"어스","price":49780000},{"id":"gtline","name":"GT-Line","price":50880000,"sub":"19인치 휠 기본"}]
    },
    "colors": [
      {"id":"fsb","name":"퓨전 블랙","price":0,"color":"#141416","code":"FSB"},
      {"id":"swp","name":"스노우 화이트 펄","price":80000,"color":"#f5f5f0","code":"SWP"},
      {"id":"isg","name":"아이보리 실버","price":0,"color":"#b4b4b2","code":"ISG"},
      {"id":"kdg","name":"그래비티 그레이","price":0,"color":"#44464c","code":"KDG"},
      {"id":"ebb","name":"프로스트 블루","price":0,"color":"#66839e","code":"EBB"},
      {"id":"bu3","name":"다크 오션 블루","price":0,"color":"#243544","code":"BU3"},
      {"id":"ieg","name":"아이스버그 그린","price":0,"color":"#708983","code":"IEG","excludedTrims":["air"]},
      {"id":"ovr","name":"마그마 레드","price":0,"color":"#641a24","code":"OVR","excludedTrims":["air"]},
      {"id":"ieb","name":"아이스버그 매트 그린","price":300000,"color":"#728583","code":"IEB","excludedTrims":["air"]},
      {"id":"cas","name":"퓨전 블랙 + 스노우 화이트 펄 (투톤루프)","price":400000,"color":"#efefed","code":"CAS","excludesOptions":["sunroof"],"allowedTrims":["gtline"]},
      {"id":"cbg","name":"퓨전 블랙 + 아이스버그 그린 (투톤루프)","price":400000,"color":"#708983","code":"CBG","excludesOptions":["sunroof"],"allowedTrims":["gtline"]},
      {"id":"cbc","name":"퓨전 블랙 + 프로스트 블루 (투톤루프)","price":400000,"color":"#66839e","code":"CBC","excludesOptions":["sunroof"],"allowedTrims":["gtline"]}
    ],
    "optionsByEngine": {
      "standard": {
        "air": [
          {"id":"style","name":"스타일","price":890000},
          {"id":"comfort","name":"컴포트 Ⅰ","price":1380000},
          {"id":"wheel","name":"19인치 휠 & 타이어","price":300000},
          {"id":"smart","name":"스마트 커넥트","price":1280000},
          {"id":"monitor","name":"모니터링","price":1380000},
          {"id":"drivewise","name":"드라이브 와이즈","price":1340000},
          {"id":"cam","name":"빌트인 캠 2 플러스","price":590000},
          {"id":"sunroof","name":"파노라마 선루프","price":1190000}
        ],
        "earth": [
          {"id":"comfort","name":"컴포트 Ⅱ","price":640000},
          {"id":"wheel","name":"19인치 휠 & 타이어","price":300000},
          {"id":"smart","name":"스마트 커넥트","price":740000},
          {"id":"monitor","name":"모니터링","price":1380000},
          {"id":"drivewise","name":"드라이브 와이즈","price":1340000},
          {"id":"harman","name":"하만카돈 프리미엄 사운드","price":640000},
          {"id":"cam","name":"빌트인 캠 2 플러스","price":450000},
          {"id":"sunroof","name":"파노라마 선루프","price":1090000}
        ],
        "gtline": [
          {"id":"comfort","name":"컴포트 Ⅱ","price":640000},
          {"id":"smart","name":"스마트 커넥트","price":740000},
          {"id":"monitor","name":"모니터링","price":1380000},
          {"id":"drivewise","name":"드라이브 와이즈","price":1340000},
          {"id":"harman","name":"하만카돈 프리미엄 사운드","price":640000},
          {"id":"cam","name":"빌트인 캠 2 플러스","price":450000},
          {"id":"sunroof","name":"파노라마 선루프","price":1090000,"excludesColors":["cas","cbg","cbc"],"note":"투톤루프와 동시 선택 불가"}
        ]
      },
      "longrange": {
        "air": [
          {"id":"style","name":"스타일","price":890000},
          {"id":"comfort","name":"컴포트 Ⅰ","price":1380000},
          {"id":"wheel","name":"19인치 휠 & 타이어","price":300000},
          {"id":"smart","name":"스마트 커넥트","price":1280000},
          {"id":"monitor","name":"모니터링","price":1380000},
          {"id":"drivewise","name":"드라이브 와이즈","price":1340000},
          {"id":"cam","name":"빌트인 캠 2 플러스","price":590000},
          {"id":"sunroof","name":"파노라마 선루프","price":1190000},
          {
            "id": "collection",
            "name": "애프터마켓용 컬렉션",
            "price": 150000,
            "allowedDrives": ["2wd"],
            "excludes": ["sunroof"],
            "note": "2WD, 스노우 화이트 펄·퓨전 블랙·아이보리 실버·그래비티 그레이 한정. 파노라마 선루프와 중복 불가",
            "allowedColors": ["swp","fsb","isg","kdg"]
          }
        ],
        "earth": [
          {"id":"comfort","name":"컴포트 Ⅱ","price":640000},
          {"id":"wheel","name":"19인치 휠 & 타이어","price":300000},
          {"id":"smart","name":"스마트 커넥트","price":740000},
          {"id":"monitor","name":"모니터링","price":1380000},
          {"id":"drivewise","name":"드라이브 와이즈","price":1340000},
          {"id":"harman","name":"하만카돈 프리미엄 사운드","price":640000},
          {"id":"cam","name":"빌트인 캠 2 플러스","price":450000},
          {"id":"sunroof","name":"파노라마 선루프","price":1090000},
          {
            "id": "collection",
            "name": "애프터마켓용 컬렉션",
            "price": 150000,
            "allowedDrives": ["2wd"],
            "excludes": ["sunroof"],
            "note": "2WD, 스노우 화이트 펄·퓨전 블랙·아이보리 실버·그래비티 그레이 한정. 파노라마 선루프와 중복 불가",
            "allowedColors": ["swp","fsb","isg","kdg"]
          }
        ],
        "gtline": [
          {"id":"comfort","name":"컴포트 Ⅱ","price":640000},
          {"id":"smart","name":"스마트 커넥트","price":740000},
          {"id":"monitor","name":"모니터링","price":1380000},
          {"id":"drivewise","name":"드라이브 와이즈","price":1340000},
          {"id":"harman","name":"하만카돈 프리미엄 사운드","price":640000},
          {"id":"cam","name":"빌트인 캠 2 플러스","price":450000},
          {"id":"sunroof","name":"파노라마 선루프","price":1090000,"excludesColors":["cas","cbg","cbc"],"note":"투톤루프와 동시 선택 불가"}
        ]
      }
    },
    "evEngineIds": ["standard","longrange"],
    "evAcquisitionTaxReduction": 1400000
  },

  morning: {
    "brand": "KIA",
    "name": "The 2027 Morning",
    "displayName": "2027 모닝",
    "year": "2026년 12월 국내 공식 가격표 기준",
    "type": "경차 · 승용 / 밴",
    "image": "https://www.kia.com/content/dam/kwp/kr/ko/vehicles/represent/krja305/morning_s_a2g.png?imwidth=800",
    "priceSources": ["https://www.kia.com/kr/vehicles/morning/price"],
    "engineHelp": "스마트스트림 1.0 가솔린 · 승용 5인승 / 밴 2인승",
    "trimHelp": "승용 트렌디는 스타일 적용 시 16인치 휠 추가금이 50만 원에서 40만 원으로 바뀝니다.",
    "tax": {"rate":0.04,"vatIncluded":true},
    "engines": [{"id":"passenger","name":"1.0 가솔린 승용","price":0,"sub":"4단 자동변속기"},{"id":"van","name":"1.0 가솔린 밴","price":0,"sub":"4단 자동변속기"}],
    "drivesByEngine": {"passenger":[{"id":"2wd","name":"2WD","price":0,"sub":"기본"}],"van":[{"id":"2wd","name":"2WD","price":0,"sub":"기본"}]},
    "seats": [{"id":"5","name":"5인승","price":0,"sub":"기본"}],
    "trimsByEngine": {
      "passenger": [
        {"id":"trendy","name":"트렌디","price":14210000},
        {"id":"prestige","name":"프레스티지","price":16010000},
        {"id":"signature","name":"시그니처","price":18160000},
        {"id":"gtline","name":"GT-Line","price":19110000}
      ],
      "van": [{"id":"trendy","name":"트렌디","price":13860000},{"id":"prestige","name":"프레스티지","price":14510000}]
    },
    "colors": [
      {"id":"ud","name":"클리어 화이트","price":0,"color":"#f2f2ef","code":"UD"},
      {"id":"kcs","name":"스파클링 실버","price":0,"color":"#bfc1c0","code":"KCS"},
      {"id":"beg","name":"시그널 레드","price":0,"color":"#af202d","code":"BEG"},
      {"id":"a2g","name":"어드벤쳐러스 그린","price":0,"color":"#5e6d5b","code":"A2G"},
      {"id":"m7g","name":"아스트로 그레이","price":0,"color":"#656a71","code":"M7G"},
      {"id":"abp","name":"오로라 블랙 펄","price":0,"color":"#161619","code":"ABP"},
      {"id":"m9y","name":"밀키 베이지","price":0,"color":"#dcccaf","code":"M9Y"}
    ],
    "optionsByEngine": {
      "passenger": {
        "trendy": [
          {"id":"button","name":"버튼시동 PACK","price":500000},
          {"id":"style","name":"스타일","price":900000},
          {"id":"wheel","name":"16인치 전면가공 휠","price":500000,"priceRules":[{"anyOptions":["style"],"price":400000}],"note":"스타일 적용 시 40만 원"},
          {"id":"comfort","name":"컴포트","price":300000},
          {"id":"conv","name":"컨비니언스","price":150000},
          {"id":"navi","name":"8인치 내비게이션","price":800000,"requires":"button","note":"버튼시동 PACK 필요"},
          {"id":"cluster","name":"10.25인치 클러스터","price":300000,"requires":"navi","note":"8인치 내비게이션 필요"},
          {"id":"smart","name":"스마트 패키지","price":180000}
        ],
        "prestige": [
          {"id":"style","name":"스타일","price":850000},
          {"id":"wheel","name":"16인치 전면가공 휠","price":650000},
          {"id":"conv","name":"컨비니언스","price":150000},
          {"id":"drivewise","name":"드라이브 와이즈","price":500000,"requires":"wheel","note":"16인치 휠 필요"},
          {"id":"navi","name":"8인치 내비게이션","price":700000},
          {"id":"cluster","name":"10.25인치 클러스터","price":300000,"requires":"navi","note":"8인치 내비게이션 필요"},
          {"id":"smart","name":"스마트 패키지","price":180000}
        ],
        "signature": [
          {"id":"style","name":"스타일","price":850000},
          {"id":"navi","name":"8인치 내비게이션","price":700000},
          {"id":"sunroof","name":"선루프","price":400000},
          {"id":"smart","name":"스마트 패키지","price":180000}
        ],
        "gtline": [{"id":"navi","name":"8인치 내비게이션","price":700000},{"id":"sunroof","name":"선루프","price":400000},{"id":"smart","name":"스마트 패키지","price":180000}]
      },
      "van": {
        "trendy": [
          {"id":"button","name":"버튼시동 PACK","price":500000},
          {"id":"conv","name":"컨비니언스","price":300000},
          {"id":"navi","name":"8인치 내비게이션","price":700000,"requires":"button","note":"버튼시동 PACK 필요"}
        ],
        "prestige": [
          {"id":"button","name":"버튼시동 PACK","price":500000},
          {"id":"conv","name":"컨비니언스","price":150000},
          {"id":"navi","name":"8인치 내비게이션","price":700000,"requires":"button","note":"버튼시동 PACK 필요"}
        ]
      }
    },
    "seatsByEngine": {"passenger":[{"id":"5","name":"5인승","price":0,"sub":"기본"}],"van":[{"id":"2","name":"2인승","price":0,"sub":"기본"}]},
    "taxByEngine": {
      "passenger": {"category":"light_passenger","rate":0.04,"reductionType":"light_passenger_750k","note":"경형 비영업용 승용: 4% 산출 후 최대 750,000원 감면"},
      "van": {"category":"light_van","rate":0.04,"reductionType":"light_van_full","note":"경형 승합/화물: 4% 산출 후 현행 특례에 따라 전액 면제"}
    }
  },

  pv5cargo: {
    "brand": "KIA",
    "name": "The Kia PV5 Cargo",
    "displayName": "PV5 카고",
    "year": "2026년 12월 22일 하이루프 계약 개시 · 기아 국내 가격표 기준",
    "type": "전기 화물 · 컴팩트 / 롱 / 하이루프",
    "image": "https://www.kia.com/content/dam/kwp/kr/ko/vehicles/represent/krw2316/pv5-cargo_s_ud.png?imwidth=800",
    "priceSources": [
      "https://www.kia.com/kr/vehicles/pv5-cargo/price",
      "https://www.kia.com/kr/vehicles/pv5-cargo-compact/price",
      "https://www.kia.com/kr/vehicles/pv5-cargo-hi-roof/price",
      "https://www.hyundaimotorgroup.com/ko/news/kia-pv5-cargo-high-roof-contract-launch"
    ],
    "engineHelp": "하이루프는 전고 2,200mm, 최대 실내고 1,815mm, 적재 용량 5,165L입니다. 구매 보조금은 차감하지 않습니다.",
    "trimHelp": "비영업용 소형 화물 기준 예상 견적입니다. 컨비니언스 적용 시 좌측 슬라이딩 도어가 추가되어 4도어가 됩니다.",
    "tax": {"rate":0.05,"vatIncluded":true},
    "engines": [
      {"id":"longstd","name":"카고 롱 스탠다드","price":0,"sub":"51.5kWh · 89.4kW"},
      {"id":"long","name":"카고 롱 롱레인지","price":0,"sub":"71.2kWh · 120kW"},
      {"id":"compact","name":"카고 컴팩트 스탠다드","price":0,"sub":"51.5kWh · 89.4kW"},
      {"id":"highroof","name":"카고 하이루프 롱레인지","price":0,"sub":"71.2kWh · 120kW · 복합 340km · 4.2km/kWh"}
    ],
    "drivesByEngine": {
      "longstd": [{"id":"2wd","name":"2WD","price":0,"sub":"기본"}],
      "long": [{"id":"2wd","name":"2WD","price":0,"sub":"기본"}],
      "compact": [{"id":"2wd","name":"2WD","price":0,"sub":"기본"}],
      "highroof": [{"id":"2wd","name":"2WD","price":0,"sub":"기본"}]
    },
    "seats": [{"id":"2","name":"2인승","price":0,"sub":"기본"}],
    "trimsByEngine": {
      "longstd": [{"id":"basic","name":"베이직","price":42500000,"sub":"개별소비세 비과세 · 3도어 기본"}],
      "long": [{"id":"basic","name":"베이직","price":45200000,"sub":"개별소비세 비과세 · 3도어 기본"}],
      "compact": [{"id":"basic","name":"베이직","price":41000000,"sub":"개별소비세 비과세 · 3도어 기본"}],
      "highroof": [{"id":"basic","name":"베이직","price":47900000,"sub":"개별소비세 비과세 · 3도어 기본"}]
    },
    "colors": [
      {"id":"ud","name":"클리어 화이트","price":0,"color":"#f2f2ef","code":"UD"},
      {"id":"klg","name":"스틸 그레이","price":0,"color":"#737477","code":"KLG"},
      {"id":"abp","name":"오로라 블랙 펄","price":0,"color":"#161619","code":"ABP"}
    ],
    "optionsByEngine": {
      "longstd": {
        "basic": [
          {"id":"conv","name":"컨비니언스","price":1040000,"note":"4도어 적용"},
          {"id":"smart","name":"스마트 커넥트","price":520000},
          {"id":"drivewise","name":"드라이브 와이즈","price":520000},
          {"id":"monitor","name":"모니터링","price":710000},
          {"id":"utility","name":"유틸리티","price":380000},
          {"id":"floor","name":"카고룸 바닥","price":570000},
          {"id":"flat","name":"카고룸 평탄화 플로어","price":1040000,"excludes":["floor","track","divider"]},
          {"id":"storage","name":"휠하우징 커버 스토리지","price":330000},
          {"id":"track","name":"L-Track 패키지","price":430000},
          {"id":"divider","name":"특화 격벽","price":500000,"requires":"conv","note":"컨비니언스 필요"}
        ]
      },
      "long": {
        "basic": [
          {"id":"conv","name":"컨비니언스","price":1040000,"note":"4도어 적용"},
          {"id":"smart","name":"스마트 커넥트","price":520000},
          {"id":"drivewise","name":"드라이브 와이즈","price":520000},
          {"id":"monitor","name":"모니터링","price":710000},
          {"id":"utility","name":"유틸리티","price":380000},
          {"id":"floor","name":"카고룸 바닥","price":570000},
          {"id":"flat","name":"카고룸 평탄화 플로어","price":1040000,"excludes":["floor","track","divider"]},
          {"id":"storage","name":"휠하우징 커버 스토리지","price":330000},
          {"id":"track","name":"L-Track 패키지","price":430000},
          {"id":"divider","name":"특화 격벽","price":500000,"requires":"conv","note":"컨비니언스 필요"}
        ]
      },
      "compact": {
        "basic": [
          {"id":"conv","name":"컨비니언스","price":1040000,"note":"4도어 적용"},
          {"id":"smart","name":"스마트 커넥트","price":520000},
          {"id":"drivewise","name":"드라이브 와이즈","price":520000},
          {"id":"monitor","name":"모니터링","price":710000},
          {"id":"utility","name":"유틸리티","price":380000},
          {"id":"floor","name":"카고룸 바닥","price":570000}
        ]
      },
      "highroof": {
        "basic": [
          {"id":"conv","name":"컨비니언스","price":1140000,"note":"4도어 적용 · 카고룸 바 타입 LED 실내등"},
          {"id":"smart","name":"스마트 커넥트","price":520000},
          {"id":"drivewise","name":"드라이브 와이즈","price":520000},
          {"id":"monitor","name":"모니터링","price":710000},
          {"id":"utility","name":"유틸리티","price":380000},
          {"id":"floor","name":"카고룸 바닥","price":570000},
          {"id":"flat","name":"카고룸 평탄화 플로어","price":1040000,"excludes":["floor","track"]},
          {"id":"storage","name":"휠하우징 커버 스토리지","price":330000},
          {"id":"track","name":"L-Track 패키지","price":430000}
        ]
      }
    },
    "evEngineIds": ["longstd","long","compact","highroof"],
    "evAcquisitionTaxReduction": 1400000
  },

  pv5passenger: {
    "brand": "KIA",
    "name": "The Kia PV5 Passenger",
    "displayName": "PV5 패신저",
    "year": "2026년 12월 국내 공식 가격표 기준",
    "type": "전기 MPV · 5인승 / 7인승",
    "image": "https://www.kia.com/content/dam/kwp/kr/ko/vehicles/represent/krw1313/pv5-passenger_s_sml.png?imwidth=800",
    "priceSources": ["https://www.kia.com/kr/vehicles/pv5-passenger/price","https://www.kia.com/content/dam/kwp/kr/ko/vehicles/pdf/price/price_pv5-passenger.pdf"],
    "engineHelp": "패신저 승용 모델의 좌석 배열을 선택합니다. 구매 보조금은 차감하지 않습니다.",
    "trimHelp": "5인승의 좌석 배치와 7인승을 구분했습니다. 승용 세제혜택 후 가격입니다.",
    "tax": {"rate":0.07,"vatIncluded":true},
    "engines": [{"id":"ev","name":"롱레인지","price":0,"sub":"71.2kWh · 120kW"}],
    "drivesByEngine": {"ev":[{"id":"2wd","name":"2WD","price":0,"sub":"기본"}]},
    "seats": [{"id":"5","name":"5인승 (2-3-0)","price":0},{"id":"122","name":"5인승 (1-2-2)","price":0},{"id":"7","name":"7인승 (2-2-3)","price":0}],
    "colors": [
      {"id":"ud","name":"클리어 화이트","price":0,"color":"#f2f2ef","code":"UD"},
      {"id":"klg","name":"스틸 그레이","price":0,"color":"#737477","code":"KLG"},
      {"id":"abp","name":"오로라 블랙 펄","price":0,"color":"#161619","code":"ABP","allowedSeats":["5","7"]},
      {"id":"ebb","name":"프로스트 블루","price":0,"color":"#66839e","code":"EBB","allowedSeats":["5","7"]},
      {"id":"cge","name":"시티스케이프 그린","price":0,"color":"#3d4949","code":"CGE","allowedSeats":["5","7"]},
      {"id":"sml","name":"소프트 민트","price":0,"color":"#8b9d98","code":"SML","allowedTrims":["plus"]},
      {"id":"lhg","name":"레이크하우스 그레이","price":0,"color":"#404c55","code":"LHG","allowedTrims":["plus"]}
    ],
    "evEngineIds": ["ev"],
    "evAcquisitionTaxReduction": 1400000,
    "trimsBySeat": {
      "5": [{"id":"basic","name":"베이직","price":45900000},{"id":"plus","name":"플러스","price":48800000}],
      "7": [{"id":"basic","name":"베이직","price":46600000},{"id":"plus","name":"플러스","price":49800000}],
      "122": [{"id":"basic","name":"베이직","price":45900000}]
    },
    "optionsBySeat": {
      "5": {
        "basic": [
          {"id":"conv","name":"컨비니언스","price":1000000},
          {"id":"door","name":"파워도어","price":1200000},
          {"id":"smart","name":"스마트 커넥트","price":550000},
          {"id":"drivewise","name":"드라이브 와이즈","price":550000},
          {"id":"monitor","name":"모니터링","price":800000},
          {"id":"utility","name":"유틸리티","price":400000},
          {"id":"outdoor","name":"아웃도어 팩","price":1100000,"requires":"door","note":"파워도어 필요"}
        ],
        "plus": [
          {"id":"door","name":"파워도어","price":800000},
          {"id":"smart","name":"스마트 커넥트","price":550000},
          {"id":"drivewise","name":"드라이브 와이즈","price":550000},
          {"id":"monitor","name":"모니터링","price":800000},
          {"id":"outdoor","name":"아웃도어 팩","price":1100000,"requires":"door","note":"파워도어 필요"}
        ]
      },
      "7": {
        "basic": [
          {"id":"conv","name":"컨비니언스","price":1000000},
          {"id":"door","name":"파워도어","price":1200000},
          {"id":"smart","name":"스마트 커넥트","price":550000},
          {"id":"drivewise","name":"드라이브 와이즈","price":550000},
          {"id":"monitor","name":"모니터링","price":800000},
          {"id":"utility","name":"유틸리티","price":400000}
        ],
        "plus": [
          {"id":"door","name":"파워도어","price":800000},
          {"id":"smart","name":"스마트 커넥트","price":550000},
          {"id":"drivewise","name":"드라이브 와이즈","price":550000},
          {"id":"monitor","name":"모니터링","price":800000}
        ]
      },
      "122": {
        "basic": [
          {"id":"conv","name":"컨비니언스","price":1250000},
          {"id":"door1","name":"파워도어 Ⅰ","price":800000},
          {"id":"door2","name":"파워도어 Ⅱ","price":400000,"requires":"door1","note":"파워도어 Ⅰ 필요"},
          {"id":"drivewise","name":"드라이브 와이즈","price":550000},
          {"id":"monitor","name":"모니터링","price":800000},
          {"id":"utility","name":"유틸리티","price":400000}
        ]
      }
    }
  },

  ioniq5n: {
    "brand": "HYUNDAI",
    "name": "IONIQ 5 N",
    "displayName": "아이오닉 5 N",
    "year": "2026년 12월 국내 공식 가격표 기준",
    "type": "고성능 전기차 · AWD",
    "image": "https://www.hyundai.com/contents/repn-car/side-45/ioniq5-n-26my-45side.png",
    "priceSources": ["https://www.hyundai.com/kr/ko/e/vehicles/ioniq5-n/price"],
    "engineHelp": "전륜 166kW와 후륜 282kW 모터를 적용한 고성능 N 모델입니다. 구매 보조금은 차감하지 않습니다.",
    "trimHelp": "현대차 표시 판매가격 기준입니다. 빌트인 캠 2와 디지털 센터 미러는 함께 선택할 수 없습니다. 취득세 감면 자격은 별도 확인이 필요해 감면 전 금액으로 표시합니다.",
    "tax": {"rate":0.07,"vatIncluded":true},
    "engines": [{"id":"n","name":"N 듀얼 모터","price":0,"sub":"84.0kWh · 448kW"}],
    "drivesByEngine": {"n":[{"id":"awd","name":"AWD","price":0,"sub":"듀얼 모터 사륜구동 기본"}]},
    "seats": [{"id":"5","name":"5인승","price":0,"sub":"기본"}],
    "trimsByEngine": {"n":[{"id":"essential","name":"아이오닉 5 N 에센셜","price":78790000},{"id":"n","name":"아이오닉 5 N","price":81420000}]},
    "colors": [
      {"id":"a2b","name":"어비스 블랙 펄","price":0,"color":"#141519","code":"A2B"},
      {"id":"saw","name":"아틀라스 화이트","price":0,"color":"#f4f3ed","code":"SAW"},
      {"id":"sfb","name":"퍼포먼스 블루","price":0,"color":"#a4cee1","code":"SFB"},
      {"id":"c5g","name":"사이버 그레이 메탈릭","price":0,"color":"#a4abad","code":"C5G"},
      {"id":"pe2","name":"에코트로닉 그레이 펄","price":0,"color":"#64686a","code":"PE2"},
      {"id":"sop","name":"소울트로닉 오렌지 펄","price":0,"color":"#d34d24","code":"SOP"},
      {"id":"xge","name":"퍼포먼스 블루 매트","price":200000,"color":"#a7c7d6","code":"XGE"},
      {"id":"w3t","name":"그래비티 골드 매트","price":200000,"color":"#b6ad9c","code":"W3T"}
    ],
    "optionsByEngine": {
      "n": {
        "essential": [
          {"id":"park","name":"파킹 어시스트 Lite","price":900000},
          {"id":"comfort","name":"컴포트 플러스","price":590000},
          {"id":"film1","name":"차량 보호 필름 Ⅰ","price":380000},
          {"id":"film2","name":"차량 보호 필름 Ⅱ","price":400000},
          {"id":"alcantara","name":"알칸타라 인테리어 패키지","price":550000},
          {"id":"walkin","name":"워크인 인테리어 패키지","price":300000}
        ],
        "n": [
          {"id":"park","name":"파킹 어시스트","price":1680000},
          {"id":"cam","name":"빌트인 캠 2 + 증강현실 내비게이션","price":450000,"excludes":["mirror"]},
          {"id":"mirror","name":"디지털 센터 미러","price":500000,"excludes":["cam"]},
          {"id":"roof","name":"비전루프","price":740000},
          {"id":"comfort","name":"컴포트 플러스","price":590000},
          {"id":"film1","name":"차량 보호 필름 Ⅰ","price":380000},
          {"id":"film2","name":"차량 보호 필름 Ⅱ","price":400000},
          {"id":"alcantara","name":"알칸타라 인테리어 패키지","price":550000},
          {"id":"walkin","name":"워크인 인테리어 패키지","price":300000}
        ]
      }
    }
  },

  ioniq6n: {
    "brand": "HYUNDAI",
    "name": "IONIQ 6 N",
    "displayName": "아이오닉 6 N",
    "year": "2026년 12월 국내 공식 가격표 기준",
    "type": "고성능 전기차 · AWD",
    "image": "https://www.hyundai.com/contents/repn-car/side-45/ioniq6-n-25lc-45side.png",
    "priceSources": ["https://www.hyundai.com/kr/ko/e/vehicles/ioniq6-n/price"],
    "engineHelp": "전륜 166kW와 후륜 282kW 모터를 적용한 고성능 N 모델입니다. 구매 보조금은 차감하지 않습니다.",
    "trimHelp": "세제혜택 후 표시가격입니다. N 레이싱 센터 스트라이프는 퍼포먼스 블루 펄 또는 녹턴 그레이 매트에서 선택할 수 있습니다.",
    "tax": {"rate":0.07,"vatIncluded":true},
    "engines": [{"id":"n","name":"N 듀얼 모터","price":0,"sub":"84.0kWh · 448kW"}],
    "drivesByEngine": {"n":[{"id":"awd","name":"AWD","price":0,"sub":"듀얼 모터 사륜구동 기본"}]},
    "seats": [{"id":"5","name":"5인승","price":0,"sub":"기본"}],
    "trimsByEngine": {"n":[{"id":"n","name":"아이오닉 6 N","price":79900000,"sub":"세제혜택 후"}]},
    "colors": [
      {"id":"a2b","name":"어비스 블랙 펄","price":0,"color":"#141519","code":"A2B"},
      {"id":"w6h","name":"세레니티 화이트 펄","price":80000,"color":"#f1f0ef","code":"W6H"},
      {"id":"t2g","name":"녹턴 그레이 메탈릭","price":0,"color":"#535660","code":"T2G"},
      {"id":"wfb","name":"퍼포먼스 블루 펄","price":80000,"color":"#a6cddd","code":"WFB"},
      {"id":"t9m","name":"녹턴 그레이 매트","price":200000,"color":"#55585f","code":"T9M"}
    ],
    "optionsByEngine": {
      "n": {
        "n": [
          {"id":"cam","name":"빌트인 캠 2 Plus + N Race Cam","price":600000},
          {"id":"sunroof","name":"와이드 선루프","price":640000},
          {"id":"interior","name":"스웨이드 내장재 + 프리미엄 인테리어 패키지","price":900000,"note":"프리미엄 인테리어 패키지 단독 선택 불가"},
          {"id":"sport","name":"스포츠 디자인 패키지","price":750000},
          {"id":"stripe","name":"N 레이싱 센터 스트라이프","price":750000,"allowedColors":["wfb","t9m"]},
          {"id":"film1","name":"차량 보호 필름 Ⅰ","price":400000},
          {"id":"film2","name":"차량 보호 필름 Ⅱ","price":400000}
        ]
      }
    },
    "evEngineIds": ["n"],
    "evAcquisitionTaxReduction": 1400000
  }
};

window.CAR_CATALOG_META = {
  "gv90": {
    "title": "제네시스 GV90 / 네오룬",
    "type": "전기 SUV · AWD · 7인승 / 6인승 / 4인승"
  },
  "gv80": {
    "title": "2027 GV80 / Hybrid",
    "type": "럭셔리 SUV · 2.5T · 3.5T AWD · Hybrid"
  },
  "g80": {
    "title": "2028 G80 / 하이브리드 / 블랙",
    "type": "럭셔리 세단 · 2.5T · 3.5T · Hybrid"
  },
  "grandeur": {
    "title": "더 뉴 그랜저 / Hybrid",
    "type": "준대형 세단 · Hybrid"
  },
  "sonata": {
    "title": "2027 쏘나타 디 엣지 / Hybrid / 블랙 N Line / N Line",
    "type": "중형 세단 · Hybrid · N Line"
  },
  "palisade": {
    "title": "디 올 뉴 팰리세이드 / Hybrid",
    "type": "대형 SUV · Hybrid"
  },
  "santafe": {
    "title": "더 뉴 싼타페 / Hybrid",
    "type": "중형 SUV · 5인승 / 6인승 / 7인승"
  },
  "avante": {
    "title": "디 올 뉴 아반떼 / Hybrid",
    "type": "준중형 세단 · 가솔린 2.0 · Hybrid 1.6"
  },
  "tucson": {
    "title": "디 올 뉴 투싼 / Hybrid",
    "type": "준중형 SUV · Hybrid"
  },
  "kona": {
    "title": "코나 / Hybrid / Electric",
    "type": "소형 SUV · Hybrid · EV"
  },
  "sorento": {
    "title": "쏘렌토",
    "type": "중형 SUV · 가솔린 · Hybrid"
  },
  "sportage": {
    "title": "스포티지",
    "type": "준중형 SUV"
  },
  "seltos": {
    "title": "2027 셀토스 / Hybrid",
    "type": "소형 SUV · 1.6 터보 · Hybrid"
  },
  "tasman": {
    "title": "타스만",
    "type": "픽업 · 2.5 가솔린 터보"
  },
  "k9": {
    "title": "K9",
    "type": "대형 세단 · 3.8 가솔린 · 3.3 가솔린 터보"
  },
  "k8": {
    "title": "K8 / 하이브리드",
    "type": "준대형 세단 · 2.5 · 3.5 · LPG · HEV"
  },
  "k5": {
    "title": "K5 / 하이브리드",
    "type": "중형 세단 · 2.0 · 1.6T · LPG · HEV"
  },
  "niro": {
    "title": "니로 HEV",
    "type": "하이브리드 SUV · 1.6 HEV"
  },
  "ray": {
    "title": "레이 / 레이 EV",
    "type": "경형 RV · 가솔린 · EV"
  },
  "ev3": {
    "title": "EV3",
    "type": "전기 SUV · Standard · Long Range"
  },
  "ev3gt": {
    "title": "EV3 GT",
    "type": "고성능 전기 SUV · GT 4WD Long Range"
  },
  "ev6": {
    "title": "EV6",
    "type": "전기 크로스오버 · Standard · Long Range"
  },
  "ev9": {
    "title": "EV9",
    "type": "대형 전기 SUV · Standard · Long Range"
  },
  "ev9gt": {
    "title": "EV9 GT",
    "type": "고성능 대형 전기 SUV · GT 4WD"
  },
  "g70": {
    "title": "G70 / 그래파이트 에디션",
    "type": "스포츠 세단 · 2.5T · 3.3T"
  },
  "carnival": {
    "title": "2027 카니발 / 하이루프",
    "type": "대형 RV · 7인승 / 9인승 · Hybrid"
  },
  "ev4gt": {
    "title": "EV4 GT",
    "type": "고성능 전기 세단"
  },
  "ev5gt": {
    "title": "EV5 GT",
    "type": "고성능 전기 SUV"
  },
  "ev6gt": {
    "title": "EV6 GT",
    "type": "고성능 전기 크로스오버"
  },
  "ev5": {
    "title": "EV5",
    "type": "전기 SUV · 스탠다드 / 롱레인지"
  },
  "morning": {
    "title": "2027 모닝",
    "type": "경차 · 승용 / 밴"
  },
  "pv5cargo": {
    "title": "PV5 카고",
    "type": "전기 화물 · 컴팩트 / 롱 / 하이루프"
  },
  "pv5passenger": {
    "title": "PV5 패신저",
    "type": "전기 MPV · 5인승 / 7인승"
  },
  "ioniq5n": {
    "title": "아이오닉 5 N",
    "type": "고성능 전기차 · AWD"
  },
  "ioniq6n": {
    "title": "아이오닉 6 N",
    "type": "고성능 전기차 · AWD"
  },
  "gv70": {
    "title": "GV70 / 스포츠 / 그래파이트",
    "type": "중형 SUV · 2.5T · 3.5T"
  },
  "gv60": {
    "title": "GV60 / 마그마",
    "type": "전기 SUV · 2WD · AWD"
  }
};

window.CAR_SPECIAL_CARDS = {
  "carnival": [
    {
      "title": "카니발 7인승",
      "type": "대형 RV · 7인승 · 하이루프 포함",
      "url": "estimate.html?car=carnival&seat=7"
    },
    {
      "title": "카니발 9인승",
      "type": "대형 RV · 9인승 · 하이루프 포함",
      "url": "estimate.html?car=carnival&seat=9"
    }
  ]
};

window.CAR_DISPLAY_ORDER = [
  "gv90",
  "g80",
  "g70",
  "g90",
  "gv70",
  "gv80",
  "grandeur",
  "sonata",
  "palisade",
  "santafe",
  "avante",
  "tucson",
  "kona",
  "ioniq5",
  "ioniq5n",
  "ioniq6",
  "ioniq6n",
  "ioniq9",
  "gv60",
  "electrified_gv70",
  "electrified_g80",
  "nexo",
  "carnival",
  "pv5passenger",
  "pv5cargo",
  "sorento",
  "seltos",
  "tasman",
  "k8",
  "k9",
  "k5",
  "niro",
  "ray",
  "morning",
  "ev3",
  "ev4",
  "ev3gt",
  "ev4gt",
  "ev5",
  "ev5gt",
  "ev6",
  "ev6gt",
  "ev9",
  "ev9gt",
  "sportage"
];
