import 'dart:convert';

import 'package:material_ui/material_ui.dart';
import 'package:webview_flutter/webview_flutter.dart';

import '../../data/models.dart';
import '../../theme/tokens.dart';

/// Shows assets/library3d inside the app and passes taps back to Flutter.
/// The messages are described at the top of assets/library3d/bridge.js.
class LibraryStage extends StatefulWidget {
  const LibraryStage({
    super.key,
    required this.room,
    required this.me,
    required this.level,
    required this.weekMinutes,
    required this.onTool,
    required this.onPerson,
  });

  final Room room;
  final Person me;
  final int level;

  /// Seven days, oldest first, as (label, minutes).
  final List<(String, int)> weekMinutes;
  final ValueChanged<String> onTool, onPerson;

  @override
  State<LibraryStage> createState() => _LibraryStageState();
}

class _LibraryStageState extends State<LibraryStage> {
  late final WebViewController _web;
  bool _ready = false, _open = false, _failed = false;

  @override
  void initState() {
    super.initState();
    _web = WebViewController()
      ..setJavaScriptMode(JavaScriptMode.unrestricted)
      ..setNavigationDelegate(
        NavigationDelegate(
          onNavigationRequest: (r) => r.url.startsWith('file:')
              ? NavigationDecision.navigate
              : NavigationDecision.prevent,
          onWebResourceError: (e) {
            if (e.isForMainFrame ?? true) _fail();
          },
        ),
      )
      ..addJavaScriptChannel('StudyRoom', onMessageReceived: _onMessage)
      ..loadFlutterAsset('assets/library3d/index.html');
  }

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    // Light or dark may have changed.
    if (_open) _call('rebuild');
  }

  @override
  void didUpdateWidget(LibraryStage old) {
    super.didUpdateWidget(old);
    if (_open) _call('rebuild');
  }

  void _fail() {
    if (mounted) setState(() => _failed = true);
  }

  void _call(String method) {
    final options = jsonEncode({
      'room': {
        'wall': colorHex(widget.room.wall),
        'materials': [
          for (final m in widget.room.materials) {'kind': m.kind.name},
        ],
      },
      'dark': Theme.of(context).brightness == Brightness.dark,
      'level': widget.level,
      'people': [for (final p in widget.room.people) p.toJson()],
      'me': widget.me.toJson(),
      'week': [
        for (final (label, minutes) in widget.weekMinutes)
          {'label': label, 'minutes': minutes},
      ],
    });
    _web.runJavaScript('SR.$method($options)');
  }

  void _onMessage(JavaScriptMessage message) {
    if (!mounted) return;
    final event = jsonDecode(message.message) as Json;
    switch (event['type']) {
      case 'ready' when !_ready:
        _ready = true;
        _call('open');
      case 'opened':
        setState(() => _open = true);
      case 'tool':
        final tool = event['tool'] as String;
        _web.runJavaScript('SR.go(${jsonEncode(tool)})');
      case 'arrived':
        widget.onTool(event['tool'] as String);
      case 'person':
        widget.onPerson(event['name'] as String);
      case 'error' when !_open:
        _fail();
    }
  }

  @override
  Widget build(BuildContext context) {
    final tint = Tokens.tint(widget.room.wall, Theme.of(context).brightness);
    return ColoredBox(
      color: tint,
      child: _failed
          ? const Center(
              child: Text('3D is not available here, so tap a tool below.'),
            )
          : Stack(
              fit: StackFit.expand,
              children: [
                WebViewWidget(controller: _web),
                if (!_open)
                  ColoredBox(
                    color: tint,
                    child: Center(
                      child: Text(
                        'Opening the doors',
                        style: Theme.of(context).textTheme.titleMedium,
                      ),
                    ),
                  ),
              ],
            ),
    );
  }
}
