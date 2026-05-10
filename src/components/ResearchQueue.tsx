import type { ResearchItem } from '../types';

interface Props {
  items: ResearchItem[];
}

export function ResearchQueue({ items }: Props) {
  return (
    <div className="view">
      <h2 className="view-title">Research Queue</h2>
      <p className="muted">
        These issues may include Spider-Gwen / Ghost-Spider but need verification before being counted in
        the main database. They are not included in the totals.
      </p>

      <ul className="research-list">
        {items.map((r) => (
          <li key={r.id} className="panel">
            <div className="panel-header">
              <h3>{r.title}</h3>
              {r.candidateCategory && (
                <span className="badge cat-needs-verification">{r.candidateCategory}</span>
              )}
            </div>
            <p>{r.reason}</p>
            {r.sourceLinks.length > 0 && (
              <ul>
                {r.sourceLinks.map((s) => (
                  <li key={s}>
                    <a href={s} target="_blank" rel="noreferrer noopener">{s}</a>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
