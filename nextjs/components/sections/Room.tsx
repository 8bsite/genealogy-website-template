import type { CSSProperties } from 'react';

/** room: the reading room: heading, how to bring the family papers, a visit card with address and hours, and a room photo (animation: scene:room-opens) */
export default function Room() {
  return (
    <section id="room" data-8b-section="room" aria-labelledby="room-title">
      <div className="room__sheet l-sheet m-surface-4">
        <h2 className="room__title m-text-2" id="room-title">Bring the shoebox</h2>
        <p className="room__lead m-text-5">Photographs, letters, a christening mug with a name on it: bring whatever the family kept to our reading room on Example Lane. We scan it while you wait, and it goes into the folder.</p>
        <div className="room__details m-slip" data-8b-motion="settle" style={{ '--settle-rotate-from': "-3.5deg", '--settle-rotate-to': "1.5deg" } as CSSProperties} data-8b-enter="90%">
          <p className="m-text-3">The reading room</p>
          <p className="m-text">1 Example Lane, York YO1 0AA<br />Tuesday to Saturday, 10 till 4<br />Visits by appointment</p>
          {" "}
          <a className="m-link" href="#contact">Book a visit</a>
        </div>
        {" "}
        <span className="room__ghost m-ghost-4" aria-hidden="true" data-8b-motion="press">Visit</span>
      </div>
      <div className="room__photo">
        <div className="room__frame m-stamp">
          <img src="https://images.unsplash.com/photo-1777896067223-9990008a07d7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8bGlicmFyeSUyMHJlYWRpbmclMjByb29tJTIwdGFibGUlMjBsYW1wfGVufDF8MHx8fDE3OTE0NzExOTB8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=590&q=60" alt="A quiet room lined with bookshelves, with a sofa, armchair and a low table" width="1600" height="1067" loading="lazy" />
        </div>
      </div>
    </section>
  );
}
