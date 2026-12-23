import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import 'package:material_ui/material_ui.dart';

import 'features/library/library_screen.dart';
import 'features/map/rooms_screen.dart';
import 'features/progress/progress_screen.dart';
import 'state/providers.dart';
import 'theme/theme.dart';
import 'theme/tokens.dart';
import 'widgets/study_icon.dart';

GoRouter buildRouter() => GoRouter(
  routes: [
    ShellRoute(
      builder: (context, state, child) =>
          HomeShell(location: state.uri.path, child: child),
      routes: [
        GoRoute(path: '/', builder: (_, _) => const RoomsScreen()),
        GoRoute(path: '/progress', builder: (_, _) => const ProgressScreen()),
      ],
    ),
    GoRoute(
      path: '/library/:id',
      builder: (_, state) => LibraryScreen(roomId: state.pathParameters['id']!),
    ),
  ],
);

class StudyRoomApp extends ConsumerStatefulWidget {
  const StudyRoomApp({super.key});

  @override
  ConsumerState<StudyRoomApp> createState() => _StudyRoomAppState();
}

class _StudyRoomAppState extends ConsumerState<StudyRoomApp> {
  final _router = buildRouter();

  @override
  void dispose() {
    _router.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => MaterialApp.router(
    title: 'StudyRoom',
    debugShowCheckedModeBanner: false,
    theme: studyTheme(Brightness.light),
    darkTheme: studyTheme(Brightness.dark),
    themeMode: ref.watch(themeModeProvider).value ?? ThemeMode.light,
    routerConfig: _router,
  );
}

class HomeShell extends StatelessWidget {
  const HomeShell({super.key, required this.location, required this.child});

  final String location;
  final Widget child;

  static const _tabs = [
    ('/', 'map', 'RoomMaps'),
    ('/library/mine', 'home', 'My library'),
    ('/progress', 'chart', 'Progress'),
  ];

  @override
  Widget build(BuildContext context) {
    final t = context.t;
    return Scaffold(
      body: child,
      bottomNavigationBar: NavigationBar(
        backgroundColor: t.bg,
        indicatorColor: t.soft,
        selectedIndex: location == '/progress' ? 2 : 0,
        // My library opens on top of the map, so it is never the selected tab.
        onDestinationSelected: (i) =>
            i == 1 ? context.push(_tabs[i].$1) : context.go(_tabs[i].$1),
        destinations: [
          for (final (_, icon, label) in _tabs)
            NavigationDestination(
              icon: StudyIcon(icon, size: 25, color: t.mute),
              selectedIcon: StudyIcon(icon, size: 25, color: t.blue),
              label: label,
            ),
        ],
      ),
    );
  }
}
