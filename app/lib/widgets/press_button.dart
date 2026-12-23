import 'package:material_ui/material_ui.dart';

import '../theme/tokens.dart';

/// The chunky button that sinks when pressed.
class PressButton extends StatefulWidget {
  const PressButton({
    super.key,
    required this.label,
    required this.onPressed,
    this.color,
    this.edge,
    this.ink,
  });

  final String label;
  final VoidCallback? onPressed;
  final Color? color, edge, ink;

  @override
  State<PressButton> createState() => _PressButtonState();
}

class _PressButtonState extends State<PressButton> {
  bool _down = false;

  void _set(bool down) => setState(() => _down = down);

  @override
  Widget build(BuildContext context) {
    final t = context.t;
    final enabled = widget.onPressed != null;
    return Semantics(
      button: true,
      enabled: enabled,
      child: Opacity(
        opacity: enabled ? 1 : .4,
        child: GestureDetector(
          onTap: widget.onPressed,
          onTapDown: enabled ? (_) => _set(true) : null,
          onTapUp: (_) => _set(false),
          onTapCancel: () => _set(false),
          child: AnimatedContainer(
            duration: const Duration(milliseconds: 80),
            transform: Matrix4.translationValues(0, _down ? 4 : 0, 0),
            constraints: const BoxConstraints(minHeight: 48),
            padding: const EdgeInsets.symmetric(horizontal: 18, vertical: 10),
            decoration: BoxDecoration(
              color: widget.color ?? t.blue,
              borderRadius: BorderRadius.circular(17),
              boxShadow: [
                if (!_down)
                  BoxShadow(
                    color: widget.edge ?? t.blueEdge,
                    offset: const Offset(0, 4),
                  ),
              ],
            ),
            child: Center(
              widthFactor: 1,
              heightFactor: 1,
              child: Text(
                widget.label,
                style: Theme.of(context).textTheme.labelLarge!
                    .copyWith(color: widget.ink ?? t.onBlue),
              ),
            ),
          ),
        ),
      ),
    );
  }
}
