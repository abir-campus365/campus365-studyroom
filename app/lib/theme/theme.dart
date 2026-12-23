import 'package:material_ui/material_ui.dart';

import 'tokens.dart';

ThemeData studyTheme(Brightness brightness) {
  final t = brightness == Brightness.dark ? Tokens.dark : Tokens.light;
  TextStyle head(double size, [FontWeight w = FontWeight.w700]) => TextStyle(
    fontFamily: 'BalooDa2',
    fontFamilyFallback: const ['HindSiliguri'],
    fontSize: size,
    height: 1.15,
    letterSpacing: 0,
    fontWeight: w,
    fontVariations: [FontVariation.weight(w.value.toDouble())],
    color: t.ink,
  );
  TextStyle body(double size, [FontWeight w = FontWeight.w400]) => TextStyle(
    fontFamily: 'HindSiliguri',
    fontSize: size,
    height: 1.45,
    letterSpacing: 0,
    fontWeight: w,
    color: t.ink,
  );
  return ThemeData(
    brightness: brightness,
    scaffoldBackgroundColor: t.bg,
    fontFamily: 'HindSiliguri',
    colorScheme: ColorScheme.fromSeed(
      seedColor: t.blue,
      brightness: brightness,
      primary: t.blue,
      onPrimary: t.onBlue,
      surface: t.bg,
      onSurface: t.ink,
      error: t.no,
    ),
    extensions: [t],
    textTheme: TextTheme(
      headlineLarge: head(38, FontWeight.w800),
      headlineMedium: head(29),
      titleLarge: head(25),
      titleMedium: head(19),
      labelLarge: head(17),
      labelMedium: head(14, FontWeight.w600),
      bodyLarge: body(18),
      bodyMedium: body(16),
      bodySmall: body(14),
    ),
  );
}
