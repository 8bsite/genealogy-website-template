'use client';

import { Fragment, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';

const PARTS = [
  { key: 'tree', label: 'Tree', tab: 'pale', panel: 'folder__panel m-surface', from: '-6.5deg', to: '-1.5deg',
    src: 'https://images.unsplash.com/photo-1679840213102-6d6ebcc10027?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8dmludGFnZSUyMGZhbWlseSUyMHBvcnRyYWl0JTIwYmxhY2slMjBhbmQlMjB3aGl0ZXxlbnwxfDF8fHwxNzkxNDcxMTU0fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&q=60',
    alt: 'A studio photograph of three generations of a family, the grandparents seated with a baby',
    title: 'A chart you can unfold', text: 'Every proven ancestor on one large sheet, with dates, places and the record behind each line, plus an index of every name in the folder.',
    badges: [['m-badge-2', 'Fold-out chart'], ['m-badge-3', 'Index of names']] },
  { key: 'records', label: 'Records', tab: 'sage', panel: 'folder__panel m-surface-3', from: '-5deg', to: '0deg',
    src: 'https://images.unsplash.com/photo-1595014361739-7370d0fc74ee?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8b2xkJTIwcGFyaXNoJTIwcmVnaXN0ZXJ8ZW58MXwwfHx8MTc5MTQ3MTE2MXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60',
    alt: 'An old church record book lying open on a cloth',
    title: 'A copy of every record', text: 'Certificates, register entries, census pages and wills, each with a typed transcription underneath and a note on where the original is kept.',
    badges: [['m-badge', 'Copies and transcriptions'], ['m-badge-3', 'Source notes']] },
  { key: 'maps', label: 'Maps', tab: 'mauve', panel: 'folder__panel m-surface-4', from: '-5deg', to: '0deg',
    src: 'https://images.unsplash.com/photo-1717700299581-c2fc3fad4ee8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8b2xkJTIwbWFwJTIwZGV0YWlsfGVufDF8MHx8fDE3OTE0NzExOTF8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60',
    alt: 'A section of an old printed town plan with streets and waterways',
    title: 'Where they lived', text: 'Period town plans and survey sheets with every address marked in pencil, from the first baptism to the last census.',
    badges: [['m-badge', 'Marked plans'], ['m-badge-2', 'Then and now']] },
  { key: 'story', label: 'Story', tab: 'light', panel: 'folder__panel folder__light', from: '-5deg', to: '0deg',
    src: 'https://images.unsplash.com/photo-1637597384611-0c33cef6ec03?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8b2xkJTIwaGFuZHdyaXR0ZW4lMjBsZXR0ZXJ8ZW58MXwwfHx8MTc5MTQ3MTE1N3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60',
    alt: 'A pile of old envelopes and postcards with stamps and handwriting',
    title: 'The family, written up', text: 'Twenty to forty pages that tell what the records say in plain English: who moved, why, and what the world around them was doing.',
    badges: [['m-badge', 'Written story'], ['m-badge-3', 'Further reading']] },
];

/** The folder's four tabs and panels. Arrow keys, Home and End move between the tabs. */
export default function FolderSet() {
  // touched stays false until the first selection: the markup starts without tabindex on the first tab
  const [state, setState] = useState({ index: 0, touched: false });
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (index: number, focus?: boolean) => {
    setState({ index, touched: true });
    if (focus) tabs.current[index]?.focus();
  };
  const keydown = (index: number) => (event: KeyboardEvent) => {
    const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
    if (step) { event.preventDefault(); select((index + step + PARTS.length) % PARTS.length, true); }
    else if (event.key === 'Home') { event.preventDefault(); select(0, true); }
    else if (event.key === 'End') { event.preventDefault(); select(PARTS.length - 1, true); }
  };

  return (
    <div className="folder__set">
      <div className="folder__tabs" role="tablist" aria-label="Parts of the folder">
        {PARTS.map((part, i) => {
          const on = i === state.index;
          return (
            <Fragment key={part.key}>
              {i > 0 && ' '}
              <button
                ref={el => { tabs.current[i] = el; }}
                className={`folder__tab folder__tab--${part.tab}`}
                type="button" role="tab" id={`folder-tab-${part.key}`} aria-controls={`folder-panel-${part.key}`}
                aria-selected={on}
                tabIndex={state.touched ? (on ? 0 : -1) : (i === 0 ? undefined : -1)}
                onClick={() => select(i)}
                onKeyDown={keydown(i)}
              >{part.label}</button>
            </Fragment>
          );
        })}
      </div>
      <div className="folder__panels" data-8b-items=":scope > .folder__panel">
        {PARTS.map((part, i) => (
          <div key={part.key} className={part.panel} role="tabpanel" id={`folder-panel-${part.key}`} aria-labelledby={`folder-tab-${part.key}`} hidden={i !== state.index}>
            <div className="folder__photo m-stamp" data-8b-motion="settle" style={{ '--settle-rotate-from': part.from, '--settle-rotate-to': part.to } as CSSProperties} data-8b-enter="90%">
              <img src={part.src} alt={part.alt} width="800" height="600" loading="lazy" />
            </div>
            <div className="folder__copy">
              <h3 className="m-text-6">{part.title}</h3>
              <p className="m-text">{part.text}</p>
              <ul className="folder__inc">
                {part.badges.map(([cls, text]) => <li key={text} className={cls}>{text}</li>)}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
