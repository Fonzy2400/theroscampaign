# Theros Campaign — Development Guide

## Fundamental design principle

The purpose of this website and features is to streamline the acquisition and delivery of information between players and DM. If a feature supplies a player or DM with information they already had, it's a bad feature.

Last updated: 2026-12-04

## Purpose and working relationship

This is a personal D&D Theros campaign companion for eight players and one DM. The primary goal is to streamline in-person combat, not replace the tabletop with a virtual tabletop. Physical dice, miniatures and manual battle maps remain in use. Reduce time spent collecting rolls, looking up abilities and tracking resources.

- The DM is the designer and project lead; the AI assistant is the programmer.
- Implement only requested and approved features. Discuss alternatives and technical constraints without silently changing the design or scope.
- Brainstorming and interactive chat prototypes are not implemented features.
- Use the GitHub connector to commit approved changes directly to main; no branches or local upload required. Explain changes, tests and required Firebase console actions. The project lead reviews behavior and design; the programmer handles technical review.
- Keep hosting and infrastructure free where practical; flag costs before introducing them.

## Reacquainting yourself with the project

Repository: https://github.com/fonzy2400/theroscampaign

Live site: https://fonzy2400.github.io/theroscampaign/

Combat: https://fonzy2400.github.io/theroscampaign/combat.html

At the start of a new development session, read this guide, TODO.md, and the current repository source. Verify the actual implementation before changing anything. Ask for current files or rules if access is unavailable. Do not assume that a local file, a chat prototype, or a proposed feature is deployed. Update documentation as approved changes are completed.

## Current baseline

The initiative tracker was reported working on the live site and on a phone. The homepage-to-combat navigation was reported broken, probably because an older index.html was uploaded; verify and repair it. Full multiplayer regression testing is still needed.

The latest available local combat.html uses plain HTML, CSS and JavaScript, with Firebase JavaScript SDK 10.12.5 loaded as browser modules. GitHub Pages serves static files; Firebase Authentication and Cloud Firestore provide shared state. No build system or custom server is currently required.

Known files: index.html, combat.html, theros-cover.png, TODO.md and this guide. Confirm actual repository contents before editing.

Implemented in the available combat source:
- DM email/password login and logout, with session-based authentication persistence.
- DM Start Listening, Stop Listening and Clear Initiative controls.
- Players submit custom names and integer initiative totals without accounts while listening is enabled. DM can submit even when closed.
- Real-time shared initiative sorted descending, with submission timestamp and document ID as tie-breakers.
- DM-only hide/reveal controls. Hidden names display as Unknown Combatant publicly; DM can see actual names. No italics for hidden entries.
- Plain text initiative input with numeric keyboard hint, not a spinner.
- Clearing initiative closes submissions and deletes public and private initiative entries.

Current additions (2026-12-04): manual initiative ordering stored in combat/settings.initiativeOrder, reported working by DM; player HP and anonymous device ownership committed, live testing pending; dedicated display.html committed with DM-only launch button, public read-only data and fullscreen, live testing pending. No saving throw tracker, persistent character resources, turn progression or monster cards yet.

## Firebase and security

Project ID: `theroscampaign-7abef`. Current authorized hosting domain: `fonzy2400.github.io` (reported configured). Read the existing source for client configuration and DM UID; never publish passwords, service-account credentials or private campaign information.

Current Firestore paths in combat.html:

| Path | Purpose |
| --- | --- |
| `combat/settings` | Shared `listening` boolean |
| `initiative/{entryId}` | Public name or placeholder, integer initiative, hidden flag, server creation timestamp |
| `privateInitiative/{entryId}` | Actual name for DM access |

The canonical rules are now in firestore.rules.txt; DM reported publishing them. Read that file before modifying security. Player initiative and ownership documents are created atomically; only owners or DM may update HP. Ownership is per encounter and anonymous browser identity, not permanent character identity. Clear initiative removes ownership and registration records. The previously published baseline rules were designed to allow public reads of settings and initiative, DM-only settings changes and initiative updates/deletes, validated public initiative creation only while listening, and DM-only private initiative access. The live rules have not been independently verified. Check them before extending the schema.

Security must be enforced by Firestore rules, not just hidden UI controls. Never store concealed names, monster HP or private DM notes in publicly readable documents. Future player-specific writes require a secure way to associate a player with a character; anonymous authentication now provides encounter-entry ownership; permanent character association remains undecided. Public custom-name initiative submissions do not establish character ownership. Keep DM override authority. Validate writes and use atomic operations where shared turn/resource updates require them.

## Approved design direction (future work)

Three synchronized views of one encounter:
- Public display: computer connected to TV, showing shared initiative, active turn, round, saving throw tracker and player health; no private monster health or concealed information.
- DM phone: private encounter controls, saving throw requests, damage assignment, character resource overview and monster cards. Show the active monster's stored stat block, attacks, abilities and private HP. Reuse stat blocks while tracking individual monsters separately.
- Player phone: character-specific combat assistant. On their turn show available actions, bonus actions, reactions, spells, attacks and resources. Off-turn show “It's someone else's turn, try preparing yours while you wait.” Keep ability descriptions and appropriate reactions accessible. End Turn advances and highlights the next combatant.

The saves tracker is the next functional priority after HP and TV display regression testing. Approved design: one active request, DM selects save type, secret DC and initiative targets; players submit or revise totals until locked; DM enters NPC totals, edits totals or overrides outcome, can unlock and clear. TV shows Saved above Failed with totals; hidden identities stay concealed. Private DC and public results separated; DM browser evaluates rolls, requiring an active DM session. Collect physical dice totals from players, display pending/submitted results and support DM-selected save type and DC. Exact targeting, visibility and submission controls should be agreed before implementation.

Character data should support stored resources (spell slots, inspiration dice and other character-specific resources), health and abilities. Track action economy across turns with appropriate reset timing, including reactions at the start of the creature's turn under ordinary rules. Prefer DM-overridable tracking to exhaustive automatic rules enforcement. Exact automation behavior remains to be agreed.

Use 2024 rules. Investigate openly licensed SRD 5.2.x structured data as a local rules library rather than relying on live image scraping. Verify edition, license and attribution before importing. Non-SRD Theros, expansion and homebrew material needs separate appropriate handling. No external rules API or dataset has been selected or integrated.

## Visual design and replaceable assets

Keep visual presentation independent of combat logic. All visual assets must be easy to replace later. Use stable, descriptive asset paths, separate image files, reusable CSS classes and centralized theme variables. Do not embed artwork in gameplay logic. Keep text and controls accessible on phones; tooltips must support tap as well as desktop hover.

Existing visual direction: Georgia serif, midnight blue `#142c49`, darker navigation `#0c1e34`, muted gold `#c9b17c`. Preserve the existing design unless the project lead requests changes. Homepage character menu: Aristos, Celery, Cucumber, Ecosynth, Gerry WithaGee, Lrac, Shr'k, Vida. Recaps and Piety are placeholders.

Proposed future organization (not yet implemented): `assets/` with backgrounds, characters, monsters, icons, borders and fonts; `css/theme.css` and `css/layout.css`; `js/combat.js` and `js/firebase.js`. Keep the current file paths working during any approved migration. The exact folder layout is a proposal, not a mandate.

## Development and deployment workflow

1. Inspect the current repository and confirm the requested change.
2. Preserve existing functionality and visual design unless changes are requested.
3. Commit approved changes directly to main via GitHub. Keep firestore.rules.txt synchronized with proposed rules and ask DM to publish rules manually in Firebase.
4. For local editing on Windows, save HTML with the correct extension and UTF-8 (Notepad: All files). Refresh Brave after saving. If browser module restrictions prevent file-based testing, use an appropriate local HTTP server or the deployed site.
5. Wait for GitHub Pages deployment after direct commits. Pull main before local edits.
6. Test desktop and phone, DM and logged-out player sessions separately. Verify submissions, synchronization, visibility, permissions, and navigation. Use a separate browser/private window for player testing.
7. Update TODO.md and this guide when functionality is verified. Report what was tested, what was not, and any blockers.

## Deferred scope

Interactive battle maps and turn-based token movement are deferred. Continue using physical maps. Do not implement additional campaign features without approval.


### Saving throw implementation (2026-12-04)
Committed initial end-to-end saving throws: two-column DM request panel, private DC, targeted owned-player roll popup, resubmissions, DM roll edits and outcome overrides, lock/reopen/clear, TV Saved/Failed groups. Existing firestore.rules.txt unchanged. DM browser resolves submissions; live browser and permissions testing pending. Initiative removal and conditional submission button also committed. Clearing initiative clears active saves. Public totals and outcomes may permit DC inference.


- NPC initiative now supports DM-only HP in privateInitiative and public friendly/unfriendly name colors; reveal/hide preserves private HP. Live verification pending. Active turn rotation reconciles late arrivals; DM saves use Pass/Fail.


### Vida character prototype
Vida is the first reusable character-sheet prototype. vida.html stores structured character data and renders a read-only responsive sheet. Homepage links preserve the span-based combat roster. Character pages are intended as self-contained sheets and sources of combat actions, reactions, traits and tap-accessible verified rules text. Initial feature summaries are not RAW; spell descriptions and combat integration remain pending. No Firebase changes.


### Shared character combat library
characters.js is the shared read-only source for Vida's character sheet and combat abilities. Character roster names key the library. Spells, active features and attacks are categorized by action type; combat renders owned characters for players and participating party characters for DM. Expanded descriptions survive unrelated initiative updates. Descriptions are provisional summaries, not verified RAW. No Firebase changes.


### Ecosynth
Level 5 Druid sheet and combat integration added. Wild Shape nested CR/beast reference uses imported stat blocks only; no resource or transformation automation. Unconfirmed sheet details noted. No Firebase changes.


### Spellcasting and piety
Character combat spell lists are nested under Spellcasting within Actions, Bonus Actions and Reactions; non-spell options remain direct. Character sheets and combat panels include Piety, with unlocked blessing labels showing current piety. Ecosynth's Nylea's Devotee grants three free Hunter's Mark castings per long rest. No resource automation or Firebase changes.


Added static Piety working ledger and Recaps archive; shared attendance awards pending. No Firebase changes.


DM approved shared awards regardless of attendance; grouped piety by deity and synchronized Vida/Ecosynth balances. Kruphix shown even below threshold.

Spell UI: exact spell matches render full library text directly in the existing dropdown, with character-specific piety notes; no nested duplicate spell cards. Creature multi-spell references retain individual spell cards.

Added Aristos level 5 Lore Bard, expertise, Jack of All Trades, piety and shared spell rendering. Unconfirmed details belong in developer notes, not player sheets.

Added Cucumber level 5 Soulknife, psionic dice, Cunning Strike, weapon masteries and piety.

Added Celery Moon Druid; shared Wild Shape supports CR 1 and Moon AC/temp HP.

DM allows all published books; added Syluné's Viper and Aura of Vitality to Celery and spell library.

DM combat reference now includes every initiative entry, including player-owned characters, using the same shared ability renderer. Player ownership filtering unchanged.

Added Shr'k Berserker Barbarian, confirmed STR 16, AC 13, speed 40; piety spells and shared combat menus. Player-facing ruby ring remains unidentified.

Added Gerry Oath of Glory; preparation reference separate from always-prepared and granted magic, no automatic preparation tracking.

Encounter-only initiative row details: manual resource counters (private DM/owner) and public statuses for every combatant. Paper authoritative. No sheet sync or auto expenditure. New rules must be published in Firebase console before use. TV unchanged.

Applied statuses expand into concise 2024 rules summaries; successful resource transactions now update the initiating client's state directly in addition to snapshot synchronization. No Firebase rules changes.

Billiam NPC sheet, NPC directory and DM combat picker with encounter pools. Legacy Grave Domain adapted to 2024 cleric. No rules changes.

Billiam gains Obol of Renewal, bonus action once daily to restore any expended spell slot; manual encounter counter appended without changing existing indices. No Firebase changes.

Imported four supplied Luigi encounter homebrew stat blocks, variable Boo HP, DM-only resource pools keyed by creature ID. Public creature library; no Firebase changes.

- Added Lrac sheet, combat reference and encounter counters; piety from campaign ledger. No Firebase changes.

- TV display now shows active public statuses between Name and Initiative, updated by the existing initiative listener. No Firebase changes.

- Celery: Protection of the Mother is an Action with one manual encounter use. No Firebase changes.

- Render Protection of the Mother flavor text in italics on sheet and combat menu.

- DM runtime rename button preserves initiative IDs and private creature references; public names update live. No Firebase changes.

- Added Lrac's Xenagos Prism and Feed Souls reaction. Soul acceptance and charge tracked manually. No Firebase changes.

- Shatter Minds deals half psychic damage on a successful Wisdom save.

- Shortened Xenagos Prism description by removing redundant charge explanation.

- Consolidated Feed Souls and Shatter Minds into the Xenagos Prism dropdown; reaction cost retained.

- Session 20 recap, piety and blessing updates; Gerry restoration not double counted. No Firebase changes.
