# Theros Campaign — Development Guide

Updated 2026-12-11. Repository source audited; live browser and Firebase deployment not independently verified.

## Purpose and working agreement
The purpose of this website and features is to streamline the acquisition and delivery of information between players and DM. If a feature supplies a player or DM with information they already had, it's a bad feature.



## Working relationship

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

## Current implementation

See summary.txt for architecture, exact roster and combat baseline; TODO.md for remaining work. All eight character sheets plus Billiam, NPC directory, recaps, piety ledger and homepage story summary are implemented. Static GitHub Pages HTML/CSS/JS, Firebase SDK 10.12.5, Auth and Firestore; no build system. DM and player share combat.html; display.html is public read-only. DM reference includes all initiative entries, creature ability modifiers and save bonuses, nested spells and private creature references. Manual encounter resources and public statuses are implemented; paper remains authoritative. No automatic expenditure or permanent character accounts. Physical dice, maps and miniatures remain.

## Firebase and security

Project theroscampaign-7abef. Read firestore.rules.txt and relevant source before changes. Public initiative contains statuses and public HP where appropriate; privateInitiative contains hidden identity, hostile HP and creature references. playerOwnership controls anonymous encounter ownership. encounterResources stores manual counters with DM/owner access under repository rules. deathSaveState is private to owner/DM, DM writes; savingThrowsPublic/current and savingThrowsPrivate/current separate public results from private DC. savingThrowSubmissions stores targeted rolls. combat/settings and combat/turn store shared encounter settings and turn state. DM browser resolves saves and reconciles turn order. Never expose secrets in public static files or public Firestore documents. Earlier rules were reported published; newer resource/status rule deployment remains unverified and requires manual Firebase console publication. UI hiding is not security.

## Visual design and workflow

Georgia serif, navy #142c49, dark #0c1e34, gold #c9b17c. Preserve responsive controls and replaceable assets. Discuss designs before implementation; commit approved changes directly to main. Check JS syntax before HTML/JS commits, use mock tests where useful, report actual tests and limitations, and provide cache-busted live links. User tests live behavior. Keep hosting free; flag costs/security changes. Maintain all three handover documents. Do not change Firebase rules for character imports.

## Deferred
Interactive maps, permanent character association, automatic resource expenditure/action economy tracking, and asset reorganization require approval. See TODO.md.

## Historical implementation log
The entries below record changes at the time they were made, not current outstanding tasks.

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

- DM creature reference cards now display all six ability modifiers and saving throw bonuses (source verified 2026-12-11).


Encounter resource UI (22953f5): compact responsive token grid, fixed spell-slot rows, themed SVG tokens, Scryfall Theros card-art deity tokens, label tooltips sourced from character abilities where matched, and Lay on Hands bars. Lrac's 25-point pool appended without changing prior indices. Existing Firestore schema and permissions unchanged. JavaScript parse check passed; live mobile/multiplayer, portrait loading/cropping and full character-pool audit remain to verify. External portrait URLs are centralized in resourceIcon in combat.html.
