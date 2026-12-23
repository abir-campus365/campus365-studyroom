import 'dart:io';

import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:studyroom/data/study_repository.dart';

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();
  final repo = SeedStudyRepository(rootBundle);

  test('every library has a place in Bangladesh and both pictures', () async {
    final rooms = await repo.rooms();
    expect(rooms, hasLength(10));
    expect(rooms.where((r) => r.mine), hasLength(1));
    for (final r in rooms) {
      expect(r.lat, inInclusiveRange(20.5, 26.7), reason: r.name);
      expect(r.lng, inInclusiveRange(88, 92.7), reason: r.name);
      for (final b in Brightness.values) {
        expect(File(r.picture(b)).existsSync(), isTrue, reason: r.name);
      }
    }
  });

  test('every question has one valid answer and a reason', () async {
    final questions = await repo.questions();
    expect(questions.map((q) => q.id).toSet(), hasLength(questions.length));
    for (final q in questions) {
      expect(q.options.toSet(), hasLength(4), reason: q.id);
      expect(q.answer, inInclusiveRange(0, 3), reason: q.id);
      expect(q.why, isNotEmpty, reason: q.id);
    }
  });

  test('search looks at names, subjects, places and materials', () async {
    final rooms = await repo.rooms();
    List<String> find(String q) => [
      for (final r in rooms)
        if (r.matches(q)) r.id,
    ];
    expect(find('rajshahi'), ['eng']);
    expect(find('Curzon physics'), ['a']);
    expect(find('সাহিত্য'), ['ban']);
    expect(find('zzz'), isEmpty);
  });

  test('all nine study tools are listed', () async {
    expect((await repo.tools()).map((t) => t.key), [
      'read', 'practice', 'mock', 'cards', 'battle', //
      'forum', 'ai', 'stats', 'group',
    ]);
  });
}
