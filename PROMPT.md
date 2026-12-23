# Build StudyRoom with an AI coding tool

Use this with Claude Code, Cursor or a similar tool. Open this repository's folder in the tool first, so that it can read every file.

1. Send the **starting prompt** once.
2. Send the **build steps** one at a time. Run the app on your phone after each step, and save your work with a commit.
3. When something looks wrong, use the **fixing prompt**.

You need the [Flutter SDK](https://docs.flutter.dev/get-started/install), version 3.50 or newer, and an Android phone or emulator. Building for iPhone also needs a Mac.

---

## Starting prompt

```text
You are building StudyRoom by Campus365, a real Flutter app for Android and iOS.

The student opens a real Google map of Bangladesh with study libraries at real places. They search, tap a library and walk into a 3D room where students sit at desks and in a study group. Inside they can read, practise, take a mock test, flip flash cards, battle, ask doubts and talk to CampusMate AI. Their engagement, progress and performance are tracked in a playful way. A library's owner can add files, links, videos and notes. The look is clean, colourful and friendly, with light and dark modes.

Before writing any code:
1. Read AGENTS.md and docs/PROJECT.md in full.
2. Look at every picture in docs/screens.
3. Read app/lib and app/test, and the message list at the top of app/assets/library3d/bridge.js.
4. Run "flutter pub get", "flutter analyze" and "flutter test" inside app/.

Then tell me, in simple words: what already works, anything in the specification that is unclear, and which decisions you need from me. Do not start building yet.

From then on I will send one build step at a time. For each step: write the code and its tests, run the checks in AGENTS.md, compare your screens with docs/screens, and finish by telling me what works, what I should try on my phone, and what is still sample. Do not start the next step until I ask.
```

---

## Build steps

### Step 1: Run the starter on a phone

```text
Do build step 1. Run the existing app on my connected Android phone and fix anything that stops it from building. Open three different libraries and check that the 3D room appears, turns with a finger, zooms with two fingers and reports taps on its nine labels. Pause the 3D room when the app goes to the background or another screen covers it.

Add the proper app name "StudyRoom" and an app icon made from app/assets/logo.svg on both platforms.

Done when:
- The app opens on my phone, and My library and at least two others show the 3D room.
- Turning light and dark mode on and off changes the 3D room too.
- If the 3D room cannot load, the message and the tool dock still work.
```

### Step 2: The Google map home

```text
Do build step 2. Read "Map" in docs/PROJECT.md. Build the RoomMaps home with google_maps_flutter: a full-screen map with the header, search box and subject chips on top, and room cards that swipe along the bottom.

Set up the key so that it never enters git: android/local.properties for Android, and an ignored xcconfig file for iOS. If there is no key, show the current list of cards instead of an empty map. Then give me exact steps to create a key, limit it to this app and add it.

Done when:
- Ten pins sit at the places in app/assets/seed/rooms.json. Close pins join into a group, and tapping the group zooms in.
- Tapping a pin selects its card, and swiping the cards moves the map.
- Search and subject chips filter pins and cards together.
- Tapping a place name opens that place in the Google Maps app.
- The app never asks for my location.
- The key is not in "git status" or in any committed file.
```

### Step 3: Save progress on the phone

```text
Do build step 3. Read "Data" and "Points and levels" in docs/PROJECT.md. Add a local database with drift for the student's profile, answers, study minutes, points, streak, quests, notes read, cards learned, joined rooms and my own library. Put it behind repositories, and record each action as an event with its own id so that it can be sent to a server later without counting twice.

Add the first-run screen: choose a nickname, a colour and one of the six characters. A new student starts at zero with no made-up history.

Done when:
- Closing and reopening the app keeps everything.
- Tests cover levels, streaks across midnight, quests that can be earned only once a day, and a new day starting.
- The 3D room shows my own character, my level and my real week on its wall screen.
```

### Step 4: Read and flash cards

```text
Do build step 4. Read "Read" and "Flash cards" in docs/PROJECT.md. Build the Read panel with search, the three-page note reader and the materials list. Build the flash card deck with a flip, swipe right for known and swipe left to see again.

Done when:
- When I tap Read or its 3D label, my character walks to the shelf and then the panel opens.
- Finishing a note gives points the first time only.
- Cards I know are remembered, and unknown cards come back.
- Swiping has buttons that do the same thing.
```

### Step 5: Practice

```text
Do build step 5. Read "Practice" in docs/PROJECT.md. Build five-question practice sets by subject, with the answer and a reason after each question, a running character on a track, a count of answers in a row, a result screen, and "Fix past mistakes".

Done when:
- A wrong answer is saved to fix later, and leaves that list once I answer it correctly.
- The correct answer is shown with colour, an icon and words.
- Points, streak and the "Finish a practice or battle" quest update once.
```

### Step 6: Mock test

```text
Do build step 6. Read "Mock test" in docs/PROJECT.md. Build the ten-question, six-minute test with a question palette, answers that can be changed or cleared, and quarter-mark negative marking.

Done when:
- The clock uses the real end time, so leaving the app does not stop it. When time runs out, the test submits itself.
- If the app closes during a test, I can return to it with my answers saved.
- The result shows marks, right, wrong and blank, compares with my last test, and lets me open every answer.
- Tests cover blanks, all wrong, and time running out.
```

### Step 7: Battle

```text
Do build step 7. Read "Battle" in docs/PROJECT.md. Build a five-question battle with 15 seconds each. Until the server exists, the opponent is a practice bot, and the app must clearly say so. Put the opponent behind an interface, so that a live opponent can replace it later.

Done when:
- Both characters race on tracks and faster correct answers score more.
- Time running out counts as a miss and shows the answer.
- Win, lose and tie screens all work.
```

### Step 8: My progress

```text
Do build step 8. Read "Progress" in docs/PROJECT.md. Build three rings, Engagement, Progress and Performance. Tapping a ring opens its details: minutes by day, streak and quests, learning by subject, level, correct answers by subject, and mock test marks.

Done when:
- Every number comes from saved activity. Nothing is made up.
- Each chart responds to a tap, has text values and reads well with a screen reader.
- A new student sees a friendly first step instead of empty charts.
- The weakest subject has a Practise button. It appears only after ten answers in that subject.
```

### Step 9: My library

```text
Do build step 9. Read "My library" in docs/PROJECT.md. The owner can add a file, link, video or note, edit the name, tags and wall colour, and move the library on the map with a fixed pin in the centre and a "Place it here" button.

Done when:
- Files open on the phone, links and videos open safely, and only https links are accepted.
- Each material appears as a book on the new arrivals table in the 3D room.
- Removing a material can be undone.
- Files larger than 20 MB or of an unsupported type are refused with a clear message.
```

### Step 10: Connect the Campus365 server

```text
Do build step 10. Read "Server" in docs/PROJECT.md. First show me the list of requests the app needs and ask me for the real Campus365 API documentation. Do not invent addresses. When I give it to you, add a server version of each repository, with sign-in, secure token storage, offline use and safe repeat sending of saved events.

Done when:
- The app works offline and catches up when it is online again, without counting anything twice.
- Points and battle results are decided by the server, not by the phone.
- The sample version still works for tests.
- Signing out removes private data from the phone.
```

### Step 11: Live rooms, doubts and CampusMate

```text
Do build step 11. Read "Doubts and suggestions", "CampusMate", "Group study" and "Safety" in docs/PROJECT.md. Connect live presence, the room feed, doubts, suggestions, group messages and CampusMate to the server. CampusMate must go through our server. No AI key may be in the app.

Done when:
- Every post, message, library, material and person can be reported, and people can be blocked. Reports reach a real review page.
- CampusMate shows its answer as it arrives, can be stopped, answers in Bangla or English, and says it can make mistakes.
- Slow, offline and daily-limit cases have clear messages.
```

### Step 12: Ready for Google Play

```text
Do build step 12. Read "Safety" and "Release" in docs/PROJECT.md. Check the latest Google Play rules online before you start. Prepare a signed release build, daily reminder notifications that the student can choose, Bangla and English interface text, crash reports without personal data, a privacy policy page, account deletion inside the app and on the web, store pictures and a store description.

Done when:
- The release build runs smoothly on a low-cost Android phone with 3 GB of memory. Tell me the numbers you measured.
- The checks in AGENTS.md pass, and every screen has been tried in light, dark and large text.
- You give me a short list of what only I can do in the Play Console.
```

---

## Fixing prompt

```text
Something is wrong.
Where: [screen and what I tapped]
What I saw: [describe it, or attach a screenshot]
What I expected: [describe it]

Find the cause before changing anything. Fix that cause with the smallest change, add a test that would have caught it, run the checks in AGENTS.md and tell me what was wrong in simple words.
```
