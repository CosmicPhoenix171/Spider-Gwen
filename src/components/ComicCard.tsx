import type { ComicEntry } from '../types';

interface Props {
  comic: ComicEntry;
  onOpen: () => void;
}

export function ComicCard({ comic, onOpen }: Props) {
  return (
    <article className="card" onClick={onOpen} role="button" tabIndex={0}>
      <div className="card-top">
        <span className="card-order">#{comic.readingOrder ?? '—'}</span>
        <span className={`badge importance-${comic.importance.toLowerCase()}`}>
          {comic.importance}
        </span>
      </div>
      <h4 className="card-title">{comic.fullTitle}</h4>
      <div className="card-meta">
        <span>{comic.publicationDate}</span>
        {comic.storyArc && <span className="dot">·</span>}
        {comic.storyArc && <span>{comic.storyArc}</span>}
      </div>
      <div className="card-badges">
        <span className={`badge cat-${slug(comic.appearanceCategory)}`}>{comic.appearanceCategory}</span>
        <span className={`badge verify-${slug(comic.verificationStatus)}`}>{comic.verificationStatus}</span>
        {comic.read && <span className="badge ok">Read</span>}
        {comic.owned && <span className="badge owned">Owned</span>}
      </div>
    </article>
  );
}

function slug(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-');
}
