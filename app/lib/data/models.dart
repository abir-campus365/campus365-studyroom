import 'package:material_ui/material_ui.dart';

typedef Json = Map<String, dynamic>;

Color hexColor(String hex) =>
    Color(int.parse('FF${hex.substring(1)}', radix: 16));

String colorHex(Color c) =>
    '#${(c.toARGB32() & 0xFFFFFF).toRadixString(16).padLeft(6, '0')}';

enum MaterialKind { file, link, video, note }

@immutable
class Person {
  const Person({required this.name, required this.color, required this.style});

  factory Person.fromJson(Json j) => Person(
    name: j['name'] as String,
    color: hexColor(j['color'] as String),
    style: j['style'] as int,
  );

  /// A nickname. Never a real name.
  final String name;
  final Color color;

  /// Index of the picture in assets/avatars.
  final int style;

  Json toJson() => {'name': name, 'color': colorHex(color), 'style': style};
}

@immutable
class StudyMaterial {
  const StudyMaterial({
    required this.kind,
    required this.title,
    required this.detail,
  });

  factory StudyMaterial.fromJson(Json j) => StudyMaterial(
    kind: MaterialKind.values.byName(j['kind'] as String),
    title: j['title'] as String,
    detail: j['detail'] as String,
  );

  final MaterialKind kind;
  final String title;

  /// File size, link address or note text, depending on [kind].
  final String detail;
}

@immutable
class Room {
  const Room({
    required this.id,
    required this.name,
    required this.mine,
    required this.tags,
    required this.wall,
    required this.icon,
    required this.lat,
    required this.lng,
    required this.place,
    required this.level,
    required this.people,
    required this.materials,
  });

  factory Room.fromJson(Json j) => Room(
    id: j['id'] as String,
    name: j['name'] as String,
    mine: j['mine'] as bool,
    tags: (j['tags'] as List).cast<String>(),
    wall: hexColor(j['wall'] as String),
    icon: j['icon'] as String,
    lat: (j['lat'] as num).toDouble(),
    lng: (j['lng'] as num).toDouble(),
    place: j['place'] as String,
    level: j['level'] as int,
    people: [for (final p in j['people'] as List) Person.fromJson(p as Json)],
    materials: [
      for (final m in j['materials'] as List) StudyMaterial.fromJson(m as Json),
    ],
  );

  final String id, name, icon, place;
  final bool mine;
  final List<String> tags;
  final Color wall;
  final double lat, lng;
  final int level;
  final List<Person> people;
  final List<StudyMaterial> materials;

  /// True when every word of [query] is found in the name, tags, place or materials.
  bool matches(String query) {
    final text = [
      name,
      ...tags,
      place,
      ...materials.map((m) => m.title),
    ].join(' ').toLowerCase();
    return query
        .toLowerCase()
        .split(RegExp(r'[\s,#]+'))
        .where((w) => w.isNotEmpty)
        .every(text.contains);
  }

  String picture(Brightness b) =>
      'assets/rooms/${id}_${b == Brightness.dark ? 'dark' : 'light'}.svg';
}

@immutable
class Question {
  const Question({
    required this.id,
    required this.subject,
    required this.question,
    required this.options,
    required this.answer,
    required this.why,
  });

  factory Question.fromJson(Json j) => Question(
    id: j['id'] as String,
    subject: j['subject'] as String,
    question: j['question'] as String,
    options: (j['options'] as List).cast<String>(),
    answer: j['answer'] as int,
    why: j['why'] as String,
  );

  final String id, subject, question, why;
  final List<String> options;
  final int answer;
}

/// One of the nine places to study inside a library.
@immutable
class StudyTool {
  const StudyTool({
    required this.key,
    required this.label,
    required this.icon,
    required this.color,
  });

  factory StudyTool.fromJson(Json j) => StudyTool(
    key: j['key'] as String,
    label: j['label'] as String,
    icon: j['icon'] as String,
    color: hexColor(j['color'] as String),
  );

  final String key, label, icon;
  final Color color;
}
