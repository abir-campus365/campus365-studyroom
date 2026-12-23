import 'package:flutter_svg/flutter_svg.dart';
import 'package:material_ui/material_ui.dart';

/// A line icon from assets/icons.
class StudyIcon extends StatelessWidget {
  const StudyIcon(this.name, {super.key, this.size = 22, this.color});

  final String name;
  final double size;
  final Color? color;

  @override
  Widget build(BuildContext context) => SvgPicture.asset(
    'assets/icons/$name.svg',
    width: size,
    height: size,
    excludeFromSemantics: true,
    colorFilter: ColorFilter.mode(
      color ?? DefaultTextStyle.of(context).style.color ?? Colors.black,
      BlendMode.srcIn,
    ),
  );
}
