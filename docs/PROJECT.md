# StudyRoom by Campus365: project file

This is the full specification for the Flutter app. The working web version is in `prototype/`, pictures of every screen are in `docs/screens/`, and the build steps are in `PROMPT.md`.

**Contents:** [Idea](#idea) · [What is in the starter](#what-is-in-the-starter) · [Screens](#screens) · [Map](#map) · [Library](#library) · [Read](#read) · [Practice](#practice) · [Mock test](#mock-test) · [Flash cards](#flash-cards) · [Battle](#battle) · [Doubts and suggestions](#doubts-and-suggestions) · [Group study](#group-study) · [CampusMate](#campusmate) · [Progress](#progress) · [Points and levels](#points-and-levels) · [My library](#my-library) · [Design](#design) · [Code structure](#code-structure) · [Data](#data) · [Server](#server) · [Safety](#safety) · [Release](#release) · [Still to decide](#still-to-decide)

## Idea

**For:** students in Bangladesh preparing for university admission tests, in Bangla and English.

**Promise:** studying alone feels like walking into a friendly library full of people.

**The main loop:** open the map → walk into a library → do one short set → see the library and your progress grow → come back tomorrow.

The app must stay very simple: three tabs, one main action on each screen, and no menus inside menus.

**First public version:** the map, the 3D library, reading, practice, mock tests, flash cards, bot battles, progress, and one library for each student. Live people, live battles, posts and CampusMate need the server and come after.

## What is in the starter

| Part | State |
|---|---|
| App shell, three tabs, light and dark themes, fonts, icons | Working |
| Library cards and search across name, tags, place and materials | Working |
| 3D library page and its two-way messages | Tested in Chrome, not yet on a phone |
| Flutter screen that hosts the 3D library | Written, not yet run on a phone |
| Points, levels, streaks, battle and mock test rules | Working, with tests |
| Sample content: 10 libraries, 36 questions, 9 notes, 10 posts | Ready in `app/assets/seed` |
| Google map, study tools, saving, server | Not built. See `PROMPT.md` |

Built with Flutter 3.50.4 and Dart 3.14.4. Exact package versions are in `app/pubspec.lock`.

## Screens

| Picture | Screen | Opens from |
|---|---|---|
| [01](screens/01-map.jpg), [02](screens/02-map-bangladesh.jpg), [03](screens/03-map-dark.jpg) | RoomMaps, the home | First tab |
| [04](screens/04-library.jpg), [15](screens/15-my-library-dark.jpg) | 3D library | Enter on a card, or the My library tab |
| [05](screens/05-read.jpg), [14](screens/14-notes.jpg) | Read, and the note reader | Read |
| [06](screens/06-doubts.jpg) | Doubts and suggestions | Doubts |
| [07](screens/07-campusmate.jpg) | CampusMate | CampusMate |
| [08](screens/08-group-study.jpg) | Group study | Room title, activity line, or the table label |
| [09](screens/09-battle-choose.jpg) | Choose who to battle | Battle, or tapping a student |
| [10](screens/10-practice-question.jpg), [11](screens/11-practice-answer.jpg) | Question and answer | Practice and Battle |
| [12](screens/12-mock-test.jpg) | Mock test | Mock test |
| [13](screens/13-flash-card.jpg) | Flash card | Flash cards |
| [16](screens/16-add-material.jpg), [17](screens/17-edit-library.jpg) | Add material, edit library | My library only |
| [18](screens/18-progress-engagement.jpg), [19](screens/19-progress-progress.jpg), [20](screens/20-progress-performance.jpg) | My progress | Third tab, or Progress in a library |

Tool panels rise from the bottom and leave the top of the 3D room visible. Questions, tests, cards and notes fill the screen. The phone's Back button closes the top layer first.

## Map

- Use [`google_maps_flutter`](https://pub.dev/packages/google_maps_flutter). Google lists its mobile Maps SDK with an [unlimited free usage cap](https://developers.google.com/maps/billing-and-pricing/pricing) (checked December 2026), but the Google Cloud project still needs billing turned on. Check the price of any other Google service, such as place search, before adding it.
- **First view:** central Dhaka, longitude 90.397, latitude 23.728, zoom about 15, slightly tilted. The globe button shows all of Bangladesh. The house button goes to my library.
- **Limits:** keep the camera inside longitude 86.2 to 94.5 and latitude 19.2 to 27.8.
- **Pins:** zoomed in, a pin is the small picture of the room with its name and number of people. Zoomed out, it is a coloured drop with the subject icon. Close pins become a group that says, for example, "6 libraries". Draw pin images once and keep them.
- **Cards:** one card per library, linked both ways with the pins. Each has the room picture, name, place, latest activity, live count and an Enter button.
- **Search:** name, tags, place and material titles. Every typed word must match. Subject chips work together with search. If nothing matches, say so and offer to clear the search.
- **Place names** open the location in Google Maps.
- **Privacy:** show libraries, never where students are. The app does not need the location permission.
- Keep the Google logo and legal text visible above the cards.
- **Key:** store it outside git. Limit it to this app's package name and signing certificate on Android, to its bundle ID on iOS, and to the Maps SDKs only. Remember that Google Play signs the released app with its own certificate, so add that one too.

## Library

A warm 3D room with desks, a group table, shelves, an exam booth, a battle stage, a flash card table, a notice board and the CampusMate robot. Up to nine students are visible, plus me.

- It runs from `app/assets/library3d` in a web view inside the app. It needs no internet connection. `bridge.js` lists every message.
- One finger turns the room and two fingers zoom. Nine labels mark the study places.
- Tapping a label or a dock button makes my character walk there. The panel opens on arrival, or within 1.5 seconds in any case.
- Tapping a student offers Battle and Cheer.
- Small bubbles appear above people when something happens. The latest activity shows on one line.
- The wall screen shows my last seven days and my level. The shelf table shows one book for each material, up to ten.
- A 25-minute focus timer sits at the top and keeps going when the app is closed.
- Pause drawing when a full screen covers the room or the app is in the background.
- If 3D fails, show a short message. The dock must always work.

**Prizes in my library by level:** 4 a cat, 5 a globe, 6 fairy lights. Plants and lamps are always there. More prizes can be added in `lib3d.js`.

## Read

- **Quick notes:** short lessons of three pages, with one idea on each page. The last button is Finish. The first finish earns points.
- "Ask CampusMate about this" sends the page topic to CampusMate.
- **Materials:** the library's files, links, videos and notes, with search.

## Practice

- Five questions from one subject at the student's own pace, with a reason after every answer.
- The question set comes from the library's subjects. Prefer questions the student has not answered correctly yet.
- Show answers in a row from two upwards.
- Wrong answers go to "Fix past mistakes" and leave when answered correctly.
- The result shows the score, points earned, and "Go again".

## Mock test

- Ten questions, six minutes, one mark each, minus 0.25 for a wrong answer and zero for a blank.
- A numbered palette shows answered questions. Tapping a chosen answer again clears it.
- Percent is the mark divided by the number of questions, never below zero.
- The end time is saved, so leaving the app does not stop the clock.
- The result compares with the last test and opens every answer with its reason.
- Before launch, set question count, time and negative marking for each university and unit from its official notice, with the year.

## Flash cards

- The front has the question, and the back has the answer and the reason.
- Tap to flip. Swipe right for "I know it" and left for "See again". Buttons do the same.
- Cards marked "See again" return at the end of the deck. Known cards come last next time.
- Later improvement: show cards again after 1, 3, 7 and 14 days.

## Battle

- Five questions, 15 seconds each. A correct answer earns 10, plus up to 5 for speed.
- The higher total wins, and equal totals are a tie.
- **Bot:** clearly labelled "Practice bot", with a believable delay and about 60% correct.
- **Live, later:** both players get the same questions, the server keeps time and score, and a lost connection allows ten seconds to return.
- Losing never takes points away.

## Doubts and suggestions

- Two lists: **Doubts**, filtered by the library's subjects, and **Suggestions** for the library's owner.
- Students can post, vote once, reply, and mark their own doubt as solved.
- Each doubt has "Ask CampusMate to explain". AI replies are always labelled.
- Show my posts first, then the most voted.

## Group study

- Shows who is here, recent activity and short messages. Joining is needed to write.
- Students can cheer an activity once.
- There are no private messages in the first version.

## CampusMate

- A warm study helper that answers in the language the student uses.
- Short, step-by-step answers in plain text. It says when it is unsure and never claims a question is from a real paper.
- The app sends the conversation, the library's subject and the student's accuracy by subject to the **Campus365 server**. The server adds the instructions, calls the AI and streams the answer back. The key stays on the server.
- Do not send names, phone numbers or location to the AI.
- The server applies a daily limit for each student. The app shows how many questions remain.
- Always show "It can make mistakes, so check important facts" and a report button.
- Offer starters: explain one key idea, make a seven-day plan, quiz me on my weakest subject, and avoid negative marks.

## Progress

| Ring | What it measures | Details after a tap |
|---|---|---|
| Engagement | Minutes studied today out of 30 | Minutes by day, questions, cards, streak, quests |
| Progress | Questions answered correctly at least once and notes finished, out of all | The same by subject, plus library level |
| Performance | Correct answers out of all answers | The same by subject, weakest subject, mock test marks |

- Count minutes only when a library or study tool is open and on screen.
- Name a weakest subject only after ten answers in it.
- The weekly league starts only with real people. Use nicknames, and let students leave it.

## Points and levels

These numbers are in `app/lib/domain/rules.dart`.

| Action | Points |
|---|---|
| Correct answer | 10 |
| Finish a deck, a note for the first time, or add a material | 10 |
| Daily quest | 20 each |
| Finish a 25-minute focus session | 25 |

- Every 100 points is one level.
- **Daily quests:** finish a practice or battle, add one material, and cheer someone. Each counts once a day.
- **Streak:** finishing one set a day keeps it. It grows by one each day and restarts after a missed day. Days follow Bangladesh time.
- Limit points for adding materials to three a day, so that nobody adds empty items for points.
- There is no gambling, no paid advantage and no message that shames a student for missing a day.

## My library

- Each student has one library, with a name, up to six tags, a place name, a wall colour and a map position.
- Moving it: the map moves under a fixed centre pin, then "Place it here". Say clearly that the place is public and should not be a home address.
- **Materials:** file (PDF, picture or document, up to 20 MB), https link, https video link, or note.
- New libraries are private until checked, then public.
- Removing a material offers Undo.

## Design

**Feeling:** bright, calm and playful. White space, one strong blue, and colour from the rooms and subjects.

| Name | Light | Dark | Use |
|---|---|---|---|
| bg | `#FFFFFF` | `#12152E` | Page |
| soft | `#F2F5FF` | `#1D2145` | Quiet areas |
| ink | `#171A3A` | `#F3F4FF` | Text |
| mute | `#565B80` | `#B3B8DC` | Second text |
| line | `#E1E6F7` | `#2F3563` | Borders |
| blue | `#0057E0` | `#4D8DFF` | Main action |
| ok | `#007A5E` | `#3FE0B8` | Correct |
| no | `#C81E3A` | `#FF8B98` | Wrong |

Subject, tool, wall and character colours are in `app/assets/seed/catalog.json`.

- **Fonts:** Baloo Da 2 for headings and buttons, Hind Siliguri for text. Both include Bangla.
- **Sizes:** title 29, sheet title 25, card title 19, text 16, small 14.
- **Corners:** cards 24, buttons 17, sheets 30 at the top.
- **Buttons:** a 4-point darker edge underneath, which disappears as the button sinks.
- **Icons:** line icons in `app/assets/icons`, 22 by default.
- **Characters:** `app/assets/avatars/0.svg` to `5.svg`. Replace the colour `#c0ffee` with the student's colour.
- **Room pictures:** `app/assets/rooms`, light and dark, for the ten samples. For new libraries, pick the closest wall colour until the server makes pictures.
- **Movement:** 80 ms for buttons, about 280 ms for sheets, and confetti only for wins and levels.

## Code structure

```text
app/lib/
  main.dart, app.dart      start, routes, tab bar
  theme/                   colours and text styles
  domain/                  rules with no Flutter code
  data/                    models and repositories
  state/                   Riverpod providers
  widgets/                 shared pieces
  features/map/            home, cards, search
  features/library/        3D room and dock
  features/progress/       rings and charts
  features/...             one folder for each new tool
```

Packages to add when a step needs them: `drift` (saving), `file_picker` (materials), `dio` and `flutter_secure_storage` (server), `flutter_local_notifications` (reminders). Read each package's current guide first.

## Data

| Thing | Fields |
|---|---|
| Profile | id, nickname, colour, style, points |
| Library | id, owner, name, tags, wall colour, latitude, longitude, place, level, status |
| Material | id, library, kind, title, address or text, size, status |
| Question | id, subject, text, four options, answer, reason, language, source, reviewed by |
| Note | id, subject, title, pages |
| Attempt | id, question, chosen option, correct, mode, seconds, time |
| Test | id, questions, answers, end time, mark, percent |
| Card state | question, known, next date |
| Day | date, minutes, questions, correct, cards, quests |
| Post | id, kind, subject, library, author, text, votes, solved, status |
| Reply | id, post, author, text, from AI |
| Event | id made on the phone, type, details, time, sent |

Save every action as an **event** with an id made on the phone. The server ignores an id it has already seen, so repeat sending is safe.

Sample questions are for testing. Each real question needs a source and a subject teacher's check before launch.

## Server

The app should use the existing Campus365 accounts and server. **The list below is a proposal, not the real API.** Confirm every address, field and sign-in method with whoever maintains the Campus365 server before building step 10.

| Need | Proposed request |
|---|---|
| Sign in, refresh, sign out | Use the existing Campus365 method |
| Libraries in the map area, with search | `GET /studyroom/libraries?bounds=&q=&tag=` |
| One library | `GET /studyroom/libraries/{id}` |
| Create, change or move my library | `PUT /studyroom/me/library` |
| Add or remove a material | `POST` and `DELETE /studyroom/me/library/materials` |
| Questions and notes | `GET /studyroom/questions`, `GET /studyroom/notes` |
| Send saved events | `POST /studyroom/events` |
| My progress | `GET /studyroom/me/progress` |
| Posts, replies and votes | `/studyroom/posts` |
| Report or block | `POST /studyroom/reports`, `POST /studyroom/blocks` |
| CampusMate, as a stream | `POST /studyroom/campusmate` |
| Who is here, activity and battles | One live connection for each library |
| Delete my account | `DELETE /studyroom/me` |

- The server decides points, levels, league places and battle results.
- Questions for live battles arrive without their answers.
- Uploaded files are scanned and opened through links that expire.
- People counts and activity must be real. If nobody is present, show an inviting empty room, not invented students.

## Safety

Many students will be under 18, so these are launch requirements.

- Show nicknames only. Block phone numbers and links in public posts from new accounts.
- Every library, material, post, reply, message, AI answer and person can be reported. People can be blocked. Someone at Campus365 reviews reports. See Google Play's [rules for content made by users](https://support.google.com/googleplay/android-developer/answer/9876937?hl=en).
- Libraries at universities are made by students and are **not run by those institutions**. Say this in the app. Get permission before using a university's name or logo as if it were a partner.
- Collect only what the app uses. Explain it in a simple privacy policy, and get advice on consent for students under 18 in Bangladesh.
- Owners may add only material they have the right to share. Copied books and paid course files must be removed when reported.
- Offer account deletion [inside the app and on the web](https://support.google.com/googleplay/android-developer/answer/13327111?hl=en).

## Release

- **Android first**, then iPhone. App id in the starter: `app.campus365.studyroom`. It cannot change after the first release, so confirm it first.
- New Google Play apps must [target Android 16, API level 36](https://support.google.com/googleplay/android-developer/answer/11926878?hl=en), as of December 2026. Check again before release.
- **Targets on a phone with 3 GB of memory:** opens in under 3 seconds, the 3D room in under 4 seconds, and turning the room stays at about 30 frames a second. If it does not, first reduce shadows and pixel ratio in `lib3d.js`.
- On iPhone, check that the wall screen in the 3D room uses the right font, because the page loads that font from a neighbouring folder.
- **Test before launch** with 10 to 20 real students. Watch whether they find a library, finish a set and return the next day.

## Still to decide

| Question | Suggested answer until decided |
|---|---|
| Sign in with existing Campus365 accounts? | Yes, with a guest mode for trying the app |
| Free or paid? | Free in the first version |
| Who writes and checks questions? | One named teacher for each subject |
| Who reviews reports? | One named person, with a daily check |
| Interface language at launch? | English and Bangla, chosen on first run |
