export type AppearanceCategory =
  | 'Main Appearance'
  | 'Major Guest Appearance'
  | 'Minor Appearance'
  | 'Mention'
  | 'Handbook Entry'
  | 'Cover-Only Appearance'
  | 'Alternate Spider-Gwen Variant'
  | 'Clone / Duplicate Gwen'
  | 'Needs Verification';

export type ContinuityCategory =
  | 'Main Earth-65 Gwen'
  | 'Same Earth-65 Gwen in Earth-616'
  | 'Gwenverse Variant'
  | 'Shadow Clone'
  | 'What If Variant'
  | 'Multiverse Variant'
  | 'Cover Only'
  | 'Mention Only'
  | 'Handbook Only'
  | 'Needs Verification';

export type VerificationStatus =
  | 'Confirmed'
  | 'Needs Review'
  | 'Unverified'
  | 'Disputed';

export type Importance = 'Essential' | 'Recommended' | 'Optional' | 'Minor';

export type ReadingEra =
  | 'Spider-Verse Origin Era'
  | 'Early Spider-Gwen Era'
  | 'Spider-Women / Web-Warriors Era'
  | 'Sitting in a Tree Crossover Era'
  | 'Gwenom Era'
  | 'Spider-Geddon / Ghost-Spider Era'
  | 'King in Black / Symbiote Era'
  | 'Gwenverse / Multiverse Era'
  | 'Shadow Clones / Smash Era'
  | 'Earth-616 Relocation Era'
  | 'All-New Ghost-Spider Era';

export type CollectionName =
  | 'Spider-Gwen Omnibus'
  | 'Spider-Gwen: Ghost-Spider Omnibus'
  | 'Modern Era Epic Collection Vol. 1'
  | 'Modern Era Epic Collection Vol. 2'
  | 'Modern Era Epic Collection Vol. 3'
  | 'Modern Era Epic Collection Vol. 4'
  | 'Spider-Gwen Vol. 0: Most Wanted? TPB'
  | 'Spider-Gwen Vol. 1: Greater Power TPB'
  | 'Spider-Gwen Vol. 2: Weapon of Choice TPB'
  | 'Spider-Gwen Vol. 3: Long-Distance TPB'
  | 'Spider-Gwen Vol. 4: Predators TPB'
  | 'Spider-Gwen Vol. 5: Gwenom TPB'
  | 'Spider-Gwen Vol. 6: The Life of Gwen Stacy TPB'
  | 'Spider-Women TPB'
  | 'Web Warriors TPB'
  | 'Ghost-Spider Vol. 1: Dog Days Are Over TPB'
  | 'Ghost-Spider Vol. 2: Party People TPB'
  | 'King in Black: Gwenom vs. Carnage TPB'
  | 'Spider-Gwen: Gwenverse TPB'
  | 'Spider-Gwen: Shadow Clones TPB'
  | 'Spider-Gwen: Smash TPB'
  | 'Uncollected';

export interface ComicEntry {
  id: string;
  series: string;
  volume?: string;
  issue: string;
  fullTitle: string;
  publicationDate: string; // YYYY-MM-DD or YYYY-MM
  writer?: string;
  artist?: string;
  gwenVersion: string;
  identityUsed: string;
  earth?: string;
  appearanceCategory: AppearanceCategory;
  continuityCategory: ContinuityCategory;
  isMainEarth65Gwen: boolean;
  isSpiderPoweredGwen: boolean;
  isAlternateVariant: boolean;
  isCoverOnly: boolean;
  isMentionOnly: boolean;
  isMinorAppearance: boolean;
  isHandbookEntry: boolean;
  storyArc?: string;
  era?: ReadingEra;
  readingOrder?: number;
  collections: CollectionName[];
  importance: Importance;
  verificationStatus: VerificationStatus;
  sourceLinks: string[];
  owned: boolean;
  read: boolean;
  notes: string;
}

export interface ResearchItem {
  id: string;
  title: string;
  reason: string;
  candidateCategory?: AppearanceCategory;
  sourceLinks: string[];
}

export interface UserState {
  owned: Record<string, boolean>;
  read: Record<string, boolean>;
  notes: Record<string, string>;
  completeDatabaseMode: boolean;
}
