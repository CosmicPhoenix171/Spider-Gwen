# Spider-Gwen Complete Comic Tracker

An interactive React + TypeScript web app that tracks every comic where Gwen Stacy appears as Spider-Gwen, Ghost-Spider, Spider-Woman of Earth-65, Gwenom, or any other spider-powered Gwen variant.

## Features

- **Dashboard** with totals for story appearances, main Earth-65 issues, guest appearances, alternate variants, minor appearances, mentions, handbook entries, and cover-only appearances.
- **Recommended Reading Order** view, organized into 11 reading eras (Spider-Verse Origin → All-New Ghost-Spider).
- **Appearance Database** with sortable columns, inline Read/Owned toggles, and verification badges.
- **Collections view** showing which issues are collected in each omnibus, Modern Era Epic Collection volume, and TPB.
- **Variant Gwens view** that keeps Gwenverse versions, clones, What If variants, and other multiverse Gwens separate from the main Earth-65 reading order.
- **Issue Detail modal** with every database field, source links, user notes, and Read/Owned checkboxes.
- **Filter sidebar** with every requested filter (Main Earth-65 only, Ghost-Spider only, Gwenom only, Gwenverse, Shadow Clones, What If, guest/minor/mention/handbook, cover-only, hide cover-only/mentions/minor, essential reading only, complete database mode, owned/unowned, read/unread, collected in omnibus/Epic Collection, uncollected).
- **Research Queue** for issues that need verification before being counted.
- **Source Manager** listing Marvel official listings, Marvel Database Earth-65 pages, and comic reading-order references.
- **Import / Export** as JSON or CSV. Read, owned, and notes state is persisted via `localStorage`.
- **Futuristic comic-archive UI** — deep charcoal background, neon magenta + cyan accents, color-coded badges. Responsive on desktop and mobile.

## Accuracy rules

- Every entry carries a `verificationStatus`. Entries without sources default to `Needs Review`.
- Main Earth-65 Gwen is kept separate from Gwenverse variants and clones.
- Cover-only appearances and mentions are tracked as separate categories and do not count as story appearances.
- Handbook entries are hidden unless "Complete database mode" is enabled in the filter sidebar.
- Conflicting sources should be marked `Needs Review` (or `Disputed`).

## Getting started

```powershell
npm install
npm run dev
```

Then open the local URL Vite prints (default `http://localhost:5173`).

To build for production:

```powershell
npm run build
npm run preview
```

## Data model

See [src/types.ts](src/types.ts) for the `ComicEntry` shape and all category unions, and [src/data/comics.ts](src/data/comics.ts) for the seed database.

Entries follow this structure:

```json
{
  "id": "edge-of-spider-verse-2014-2",
  "series": "Edge of Spider-Verse",
  "volume": "Vol. 1",
  "issue": "#2",
  "fullTitle": "Edge of Spider-Verse #2",
  "publicationDate": "2014-09-17",
  "gwenVersion": "Earth-65 Gwen Stacy",
  "identityUsed": "Spider-Woman / Spider-Gwen",
  "appearanceCategory": "Main Appearance",
  "continuityCategory": "Main Earth-65 Gwen",
  "isMainEarth65Gwen": true,
  "isSpiderPoweredGwen": true,
  "isAlternateVariant": false,
  "isCoverOnly": false,
  "isMentionOnly": false,
  "isMinorAppearance": false,
  "isHandbookEntry": false,
  "storyArc": "Spider-Verse Origin",
  "readingOrder": 1,
  "collections": ["Spider-Gwen Omnibus", "Modern Era Epic Collection Vol. 1"],
  "importance": "Essential",
  "verificationStatus": "Confirmed",
  "sourceLinks": [],
  "owned": false,
  "read": false,
  "notes": ""
}
```

## Notes on the seed database

The seed database includes:

- Edge of Spider-Verse #2 (Earth-65 Gwen's first appearance)
- Spider-Gwen Vol. 1 (2015A) #1–5
- Spider-Gwen Vol. 2 (2015B) #1–34, including the Spider-Women crossover and Sitting in a Tree
- Spider-Women Alpha/Omega + the Silk and Spider-Woman crossover tie-ins
- Web Warriors #1–11
- Spider-Gwen Annual #1, All-New Wolverine Annual #1
- Spider-Man (Miles Morales) #12–14 (Sitting in a Tree)
- Spider-Gwen: Ghost-Spider #1–10
- Ghost-Spider #1–10 + Ghost-Spider Annual #1
- King in Black: Gwenom vs. Carnage #1–3
- Spider-Gwen: Gwenverse #1–5
- Spider-Gwen: Shadow Clones #1–5
- Spider-Gwen: Smash #1–4
- Spider-Gwen: The Ghost-Spider (2024) #1–15
- All-New Spider-Gwen: The Ghost-Spider (2025) early issues (marked `Needs Review` — confirm as new issues ship)
- Representative entries for Gwenverse variants, Shadow Clones, and a What If? variant
- Example guest, cover-only, and handbook entries

Some publication dates and arc boundaries are best-effort approximations and are marked `Needs Review` where appropriate. Cite Marvel.com, the Marvel Database, or another verified source on each entry to flip its status to `Confirmed`.
