import type { ComicEntry } from '../types';

interface Props {
  comics: ComicEntry[];
  onOpen: (id: string) => void;
}

export function VariantGwenView({ comics, onOpen }: Props) {
  const groups: Array<{ label: string; pred: (c: ComicEntry) => boolean }> = [
    { label: 'Gwenverse Variants', pred: (c) => c.continuityCategory === 'Gwenverse Variant' },
    { label: 'Shadow Clones', pred: (c) => c.continuityCategory === 'Shadow Clone' },
    { label: 'What If Variants', pred: (c) => c.continuityCategory === 'What If Variant' },
    { label: 'Multiverse Variants', pred: (c) => c.continuityCategory === 'Multiverse Variant' },
  ];

  return (
    <div className="view">
      <h2 className="view-title">Variant Gwens</h2>
      <p className="muted">
        Gwenverse versions, clones, What If versions, and other spider-powered Gwen Stacy variants — kept
        separate from the main Earth-65 Gwen reading order.
      </p>

      {groups.map((g) => {
        const items = comics.filter(g.pred);
        return (
          <section className="panel" key={g.label}>
            <header className="panel-header">
              <h3>{g.label}</h3>
              <span className="muted">{items.length} entries</span>
            </header>
            {items.length === 0 ? (
              <p className="muted">No entries yet.</p>
            ) : (
              <ul className="collection-list">
                {items.map((c) => (
                  <li key={c.id}>
                    <button className="link-row" onClick={() => onOpen(c.id)}>
                      <span className="row-title">{c.fullTitle}</span>
                      <span className="muted">{c.gwenVersion}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>
        );
      })}
    </div>
  );
}
