import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_svg/flutter_svg.dart';
import 'package:go_router/go_router.dart';
import 'package:material_ui/material_ui.dart';

import '../../data/models.dart';
import '../../state/providers.dart';
import '../../theme/tokens.dart';
import '../../widgets/study_icon.dart';
import 'room_card.dart';

/// Finds libraries by name, subject, place or material.
/// Build step 2 puts the Google map behind these cards.
class RoomsScreen extends ConsumerStatefulWidget {
  const RoomsScreen({super.key});

  @override
  ConsumerState<RoomsScreen> createState() => _RoomsScreenState();
}

class _RoomsScreenState extends ConsumerState<RoomsScreen> {
  String _query = '';

  @override
  Widget build(BuildContext context) {
    final t = context.t;
    final theme = Theme.of(context);
    final dark = theme.brightness == Brightness.dark;
    final rooms = ref.watch(roomsProvider);
    return SafeArea(
      bottom: false,
      child: Column(
        children: [
          Padding(
            padding: const EdgeInsets.fromLTRB(16, 10, 16, 8),
            child: Row(
              children: [
                SvgPicture.asset('assets/logo.svg', width: 36, height: 36),
                const SizedBox(width: 10),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text('StudyRoom', style: theme.textTheme.titleLarge),
                      Text(
                        'by Campus365',
                        style: theme.textTheme.bodySmall!.copyWith(
                          color: t.mute,
                        ),
                      ),
                    ],
                  ),
                ),
                IconButton(
                  tooltip: dark
                      ? 'Switch to light mode'
                      : 'Switch to dark mode',
                  onPressed: () =>
                      ref.read(themeModeProvider.notifier).toggle(),
                  icon: StudyIcon(dark ? 'sun' : 'moon', color: t.ink),
                ),
              ],
            ),
          ),
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 16),
            child: TextField(
              onChanged: (v) => setState(() => _query = v),
              textInputAction: TextInputAction.search,
              decoration: InputDecoration(
                hintText: 'Search libraries, topics or places',
                hintStyle: TextStyle(color: t.mute),
                prefixIcon: Padding(
                  padding: const EdgeInsets.all(13),
                  child: StudyIcon('search', color: t.mute),
                ),
                enabledBorder: OutlineInputBorder(
                  borderRadius: BorderRadius.circular(18),
                  borderSide: BorderSide(color: t.line, width: 2),
                ),
                focusedBorder: OutlineInputBorder(
                  borderRadius: BorderRadius.circular(18),
                  borderSide: BorderSide(color: t.blue, width: 2),
                ),
              ),
            ),
          ),
          Expanded(
            child: switch (rooms) {
              AsyncData(:final value) => _list(
                value.where((r) => r.matches(_query)).toList(),
              ),
              AsyncError() => _message(
                'The libraries did not load. Please open the app again.',
              ),
              _ => const Center(child: CircularProgressIndicator()),
            },
          ),
        ],
      ),
    );
  }

  Widget _message(String text) => Center(
    child: Padding(
      padding: const EdgeInsets.all(24),
      child: Text(text, textAlign: TextAlign.center),
    ),
  );

  Widget _list(List<Room> rooms) => rooms.isEmpty
      ? _message('No library matches that. Try a subject or a city.')
      : ListView.separated(
          padding: const EdgeInsets.all(16),
          itemCount: rooms.length,
          separatorBuilder: (_, _) => const SizedBox(height: 12),
          itemBuilder: (context, i) => RoomCard(
            room: rooms[i],
            onEnter: () => context.push('/library/${rooms[i].id}'),
          ),
        );
}
