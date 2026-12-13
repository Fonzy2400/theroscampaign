# Theros Campaign — TODO

Updated 2026-12-11. Checked means implemented in repository source, not necessarily deployed or regression-tested.

## Implemented
- [x] All eight roster sheets: Aristos, Celery, Cucumber, Ecosynth, Gerry WithaGee, Lrac, Shr'k, Vida.
- [x] Billiam NPC sheet, NPC directory and DM combat integration.
- [x] Shared character abilities, spellcasting and piety dropdowns; DM references include player-owned combatants.
- [x] Initiative, ownership, HP, hidden identities, turn progression, death saves and targeted saving throws.
- [x] Creature picker, reusable stat blocks, independent HP, DM ability modifiers and save bonuses, nested spell references.
- [x] Creature and spell catalogues; missing-content checklists; supplied Luigi homebrew blocks.
- [x] Manual encounter resource counters, public statuses and expandable status rules; DM runtime rename.
- [x] Public TV display including statuses; responsive DM controls.
- [x] Recaps archive, piety ledger, shared attendance awards and homepage story summary.

## Remaining verification and content work
- [ ] Populate the remaining 32 of 504 2024 creatures using TXT only (no PDF): [REMAINING_2024_CREATURES.txt](REMAINING_2024_CREATURES.txt). Audit previously imported partial entries separately.
- [ ] Confirm newer firestore.rules.txt is published in Firebase; test owner/DM resource and status permissions and cleanup.
- [ ] Full multiplayer/mobile regression: persistence, ownership, turn rotation, saves, TV sync/fullscreen, navigation, reference dropdowns and resource counters.
- [ ] Verify character sheets and combat integration against actual sheets; consult per-character notes.
- [ ] Vida: weapon proficiencies, Spellfire Flare, Magic Initiate and remaining uncertain data.
- [ ] Ecosynth: outstanding sheet details and missing beast coverage.
- [ ] Aristos, Cucumber, Celery, Shr'k, Gerry, Lrac and Billiam: browser verification; Celery accepted by DM previously.
- [ ] Cucumber expertise; Celery armor, ancestry and cantrip source; Shr'k Primal Knowledge skill and third weapon mastery; Gerry Fighting Style, origin feat and preparation choices.
- [ ] Audit creature and spell libraries against supplied source material when available; use MISSING_STAT_BLOCKS.txt and MISSING_SPELLS.txt; verify non-SRD and Theros coverage, aliases, descriptions and licensing.
- [ ] Verify piety ledger/sheet agreement and remaining blessing descriptions; no duplicate summary/full spell dropdowns.
- [ ] Review DM overview and off-turn player presentation before changing design.

## Deferred / approval required
- [ ] Permanent character association or persistent resources beyond encounter.
- [ ] Automated resource expenditure or action economy tracking; sorcery point tracking explicitly not required.
- [ ] Interactive maps/token movement (physical maps remain).
- [ ] Shared style/asset reorganization.

## Ongoing
Preserve privacy, Firestore permissions, mobile usability, realtime synchronization, replaceable assets and free hosting. Maintain DEVELOPMENT.md, summary.txt and TODO.md. Current source takes precedence; report deployment and testing limitations.


Encounter resource UI (22953f5): compact responsive token grid, fixed spell-slot rows, themed SVG tokens, Scryfall Theros card-art deity tokens, label tooltips sourced from character abilities where matched, and Lay on Hands bars. Lrac's 25-point pool appended without changing prior indices. Existing Firestore schema and permissions unchanged. JavaScript parse check passed; live mobile/multiplayer, portrait loading/cropping and full character-pool audit remain to verify. External portrait URLs are centralized in resourceIcon in combat.html.
