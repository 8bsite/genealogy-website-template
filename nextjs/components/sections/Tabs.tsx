'use client';

import { Fragment, useEffect, useState } from 'react';

/** navigation: six fixed index tabs in four paper colours: Cover, Archive, Case, People, Fees, Write; down the right edge on wide screens, along the top on phones */
const TABS = [
  { href: '#opening', label: 'Cover', tone: 'pale' },
  { href: '#archives', label: 'Archive', tone: 'blue' },
  { href: '#case', label: 'Case', tone: 'sage' },
  { href: '#people', label: 'People', tone: 'pale' },
  { href: '#fees', label: 'Fees', tone: 'blue' },
  { href: '#contact', label: 'Write', tone: 'mauve' },
];

export default function Tabs() {
  // null until the first section is read: the markup starts with the Cover tab marked
  const [current, setCurrent] = useState<number | null>(null);

  useEffect(() => {
    const sections = [...document.querySelectorAll<HTMLElement>('main [data-8b-section]')];
    const owner = new Map<Element, number>();
    let held = 0;
    sections.forEach(section => {
      const found = TABS.findIndex(tab => tab.href === '#' + section.id);
      if (found >= 0) held = found;
      owner.set(section, held);
    });
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        const index = owner.get(entry.target);
        if (entry.isIntersecting && index !== undefined) setCurrent(index);
      });
    }, { rootMargin: '-49% 0px -49% 0px' });
    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <nav id="tabs" data-8b-section="navigation" aria-label="Folder sections">
      {TABS.map((tab, index) => (
        <Fragment key={tab.href}>
          {index > 0 && ' '}
          <a
            className={`tabs__tab tabs__tab--${tab.tone}`}
            href={tab.href}
            aria-current={current === null ? (index === 0 ? true : undefined) : index === current}
          >{tab.label}</a>
        </Fragment>
      ))}
    </nav>
  );
}
