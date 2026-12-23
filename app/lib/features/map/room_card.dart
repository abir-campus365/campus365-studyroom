import 'package:flutter_svg/flutter_svg.dart';
import 'package:material_ui/material_ui.dart';

import '../../data/models.dart';
import '../../theme/tokens.dart';
import '../../widgets/press_button.dart';
import '../../widgets/study_icon.dart';

class RoomCard extends StatelessWidget {
  const RoomCard({super.key, required this.room, required this.onEnter});

  final Room room;
  final VoidCallback onEnter;

  @override
  Widget build(BuildContext context) {
    final t = context.t;
    final theme = Theme.of(context);
    return Container(
      padding: const EdgeInsets.all(10),
      decoration: BoxDecoration(
        color: t.bg,
        borderRadius: BorderRadius.circular(24),
        border: Border.all(color: t.line, width: 1.5),
      ),
      child: Row(
        children: [
          Container(
            width: 112,
            height: 124,
            decoration: BoxDecoration(
              color: Tokens.tint(room.wall, theme.brightness),
              borderRadius: BorderRadius.circular(17),
            ),
            child: SvgPicture.asset(
              room.picture(theme.brightness),
              excludeFromSemantics: true,
            ),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  room.name,
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: theme.textTheme.titleMedium,
                ),
                const SizedBox(height: 4),
                Row(
                  children: [
                    StudyIcon('pin', size: 16, color: t.blue),
                    const SizedBox(width: 4),
                    Expanded(
                      child: Text(
                        room.place,
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: theme.textTheme.bodySmall!.copyWith(
                          color: t.blue,
                          fontWeight: FontWeight.w600,
                        ),
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 8),
                SizedBox(
                  width: double.infinity,
                  child: Wrap(
                    alignment: WrapAlignment.spaceBetween,
                    crossAxisAlignment: WrapCrossAlignment.center,
                    spacing: 10,
                    runSpacing: 6,
                    children: [
                      Text(
                        '${room.people.length} studying',
                        style: theme.textTheme.bodySmall!.copyWith(
                          color: t.mute,
                        ),
                      ),
                      Semantics(
                        label: 'Enter ${room.name}',
                        excludeSemantics: true,
                        button: true,
                        onTap: onEnter,
                        child: PressButton(label: 'Enter', onPressed: onEnter),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
