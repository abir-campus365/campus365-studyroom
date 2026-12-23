import 'package:collection/collection.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:material_ui/material_ui.dart';

import '../../data/models.dart';
import '../../state/providers.dart';
import '../../theme/tokens.dart';
import '../../widgets/study_icon.dart';
import 'library_stage.dart';

const _sampleMe = Person(name: 'StarGazer', color: Color(0xFFFFB300), style: 0);
const _sampleWeek = [
  ('S', 18), ('M', 32), ('T', 12), ('W', 41), ('T', 26), ('F', 35), ('S', 0), //
];

class LibraryScreen extends ConsumerWidget {
  const LibraryScreen({super.key, required this.roomId});

  final String roomId;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final room = ref
        .watch(roomsProvider)
        .value
        ?.firstWhereOrNull((r) => r.id == roomId);
    final tools = ref.watch(toolsProvider).value ?? const <StudyTool>[];
    return Scaffold(
      appBar: AppBar(title: Text(room?.name ?? 'Library')),
      body: room == null
          ? const Center(child: CircularProgressIndicator())
          : SafeArea(
              child: Column(
                children: [
                  Expanded(
                    child: LibraryStage(
                      room: room,
                      me: _sampleMe,
                      level: room.level,
                      weekMinutes: _sampleWeek,
                      onTool: (key) => _openTool(context, tools, key),
                      onPerson: (_) {},
                    ),
                  ),
                  ToolDock(
                    tools: tools.where((t) => t.key != 'group').toList(),
                    onTap: (key) => _openTool(context, tools, key),
                  ),
                ],
              ),
            ),
    );
  }

  /// Build steps 4 to 9 replace this with the real panels.
  void _openTool(BuildContext context, List<StudyTool> tools, String key) {
    final tool = tools.firstWhereOrNull((t) => t.key == key);
    if (tool == null) return;
    showModalBottomSheet<void>(
      context: context,
      showDragHandle: true,
      builder: (context) => Padding(
        padding: const EdgeInsets.fromLTRB(18, 0, 18, 32),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Text(tool.label, style: Theme.of(context).textTheme.titleLarge),
            const SizedBox(height: 8),
            const Text('This part is not built yet.'),
          ],
        ),
      ),
    );
  }
}

class ToolDock extends StatelessWidget {
  const ToolDock({super.key, required this.tools, required this.onTap});

  final List<StudyTool> tools;
  final ValueChanged<String> onTap;

  @override
  Widget build(BuildContext context) => ColoredBox(
    color: context.t.bg,
    child: Padding(
      padding: const EdgeInsets.fromLTRB(8, 9, 8, 11),
      child: Column(
        children: [
          for (final row in tools.slices(4))
            Row(
              children: [
                for (final tool in row) Expanded(child: _button(context, tool)),
              ],
            ),
        ],
      ),
    ),
  );

  Widget _button(BuildContext context, StudyTool tool) => InkWell(
    borderRadius: BorderRadius.circular(15),
    onTap: () => onTap(tool.key),
    child: Padding(
      padding: const EdgeInsets.symmetric(vertical: 3),
      child: Column(
        children: [
          Container(
            width: 44,
            height: 44,
            alignment: Alignment.center,
            decoration: BoxDecoration(
              color: tool.color,
              borderRadius: BorderRadius.circular(16),
            ),
            child: StudyIcon(tool.icon, color: Colors.white),
          ),
          const SizedBox(height: 3),
          Text(
            tool.label,
            maxLines: 1,
            overflow: TextOverflow.ellipsis,
            style: Theme.of(context).textTheme.labelMedium,
          ),
        ],
      ),
    ),
  );
}
