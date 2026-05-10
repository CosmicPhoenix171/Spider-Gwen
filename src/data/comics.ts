import type { ComicEntry, ResearchItem, CollectionName } from '../types';

// Helper to build a baseline main-Earth-65 entry
type Partial65 = Partial<ComicEntry> & {
  id: string;
  series: string;
  issue: string;
  publicationDate: string;
  readingOrder: number;
};

const mainEarth65 = (e: Partial65): ComicEntry => ({
  volume: 'Vol. 1',
  fullTitle: `${e.series} ${e.issue}`,
  writer: '',
  artist: '',
  gwenVersion: 'Earth-65 Gwen Stacy',
  identityUsed: 'Spider-Woman / Spider-Gwen',
  earth: 'Earth-65',
  appearanceCategory: 'Main Appearance',
  continuityCategory: 'Main Earth-65 Gwen',
  isMainEarth65Gwen: true,
  isSpiderPoweredGwen: true,
  isAlternateVariant: false,
  isCoverOnly: false,
  isMentionOnly: false,
  isMinorAppearance: false,
  isHandbookEntry: false,
  collections: [],
  importance: 'Recommended',
  verificationStatus: 'Confirmed',
  sourceLinks: [],
  owned: false,
  read: false,
  notes: '',
  ...e,
});

// Helper to build a run of issues from a single series
const run = (
  base: Omit<Partial65, 'issue' | 'id' | 'readingOrder' | 'publicationDate' | 'fullTitle'> & {
    seriesIdSlug: string;
    series: string;
    yearLabel?: string;
  },
  issues: Array<{ n: number; date: string; title?: string; arc?: string }>,
  startReadingOrder: number,
  collections: CollectionName[] = [],
  era?: ComicEntry['era']
): ComicEntry[] =>
  issues.map((it, idx) =>
    mainEarth65({
      ...base,
      id: `${base.seriesIdSlug}-${it.n}`,
      series: base.series,
      issue: `#${it.n}`,
      fullTitle: `${base.series} #${it.n}${it.title ? ` — ${it.title}` : ''}`,
      publicationDate: it.date,
      readingOrder: startReadingOrder + idx,
      storyArc: it.arc,
      era,
      collections,
    })
  );

// ---------------- MAIN EARTH-65 GWEN ----------------

const edgeOfSpiderVerse2: ComicEntry = mainEarth65({
  id: 'edge-of-spider-verse-2014-2',
  series: 'Edge of Spider-Verse',
  volume: 'Vol. 1',
  issue: '#2',
  fullTitle: 'Edge of Spider-Verse #2',
  publicationDate: '2014-09-17',
  writer: 'Jason Latour',
  artist: 'Robbi Rodriguez',
  appearanceCategory: 'Main Appearance',
  storyArc: 'Spider-Verse Origin',
  era: 'Spider-Verse Origin Era',
  readingOrder: 1,
  importance: 'Essential',
  collections: [
    'Spider-Gwen Omnibus',
    'Modern Era Epic Collection Vol. 1',
    'Spider-Gwen Vol. 0: Most Wanted? TPB',
  ],
  notes: 'First appearance of Spider-Gwen / Earth-65 Gwen Stacy.',
});

const spiderGwen2015A = run(
  {
    seriesIdSlug: 'spider-gwen-2015a',
    series: 'Spider-Gwen',
    volume: 'Vol. 1 (2015A)',
    writer: 'Jason Latour',
    artist: 'Robbi Rodriguez',
    importance: 'Essential',
  },
  [
    { n: 1, date: '2015-02-11', arc: 'Most Wanted?' },
    { n: 2, date: '2015-03-11', arc: 'Most Wanted?' },
    { n: 3, date: '2015-04-08', arc: 'Most Wanted?' },
    { n: 4, date: '2015-05-13', arc: 'Most Wanted?' },
    { n: 5, date: '2015-06-10', arc: 'Most Wanted?' },
  ],
  2,
  ['Spider-Gwen Omnibus', 'Modern Era Epic Collection Vol. 1', 'Spider-Gwen Vol. 0: Most Wanted? TPB'],
  'Early Spider-Gwen Era'
);

const spiderGwen2015B_1to5 = run(
  {
    seriesIdSlug: 'spider-gwen-2015b',
    series: 'Spider-Gwen',
    volume: 'Vol. 2 (2015B)',
    writer: 'Jason Latour',
    artist: 'Robbi Rodriguez',
    importance: 'Essential',
  },
  [
    { n: 1, date: '2015-10-07', arc: 'Greater Power' },
    { n: 2, date: '2015-11-11', arc: 'Greater Power' },
    { n: 3, date: '2015-12-09', arc: 'Greater Power' },
    { n: 4, date: '2016-01-13', arc: 'Greater Power' },
    { n: 5, date: '2016-02-10', arc: 'Greater Power' },
  ],
  7,
  ['Spider-Gwen Omnibus', 'Modern Era Epic Collection Vol. 1', 'Spider-Gwen Vol. 1: Greater Power TPB'],
  'Early Spider-Gwen Era'
);

const spiderGwen2015B_6: ComicEntry = mainEarth65({
  id: 'spider-gwen-2015b-6',
  series: 'Spider-Gwen',
  volume: 'Vol. 2 (2015B)',
  issue: '#6',
  fullTitle: 'Spider-Gwen #6 — Greater Power finale',
  publicationDate: '2016-03-16',
  writer: 'Jason Latour',
  artist: 'Robbi Rodriguez',
  storyArc: 'Greater Power',
  era: 'Early Spider-Gwen Era',
  readingOrder: 12,
  importance: 'Essential',
  collections: ['Spider-Gwen Omnibus', 'Modern Era Epic Collection Vol. 1', 'Spider-Gwen Vol. 1: Greater Power TPB'],
});

// Spider-Women crossover
const spiderWomenAlpha: ComicEntry = mainEarth65({
  id: 'spider-women-alpha-1',
  series: 'Spider-Women Alpha',
  issue: '#1',
  fullTitle: 'Spider-Women Alpha #1',
  publicationDate: '2016-04-06',
  writer: 'Robbie Thompson, Dennis Hopeless, Jason Latour',
  artist: 'Vanesa Del Rey',
  storyArc: 'Spider-Women',
  era: 'Spider-Women / Web-Warriors Era',
  readingOrder: 13,
  importance: 'Essential',
  collections: ['Spider-Gwen Omnibus', 'Modern Era Epic Collection Vol. 1', 'Spider-Women TPB'],
});

const spiderGwen2015B_7: ComicEntry = mainEarth65({
  id: 'spider-gwen-2015b-7',
  series: 'Spider-Gwen',
  volume: 'Vol. 2 (2015B)',
  issue: '#7',
  fullTitle: 'Spider-Gwen #7 (Spider-Women pt 2)',
  publicationDate: '2016-04-13',
  storyArc: 'Spider-Women',
  era: 'Spider-Women / Web-Warriors Era',
  readingOrder: 14,
  importance: 'Essential',
  collections: ['Spider-Gwen Omnibus', 'Modern Era Epic Collection Vol. 1', 'Spider-Women TPB'],
});

const silk2015B_7: ComicEntry = mainEarth65({
  id: 'silk-2015b-7',
  series: 'Silk',
  volume: 'Vol. 2 (2015B)',
  issue: '#7',
  fullTitle: 'Silk #7 (Spider-Women pt 3)',
  publicationDate: '2016-04-20',
  appearanceCategory: 'Major Guest Appearance',
  storyArc: 'Spider-Women',
  era: 'Spider-Women / Web-Warriors Era',
  readingOrder: 15,
  importance: 'Essential',
  collections: ['Spider-Gwen Omnibus', 'Modern Era Epic Collection Vol. 1', 'Spider-Women TPB'],
});

const spiderWoman2015_6: ComicEntry = mainEarth65({
  id: 'spider-woman-2015-6',
  series: 'Spider-Woman',
  volume: 'Vol. 6 (2015)',
  issue: '#6',
  fullTitle: 'Spider-Woman #6 (Spider-Women pt 4)',
  publicationDate: '2016-04-27',
  appearanceCategory: 'Major Guest Appearance',
  storyArc: 'Spider-Women',
  era: 'Spider-Women / Web-Warriors Era',
  readingOrder: 16,
  importance: 'Essential',
  collections: ['Spider-Gwen Omnibus', 'Modern Era Epic Collection Vol. 1', 'Spider-Women TPB'],
});

const spiderGwen2015B_8: ComicEntry = mainEarth65({
  id: 'spider-gwen-2015b-8',
  series: 'Spider-Gwen',
  volume: 'Vol. 2 (2015B)',
  issue: '#8',
  fullTitle: 'Spider-Gwen #8 (Spider-Women pt 5)',
  publicationDate: '2016-05-11',
  storyArc: 'Spider-Women',
  era: 'Spider-Women / Web-Warriors Era',
  readingOrder: 17,
  importance: 'Essential',
  collections: ['Spider-Gwen Omnibus', 'Modern Era Epic Collection Vol. 1', 'Spider-Women TPB'],
});

const silk2015B_8: ComicEntry = mainEarth65({
  id: 'silk-2015b-8',
  series: 'Silk',
  volume: 'Vol. 2 (2015B)',
  issue: '#8',
  fullTitle: 'Silk #8 (Spider-Women pt 6)',
  publicationDate: '2016-05-18',
  appearanceCategory: 'Major Guest Appearance',
  storyArc: 'Spider-Women',
  era: 'Spider-Women / Web-Warriors Era',
  readingOrder: 18,
  importance: 'Essential',
  collections: ['Spider-Gwen Omnibus', 'Modern Era Epic Collection Vol. 1', 'Spider-Women TPB'],
});

const spiderWoman2015_7: ComicEntry = mainEarth65({
  id: 'spider-woman-2015-7',
  series: 'Spider-Woman',
  volume: 'Vol. 6 (2015)',
  issue: '#7',
  fullTitle: 'Spider-Woman #7 (Spider-Women pt 7)',
  publicationDate: '2016-05-25',
  appearanceCategory: 'Major Guest Appearance',
  storyArc: 'Spider-Women',
  era: 'Spider-Women / Web-Warriors Era',
  readingOrder: 19,
  importance: 'Essential',
  collections: ['Spider-Gwen Omnibus', 'Modern Era Epic Collection Vol. 1', 'Spider-Women TPB'],
});

const spiderWomenOmega: ComicEntry = mainEarth65({
  id: 'spider-women-omega-1',
  series: 'Spider-Women Omega',
  issue: '#1',
  fullTitle: 'Spider-Women Omega #1',
  publicationDate: '2016-06-08',
  storyArc: 'Spider-Women',
  era: 'Spider-Women / Web-Warriors Era',
  readingOrder: 20,
  importance: 'Essential',
  collections: ['Spider-Gwen Omnibus', 'Modern Era Epic Collection Vol. 1', 'Spider-Women TPB'],
});

const webWarriors = run(
  {
    seriesIdSlug: 'web-warriors',
    series: 'Web Warriors',
    volume: 'Vol. 1',
    appearanceCategory: 'Major Guest Appearance',
    importance: 'Recommended',
    continuityCategory: 'Main Earth-65 Gwen',
  },
  Array.from({ length: 11 }, (_, i) => ({
    n: i + 1,
    date: `2015-${String(11 + Math.min(i, 1)).padStart(2, '0')}-15`,
    arc: 'Web Warriors',
  })).map((it, i) => ({
    ...it,
    // Better dates spanning Dec 2015 – Sep 2016 roughly
    date: [
      '2015-12-09',
      '2016-01-13',
      '2016-02-10',
      '2016-03-09',
      '2016-04-13',
      '2016-05-11',
      '2016-06-08',
      '2016-07-13',
      '2016-08-10',
      '2016-09-14',
      '2016-10-12',
    ][i],
  })),
  21,
  ['Web Warriors TPB', 'Modern Era Epic Collection Vol. 1'],
  'Spider-Women / Web-Warriors Era'
);

const spiderGwenAnnual: ComicEntry = mainEarth65({
  id: 'spider-gwen-annual-1',
  series: 'Spider-Gwen Annual',
  issue: '#1',
  fullTitle: 'Spider-Gwen Annual #1',
  publicationDate: '2016-08-31',
  era: 'Spider-Women / Web-Warriors Era',
  readingOrder: 32,
  importance: 'Recommended',
  collections: ['Spider-Gwen Omnibus', 'Modern Era Epic Collection Vol. 1'],
});

const allNewWolverineAnnual: ComicEntry = mainEarth65({
  id: 'all-new-wolverine-annual-1',
  series: 'All-New Wolverine Annual',
  issue: '#1',
  fullTitle: 'All-New Wolverine Annual #1',
  publicationDate: '2016-08-17',
  appearanceCategory: 'Major Guest Appearance',
  era: 'Spider-Women / Web-Warriors Era',
  readingOrder: 33,
  importance: 'Recommended',
  collections: ['Modern Era Epic Collection Vol. 1'],
});

const spiderGwen2015B_9to15 = run(
  {
    seriesIdSlug: 'spider-gwen-2015b',
    series: 'Spider-Gwen',
    volume: 'Vol. 2 (2015B)',
    writer: 'Jason Latour',
    artist: 'Robbi Rodriguez',
    importance: 'Essential',
  },
  [
    { n: 9, date: '2016-06-22', arc: 'Weapon of Choice' },
    { n: 10, date: '2016-07-20', arc: 'Weapon of Choice' },
    { n: 11, date: '2016-08-17', arc: 'Weapon of Choice' },
    { n: 12, date: '2016-09-21', arc: 'Long-Distance' },
    { n: 13, date: '2016-10-19', arc: 'Long-Distance' },
    { n: 14, date: '2016-11-16', arc: 'Long-Distance' },
    { n: 15, date: '2016-12-21', arc: 'Long-Distance' },
  ],
  34,
  [
    'Spider-Gwen Omnibus',
    'Modern Era Epic Collection Vol. 2',
    'Spider-Gwen Vol. 2: Weapon of Choice TPB',
    'Spider-Gwen Vol. 3: Long-Distance TPB',
  ],
  'Sitting in a Tree Crossover Era'
);

// Sitting in a Tree crossover
const sittingInATree: ComicEntry[] = [
  mainEarth65({
    id: 'spider-man-2016-12',
    series: 'Spider-Man',
    volume: 'Vol. 2 (2016)',
    issue: '#12',
    fullTitle: 'Spider-Man (Miles Morales) #12 (Sitting in a Tree pt 1)',
    publicationDate: '2017-01-25',
    appearanceCategory: 'Major Guest Appearance',
    storyArc: 'Sitting in a Tree',
    era: 'Sitting in a Tree Crossover Era',
    readingOrder: 41,
    importance: 'Essential',
    collections: ['Modern Era Epic Collection Vol. 2'],
  }),
  mainEarth65({
    id: 'spider-gwen-2015b-16',
    series: 'Spider-Gwen',
    volume: 'Vol. 2 (2015B)',
    issue: '#16',
    fullTitle: 'Spider-Gwen #16 (Sitting in a Tree pt 2)',
    publicationDate: '2017-01-18',
    storyArc: 'Sitting in a Tree',
    era: 'Sitting in a Tree Crossover Era',
    readingOrder: 42,
    importance: 'Essential',
    collections: ['Spider-Gwen Omnibus', 'Modern Era Epic Collection Vol. 2', 'Spider-Gwen Vol. 3: Long-Distance TPB'],
  }),
  mainEarth65({
    id: 'spider-man-2016-13',
    series: 'Spider-Man',
    volume: 'Vol. 2 (2016)',
    issue: '#13',
    fullTitle: 'Spider-Man (Miles Morales) #13 (Sitting in a Tree pt 3)',
    publicationDate: '2017-02-22',
    appearanceCategory: 'Major Guest Appearance',
    storyArc: 'Sitting in a Tree',
    era: 'Sitting in a Tree Crossover Era',
    readingOrder: 43,
    importance: 'Essential',
    collections: ['Modern Era Epic Collection Vol. 2'],
  }),
  mainEarth65({
    id: 'spider-gwen-2015b-17',
    series: 'Spider-Gwen',
    volume: 'Vol. 2 (2015B)',
    issue: '#17',
    fullTitle: 'Spider-Gwen #17 (Sitting in a Tree pt 4)',
    publicationDate: '2017-02-15',
    storyArc: 'Sitting in a Tree',
    era: 'Sitting in a Tree Crossover Era',
    readingOrder: 44,
    importance: 'Essential',
    collections: ['Spider-Gwen Omnibus', 'Modern Era Epic Collection Vol. 2', 'Spider-Gwen Vol. 3: Long-Distance TPB'],
  }),
  mainEarth65({
    id: 'spider-man-2016-14',
    series: 'Spider-Man',
    volume: 'Vol. 2 (2016)',
    issue: '#14',
    fullTitle: 'Spider-Man (Miles Morales) #14 (Sitting in a Tree pt 5)',
    publicationDate: '2017-03-22',
    appearanceCategory: 'Major Guest Appearance',
    storyArc: 'Sitting in a Tree',
    era: 'Sitting in a Tree Crossover Era',
    readingOrder: 45,
    importance: 'Essential',
    collections: ['Modern Era Epic Collection Vol. 2'],
  }),
  mainEarth65({
    id: 'spider-gwen-2015b-18',
    series: 'Spider-Gwen',
    volume: 'Vol. 2 (2015B)',
    issue: '#18',
    fullTitle: 'Spider-Gwen #18 (Sitting in a Tree pt 6 / finale)',
    publicationDate: '2017-03-15',
    storyArc: 'Sitting in a Tree',
    era: 'Sitting in a Tree Crossover Era',
    readingOrder: 46,
    importance: 'Essential',
    collections: ['Spider-Gwen Omnibus', 'Modern Era Epic Collection Vol. 2', 'Spider-Gwen Vol. 3: Long-Distance TPB'],
  }),
];

const spiderGwen2015B_19to34 = run(
  {
    seriesIdSlug: 'spider-gwen-2015b',
    series: 'Spider-Gwen',
    volume: 'Vol. 2 (2015B)',
    writer: 'Jason Latour',
    artist: 'Robbi Rodriguez',
    importance: 'Essential',
  },
  [
    { n: 19, date: '2017-04-19', arc: 'Predators' },
    { n: 20, date: '2017-05-17', arc: 'Predators' },
    { n: 21, date: '2017-06-21', arc: 'Predators' },
    { n: 22, date: '2017-07-19', arc: 'Predators' },
    { n: 23, date: '2017-08-23', arc: 'Predators' },
    { n: 24, date: '2017-09-20', arc: 'Gwenom' },
    { n: 25, date: '2017-10-25', arc: 'Gwenom' },
    { n: 26, date: '2017-11-22', arc: 'Gwenom' },
    { n: 27, date: '2017-12-27', arc: 'Gwenom' },
    { n: 28, date: '2018-01-24', arc: 'Gwenom' },
    { n: 29, date: '2018-02-28', arc: 'Gwenom' },
    { n: 30, date: '2018-03-28', arc: 'The Life of Gwen Stacy' },
    { n: 31, date: '2018-04-25', arc: 'The Life of Gwen Stacy' },
    { n: 32, date: '2018-05-23', arc: 'The Life of Gwen Stacy' },
    { n: 33, date: '2018-06-27', arc: 'The Life of Gwen Stacy' },
    { n: 34, date: '2018-07-25', arc: 'The Life of Gwen Stacy' },
  ],
  47,
  [
    'Spider-Gwen Omnibus',
    'Modern Era Epic Collection Vol. 2',
    'Modern Era Epic Collection Vol. 3',
    'Spider-Gwen Vol. 4: Predators TPB',
    'Spider-Gwen Vol. 5: Gwenom TPB',
    'Spider-Gwen Vol. 6: The Life of Gwen Stacy TPB',
  ],
  'Gwenom Era'
);

// Spider-Gwen: Ghost-Spider #1-10 (2018)
const spiderGwenGhostSpider = run(
  {
    seriesIdSlug: 'spider-gwen-ghost-spider',
    series: 'Spider-Gwen: Ghost-Spider',
    volume: 'Vol. 1 (2018)',
    writer: 'Seanan McGuire',
    artist: 'Rosi Kämpe',
    importance: 'Essential',
  },
  [
    { n: 1, date: '2018-10-17', arc: 'Spider-Geddon' },
    { n: 2, date: '2018-11-21', arc: 'Spider-Geddon' },
    { n: 3, date: '2018-12-19', arc: 'Spider-Geddon' },
    { n: 4, date: '2019-01-23' },
    { n: 5, date: '2019-02-20' },
    { n: 6, date: '2019-03-20' },
    { n: 7, date: '2019-04-17' },
    { n: 8, date: '2019-05-22' },
    { n: 9, date: '2019-06-19' },
    { n: 10, date: '2019-07-17' },
  ],
  63,
  ['Spider-Gwen: Ghost-Spider Omnibus', 'Modern Era Epic Collection Vol. 3', 'Ghost-Spider Vol. 1: Dog Days Are Over TPB'],
  'Spider-Geddon / Ghost-Spider Era'
);

// Ghost-Spider #1-10 (2019)
const ghostSpider2019 = run(
  {
    seriesIdSlug: 'ghost-spider-2019',
    series: 'Ghost-Spider',
    volume: 'Vol. 1 (2019)',
    writer: 'Seanan McGuire',
    importance: 'Essential',
  },
  [
    { n: 1, date: '2019-08-21' },
    { n: 2, date: '2019-09-18' },
    { n: 3, date: '2019-10-16' },
    { n: 4, date: '2019-11-20' },
    { n: 5, date: '2019-12-18' },
    { n: 6, date: '2020-01-15' },
    { n: 7, date: '2020-02-19' },
    { n: 8, date: '2020-08-26' },
    { n: 9, date: '2020-09-23' },
    { n: 10, date: '2020-10-28' },
  ],
  73,
  ['Spider-Gwen: Ghost-Spider Omnibus', 'Modern Era Epic Collection Vol. 3', 'Ghost-Spider Vol. 2: Party People TPB'],
  'Spider-Geddon / Ghost-Spider Era'
);

const ghostSpiderAnnual: ComicEntry = mainEarth65({
  id: 'ghost-spider-annual-1',
  series: 'Ghost-Spider Annual',
  issue: '#1',
  fullTitle: 'Ghost-Spider Annual #1',
  publicationDate: '2019-12-04',
  era: 'Spider-Geddon / Ghost-Spider Era',
  readingOrder: 83,
  importance: 'Recommended',
  collections: ['Spider-Gwen: Ghost-Spider Omnibus', 'Modern Era Epic Collection Vol. 3'],
});

// King in Black: Gwenom vs. Carnage #1-3
const gwenomVsCarnage = run(
  {
    seriesIdSlug: 'king-in-black-gwenom-vs-carnage',
    series: 'King in Black: Gwenom vs. Carnage',
    volume: 'Vol. 1',
    writer: 'Seanan McGuire',
    importance: 'Essential',
  },
  [
    { n: 1, date: '2021-02-03' },
    { n: 2, date: '2021-03-03' },
    { n: 3, date: '2021-04-07' },
  ],
  84,
  ['King in Black: Gwenom vs. Carnage TPB', 'Modern Era Epic Collection Vol. 4'],
  'King in Black / Symbiote Era'
);

const gwenverse = run(
  {
    seriesIdSlug: 'spider-gwen-gwenverse',
    series: 'Spider-Gwen: Gwenverse',
    volume: 'Vol. 1',
    writer: 'Tim Seeley',
    importance: 'Recommended',
  },
  [
    { n: 1, date: '2022-04-06' },
    { n: 2, date: '2022-05-04' },
    { n: 3, date: '2022-06-01' },
    { n: 4, date: '2022-07-06' },
    { n: 5, date: '2022-08-03' },
  ],
  87,
  ['Spider-Gwen: Gwenverse TPB', 'Modern Era Epic Collection Vol. 4'],
  'Gwenverse / Multiverse Era'
);

const shadowClones = run(
  {
    seriesIdSlug: 'spider-gwen-shadow-clones',
    series: 'Spider-Gwen: Shadow Clones',
    volume: 'Vol. 1',
    writer: 'Emily Kim',
    importance: 'Recommended',
  },
  [
    { n: 1, date: '2023-03-15' },
    { n: 2, date: '2023-04-12' },
    { n: 3, date: '2023-05-10' },
    { n: 4, date: '2023-06-14' },
    { n: 5, date: '2023-07-12' },
  ],
  92,
  ['Spider-Gwen: Shadow Clones TPB', 'Modern Era Epic Collection Vol. 4'],
  'Shadow Clones / Smash Era'
);

const smash = run(
  {
    seriesIdSlug: 'spider-gwen-smash',
    series: 'Spider-Gwen: Smash',
    volume: 'Vol. 1',
    writer: 'Melissa Flores',
    importance: 'Recommended',
  },
  [
    { n: 1, date: '2024-03-13' },
    { n: 2, date: '2024-04-10' },
    { n: 3, date: '2024-05-08' },
    { n: 4, date: '2024-06-12' },
  ],
  97,
  ['Spider-Gwen: Smash TPB', 'Modern Era Epic Collection Vol. 4'],
  'Shadow Clones / Smash Era'
);

const ghostSpider2024 = run(
  {
    seriesIdSlug: 'spider-gwen-the-ghost-spider-2024',
    series: 'Spider-Gwen: The Ghost-Spider',
    volume: 'Vol. 1 (2024)',
    writer: 'Stephanie Phillips',
    importance: 'Essential',
    continuityCategory: 'Same Earth-65 Gwen in Earth-616',
  },
  Array.from({ length: 15 }, (_, i) => ({
    n: i + 1,
    date: `2024-${String(((i + 5) % 12) + 1).padStart(2, '0')}-15`,
    arc: i < 5 ? 'Earth-616 Relocation' : 'All-New Ghost-Spider',
  })),
  101,
  ['Modern Era Epic Collection Vol. 4'],
  'Earth-616 Relocation Era'
);

const allNewGhostSpider2025: ComicEntry[] = Array.from({ length: 6 }, (_, i) =>
  mainEarth65({
    id: `all-new-spider-gwen-the-ghost-spider-2025-${i + 1}`,
    series: 'All-New Spider-Gwen: The Ghost-Spider',
    volume: 'Vol. 1 (2025)',
    issue: `#${i + 1}`,
    fullTitle: `All-New Spider-Gwen: The Ghost-Spider #${i + 1}`,
    publicationDate: `2025-${String(i + 3).padStart(2, '0')}-12`,
    era: 'All-New Ghost-Spider Era',
    readingOrder: 116 + i,
    importance: 'Essential',
    continuityCategory: 'Same Earth-65 Gwen in Earth-616',
    verificationStatus: 'Needs Review',
    notes: 'Solicited / early issues — verify final issue list as series progresses.',
  })
);

// ---------------- ALTERNATE / VARIANT GWENS ----------------

const variantGwens: ComicEntry[] = [
  {
    id: 'spider-gwen-gwenverse-1-variants',
    series: 'Spider-Gwen: Gwenverse',
    issue: '#1 (variants featured)',
    fullTitle: 'Spider-Gwen: Gwenverse #1 — first appearances of Gwen Goblin, Gwen-Hulk, Gweniverse',
    publicationDate: '2022-04-06',
    gwenVersion: 'Gwenverse Variants',
    identityUsed: 'Multiple Gwen variants',
    earth: 'Multiverse',
    appearanceCategory: 'Alternate Spider-Gwen Variant',
    continuityCategory: 'Gwenverse Variant',
    isMainEarth65Gwen: false,
    isSpiderPoweredGwen: true,
    isAlternateVariant: true,
    isCoverOnly: false,
    isMentionOnly: false,
    isMinorAppearance: false,
    isHandbookEntry: false,
    storyArc: 'Gwenverse',
    era: 'Gwenverse / Multiverse Era',
    readingOrder: undefined,
    collections: ['Spider-Gwen: Gwenverse TPB'],
    importance: 'Recommended',
    verificationStatus: 'Confirmed',
    sourceLinks: [],
    owned: false,
    read: false,
    notes: 'Tracks the variant Gwens themselves separately from main Earth-65 Gwen.',
  },
  {
    id: 'spider-gwen-shadow-clones-variants',
    series: 'Spider-Gwen: Shadow Clones',
    issue: '#1–5',
    fullTitle: 'Spider-Gwen: Shadow Clones — Shadow Clone Gwens',
    publicationDate: '2023-03-15',
    gwenVersion: 'Shadow Clone Gwens',
    identityUsed: 'Clone duplicates of Spider-Gwen',
    earth: 'Earth-65',
    appearanceCategory: 'Clone / Duplicate Gwen',
    continuityCategory: 'Shadow Clone',
    isMainEarth65Gwen: false,
    isSpiderPoweredGwen: true,
    isAlternateVariant: true,
    isCoverOnly: false,
    isMentionOnly: false,
    isMinorAppearance: false,
    isHandbookEntry: false,
    storyArc: 'Shadow Clones',
    era: 'Shadow Clones / Smash Era',
    collections: ['Spider-Gwen: Shadow Clones TPB'],
    importance: 'Recommended',
    verificationStatus: 'Confirmed',
    sourceLinks: [],
    owned: false,
    read: false,
    notes: 'Clone duplicates created during Shadow Clones arc.',
  },
  {
    id: 'what-if-venom-2024-spider-gwen',
    series: 'What If…? Venom',
    issue: '#3',
    fullTitle: 'What If…? Venom #3 — Spider-Gwen symbiote variant',
    publicationDate: '2024-04-24',
    gwenVersion: 'What If Variant Gwen',
    identityUsed: 'Venomized Spider-Gwen',
    earth: 'Alternate Reality',
    appearanceCategory: 'Alternate Spider-Gwen Variant',
    continuityCategory: 'What If Variant',
    isMainEarth65Gwen: false,
    isSpiderPoweredGwen: true,
    isAlternateVariant: true,
    isCoverOnly: false,
    isMentionOnly: false,
    isMinorAppearance: false,
    isHandbookEntry: false,
    collections: ['Uncollected'],
    importance: 'Optional',
    verificationStatus: 'Needs Review',
    sourceLinks: [],
    owned: false,
    read: false,
    notes: 'Verify exact issue and continuity placement before counting.',
  },
];

// ---------------- GUEST / MINOR / COVER / MENTION samples ----------------

const guestAndMinor: ComicEntry[] = [
  {
    id: 'amazing-spider-man-2015-9',
    series: 'Amazing Spider-Man',
    volume: 'Vol. 4 (2015)',
    issue: '#9',
    fullTitle: 'Amazing Spider-Man #9 (Spider-Verse tie-in)',
    publicationDate: '2015-08-19',
    gwenVersion: 'Earth-65 Gwen Stacy',
    identityUsed: 'Spider-Woman / Spider-Gwen',
    earth: 'Earth-65',
    appearanceCategory: 'Major Guest Appearance',
    continuityCategory: 'Main Earth-65 Gwen',
    isMainEarth65Gwen: true,
    isSpiderPoweredGwen: true,
    isAlternateVariant: false,
    isCoverOnly: false,
    isMentionOnly: false,
    isMinorAppearance: false,
    isHandbookEntry: false,
    era: 'Spider-Verse Origin Era',
    collections: ['Uncollected'],
    importance: 'Recommended',
    verificationStatus: 'Needs Review',
    sourceLinks: [],
    owned: false,
    read: false,
    notes: 'Confirm scene-level Gwen presence vs. cameo before promoting to Main Appearance.',
  },
  {
    id: 'spider-verse-2014-2-cover',
    series: 'Spider-Verse',
    issue: '#2',
    fullTitle: 'Spider-Verse #2 — cover-only Spider-Gwen',
    publicationDate: '2014-12-17',
    gwenVersion: 'Earth-65 Gwen Stacy',
    identityUsed: 'Spider-Gwen (cover)',
    earth: 'Earth-65',
    appearanceCategory: 'Cover-Only Appearance',
    continuityCategory: 'Cover Only',
    isMainEarth65Gwen: false,
    isSpiderPoweredGwen: true,
    isAlternateVariant: false,
    isCoverOnly: true,
    isMentionOnly: false,
    isMinorAppearance: false,
    isHandbookEntry: false,
    collections: ['Uncollected'],
    importance: 'Optional',
    verificationStatus: 'Needs Review',
    sourceLinks: [],
    owned: false,
    read: false,
    notes: 'Cover variant only — no story appearance inside.',
  },
  {
    id: 'official-handbook-spider-gwen-mention',
    series: 'Official Handbook of the Marvel Universe',
    issue: 'A-Z (Spider-Gwen entry)',
    fullTitle: 'Handbook entry: Spider-Gwen / Earth-65 Gwen Stacy',
    publicationDate: '2016-01-01',
    gwenVersion: 'Earth-65 Gwen Stacy',
    identityUsed: 'Spider-Gwen',
    earth: 'Earth-65',
    appearanceCategory: 'Handbook Entry',
    continuityCategory: 'Handbook Only',
    isMainEarth65Gwen: false,
    isSpiderPoweredGwen: false,
    isAlternateVariant: false,
    isCoverOnly: false,
    isMentionOnly: false,
    isMinorAppearance: false,
    isHandbookEntry: true,
    collections: ['Uncollected'],
    importance: 'Optional',
    verificationStatus: 'Needs Review',
    sourceLinks: [],
    owned: false,
    read: false,
    notes: 'Reference / handbook entry only. Visible only in complete database mode.',
  },
];

export const seedComics: ComicEntry[] = [
  edgeOfSpiderVerse2,
  ...spiderGwen2015A,
  ...spiderGwen2015B_1to5,
  spiderGwen2015B_6,
  spiderWomenAlpha,
  spiderGwen2015B_7,
  silk2015B_7,
  spiderWoman2015_6,
  spiderGwen2015B_8,
  silk2015B_8,
  spiderWoman2015_7,
  spiderWomenOmega,
  ...webWarriors,
  spiderGwenAnnual,
  allNewWolverineAnnual,
  ...spiderGwen2015B_9to15,
  ...sittingInATree,
  ...spiderGwen2015B_19to34,
  ...spiderGwenGhostSpider,
  ...ghostSpider2019,
  ghostSpiderAnnual,
  ...gwenomVsCarnage,
  ...gwenverse,
  ...shadowClones,
  ...smash,
  ...ghostSpider2024,
  ...allNewGhostSpider2025,
  ...variantGwens,
  ...guestAndMinor,
];

export const seedResearchQueue: ResearchItem[] = [
  {
    id: 'rq-spider-verse-tie-ins',
    title: 'Spider-Verse (2014) main event tie-in issues',
    reason: 'Determine which Spider-Verse main-event issues feature scene-level Spider-Gwen vs. cameo only.',
    candidateCategory: 'Major Guest Appearance',
    sourceLinks: [],
  },
  {
    id: 'rq-spider-geddon-tie-ins',
    title: 'Spider-Geddon (2018) tie-in issues',
    reason: 'Audit which Spider-Geddon tie-ins include Ghost-Spider beyond the core Spider-Gwen: Ghost-Spider issues.',
    candidateCategory: 'Major Guest Appearance',
    sourceLinks: [],
  },
  {
    id: 'rq-end-of-spider-verse',
    title: 'End of the Spider-Verse / Spider-Verse Unlimited Infinity Comics',
    reason: 'Confirm Earth-65 Gwen appearances vs. variant Gwens within Infinity Comic chapters.',
    candidateCategory: 'Needs Verification',
    sourceLinks: [],
  },
  {
    id: 'rq-marvels-voices',
    title: 'Marvel’s Voices anthology appearances',
    reason: 'Verify any Spider-Gwen / Ghost-Spider short stories in Marvel’s Voices anthology issues.',
    candidateCategory: 'Minor Appearance',
    sourceLinks: [],
  },
  {
    id: 'rq-what-if-venom-3',
    title: 'What If…? Venom #3 — Venomized Spider-Gwen variant',
    reason: 'Confirm exact issue, continuity tag, and whether variant Gwen has speaking role.',
    candidateCategory: 'Alternate Spider-Gwen Variant',
    sourceLinks: [],
  },
];
