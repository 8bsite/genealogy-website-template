import type { CSSProperties } from 'react';

/** letters: five client letters on slips that roll slowly sideways */
export default function Letters() {
  return (
    <section id="letters" data-8b-section="letters" aria-labelledby="letters-title">
      <div className="letters__head l-sheet">
        <h2 className="letters__title m-text-2" id="letters-title" data-8b-motion="settle" style={{ '--settle-rotate-from': "-5deg", '--settle-rotate-to': "0deg" } as CSSProperties} data-8b-enter="90%">Letters back</h2>
        <p className="letters__lead m-text-5">Most families write to us after the folder arrives. A few of them said we could share their words.</p>
      </div>
      <div className="letters__row" role="region" aria-label="Letters from families" data-8b-motion="roll">
        <ul className="letters__track" data-8b-items=":scope > li">
          <li className="letters__item m-surface">
            <p className="m-text">We had been stuck on great-grandad for twenty years. They found him in a Hull workhouse register within a fortnight, and then found his brother.</p>
            <p className="letters__sign">
              <span className="m-text-4">Sandra P.</span>
              <span className="m-text-3">Beverley</span>
            </p>
          </li>
          <li className="letters__item m-surface-2">
            <p className="m-text">The folder lives on the piano now. My father reads the Cork pages every time he visits, and he is not a reader.</p>
            <p className="letters__sign">
              <span className="m-text-4">Declan M.</span>
              <span className="m-text-3">Croydon</span>
            </p>
          </li>
          <li className="letters__item m-surface-3">
            <p className="m-text">They told us honestly when a line had gone cold and what it would cost to keep going. We stopped there, and that felt right.</p>
            <p className="letters__sign">
              <span className="m-text-4">Priya and Tom H.</span>
              <span className="m-text-3">Harrogate</span>
            </p>
          </li>
          <li className="letters__item m-surface-4">
            <p className="m-text">I cried at the ship list. My grandmother was nine years old and travelling on her own.</p>
            <p className="letters__sign">
              <span className="m-text-4">Abena O.</span>
              <span className="m-text-3">Leeds</span>
            </p>
          </li>
          <li className="letters__item m-surface">
            <p className="m-text">Worth it for the maps alone: every house our lot ever rented, marked in pencil, three of them still standing.</p>
            <p className="letters__sign">
              <span className="m-text-4">Graham W.</span>
              <span className="m-text-3">Whitby</span>
            </p>
          </li>
        </ul>
      </div>
    </section>
  );
}
