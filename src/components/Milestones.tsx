import { type CSSProperties, type KeyboardEvent } from 'react';
import styles from './Milestones.module.css';

const chapters = [
  ['experience', 'Experience', '#00ff98', 8],
  ['projects', 'Key Projects', '#55baff', 6],
  ['skills', 'Skills', '#c48aff', 9],
  ['education', 'Education', '#ff6178', 7],
  ['certifications', 'Certifications', '#ff9a4a', 10],
  ['achievements', 'Achievements', '#ffe266', 5],
] as const;

export type Chapter = typeof chapters[number][0];
export const accent = (id: Chapter) => ({
  '--stone': chapters.find(chapter => chapter[0] === id)?.[2],
} as CSSProperties);

// Two offset cuts join at triangular facets, each catching a different amount of light.
function Gem({ sides }: { sides: number }) {
  const ring = (rx: number, ry: number, offset: number) =>
    Array.from({ length: sides }, (_, i) => {
      const a = (i + offset) * 2 * Math.PI / sides;
      return [36 + rx * Math.sin(a), 36 - ry * Math.cos(a)].map(n => n.toFixed(2)).join(',');
    });
  const edge = ring(24, 29, 0);
  const core = ring(13, 16, .35);
  return (
    <svg aria-hidden="true" viewBox="0 0 72 72" className={styles.gem}>
      <polygon points={edge.join(' ')} fill="currentColor" stroke="currentColor" strokeWidth="1.5" />
      {edge.map((point, i) => {
        const next = (i + 1) % sides;
        const light = Math.cos(2 * Math.PI * i / sides + .7);
        return (
          <g key={point}>
            <polygon points={[point, edge[next], core[i]].join(' ')}
              fill={light > .15 ? 'white' : 'black'} opacity={.2 + Math.abs(light) * .42} />
            <polygon points={[edge[next], core[i], core[next]].join(' ')}
              fill={i % 3 ? 'black' : 'white'} opacity={.32 - .17 * light} />
          </g>
        );
      })}
      <polygon points={core.join(' ')} fill="currentColor" stroke="white" strokeOpacity=".42" />
      <polygon points={core.slice(-2).concat(core.slice(0, 2)).join(' ')} fill="white" opacity=".52" />
      <path d="M22 12l1.6 7.4L31 21l-7.4 1.6L22 30l-1.6-7.4L13 21l7.4-1.6z" fill="white" />
    </svg>
  );
}

export default function Milestones({ active, select }: { active: Chapter; select: (id: Chapter) => void }) {
  function move(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const count = chapters.length;
    const positions: Record<string, number> = {
      ArrowRight: (index + 1) % count, ArrowLeft: (index + count - 1) % count,
      Home: 0, End: count - 1,
    };
    const next = positions[event.key];
    if (next === undefined) return;
    event.preventDefault();
    const id = chapters[next][0];
    select(id);
    document.getElementById('stone-' + id)?.focus();
  }

  return (
    <div role="tablist" aria-label="Resume sections" className={styles.rail}>
      {chapters.map(([id, title, , sides], i) => (
        <button key={id} type="button" role="tab" id={'stone-' + id} style={accent(id)}
          aria-controls="resume-panel" aria-selected={active === id} tabIndex={active === id ? 0 : -1}
          onKeyDown={event => move(event, i)} onClick={() => select(id)}>
          <span className={styles.socket}><Gem sides={sides} /></span>
          <span>{title}</span>
        </button>
      ))}
    </div>
  );
}
