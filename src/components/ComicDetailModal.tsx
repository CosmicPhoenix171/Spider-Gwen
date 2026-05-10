import { useEffect } from 'react';
import type { ComicEntry } from '../types';

interface Props {
  comic: ComicEntry;
  onClose: () => void;
  onUpdate: (patch: Partial<ComicEntry>) => void;
}

export function ComicDetailModal({ comic, onClose, onUpdate }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <header className="modal-header">
          <h2>{comic.fullTitle}</h2>
          <button className="icon-btn" onClick={onClose} aria-label="Close">✕</button>
        </header>

        <div className="modal-body">
          <div className="detail-grid">
            <Field label="Series" value={comic.series} />
            <Field label="Volume" value={comic.volume ?? '—'} />
            <Field label="Issue" value={comic.issue} />
            <Field label="Publication date" value={comic.publicationDate} />
            <Field label="Writer" value={comic.writer || '—'} />
            <Field label="Artist" value={comic.artist || '—'} />
            <Field label="Gwen version" value={comic.gwenVersion} />
            <Field label="Identity used" value={comic.identityUsed} />
            <Field label="Earth / Universe" value={comic.earth ?? '—'} />
            <Field label="Appearance category" value={comic.appearanceCategory} />
            <Field label="Continuity category" value={comic.continuityCategory} />
            <Field label="Story arc" value={comic.storyArc ?? '—'} />
            <Field label="Era" value={comic.era ?? '—'} />
            <Field label="Reading order" value={comic.readingOrder?.toString() ?? '—'} />
            <Field label="Importance" value={comic.importance} />
            <Field label="Verification" value={comic.verificationStatus} />
            <Field label="Cover-only?" value={comic.isCoverOnly ? 'Yes' : 'No'} />
            <Field label="Mention only?" value={comic.isMentionOnly ? 'Yes' : 'No'} />
            <Field label="Minor appearance?" value={comic.isMinorAppearance ? 'Yes' : 'No'} />
          </div>

          <section className="detail-section">
            <h3>Collections</h3>
            {comic.collections.length === 0 ? (
              <p className="muted">Not tagged in any collection.</p>
            ) : (
              <ul className="chip-list">
                {comic.collections.map((c) => (
                  <li key={c} className="chip">{c}</li>
                ))}
              </ul>
            )}
          </section>

          <section className="detail-section">
            <h3>Source links</h3>
            {comic.sourceLinks.length === 0 ? (
              <p className="muted">No sources cited yet — verification status will reflect this.</p>
            ) : (
              <ul>
                {comic.sourceLinks.map((s) => (
                  <li key={s}>
                    <a href={s} target="_blank" rel="noreferrer noopener">{s}</a>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="detail-section">
            <h3>User notes</h3>
            <textarea
              value={comic.notes}
              onChange={(e) => onUpdate({ notes: e.target.value })}
              rows={4}
              placeholder="Personal notes about this issue…"
            />
          </section>

          <div className="modal-toggles">
            <label className="check">
              <input
                type="checkbox"
                checked={comic.read}
                onChange={(e) => onUpdate({ read: e.target.checked })}
              />
              <span>Read</span>
            </label>
            <label className="check">
              <input
                type="checkbox"
                checked={comic.owned}
                onChange={(e) => onUpdate({ owned: e.target.checked })}
              />
              <span>Owned</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="detail-field">
      <div className="detail-label">{label}</div>
      <div className="detail-value">{value}</div>
    </div>
  );
}
