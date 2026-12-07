# Theros Campaign — TODO

Last updated: 2026-12-04. Checked items are implemented, not necessarily fully regression-tested. See DEVELOPMENT.md.

## Next priority: complete all eight character sheets

- [ ] Aristos
- [ ] Celery
- [ ] Cucumber
- [ ] Ecosynth — sheet and combat reference implemented; confirm outstanding sheet details and missing beast coverage
- [ ] Gerry WithaGee
- [ ] Lrac
- [ ] Shr'k
- [ ] Vida — prototype implemented; confirm remaining data and complete descriptions.

For each character:
- [ ] Collect current sheet, equipment, spells, feats, species/class features and campaign blessings.
- [ ] Populate shared characters.js data and link the character sheet from Home.
- [ ] Verify stats, proficiencies, attacks, spell levels, action types and resource capacities.
- [ ] Confirm automatic combat integration and readable mobile dropdowns.
- [ ] Supply verified 2024 rules descriptions where licensing permits; handle campaign and non-SRD content separately.

## Implemented combat baseline

- [x] Initiative, manual ordering, DM login, listening, clearing, individual removal, hidden identities.
- [x] Roster selection and custom names; multiple owned combatants; DM-only/claimable party characters and release.
- [x] Player HP, friendly public HP, hostile private HP, allegiance colors.
- [x] Death save tracking and targeted saving throw requests, private DC, DM Pass/Fail and shared results.
- [x] Turn progression, rounds, player Pass Turn, DM previous/next/set turn and late arrivals.
- [x] Separate public TV display and responsive DM mobile controls.
- [x] Shared Vida character data and combat ability dropdowns.
- [x] Action subcategories for attacks and spell levels, collapsible; bonus actions, reactions and Other Combat Abilities.
- [x] Metamagic and spell slot conversion descriptions; players track their own sorcery points.

## Remaining combat and rules work

- [ ] Verify full multiplayer/mobile regression, permissions, persistence, ownership, turn rotation, saves, TV sync/fullscreen and navigation.
- [ ] Verify Vida's weapon proficiencies, Spellfire Flare, Magic Initiate choices and other uncertain sheet data.
- [ ] Investigate local openly licensed 2024 SRD rules library; verify edition, coverage, license and attribution.
- [ ] Reusable monster stat blocks and DM active-monster card; independent HP for each instance.
- [ ] Review DM character information overview and off-turn player presentation after roster completion.

## Earlier proposals — revisit before implementing

- [ ] Persistent character resources and permanent character association, if useful.
- [ ] Action/bonus action/reaction expenditure and reset tracking, if approved.
- [ ] DM resource overview and automated expenditure, if approved. Sorcery point tracking is explicitly not required.
- [ ] Recaps and Piety pages: scope not yet agreed.

## Ongoing requirements

- [ ] Preserve privacy, Firestore permissions, mobile usability, real-time synchronization and replaceable assets.
- [ ] Centralize shared styles and organize assets when approved.
- [ ] Keep hosting free where practical; flag costs before changes.
- [ ] Maintain DEVELOPMENT.md and TODO.md.

## Deferred

Interactive battle maps and token movement; continue physical maps.

- [ ] Live-test universal Spellcasting and Piety dropdowns on Vida and Ecosynth; confirm remaining character piety scores.

- Reconcile shared piety attendance and synchronize character sheets with ledger.
- Low priority: Billiam level 5 Grave Domain cleric (2024).

- Shared attendance ruling resolved; verify remaining blessing descriptions and character sheet rendering.

- Verify missing full spell records and imported spell text; never add duplicate summary/full dropdowns.

- Aristos implemented; browser test pending.

- Cucumber implemented; verify expertise and browser rendering.

- Celery browser test; confirm armor, ancestry, cantrip source.

- Verify DM reference menus for assigned and unassigned combatants in live browser. Celery accepted by DM.

- Verify Shr'k live; select additional Primal Knowledge skill and third weapon mastery.

- Verify Gerry live; confirm Fighting Style, origin feat and preparation choices; expand non-SRD Paladin spell coverage.

- Publish updated firestore.rules.txt; live-test owner/DM resource and status permissions, clear/remove cleanup and mobile layout. Rules not deployed by GitHub.

Billiam sheet and NPC combat integration implemented; live verification pending.

- Lrac sheet implemented; all eight roster sheets available. See lrac-notes.txt for unresolved details.
