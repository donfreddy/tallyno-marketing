// Renders the round screen of the app, seen by a treasurer, with fake names,
// to social/screens/round.png. It runs from tallyno-mobile, among its goldens,
// which load the real app fonts: see social/README.md.
import 'dart:io';

import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:intl/date_symbol_data_local.dart';
import 'package:tallyno/core/theme/app_theme.dart';
import 'package:tallyno/l10n/l10n.dart';
import 'package:tallyno/features/group/data/models/tontine/tontine_access.dart';
import 'package:tallyno/features/group/data/models/tontine/tontine_cycle.dart';
import 'package:tallyno/features/group/data/models/tontine/tontine_pending_validation.dart';
import 'package:tallyno/features/group/ui/widgets/tontine_group/round/round_lines.dart';
import 'package:tallyno/features/group/ui/widgets/tontine_group/tontine_round_tab.dart';

final _now = DateTime(2027, 1, 9, 12);

TontineMember _m(String id, String name, int tour, {bool ghost = false}) =>
    TontineMember(
      id: id,
      name: name,
      shortName: name.split(' ').first,
      initials: name[0],
      tourNumber: tour,
      isGhost: ghost,
    );

final _members = [
  _m('b', 'Brigitte Ngo Bassa', 1),
  _m('h', 'Hervé Kamdem', 2),
  _m('j', 'Josiane Atangana', 3),
  _m('p', 'Paul Essomba', 4),
  _m('c', 'Christian Nkoulou', 5),
  _m('l', 'Lydie Tchatchoua', 6),
  _m('mm', 'Marcelline Owona', 7),
  _m('r', 'Tante Rose', 8, ghost: true),
];

MamboContribution _paid(String id, String name, {bool me = false}) =>
    MamboContribution(
      id: 'c$id',
      payerId: id,
      payerName: name,
      payerInitials: name[0],
      amount: 10000,
      status: MamboContributionStatus.paid,
      declaredByName: 'Paul Essomba',
      isMe: me,
    );

final _cycle = TontineCycle(
  number: 1,
  status: TontineCycleStatus.inProgress,
  monthlyAmount: 10000,
  collectionType: TontineCollectionType.mambo,
  members: _members,
  rounds: [
    for (final (i, who) in _members.take(2).indexed)
      TontineRound(
        id: i + 1,
        recipient: who,
        status: TontineTourStatus.done,
        monthLabel: 'Déc',
        dateLabel: '20 déc.',
        amount: 80000,
        contributions: const [],
      ),
    TontineRound(
      id: 3,
      roundUuid: 'r3',
      recipient: _members[2],
      status: TontineTourStatus.current,
      monthLabel: 'Janv',
      dateLabel: '17 janv.',
      amount: 80000,
      dueDate: DateTime(2027, 1, 17),
      ledgerExpenseId: 'e3',
      contributions: const [],
      mamboContributions: [
        MamboContribution(
          id: 'ch',
          payerId: 'h',
          payerName: 'Hervé Kamdem',
          payerInitials: 'H',
          amount: 10000,
          status: MamboContributionStatus.pendingConfirmation,
          when: _now.subtract(const Duration(hours: 2)),
        ),
        _paid('p', 'Paul Essomba', me: true),
        _paid('b', 'Brigitte Ngo Bassa'),
        _paid('c', 'Christian Nkoulou'),
        _paid('l', 'Lydie Tchatchoua'),
        _paid('j', 'Josiane Atangana'),
        const MamboContribution(
          id: 'cm',
          payerId: 'mm',
          payerName: 'Marcelline Owona',
          payerInitials: 'M',
          amount: 10000,
        ),
        const MamboContribution(
          id: 'cr',
          payerId: 'r',
          payerName: 'Tante Rose',
          payerInitials: 'T',
          amount: 10000,
          isGhost: true,
        ),
      ],
    ),
    for (final (i, who) in _members.skip(3).indexed)
      TontineRound(
        id: i + 4,
        recipient: who,
        status: TontineTourStatus.upcoming,
        monthLabel: 'Févr',
        dateLabel: '14 févr.',
        amount: 80000,
        contributions: const [],
      ),
  ],
);

TontineAccess get _access => TontineAccess.of(
  TontineGroupOverview(
    currentMemberId: 'p',
    cycles: [_cycle],
    governance: const TontineGovernance(
      viewerIsAdmin: false,
      treasurerId: 'p',
      treasurerName: 'Paul Essomba',
    ),
  ),
  _cycle,
);

void main() {
  testWidgets('social round screen', (tester) async {
    await initializeDateFormatting('fr_FR');
    tester.view
      ..devicePixelRatio = 3
      ..physicalSize = const Size(360 * 3, 1180 * 3);
    addTearDown(tester.view.reset);
    await tester.pumpWidget(
      MaterialApp(
        debugShowCheckedModeBanner: false,
        theme: AppTheme.light(),
        home: Builder(
          builder: (context) => Scaffold(
            body: TontineRoundTab(
              cycle: _cycle,
              access: _access,
              lines: roundLines(
                cycle: _cycle,
                round: _cycle.currentRound!,
                validations: [
                  TontinePendingValidation(
                    id: 'ch',
                    kind: TontinePendingKind.mamboDeclaration,
                    roundId: 'r3',
                    roundNumber: 3,
                    payerId: 'h',
                    ghostId: null,
                    payerName: 'Hervé Kamdem',
                    amount: 10000,
                    method: null,
                    proofNote: null,
                    declaredAt: _now.subtract(const Duration(hours: 2)),
                  ),
                ],
                me: 'p',
                now: _now,
                l10n: context.l10n,
              ),
              onRecord: (_) {},
              onOpenContribution: (_) {},
              onAssignTreasurer: () {},
              onConfirmPending: (_) {},
              onRejectPending: (_) {},
              now: _now,
            ),
          ),
        ),
      ),
    );
    await tester.pumpAndSettle();
    await expectLater(
      find.byType(MaterialApp),
      matchesGoldenFile(Uri.file(Platform.environment['SOCIAL_SCREEN_OUT']!)),
    );
  });
}
