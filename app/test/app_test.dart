import 'package:flutter/services.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:shared_preferences_platform_interface/in_memory_shared_preferences_async.dart';
import 'package:shared_preferences_platform_interface/shared_preferences_async_platform_interface.dart';
import 'package:studyroom/app.dart';
import 'package:studyroom/widgets/study_icon.dart';

Future<void> _loadFonts() async {
  final baloo = FontLoader('BalooDa2')
    ..addFont(rootBundle.load('assets/fonts/BalooDa2.ttf'));
  final hind = FontLoader('HindSiliguri')
    ..addFont(rootBundle.load('assets/fonts/HindSiliguri-Regular.ttf'));
  await Future.wait([baloo.load(), hind.load()]);
}

void main() {
  setUp(() {
    SharedPreferencesAsyncPlatform.instance =
        InMemorySharedPreferencesAsync.empty();
  });

  Future<void> start(WidgetTester tester, {double textScale = 1}) async {
    tester.view.physicalSize = const Size(360, 740);
    tester.view.devicePixelRatio = 1;
    tester.platformDispatcher.textScaleFactorTestValue = textScale;
    addTearDown(tester.view.reset);
    addTearDown(tester.platformDispatcher.clearAllTestValues);
    await tester.runAsync(_loadFonts);
    await tester.pumpWidget(const ProviderScope(child: StudyRoomApp()));
    for (var i = 0; i < 5; i++) {
      await tester.runAsync(
        () => Future<void>.delayed(const Duration(milliseconds: 50)),
      );
      await tester.pump(const Duration(milliseconds: 100));
    }
  }

  testWidgets('search narrows the list and says when nothing matches', (
    tester,
  ) async {
    await start(tester);
    expect(find.text('Unit A Sprint Crew'), findsOneWidget);
    await tester.enterText(find.byType(TextField), 'rajshahi');
    await tester.pumpAndSettle();
    expect(find.text('English Café'), findsOneWidget);
    expect(find.text('Unit A Sprint Crew'), findsNothing);
    await tester.enterText(find.byType(TextField), 'zzz');
    await tester.pumpAndSettle();
    expect(find.textContaining('No library matches'), findsOneWidget);
  });

  testWidgets('the light and dark switch works', (tester) async {
    await start(tester);
    Brightness mode() =>
        Theme.of(tester.element(find.byType(TextField))).brightness;
    expect(mode(), Brightness.light);
    await tester.tap(
      find.byWidgetPredicate((w) => w is StudyIcon && w.name == 'moon'),
    );
    await tester.pump(); // Let the saved setting be read and written.
    await tester.pump(const Duration(seconds: 1));
    expect(mode(), Brightness.dark);
  });

  testWidgets('nothing overflows on a small phone with large text', (
    tester,
  ) async {
    await start(tester, textScale: 1.3);
    expect(tester.takeException(), isNull);
  });
}
