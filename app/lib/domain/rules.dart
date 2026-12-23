import 'dart:math';

/// Every number in the game. Pure Dart, so it is easy to test.
abstract final class Rules {
  static const pointsPerCorrect = 10;
  static const pointsPerDeck = 10;
  static const pointsPerNote = 10;
  static const pointsPerMaterial = 10;
  static const pointsPerQuest = 20;
  static const pointsPerFocus = 25;

  static const setLength = 5;
  static const battleSeconds = 15;
  static const mockLength = 10;
  static const mockMinutes = 6;
  static const mockPenalty = .25;
  static const focusMinutes = 25;
  static const dailyGoalMinutes = 30;

  static int level(int points) => points ~/ 100 + 1;

  static int pointsToNextLevel(int points) => 100 - points % 100;

  /// Battle score for one answer: 10 for being right, up to 5 more for speed.
  static int battleScore({required bool correct, required double seconds}) =>
      correct ? 10 + max(0, ((battleSeconds - seconds) / 3).round()) : 0;

  /// The streak after a set is finished on [today].
  static int streakAfter({
    required int streak,
    required DateTime? lastPlayed,
    required DateTime today,
  }) => switch (_daysBetween(lastPlayed, today)) {
    0 => streak,
    1 => streak + 1,
    _ => 1,
  };

  /// The streak to show on [today], before anything is finished.
  static int streakShown({
    required int streak,
    required DateTime? lastPlayed,
    required DateTime today,
  }) => (_daysBetween(lastPlayed, today) ?? 2) <= 1 ? streak : 0;

  static int? _daysBetween(DateTime? a, DateTime b) => a == null
      ? null
      : DateTime.utc(
          b.year,
          b.month,
          b.day,
        ).difference(DateTime.utc(a.year, a.month, a.day)).inDays;
}

/// The mark for a mock test. A null answer was left blank.
class MockResult {
  MockResult(List<int> correct, List<int?> given)
    : assert(correct.length == given.length),
      total = correct.length,
      right = _count(correct, given, (a, b) => a == b),
      wrong = _count(correct, given, (a, b) => b != null && a != b);

  final int total, right, wrong;

  int get blank => total - right - wrong;
  double get mark => right - wrong * Rules.mockPenalty;
  int get percent => total == 0 ? 0 : max(0, (mark / total * 100).round());

  static int _count(List<int> a, List<int?> b, bool Function(int, int?) test) =>
      [
        for (var i = 0; i < a.length; i++)
          if (test(a[i], b[i])) i,
      ].length;
}
