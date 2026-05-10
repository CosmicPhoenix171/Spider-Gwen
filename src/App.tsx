import { useMemo, useState } from 'react';
import type { ComicEntry } from './types';
import { seedComics, seedResearchQueue } from './data/comics';
import { useLocalStorage } from './hooks/useLocalStorage';
import { exportCSV, exportJSON, importJSONFile } from './utils/io';

import { Header } from './components/Header';
import { FilterSidebar, type Filters, defaultFilters } from './components/FilterSidebar';
import { Dashboard } from './components/Dashboard';
import { ReadingTree } from './components/ReadingTree';
import { ComicTable } from './components/ComicTable';
import { CollectionView } from './components/CollectionView';
import { VariantGwenView } from './components/VariantGwenView';
import { ComicDetailModal } from './components/ComicDetailModal';
import { ResearchQueue } from './components/ResearchQueue';
import { SourceManager } from './components/SourceManager';

export type ViewKey =
  | 'dashboard'
  | 'reading-tree'
  | 'database'
  | 'collections'
  | 'variants'
  | 'research'
  | 'sources';

export default function App() {
  const [comics, setComics] = useLocalStorage<ComicEntry[]>('sg-comics-v1', seedComics);
  const [filters, setFilters] = useLocalStorage<Filters>('sg-filters-v1', defaultFilters);
  const [view, setView] = useLocalStorage<ViewKey>('sg-view-v1', 'dashboard');
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const selected = useMemo(
    () => comics.find((c) => c.id === selectedId) ?? null,
    [comics, selectedId]
  );

  const updateComic = (id: string, patch: Partial<ComicEntry>) => {
    setComics((prev) => prev.map((c) => (c.id === id ? { ...c, ...patch } : c)));
  };

  const filtered = useMemo(() => applyFilters(comics, filters, search), [comics, filters, search]);

  const handleImport = async (file: File) => {
    try {
      const imported = await importJSONFile(file);
      if (confirm(`Import ${imported.length} entries? This will replace your current database.`)) {
        setComics(imported);
      }
    } catch (err) {
      alert('Import failed: ' + (err as Error).message);
    }
  };

  const resetData = () => {
    if (confirm('Reset database to seed data? Read/owned/notes will be reset.')) {
      setComics(seedComics);
    }
  };

  return (
    <div className="app">
      <Header
        view={view}
        onView={setView}
        onExportJSON={() => exportJSON(comics)}
        onExportCSV={() => exportCSV(comics)}
        onImport={handleImport}
        onReset={resetData}
        onToggleSidebar={() => setSidebarOpen((v) => !v)}
        search={search}
        onSearch={setSearch}
      />

      <div className="layout">
        <FilterSidebar
          filters={filters}
          onChange={setFilters}
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        <main className="main">
          {view === 'dashboard' && (
            <Dashboard comics={comics} filtered={filtered} onOpen={setSelectedId} />
          )}
          {view === 'reading-tree' && (
            <ReadingTree comics={filtered} onOpen={setSelectedId} />
          )}
          {view === 'database' && (
            <ComicTable comics={filtered} onOpen={setSelectedId} onUpdate={updateComic} />
          )}
          {view === 'collections' && <CollectionView comics={comics} onOpen={setSelectedId} />}
          {view === 'variants' && <VariantGwenView comics={comics} onOpen={setSelectedId} />}
          {view === 'research' && <ResearchQueue items={seedResearchQueue} />}
          {view === 'sources' && <SourceManager />}
        </main>
      </div>

      {selected && (
        <ComicDetailModal
          comic={selected}
          onClose={() => setSelectedId(null)}
          onUpdate={(patch) => updateComic(selected.id, patch)}
        />
      )}
    </div>
  );
}

function applyFilters(comics: ComicEntry[], f: Filters, search: string): ComicEntry[] {
  const s = search.trim().toLowerCase();
  return comics.filter((c) => {
    // Complete database mode controls handbook + mention visibility
    if (!f.completeDatabaseMode) {
      if (c.isHandbookEntry) return false;
    }
    if (f.hideCoverOnly && c.isCoverOnly) return false;
    if (f.hideMentions && c.isMentionOnly) return false;
    if (f.hideMinor && c.isMinorAppearance) return false;

    if (f.mainEarth65Only && !c.isMainEarth65Gwen) return false;
    if (f.allSpiderPoweredOnly && !c.isSpiderPoweredGwen) return false;
    if (f.ghostSpiderOnly && !/ghost-spider/i.test(c.identityUsed)) return false;
    if (f.spiderGwenOnly && !/spider-gwen|spider-woman/i.test(c.identityUsed)) return false;
    if (f.gwenomOnly && !/gwenom/i.test(c.identityUsed + ' ' + (c.storyArc ?? ''))) return false;
    if (f.gwenverseOnly && c.continuityCategory !== 'Gwenverse Variant') return false;
    if (f.shadowClonesOnly && c.continuityCategory !== 'Shadow Clone') return false;
    if (f.whatIfOnly && c.continuityCategory !== 'What If Variant') return false;
    if (f.guestOnly && c.appearanceCategory !== 'Major Guest Appearance') return false;
    if (f.minorOnly && !c.isMinorAppearance) return false;
    if (f.mentionsOnly && !c.isMentionOnly) return false;
    if (f.handbookOnly && !c.isHandbookEntry) return false;
    if (f.coverOnly && !c.isCoverOnly) return false;
    if (f.essentialOnly && c.importance !== 'Essential') return false;

    if (f.owned === 'owned' && !c.owned) return false;
    if (f.owned === 'unowned' && c.owned) return false;
    if (f.read === 'read' && !c.read) return false;
    if (f.read === 'unread' && c.read) return false;

    if (f.collectedOmnibus && !c.collections.some((x) => /Omnibus/i.test(x))) return false;
    if (f.collectedEpic && !c.collections.some((x) => /Epic Collection/i.test(x))) return false;
    if (f.uncollected && c.collections.length > 0 && !c.collections.includes('Uncollected'))
      return false;

    if (s) {
      const blob =
        (c.fullTitle + ' ' + c.series + ' ' + c.issue + ' ' + (c.storyArc ?? '') + ' ' + (c.notes ?? ''))
          .toLowerCase();
      if (!blob.includes(s)) return false;
    }

    return true;
  });
}
