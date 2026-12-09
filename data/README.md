# Bot data: SRD content only

This repository is public, so `data/` holds only content that may be shared
freely:

- `patrons/`: the eight SRD patrons, and `talents/`: the thirteen SRD talents
  (with `talents-manifest.json`).
- `bestiary.json`, `wiki.json` and `patron-rivalries.json`: only the entries
  for those patrons and the SRD creatures.
- The bot's own files: `rules.txt`, `npcs.json`, `spells.json`, `seed.js`,
  `lock-reset.json` and `soundscape-profile.example.json`.

Nothing is synced into this folder from fates-edge-docs any more. Do not add
setting content (regions, adventures and their documents, religions, factions,
terrestrial organisations, settlements) to this repository.

An operator who owns that material can install it locally, and the bot will
use it:

- `data/regions/<id>.json`: region decks for `!gm region` and `!gm travel`.
- `data/factions/*.json`: faction data.
- `data/adventures/manifest.json` and `data/docs/adventures/*.html`: the full
  prose of the adventures the socket server runs, for the GM's prompt.

`data/world/` is created at runtime and is ignored by git.
