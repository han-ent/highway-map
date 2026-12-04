(function (factory) {
  var pack = factory();
  if (typeof module === "object" && module.exports) module.exports = pack;
  if (typeof window !== "undefined") window.I18N_EN = pack;
})(function () {
  return {
    meta: {
      title: "Numbered expressways of South Korea",
      description: "A map of South Korea's expressways drawn the way they actually run. Choose a number or a line and that route lights up in its own color, with its name.",
      imageAlt: "South Korea's expressways drawn like a green highway sign"
    },
    eyebrow: "Korea expressways",
    heading: "Expressway number map",
    lead: "Real routes, drawn on a highway sign. Choose a number or a line and the name comes up as that road lights up.",
    findLabel: "Find a route",
    findPlaceholder: "Choose a number or name",
    zoomIn: "Zoom in",
    zoomOut: "Zoom out",
    showAll: "Show all",
    mapLabel: "Expressway map",
    hint: "The country view shows only the main numbers. Zoom in for branches, ring roads, and more city names. Choose a route from the list and the map zooms to that stretch.",
    panelSelected: "Selected route",
    panelPreview: "Preview",
    panelClose: "Close",
    osmName: "OSM name (Korean)",
    expressway: "Expressway",
    formerName: "Former name (Korean)",
    aliasName: "Also called (Korean)",
    announceCleared: "Selection cleared.",
    rulesTitle: "How the numbers work",
    rules: [
      "North–south routes use odd numbers. East–west routes use even numbers.",
      "North–south numbers rise from west to east, and east–west numbers rise from south to north. For example: Seohaean 15 → Jungang 55 → Donghae 65, and Namhae 10 → Yeongdong 50.",
      "Main routes end in 5 (north–south) or 0 (east–west). The routes between them use other final digits.",
      "Three-digit numbers are branches or ring roads. On a branch, the first two digits match the parent route: 104 is the second Namhae branch. Ring roads include 100, around the capital region, and 600, around Busan.",
      "The Gyeongbu Expressway is the one exception. It is number 1 for its symbolic status."
    ],
    routesTitle: "Routes on this map",
    colNumber: "No.",
    colName: "Name",
    caveatsTitle: "Still to confirm",
    caveats: [
      "Lines follow the open sections in OpenStreetMap. Stretches still under construction are left out, so routes such as 14, 20, 29, and 65 look broken in the middle.",
      "Some numbers are shared by more than one route: 12 (Muan–Gwangju and Gwangju–Daegu), 35 (Tongyeong–Daejeon and Jungbu), 17 (Pyeongtaek–Paju, Iksan–Pyeongtaek, and a branch), and 171 (Yongin–Seoul and Osan–Hwaseong).",
      "52 is the Gwangju–Wonju Expressway, and this Gwangju is the one in Gyeonggi Province. The Sejong–Pocheon Expressway is 29.",
      "In OpenStreetMap, route 40 is called Pyeongtaek–Yeongwol. The older name was Pyeongtaek–Jecheon, and the date of that change is still unchecked.",
      "Route names and former names come straight from the OSM tags. Length and opening year were not checked, so they are not shown.",
      "Ulleungdo and Dokdo sit outside this map."
    ],
    sourceOsm: "Source: OpenStreetMap national expressways (Overpass API, retrieved 2026-11-10)",
    sourceCoast: "Coastline and borders: Natural Earth 10m",
    creditBy: "Original work",
    loadError: "Could not load the map data: {error}",
    langLabel: "Language",
    notes: {
      "광주~대구선": "Formerly the 88 Olympic Expressway. It is also known as the Moonlight Expressway.",
      "무안~광주선": "It shares number 12 with the Gwangju–Daegu Expressway.",
      "중부선": "This is the northern part of route 35. To the south, the Tongyeong–Daejeon Expressway uses the same number.",
      "통영~대전선": "The southern part of route 35. North of Daejeon it continues as the Jungbu Expressway.",
      "함양~울산선": "OpenStreetMap only draws the sections that are open. The rest has not been confirmed.",
      "새만금~포항선": "Only the open sections are drawn, so the line looks broken.",
      "동해선": "Some sections are not connected yet, so the line looks broken.",
      "세종~포천선": "Formerly the Guri–Pocheon Expressway. Only the open sections are drawn.",
      "평택~영월선": "The current OSM name is Pyeongtaek–Yeongwol. The older name, Pyeongtaek–Jecheon, is not in the OSM tags, so it is unclear when the name changed.",
      "광주~원주선": "Gwangju here is Gwangju in Gyeonggi Province. People often call this the Second Yeongdong Expressway.",
      "익산~평택선": "OpenStreetMap lists its alias as Seobunaeryuk (West Inland). Only some sections are open.",
      "평택~파주선": "Number 17 is shared by the Pyeongtaek–Paju Expressway, the Iksan–Pyeongtaek Expressway, and a branch of Pyeongtaek–Paju.",
      "당진~청주선": "Formerly the Asan–Cheongju Expressway.",
      "서산~영덕선": "Formerly the Dangjin–Yeongdeok Expressway.",
      "수도권제1순환선": "Formerly the Seoul Outer Ring Expressway."
    }
  };
});
