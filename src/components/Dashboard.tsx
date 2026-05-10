import type { ComicEntry } from '../types';
import { ProgressTracker } from './ProgressTracker';

interface Props {
  comics: ComicEntry[];
  filtered: ComicEntry[];
  onOpen: (id: string) => void;
}

export function Dashboard({ comics, filtered, onOpen }: Props) {
  const storyAppearances = comics.filter((c) => !c.isCoverOnly && !c.isMentionOnly && !c.isHandbookEntry);
  const main65 = comics.filter((c) => c.isMainEarth65Gwen);
  const guests = comics.filter((c) => c.appearanceCategory === 'Major Guest Appearance');
  const variants = comics.filter((c) => c.isAlternateVariant);
  const minor = comics.filter((c) => c.isMinorAppearance);
  const mentions = comics.filter((c) => c.isMentionOnly);
  const handbook = comics.filter((c) => c.isHandbookEntry);
  const covers = comics.filter((c) => c.isCoverOnly);

  const readCount = comics.filter((c) => c.read).length;
  const ownedCount = comics.filter((c) => c.owned).length;

  const stats: Array<{ label: string; value: number; tone: string }> = [
    { label: 'Total story appearances', value: storyAppearances.length, tone: 'magenta' },
    { label: 'Main Earth-65 Gwen issues', value: main65.length, tone: 'cyan' },
    { label: 'Guest appearances', value: guests.length, tone: 'magenta' },
    { label: 'Alternate Gwen variants', value: variants.length, tone: 'violet' },
    { label: 'Minor appearances', value: minor.length, tone: 'amber' },
    { label: 'Mentions', value: mentions.length, tone: 'amber' },
    { label: 'Handbook entries', value: handbook.length, tone: 'amber' },
    { label: 'Cover-only appearances', value: covers.length, tone: 'rose' },
  ];

  return (
    <div className="view">
      <h2 className="view-title">Dashboard</h2>

      <div className="stats-grid">
        {stats.map((s) => (
          <div key={s.label} className={`stat-card tone-${s.tone}`}>
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      <ProgressTracker
        readCount={readCount}
        ownedCount={ownedCount}
        total={comics.length}
        mainCount={main65.length}
        mainRead={main65.filter((c) => c.read).length}
        mainOwned={main65.filter((c) => c.owned).length}
      />

      <section className="panel">
        <div className="panel-header">
          <h3>Currently filtered</h3>
          <span className="muted">{filtered.length} entries</span>
        </div>
        <ul className="recent-list">
          {filtered.slice(0, 12).map((c) => (
            <li key={c.id}>
              <button className="link-row" onClick={() => onOpen(c.id)}>
                <span className={`badge cat-${slug(c.appearanceCategory)}`}>{c.appearanceCategory}</span>
                <span className="row-title">{c.fullTitle}</span>
                <span className="muted">{c.publicationDate}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function slug(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-');
}
