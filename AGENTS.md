# Rules for AI coding tools

StudyRoom by Campus365 is a Flutter app for students in Bangladesh preparing for university admission. They find 3D study libraries on a real map, walk in and study.

- `docs/PROJECT.md` is the specification. Read the sections a step names before you write code.
- `prototype/` is the working web version. When the specification is unclear, copy what the prototype does.
- `docs/screens/` shows how each screen should look.
- `app/` is the Flutter app. All your work happens there.
- `PROMPT.md` has the build steps. Do one step at a time.

## Commands, run inside `app/`

```sh
flutter pub get
dart format lib test
flutter analyze
flutter test
flutter run
```

A step is finished only when `flutter analyze` reports no issues, all tests pass, and you have checked the step's "Done when" list.

## Things you may get wrong

- This project uses Flutter 3.50. Material is now a separate package: import `package:material_ui/material_ui.dart`, never `package:flutter/material.dart`.
- Check package documentation for the version in `pubspec.lock` before using an API. Do not rely on memory.
- Riverpod is version 3. Use `Notifier` and `AsyncNotifier`, not `StateNotifier`.
- The app supports Android and iOS only. The 3D library and the map do not run on desktop.

## Code

- Layers: `features` (screens) use `state` (providers), which use `data` (repositories) and `domain` (rules). Screens never read files, storage or the network directly.
- Every game number lives in `lib/domain/rules.dart`, with a test.
- Every colour comes from `lib/theme/tokens.dart`, or from the content itself (room walls, subjects, tools).
- Keep the 3D library in `assets/library3d`. Do not rewrite it in Dart.
- Ask before adding a package.
- Prefer small files and plain names. No dead code and no commented-out code.

## Words and design

- Interface text is short, warm and plain. Bangla and English content must both display correctly.
- Every tap target is at least 44 by 44. Text must work at 1.3 times size on a 360 wide phone without overflow.
- When the phone asks for reduced motion, skip walking, bouncing and confetti.
- Never show meaning by colour alone. Correct and wrong answers also have an icon and words.

## Never

- Never commit keys, passwords, `local.properties`, signing files or real student data. This repository is public.
- Never put an AI key in the app. CampusMate goes through the Campus365 server.
- Never show a student's real name, phone number or live location. Other people see nicknames only.
- Never call sample questions real past papers.
- Never suggest that a university runs or supports a library.
- Never fake a working feature. If the server is missing, use the sample repository and label it as sample.
