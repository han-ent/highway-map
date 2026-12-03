# 대한민국 고속도로 번호 지도

OpenStreetMap에 그려진 실제 노선 모양을 고속도로 표지판의 녹색 위에 보여주고, 번호 방패를 누르면 노선 이름이 나오는 지도입니다.

**바로 열기:** [https://han-ent.github.io/highway-map/](https://han-ent.github.io/highway-map/)

![녹색 고속도로 표지판 위에 흰 노선과 번호 방패가 있는 대한민국 지도. 고른 노선은 그 색으로 빛납니다.](screenshot.png)

## 주요 기능

- 고속도로 선은 OpenStreetMap 노선 모양을 따릅니다.
- 번호 방패나 선을 누르면 노선 이름이 나오고, OpenStreetMap에 옛 이름이나 별칭이 있으면 함께 보입니다.
- 노선 위에 커서를 올리거나, 방패를 누르거나, 목록에서 고르면 그 노선만 고유색으로 빛나고 선이 이어 그려집니다.
- 목록에서 노선을 고르면 그 구간으로 확대됩니다.
- 마우스 휠, 두 손가락, 또는 화면의 버튼으로 확대·축소하고, 끌어서 이동합니다.
- 전국 보기에서는 주요 노선 번호만 보이고, 확대하면 지선·순환선 번호와 도시 이름이 더 나타납니다.
- 번호 규칙, 실린 노선 목록, 아직 확인이 필요한 구간을 페이지 안에서 볼 수 있습니다.

## 데이터와 출처

- 고속도로 노선: © [OpenStreetMap](https://www.openstreetmap.org/copyright) 기여자. 2026-11-10에 Overpass API로 받아 왔으며 [Open Database License (ODbL)](https://opendatacommons.org/licenses/odbl/1.0/)로 이용할 수 있습니다.
- 해안선과 경계: [Natural Earth](https://www.naturalearthdata.com/) 10m, 퍼블릭 도메인.
- 이 저장소의 코드는 [MIT 라이선스](LICENSE)입니다. 코드 라이선스가 OpenStreetMap 데이터를 다시 허락하지는 않습니다.

이름, 옛 이름, 별칭은 그때 받아 온 OpenStreetMap 태그입니다. 길이와 개통 연도는 넣지 않았습니다. 개통 도로로 그려지지 않은 구간은 빠져 있어서 일부 노선은 중간이 끊겨 보입니다. 울릉도와 독도는 지도 범위 밖입니다.

## 의견과 기여

버그 제보와 기능 제안은 [GitHub Issues](https://github.com/han-ent/highway-map/issues)에 남겨 주세요. 직접 고친 내용을 보내는 Pull Request도 환영합니다.

- 버그라면 어느 화면에서 무엇을 했고, 무엇을 기대했는지 적어 주세요. 브라우저, 기기, 해당 노선 번호가 있으면 함께 적어 주세요.
- 기능 제안이라면 어떤 불편을 줄이려는 것인지 먼저 적어 주세요.
- 이슈와 Pull Request를 열면 한국어 템플릿이 나옵니다. 한국어를 기본으로 하고, 영어로 적어도 됩니다.
- `data.json`을 바꾸는 Pull Request에는 그 자료가 OpenStreetMap 스냅샷이라는 점을 적어 주세요.

## 원작자

- 원작자: [han-ent](https://github.com/han-ent/highway-map)
- 공식 블로그: 아직 연결하지 않았습니다. 네이버 블로그 주소가 정해지면 아래 예시의 `BLOG_URL`만 실제 주소로 바꾼 뒤, 이 목록에 한 줄로 붙여 넣으세요. 주소가 생기기 전에는 열리지 않는 링크를 두지 않습니다.

```text
- 공식 블로그: [네이버 블로그](BLOG_URL)
```

## 로컬에서 미리보기

설치나 빌드는 없습니다. 저장소 루트에서 다음을 실행합니다.

```sh
python3 -m http.server
```

서버가 알려 주는 주소(보통 http://127.0.0.1:8000/)를 엽니다. 페이지가 `data.json`을 `fetch`로 읽으므로, `index.html`을 파일로 직접 열면 지도가 나오지 않습니다.

## 라이선스

코드(`index.html` 포함)는 MIT 라이선스입니다. 전문은 [LICENSE](LICENSE)에 있습니다.

`data.json`의 고속도로 선형, 노선 이름, 옛 이름, 별칭과 관련 지리 정보는 © OpenStreetMap 기여자이며 ODbL을 따릅니다. 해안선과 경계는 Natural Earth 10m(퍼블릭 도메인)입니다.

## 데이터 파일

데이터를 다시 만드는 스크립트는 이 저장소에 없습니다. `data.json`은 검사해 둔 스냅샷입니다.

- `kor`, `prk`: Natural Earth 10m 해안선과 경계
- `cities`: 도시 이름 위치
- `R`: 노선마다 번호, OpenStreetMap 이름, 옛 이름, 별칭, 경로, 방패 위치

선형을 갱신하려면 OpenStreetMap을 다시 조회해서 그 파일을 바꾸면 됩니다. 이 저장소가 그 일을 자동으로 하지는 않습니다.

## GitHub Pages

`.github/workflows/deploy-pages.yml`이 `data.json`과 `index.html`을 확인한 뒤, `actions/upload-pages-artifact`와 `actions/deploy-pages`로 정적 파일을 게시합니다. 공개 주소는 [https://han-ent.github.io/highway-map/](https://han-ent.github.io/highway-map/)입니다.

이 워크플로로 게시하려면 저장소 **Settings → Pages → Build and deployment → Source**가 **GitHub Actions**여야 합니다.
