'use client';

import { useEffect, useRef, useState } from 'react';

const generation = (index: number) => (index === 0 ? 0 : index <= 2 ? 1 : index <= 6 ? 2 : 3);

// Parent links: person i has parents 2i+1 and 2i+2 (fifteen people in the chart).
const LINKS: { child: number; parent: number; gen: number }[] = [];
for (let child = 0; child < 15; child++) {
  [2 * child + 1, 2 * child + 2].forEach(parent => {
    if (parent < 15) LINKS.push({ child, parent, gen: generation(parent) });
  });
}

/** The connecting lines of the family tree: the first child of the chart list, drawn from the measured positions of the dots. */
export default function ChartLines() {
  const ref = useRef<SVGSVGElement>(null);
  const [paths, setPaths] = useState<string[]>([]);

  useEffect(() => {
    const chart = ref.current?.parentElement;
    if (!chart) return;
    const people = [...chart.querySelectorAll<HTMLElement>(':scope > .case__person')];
    const dot = (person: HTMLElement) => {
      const mark = person.querySelector<HTMLElement>('.case__dot');
      if (!mark) return { x: 0, y: 0 };
      return { x: person.offsetLeft + mark.offsetLeft + mark.offsetWidth / 2, y: person.offsetTop + mark.offsetTop + mark.offsetHeight / 2 };
    };
    const draw = () => {
      const next = LINKS.map(({ child, parent }) => {
        const c = people[child], p = people[parent];
        if (!c || !p) return '';
        const from = dot(c), to = dot(p);
        const start = c.offsetLeft + c.offsetWidth + 2;
        const middle = (start + to.x) / 2;
        return `M ${start} ${from.y} H ${middle} V ${to.y} H ${to.x - 8}`;
      });
      setPaths(old => (old.length === next.length && old.every((d, i) => d === next[i]) ? old : next));
    };
    draw();
    let observer: ResizeObserver | undefined;
    if ('ResizeObserver' in window) { observer = new ResizeObserver(draw); observer.observe(chart); }
    let alive = true;
    if (document.fonts) document.fonts.ready.then(() => { if (alive) draw(); });
    return () => { alive = false; observer?.disconnect(); };
  }, []);

  return (
    <svg ref={ref} className="case__lines" aria-hidden="true">
      {LINKS.map((link, i) => (
        <path key={i} pathLength={1} data-gen={String(link.gen)} d={paths[i] || undefined} />
      ))}
    </svg>
  );
}
