import type { ComicEntry } from '../types';

export function downloadFile(filename: string, content: string, type: string) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function exportJSON(comics: ComicEntry[]) {
  downloadFile(
    `spider-gwen-tracker-${new Date().toISOString().slice(0, 10)}.json`,
    JSON.stringify(comics, null, 2),
    'application/json'
  );
}

const csvEscape = (v: unknown) => {
  if (v == null) return '';
  const s = Array.isArray(v) ? v.join('; ') : String(v);
  if (/[",\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
};

export function exportCSV(comics: ComicEntry[]) {
  const headers: (keyof ComicEntry)[] = [
    'id',
    'series',
    'volume',
    'issue',
    'fullTitle',
    'publicationDate',
    'writer',
    'artist',
    'gwenVersion',
    'identityUsed',
    'earth',
    'appearanceCategory',
    'continuityCategory',
    'isMainEarth65Gwen',
    'isSpiderPoweredGwen',
    'isAlternateVariant',
    'isCoverOnly',
    'isMentionOnly',
    'isMinorAppearance',
    'isHandbookEntry',
    'storyArc',
    'era',
    'readingOrder',
    'collections',
    'importance',
    'verificationStatus',
    'sourceLinks',
    'owned',
    'read',
    'notes',
  ];
  const lines = [headers.join(',')];
  for (const c of comics) {
    lines.push(headers.map((h) => csvEscape((c as any)[h])).join(','));
  }
  downloadFile(
    `spider-gwen-tracker-${new Date().toISOString().slice(0, 10)}.csv`,
    lines.join('\n'),
    'text/csv'
  );
}

export async function importJSONFile(file: File): Promise<ComicEntry[]> {
  const text = await file.text();
  const parsed = JSON.parse(text);
  if (!Array.isArray(parsed)) throw new Error('Invalid JSON: expected an array of comic entries.');
  return parsed as ComicEntry[];
}
