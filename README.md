# Forever Trails

A community addon for Polestar, the leveling guide addon for World of
Warcraft: Forever, by Hyperdoot5. It is a separate addon with Hyperdoot5's own
guides; it is not made by Polestar.

## For players

1. Install Polestar first.
2. Download `PolestarPack_ForeverTrails-<version>.zip` from this project's releases and unzip
   it into the game's `Interface/AddOns/` folder, next to `Polestar`.
3. Restart the game. Its guides appear in Polestar's guide menu
   (`/polestar guides`) under Community guides; Options > Community guides
   (`/polestar packs`) turns the addon on or off.

## What's in it

A Horde leveling route for Orc, Troll, Tauren and Undead characters from
level 1 to the mid 30s, staying in Kalimdor. Pick your race's starting
guide; it leads into one shared guide that takes every race the rest of the
way.

| Guide | Levels | Where |
|---|---|---|
| Durotar (Orc and Troll) | 1-12 | Valley of Trials, Razor Hill, Sen'jin and the Echo Isles, west and north Durotar, two short Orgrimmar stops |
| Mulgore (Tauren) | 1-11 | Camp Narache, Bloodhoof Village loops, Thunder Bluff, the Venture Co. mine and Galak centaurs, out by Camp Taurajo |
| Tirisfal Glades (Undead) | 1-11 | Deathknell, Brill loops, then the zeppelin to Orgrimmar |
| Forever Trails: Horde 11-38 | 11-38 | The shared route, in nine parts (below) |

The shared guide's parts:

| Part | Levels | Where |
|---|---|---|
| The Barrens | 11-20 | Crossroads loops, the north-west cluster, Ratchet and the coast, the Sludge Fen |
| The southern Barrens | 20-24 | Camp Taurajo: the Bristleback camps, the southern Razormane, Bael Modan |
| Stonetalon Mountains | 22-25 | Windshear Crag, Sun Rock Retreat, the Talon Den, the Bloodfury harpies and the Charred Vale |
| Ashenvale | 25-28 | Va'xug's hunt, Splintertree Post, Silverwing Outpost, the Xavian satyrs, Mystral Lake, Ruul |
| Hillsbrad Foothills | 28-30 | Tarren Mill, the elixirs, the Battle of Hillsbrad, Durnholde Keep |
| Thousand Needles | 30-31 | Freewind Post, the Galak, Darkcloud Pinnacle, Highperch, the Shimmering Flats |
| Stranglethorn Vale | 31-34 | Grom'gol, Nesingwary's hunts, the Bloodscalp, the Vile Reef, the Mosh'Ogg |
| Desolace | 34-36 | Azore and the Burning Blade, Rackmore's treasure, the Gizelton caravans, the Kodo Graveyard, the Kolkar and the Magram, Shadowprey and the naga coast |
| Stranglethorn Vale again | 36-38 | Sin'Dall, the Gurubashi legend, the Brinescale naga, the jungle stalkers |

A character that opens the shared guide already past level 20 is sent
straight to the part for its level (20: the southern Barrens, 22:
Stonetalon, 25: Ashenvale, 28: Hillsbrad, 30: Thousand Needles, 31:
Stranglethorn, 34: Desolace, 36: Stranglethorn again). Undead
characters skip Silverpine Forest and take the zeppelin to Orgrimmar
instead.

## Credits and licence

- Route and guide text: Hyperdoot5. The guide text is our own: nothing is
  copied from Polestar's guides.
- Quest givers, objectives, prerequisites and places come from
  **Questie** and **QuestieDB** (https://github.com/Questie, GPL-3.0), read
  through Polestar's reference data. Thanks to the Questie team.
- Built with **Polestar**'s guide compiler and tools
  (https://github.com/Polestar-Guides/polestar, GPL-3.0). Polestar's own
  route was used only as a benchmark to compare against.
- Quest levels and XP were checked against the game's own client tables.

Licence: GPL-3.0-only (see `LICENSE`). The built addon also carries the
notices of the reference data the compiler puts in it.

This addon is supported by Hyperdoot5, not by Polestar: report its problems
here.

## For authors

This addon is built from a pack: a folder with a `pack.json` and `.guide`
files. This pack was started with `polestar new`, which needs an empty folder: for
your next pack, run `polestar new` first and `git init` in the folder after
(a folder holding only `.git` counts as not empty).

You need Node 24 or newer, Lua 5.1 and a Polestar clone with `npm link`
run in it (`polestar doctor` checks all of it), and `forge` built in the
clone (`cargo build --release -p forge` in its `rust/`) on your PATH. From
this folder:

- `polestar find <text>`: look up quest, NPC, object, item and guide ids, and
  the inn and flight point names `sethome`, `hearth`, `getfp` and `fly` take.
- `forge guide lint`: check the guides (in VS Code: the default build task).
- `polestar playtest`: play every guide to the end in the real addon.
- `polestar dev`: copy the pack into the game's AddOns folder while you work.
- `forge release pack`: write the release zip to `dist/`.

Polestar's source describes the guide format on one page in
docs/GUIDE_CHEATSHEET.md, in full in docs/GUIDE_FORMAT.md, and packs in
docs/GUIDE_PACKS.md (what a community addon is, what the tools require, what is asked
of authors) and docs/PACKS.md (the full handbook). The guides are in `guides/`.
