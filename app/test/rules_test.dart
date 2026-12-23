import 'package:flutter_test/flutter_test.dart';
import 'package:studyroom/domain/rules.dart';

void main() {
  test('a level is 100 points', () {
    expect(Rules.level(0), 1);
    expect(Rules.level(99), 1);
    expect(Rules.level(100), 2);
    expect(Rules.pointsToNextLevel(260), 40);
  });

  test('a fast battle answer earns more', () {
    expect(Rules.battleScore(correct: true, seconds: 0), 15);
    expect(Rules.battleScore(correct: true, seconds: 15), 10);
    expect(Rules.battleScore(correct: false, seconds: 0), 0);
  });

  test('a streak grows daily, holds within a day and restarts after a gap', () {
    int after(DateTime? last) => Rules.streakAfter(
      streak: 6,
      lastPlayed: last,
      today: DateTime(2027, 1, 1, 0, 5),
    );
    expect(after(DateTime(2026, 12, 31, 23, 55)), 7);
    expect(after(DateTime(2027)), 6);
    expect(after(DateTime(2026, 12, 30)), 1);
    expect(after(null), 1);
  });

  test('a missed day shows a streak of zero', () {
    int shown(DateTime last) => Rules.streakShown(
      streak: 6,
      lastPlayed: last,
      today: DateTime(2027, 1, 3),
    );
    expect(shown(DateTime(2027, 1, 2)), 6);
    expect(shown(DateTime(2027, 1, 1)), 0);
  });

  test(
    'a mock test takes a quarter mark per wrong answer, none for a blank',
    () {
      final r = MockResult([0, 1, 2, 3], [0, 0, null, 3]);
      expect((r.right, r.wrong, r.blank), (2, 1, 1));
      expect(r.mark, 1.75);
      expect(r.percent, 44);
      expect(MockResult([0, 1], [1, 0]).percent, 0);
    },
  );
}
