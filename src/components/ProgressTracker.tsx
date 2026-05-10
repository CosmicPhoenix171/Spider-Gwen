interface Props {
  readCount: number;
  ownedCount: number;
  total: number;
  mainCount: number;
  mainRead: number;
  mainOwned: number;
}

export function ProgressTracker(p: Props) {
  const Bar = ({ value, max, label, tone }: { value: number; max: number; label: string; tone: string }) => {
    const pct = max === 0 ? 0 : Math.round((value / max) * 100);
    return (
      <div className="progress">
        <div className="progress-head">
          <span>{label}</span>
          <span className="muted">
            {value} / {max} ({pct}%)
          </span>
        </div>
        <div className="progress-bar">
          <div className={`progress-fill tone-${tone}`} style={{ width: `${pct}%` }} />
        </div>
      </div>
    );
  };

  return (
    <section className="panel">
      <h3>Progress</h3>
      <Bar value={p.readCount} max={p.total} label="Read (all)" tone="cyan" />
      <Bar value={p.ownedCount} max={p.total} label="Owned (all)" tone="magenta" />
      <Bar value={p.mainRead} max={p.mainCount} label="Read · Main Earth-65 Gwen" tone="cyan" />
      <Bar value={p.mainOwned} max={p.mainCount} label="Owned · Main Earth-65 Gwen" tone="magenta" />
    </section>
  );
}
