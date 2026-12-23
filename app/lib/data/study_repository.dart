import 'dart:convert';

import 'package:flutter/services.dart';

import 'models.dart';

/// Where content comes from. Screens depend only on this, so the sample
/// content can be swapped for the Campus365 server without touching them.
abstract interface class StudyRepository {
  Future<List<Room>> rooms();
  Future<List<Question>> questions();
  Future<List<StudyTool>> tools();
}

class SeedStudyRepository implements StudyRepository {
  SeedStudyRepository([AssetBundle? bundle]) : _bundle = bundle ?? rootBundle;

  final AssetBundle _bundle;

  Future<Object?> _read(String name) async =>
      jsonDecode(await _bundle.loadString('assets/seed/$name.json'));

  @override
  Future<List<Room>> rooms() async => [
    for (final r in await _read('rooms') as List) Room.fromJson(r as Json),
  ];

  @override
  Future<List<Question>> questions() async => [
    for (final q in await _read('questions') as List)
      Question.fromJson(q as Json),
  ];

  @override
  Future<List<StudyTool>> tools() async => [
    for (final t in (await _read('catalog') as Json)['tools'] as List)
      StudyTool.fromJson(t as Json),
  ];
}
