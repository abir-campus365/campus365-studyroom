<img src="app/assets/logo.svg" width="64" alt="">

# StudyRoom by Campus365

A map of study libraries in Bangladesh. Students find a library at a real place, walk into a 3D room, and study together for university admission.

**[Open the live prototype](https://abir-campus365.github.io/campus365-studyroom/)**

<p>
<img src="docs/screens/01-map.jpg" width="190" alt="Map of Dhaka with study libraries">
<img src="docs/screens/04-library.jpg" width="190" alt="3D library with students at desks">
<img src="docs/screens/11-practice-answer.jpg" width="190" alt="Practice question with its answer">
<img src="docs/screens/20-progress-performance.jpg" width="190" alt="Progress screen">
</p>

## What is here

| Folder or file | What it is |
|---|---|
| [`PROMPT.md`](PROMPT.md) | **Start here.** The complete prompt and 12 build steps for an AI coding tool |
| [`docs/PROJECT.md`](docs/PROJECT.md) | The full project file: screens, rules, design, data, server and safety |
| [`AGENTS.md`](AGENTS.md) | Rules the AI tool follows while it builds |
| [`app/`](app) | The Flutter starter for Android and iOS |
| [`prototype/`](prototype) | The working web prototype |
| [`docs/screens/`](docs/screens) | Pictures of every screen |

## Run the Flutter starter

Install [Flutter](https://docs.flutter.dev/get-started/install) 3.50 or newer, connect a phone, then:

```sh
cd app
flutter pub get
flutter run
```

The starter has the library list, search, light and dark modes, the 3D room and the game rules. The Google map and study tools are built by following `PROMPT.md`.

## Run the prototype

```sh
cd prototype
python3 -m http.server 8000
```

Open `http://localhost:8000`. It uses a built-in street map. To use Google Maps instead, put a key in `window.GOOGLE_MAPS_KEY` in `index.html` on your own site, after limiting the key to your domain. Do not commit a key to this public repository.

On the public page, CampusMate does not answer, because it needs an AI connection on a server.

## Please note

The libraries, people, activity and questions are samples. The libraries sit at real places but are not run by those institutions. The questions are not from real past papers.

## Credits and rights

Map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) (Open Database License) and [Overture Maps Foundation](https://overturemaps.org). The 3D room uses [three.js](https://threejs.org) (MIT) and the prototype map uses [MapLibre](https://maplibre.org) (BSD). Fonts are [Baloo Da 2](https://fonts.google.com/specimen/Baloo+Da+2) and [Hind Siliguri](https://fonts.google.com/specimen/Hind+Siliguri) (Open Font License).

© 2026 Campus365. No licence is given for the rest of this repository.
