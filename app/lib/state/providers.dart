import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:material_ui/material_ui.dart';
import 'package:shared_preferences/shared_preferences.dart';

import '../data/study_repository.dart';

final repositoryProvider = Provider<StudyRepository>(
  (ref) => SeedStudyRepository(),
);

final roomsProvider = FutureProvider(
  (ref) => ref.watch(repositoryProvider).rooms(),
);
final toolsProvider = FutureProvider(
  (ref) => ref.watch(repositoryProvider).tools(),
);

class ThemeModeNotifier extends AsyncNotifier<ThemeMode> {
  static const _key = 'dark_mode';

  @override
  Future<ThemeMode> build() async =>
      await SharedPreferencesAsync().getBool(_key) ?? false
      ? ThemeMode.dark
      : ThemeMode.light;

  Future<void> toggle() async {
    final dark = state.value != ThemeMode.dark;
    state = AsyncData(dark ? ThemeMode.dark : ThemeMode.light);
    await SharedPreferencesAsync().setBool(_key, dark);
  }
}

final themeModeProvider = AsyncNotifierProvider<ThemeModeNotifier, ThemeMode>(
  ThemeModeNotifier.new,
);
