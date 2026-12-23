import 'package:material_ui/material_ui.dart';

/// Every colour in the app comes from here. Values match the prototype.
@immutable
class Tokens extends ThemeExtension<Tokens> {
  const Tokens({
    required this.bg,
    required this.soft,
    required this.ink,
    required this.mute,
    required this.line,
    required this.blue,
    required this.blueEdge,
    required this.onBlue,
    required this.ok,
    required this.okBg,
    required this.no,
    required this.noBg,
    required this.streakBg,
    required this.streakInk,
  });

  final Color bg, soft, ink, mute, line, blue, blueEdge, onBlue;
  final Color ok, okBg, no, noBg, streakBg, streakInk;

  static const sun = Color(0xFFFFC20A);
  static const sunEdge = Color(0xFFD29400);
  static const onSun = Color(0xFF3A2300);
  static const coral = Color(0xFFFF4D5E);
  static const mint = Color(0xFF00C9A0);
  static const violet = Color(0xFF7C3AED);

  static const light = Tokens(
    bg: Color(0xFFFFFFFF),
    soft: Color(0xFFF2F5FF),
    ink: Color(0xFF171A3A),
    mute: Color(0xFF565B80),
    line: Color(0xFFE1E6F7),
    blue: Color(0xFF0057E0),
    blueEdge: Color(0xFF003FA6),
    onBlue: Color(0xFFFFFFFF),
    ok: Color(0xFF007A5E),
    okBg: Color(0xFFD9F8EE),
    no: Color(0xFFC81E3A),
    noBg: Color(0xFFFFE3E6),
    streakBg: Color(0xFFFFF0C2),
    streakInk: Color(0xFF7A4300),
  );

  static const dark = Tokens(
    bg: Color(0xFF12152E),
    soft: Color(0xFF1D2145),
    ink: Color(0xFFF3F4FF),
    mute: Color(0xFFB3B8DC),
    line: Color(0xFF2F3563),
    blue: Color(0xFF4D8DFF),
    blueEdge: Color(0xFF2B5FC4),
    onBlue: Color(0xFF0B1030),
    ok: Color(0xFF3FE0B8),
    okBg: Color(0xFF123F3D),
    no: Color(0xFFFF8B98),
    noBg: Color(0xFF4A1C33),
    streakBg: Color(0xFF4A3A10),
    streakInk: Color(0xFFFFD666),
  );

  /// The soft backdrop behind a room picture.
  static Color tint(Color wall, Brightness b) => b == Brightness.dark
      ? Color.lerp(wall, const Color(0xFF141738), .76)!
      : Color.lerp(wall, Colors.white, .58)!;

  @override
  Tokens copyWith() => this;

  @override
  Tokens lerp(Tokens? other, double t) => t < .5 ? this : other ?? this;
}

extension TokensX on BuildContext {
  Tokens get t => Theme.of(this).extension<Tokens>()!;
}
