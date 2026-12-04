(function (factory) {
  var pack = factory();
  if (typeof module === "object" && module.exports) module.exports = pack;
  if (typeof window !== "undefined") window.ROUTE_NAMES_EN = pack;
})(function () {
  return {
    // English route titles follow the published English names of South Korea's
    // national expressways: Revised Romanization, with Ring, Branch, and 2nd
    // where that is the established English form (Korea Expressway Corporation
    // network and the English names used for the MOLIT numbering system).
    // City names use the official Revised Romanization.
    routes: {
      "경부선": "Gyeongbu Expressway",
      "남해선": "Namhae Expressway",
      "무안~광주선": "Muan–Gwangju Expressway",
      "광주~대구선": "Gwangju–Daegu Expressway",
      "함양~울산선": "Hamyang–Ulsan Expressway",
      "서해안선": "Seohaean Expressway",
      "울산선": "Ulsan Expressway",
      "익산~평택선": "Iksan–Pyeongtaek Expressway",
      "평택~파주선": "Pyeongtaek–Paju Expressway",
      "평택~파주선의 지선": "Pyeongtaek–Paju Expressway Branch",
      "새만금~포항선": "Saemangeum–Pohang Expressway",
      "새만금~포항선의 지선": "Saemangeum–Pohang Expressway Branch",
      "호남선": "Honam Expressway",
      "호남선의 지선": "Honam Expressway Branch",
      "순천~완주선": "Suncheon–Wanju Expressway",
      "세종~포천선": "Sejong–Pocheon Expressway",
      "서산~영덕선": "Seosan–Yeongdeok Expressway",
      "서산~영덕선의 지선": "Seosan–Yeongdeok Expressway Branch",
      "당진~청주선": "Dangjin–Cheongju Expressway",
      "통영~대전선": "Tongyeong–Daejeon Expressway",
      "중부선": "Jungbu Expressway",
      "제2중부선": "2nd Jungbu Expressway",
      "평택~영월선": "Pyeongtaek–Yeongwol Expressway",
      "중부내륙선": "Jungbu Naeryuk Expressway",
      "중부내륙선의 지선": "Jungbu Naeryuk Expressway Branch",
      "영동선": "Yeongdong Expressway",
      "광주~원주선": "Gwangju–Wonju Expressway",
      "중앙선": "Jungang Expressway",
      "중앙선의 지선": "Jungang Expressway Branch",
      "서울~양양선": "Seoul–Yangyang Expressway",
      "동해선": "Donghae Expressway",
      "수도권제1순환선": "Capital Region First Ring Expressway",
      "남해제1지선": "Namhae 1st Branch Expressway",
      "남해제2지선": "Namhae 2nd Branch Expressway",
      "남해제3지선": "Namhae 3rd Branch Expressway",
      "제2경인선": "2nd Gyeongin Expressway",
      "경인선": "Gyeongin Expressway",
      "인천국제공항선": "Incheon International Airport Expressway",
      "서천~공주선": "Seocheon–Gongju Expressway",
      "평택~시흥선": "Pyeongtaek–Siheung Expressway",
      "오산~화성선": "Osan–Hwaseong Expressway",
      "용인~서울선": "Yongin–Seoul Expressway",
      "익산~평택선의 지선": "Iksan–Pyeongtaek Expressway Branch",
      "고창~담양선": "Gochang–Damyang Expressway",
      "대전남부순환선": "Daejeon Southern Ring Expressway",
      "영천~상주선": "Yeongcheon–Sangju Expressway",
      "수도권제2순환선": "Capital Region Second Ring Expressway",
      "광주외곽순환선": "Gwangju Ring Expressway",
      "부산외곽순환선": "Busan Ring Expressway",
      "대구외곽순환선": "Daegu Ring Expressway"
    },
    cities: {
      "서울": "Seoul",
      "인천": "Incheon",
      "대전": "Daejeon",
      "대구": "Daegu",
      "부산": "Busan",
      "광주": "Gwangju",
      "울산": "Ulsan",
      "김해": "Gimhae",
      "창원": "Changwon",
      "진주": "Jinju",
      "포항": "Pohang",
      "강릉": "Gangneung",
      "춘천": "Chuncheon",
      "원주": "Wonju",
      "청주": "Cheongju",
      "전주": "Jeonju",
      "목포": "Mokpo",
      "여수": "Yeosu",
      "순천": "Suncheon",
      "안동": "Andong",
      "세종": "Sejong",
      "천안": "Cheonan",
      "군산": "Gunsan",
      "제주": "Jeju",
      "속초": "Sokcho",
      "통영": "Tongyeong",
      "삼척": "Samcheok",
      "영덕": "Yeongdeok",
      "상주": "Sangju",
      "평택": "Pyeongtaek",
      "서산": "Seosan",
      "영월": "Yeongwol"
    },
    // Keys here have an English label above, but no separate published title was found.
    gaps: {
      "평택~파주선의 지선": "No separate published English title was found. Labeled as the Pyeongtaek–Paju Expressway branch."
    }
  };
});
