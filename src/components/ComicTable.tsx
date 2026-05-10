import { useMemo, useState } from 'react';
import type { ComicEntry } from '../types';

type SortKey = 'readingOrder' | 'publicationDate' | 'series' | 'appearanceCategory' | 'importance';

interface Props {
  comics: ComicEntry[];
  onOpen: (id: string) => void;
  onUpdate: (id: string, patch: Partial<ComicEntry>) => void;
}

export function ComicTable({ comics, onOpen, onUpdate }: Props) {
  const [sortKey, setSortKey] = useState<SortKey>('readingOrder');
  const [asc, setAsc] = useState(true);

  const sorted = useMemo(() => {
    const arr = [...comics];
    arr.sort((a, b) => {
      const av: any = a[sortKey] ?? '';
      const bv: any = b[sortKey] ?? '';
      if (typeof av === 'number' && typeof bv === 'number') return asc ? av - bv : bv - av;
      return asc ? String(av).localeCompare(String(bv)) : String(bv).localeCompare(String(av));
    });
    return arr;
  }, [comics, sortKey, asc]);

  const header = (k: SortKey, label: string) => (
    <th
      onClick={() => {
        if (sortKey === k) setAsc(!asc);
        else {
          setSortKey(k);
          setAsc(true);
        }
      }}
      className="sortable"
    >
      {label}
      {sortKey === k && <span> {asc ? '▲' : '▼'}</span>}
    </th>
  );

  return (
    <div className="view">
      <h2 className="view-title">Appearance Database</h2>
      <p className="muted">{sorted.length} entries</p>

      <div className="table-wrap">
        <table className="comic-table">
          <thead>
            <tr>
              <th>R</th>
              <th>O</th>
              {header('readingOrder', '#')}
              {header('series', 'Series')}
              <th>Issue</th>
              {header('publicationDate', 'Date')}
              {header('appearanceCategory', 'Appearance')}
              <th>Continuity</th>
              {header('importance', 'Importance')}
              <th>Verify</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((c) => (
              <tr key={c.id}>
                <td>
                  <input
                    type="checkbox"
                    checked={c.read}
                    onChange={(e) => onUpdate(c.id, { read: e.target.checked })}
                    aria-label="Read"
                  />
                </td>
                <td>
                  <input
                    type="checkbox"
                    checked={c.owned}
                    onChange={(e) => onUpdate(c.id, { owned: e.target.checked })}
                    aria-label="Owned"
                  />
                </td>
                <td>{c.readingOrder ?? '—'}</td>
                <td>
                  <button className="link" onClick={() => onOpen(c.id)}>
                    {c.series}
                  </button>
                </td>
                <td>{c.issue}</td>
                <td>{c.publicationDate}</td>
                <td>
                  <span className={`badge cat-${slug(c.appearanceCategory)}`}>
                    {c.appearanceCategory}
                  </span>
                </td>
                <td>
                  <span className={`badge cont-${slug(c.continuityCategory)}`}>
                    {c.continuityCategory}
                  </span>
                </td>
                <td>
                  <span className={`badge importance-${c.importance.toLowerCase()}`}>{c.importance}</span>
                </td>
                <td>
                  <span className={`badge verify-${slug(c.verificationStatus)}`}>
                    {c.verificationStatus}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function slug(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-');
}
