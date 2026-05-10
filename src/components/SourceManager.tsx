const SOURCES = [
  {
    name: 'Marvel — Official Spider-Gwen comic listings',
    url: 'https://www.marvel.com/characters/spider-gwen-gwen-stacy/in-comics',
    note: 'Primary Marvel.com listing for the Spider-Gwen identity.',
  },
  {
    name: 'Marvel — Official Ghost-Spider character guide',
    url: 'https://www.marvel.com/characters/ghost-spider-gwen-stacy',
    note: 'Marvel.com profile for the Ghost-Spider identity.',
  },
  {
    name: 'Marvel Database — Earth-65 Gwen Stacy',
    url: 'https://marvel.fandom.com/wiki/Gwendolyn_Stacy_(Earth-65)',
    note: 'Fan-maintained appearance index for Earth-65 Gwen.',
  },
  {
    name: 'Comic Book Herald — Spider-Gwen reading order',
    url: 'https://www.comicbookherald.com/the-complete-spider-gwen-reading-order/',
    note: 'Independent reading-order guide.',
  },
  {
    name: 'How To Love Comics — Where to start with Spider-Gwen',
    url: 'https://www.howtolovecomics.com/where-to-start-with-spider-gwen/',
    note: 'Beginner reading guide.',
  },
];

export function SourceManager() {
  return (
    <div className="view">
      <h2 className="view-title">Sources</h2>
      <p className="muted">
        Reference sources used to verify appearances. Each entry in the database should cite at least one
        of these sources in its <code>sourceLinks</code> field — if not, its verification status will be
        “Needs Review.”
      </p>

      <ul className="research-list">
        {SOURCES.map((s) => (
          <li key={s.url} className="panel">
            <div className="panel-header">
              <h3>{s.name}</h3>
            </div>
            <p>{s.note}</p>
            <p>
              <a href={s.url} target="_blank" rel="noreferrer noopener">
                {s.url}
              </a>
            </p>
          </li>
        ))}
      </ul>

      <section className="panel">
        <h3>User-entered corrections</h3>
        <p className="muted">
          Use the Import button in the header to bring in your own JSON corrections. Exported JSON
          preserves all flags and source links so you can share a verified database with others.
        </p>
      </section>
    </div>
  );
}
