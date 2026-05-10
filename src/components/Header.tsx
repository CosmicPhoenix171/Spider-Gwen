import { useRef } from 'react';
import type { ViewKey } from '../App';

interface Props {
  view: ViewKey;
  onView: (v: ViewKey) => void;
  onExportJSON: () => void;
  onExportCSV: () => void;
  onImport: (f: File) => void;
  onReset: () => void;
  onToggleSidebar: () => void;
  search: string;
  onSearch: (s: string) => void;
}

const NAV: { key: ViewKey; label: string }[] = [
  { key: 'dashboard', label: 'Dashboard' },
  { key: 'reading-tree', label: 'Reading Order' },
  { key: 'database', label: 'Database' },
  { key: 'collections', label: 'Collections' },
  { key: 'variants', label: 'Variant Gwens' },
  { key: 'research', label: 'Research Queue' },
  { key: 'sources', label: 'Sources' },
];

export function Header(props: Props) {
  const fileRef = useRef<HTMLInputElement>(null);

  return (
    <header className="header">
      <div className="header-top">
        <button
          className="icon-btn mobile-only"
          aria-label="Toggle filters"
          onClick={props.onToggleSidebar}
        >
          ☰
        </button>
        <div className="brand">
          <span className="brand-glyph">◤</span>
          <div className="brand-text">
            <div className="brand-title">SPIDER-GWEN</div>
            <div className="brand-sub">Complete Comic Tracker</div>
          </div>
        </div>

        <div className="search">
          <input
            type="search"
            placeholder="Search series, issue, story arc, notes…"
            value={props.search}
            onChange={(e) => props.onSearch(e.target.value)}
          />
        </div>

        <div className="header-actions">
          <button onClick={props.onExportJSON}>Export JSON</button>
          <button onClick={props.onExportCSV}>Export CSV</button>
          <button onClick={() => fileRef.current?.click()}>Import</button>
          <button className="danger" onClick={props.onReset}>Reset</button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json"
            hidden
            onChange={(e) => e.target.files && props.onImport(e.target.files[0])}
          />
        </div>
      </div>

      <nav className="nav">
        {NAV.map((n) => (
          <button
            key={n.key}
            className={`nav-btn ${props.view === n.key ? 'active' : ''}`}
            onClick={() => props.onView(n.key)}
          >
            {n.label}
          </button>
        ))}
      </nav>
    </header>
  );
}
