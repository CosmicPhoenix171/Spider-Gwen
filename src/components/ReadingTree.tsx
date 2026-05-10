import type { ComicEntry, ReadingEra } from '../types';
import { ComicCard } from './ComicCard';

const ERAS: ReadingEra[] = [
  'Spider-Verse Origin Era',
  'Early Spider-Gwen Era',
  'Spider-Women / Web-Warriors Era',
  'Sitting in a Tree Crossover Era',
  'Gwenom Era',
  'Spider-Geddon / Ghost-Spider Era',
  'King in Black / Symbiote Era',
  'Gwenverse / Multiverse Era',
  'Shadow Clones / Smash Era',
  'Earth-616 Relocation Era',
  'All-New Ghost-Spider Era',
];

interface Props {
  comics: ComicEntry[];
  onOpen: (id: string) => void;
}

export function ReadingTree({ comics, onOpen }: Props) {
  // Recommended reading order is for Main Earth-65 Gwen.
  const main = comics
    .filter((c) => c.isMainEarth65Gwen)
    .sort((a, b) => (a.readingOrder ?? 9999) - (b.readingOrder ?? 9999));

  const byEra = new Map<string, ComicEntry[]>();
  for (const c of main) {
    const k = c.era ?? 'Unsorted';
    if (!byEra.has(k)) byEra.set(k, []);
    byEra.get(k)!.push(c);
  }

  return (
    <div className="view">
      <h2 className="view-title">Recommended Reading Order — Main Earth-65 Gwen</h2>
      <p className="muted">
        Variants, clones, and What If versions are tracked separately in the Variant Gwens view.
      </p>

      <div className="tree">
        {ERAS.map((era, i) => {
          const items = byEra.get(era) ?? [];
          if (items.length === 0) return null;
          return (
            <section className="era" key={era}>
              <header className="era-header">
                <span className="era-num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{era}</h3>
                <span className="muted">{items.length} issues</span>
              </header>
              <ol className="era-list">
                {items.map((c) => (
                  <li key={c.id}>
                    <ComicCard comic={c} onOpen={() => onOpen(c.id)} />
                  </li>
                ))}
              </ol>
            </section>
          );
        })}
      </div>
    </div>
  );
}
