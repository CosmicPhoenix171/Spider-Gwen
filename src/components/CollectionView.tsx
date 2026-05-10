import type { CollectionName, ComicEntry } from '../types';

const COLLECTIONS: CollectionName[] = [
  'Spider-Gwen Omnibus',
  'Spider-Gwen: Ghost-Spider Omnibus',
  'Modern Era Epic Collection Vol. 1',
  'Modern Era Epic Collection Vol. 2',
  'Modern Era Epic Collection Vol. 3',
  'Modern Era Epic Collection Vol. 4',
  'Spider-Gwen Vol. 0: Most Wanted? TPB',
  'Spider-Gwen Vol. 1: Greater Power TPB',
  'Spider-Gwen Vol. 2: Weapon of Choice TPB',
  'Spider-Gwen Vol. 3: Long-Distance TPB',
  'Spider-Gwen Vol. 4: Predators TPB',
  'Spider-Gwen Vol. 5: Gwenom TPB',
  'Spider-Gwen Vol. 6: The Life of Gwen Stacy TPB',
  'Spider-Women TPB',
  'Web Warriors TPB',
  'Ghost-Spider Vol. 1: Dog Days Are Over TPB',
  'Ghost-Spider Vol. 2: Party People TPB',
  'King in Black: Gwenom vs. Carnage TPB',
  'Spider-Gwen: Gwenverse TPB',
  'Spider-Gwen: Shadow Clones TPB',
  'Spider-Gwen: Smash TPB',
  'Uncollected',
];

interface Props {
  comics: ComicEntry[];
  onOpen: (id: string) => void;
}

export function CollectionView({ comics, onOpen }: Props) {
  return (
    <div className="view">
      <h2 className="view-title">Collections</h2>
      <p className="muted">Which issues are collected where.</p>

      <div className="collections-grid">
        {COLLECTIONS.map((name) => {
          const items = comics.filter((c) => c.collections.includes(name));
          if (items.length === 0 && name !== 'Uncollected') {
            return (
              <section key={name} className="panel collection empty">
                <h3>{name}</h3>
                <p className="muted">No entries tagged yet.</p>
              </section>
            );
          }
          const ownedCount = items.filter((c) => c.owned).length;
          return (
            <section key={name} className="panel collection">
              <header className="panel-header">
                <h3>{name}</h3>
                <span className="muted">
                  {ownedCount}/{items.length} owned
                </span>
              </header>
              <ul className="collection-list">
                {items.map((c) => (
                  <li key={c.id}>
                    <button className="link-row" onClick={() => onOpen(c.id)}>
                      <span className="row-title">{c.fullTitle}</span>
                      <span className="muted">{c.publicationDate}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
