export interface Filters {
  mainEarth65Only: boolean;
  allSpiderPoweredOnly: boolean;
  ghostSpiderOnly: boolean;
  spiderGwenOnly: boolean;
  gwenomOnly: boolean;
  gwenverseOnly: boolean;
  shadowClonesOnly: boolean;
  whatIfOnly: boolean;
  guestOnly: boolean;
  minorOnly: boolean;
  mentionsOnly: boolean;
  handbookOnly: boolean;
  coverOnly: boolean;
  hideCoverOnly: boolean;
  hideMentions: boolean;
  hideMinor: boolean;
  essentialOnly: boolean;
  completeDatabaseMode: boolean;
  owned: 'all' | 'owned' | 'unowned';
  read: 'all' | 'read' | 'unread';
  collectedOmnibus: boolean;
  collectedEpic: boolean;
  uncollected: boolean;
}

export const defaultFilters: Filters = {
  mainEarth65Only: false,
  allSpiderPoweredOnly: false,
  ghostSpiderOnly: false,
  spiderGwenOnly: false,
  gwenomOnly: false,
  gwenverseOnly: false,
  shadowClonesOnly: false,
  whatIfOnly: false,
  guestOnly: false,
  minorOnly: false,
  mentionsOnly: false,
  handbookOnly: false,
  coverOnly: false,
  hideCoverOnly: false,
  hideMentions: false,
  hideMinor: false,
  essentialOnly: false,
  completeDatabaseMode: false,
  owned: 'all',
  read: 'all',
  collectedOmnibus: false,
  collectedEpic: false,
  uncollected: false,
};

interface Props {
  filters: Filters;
  onChange: (f: Filters) => void;
  open: boolean;
  onClose: () => void;
}

export function FilterSidebar({ filters, onChange, open, onClose }: Props) {
  const set = <K extends keyof Filters>(k: K, v: Filters[K]) => onChange({ ...filters, [k]: v });
  const toggle = (k: keyof Filters) => set(k, !filters[k] as any);

  const Check = ({ k, label }: { k: keyof Filters; label: string }) => (
    <label className="check">
      <input type="checkbox" checked={!!filters[k]} onChange={() => toggle(k)} />
      <span>{label}</span>
    </label>
  );

  return (
    <aside className={`sidebar ${open ? 'open' : ''}`}>
      <div className="sidebar-header">
        <h3>Filters</h3>
        <button className="mobile-only icon-btn" onClick={onClose}>✕</button>
      </div>

      <button className="link" onClick={() => onChange(defaultFilters)}>Clear all filters</button>

      <section>
        <h4>Continuity</h4>
        <Check k="mainEarth65Only" label="Main Earth-65 Gwen only" />
        <Check k="allSpiderPoweredOnly" label="All spider-powered Gwens" />
        <Check k="ghostSpiderOnly" label="Ghost-Spider only" />
        <Check k="spiderGwenOnly" label="Spider-Gwen only" />
        <Check k="gwenomOnly" label="Gwenom only" />
        <Check k="gwenverseOnly" label="Gwenverse variants" />
        <Check k="shadowClonesOnly" label="Shadow Clones" />
        <Check k="whatIfOnly" label="What If variants" />
      </section>

      <section>
        <h4>Appearance type</h4>
        <Check k="guestOnly" label="Guest appearances" />
        <Check k="minorOnly" label="Minor appearances" />
        <Check k="mentionsOnly" label="Mentions" />
        <Check k="handbookOnly" label="Handbook entries" />
        <Check k="coverOnly" label="Cover-only appearances" />
        <Check k="hideCoverOnly" label="Hide cover-only" />
        <Check k="hideMentions" label="Hide mentions" />
        <Check k="hideMinor" label="Hide minor appearances" />
        <Check k="essentialOnly" label="Essential reading only" />
        <Check k="completeDatabaseMode" label="Complete database mode" />
      </section>

      <section>
        <h4>Status</h4>
        <label className="check">
          <span>Owned</span>
          <select value={filters.owned} onChange={(e) => set('owned', e.target.value as Filters['owned'])}>
            <option value="all">All</option>
            <option value="owned">Owned</option>
            <option value="unowned">Unowned</option>
          </select>
        </label>
        <label className="check">
          <span>Read</span>
          <select value={filters.read} onChange={(e) => set('read', e.target.value as Filters['read'])}>
            <option value="all">All</option>
            <option value="read">Read</option>
            <option value="unread">Unread</option>
          </select>
        </label>
      </section>

      <section>
        <h4>Collected in</h4>
        <Check k="collectedOmnibus" label="Omnibus" />
        <Check k="collectedEpic" label="Epic Collection" />
        <Check k="uncollected" label="Uncollected" />
      </section>
    </aside>
  );
}
