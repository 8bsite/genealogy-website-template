import type { CSSProperties } from 'react';

/** method: how a case runs: four step slips joined by a thread that draws itself (animation: scene:thread) */
export default function Method() {
  return (
    <section id="method" data-8b-section="method" aria-labelledby="method-title">
      <div className="method__sheet l-sheet m-surface-4">
        <h2 className="method__title m-text-2" id="method-title">How a case runs</h2>
        <p className="method__lead m-text-5">Four steps and about eight weeks for most families. You hear from us at every one of them, and nothing goes on the chart until it is proven.</p>
        <ol className="method__slips" data-8b-items=":scope > li" data-8b-fixed="4">
          <li className="method__slip m-slip" style={{ '--method-li-method-slip-rotate-from': "-7deg", '--method-li-method-slip-translate-from': "-26px" } as CSSProperties}>
            <span className="method__num m-badge-4" data-8b-motion="ink">Step 1</span>
            {" "}
            <h3 className="m-text-6">A long first call</h3>
            <p className="m-text">We write down everything the family remembers, every name, place and rumour, and agree which lines to follow first.</p>
          </li>
          <li className="method__slip m-slip" style={{ '--method-li-method-slip-rotate-from': "5deg", '--method-li-method-slip-translate-from': "30px" } as CSSProperties}>
            <span className="method__num m-badge-4" data-8b-motion="ink">Step 2</span>
            {" "}
            <h3 className="m-text-6">Into the archives</h3>
            <p className="m-text">Parish chests, county record offices, the National Archives at Kew and the paid indexes, so you never need a subscription.</p>
          </li>
          <li className="method__slip m-slip" style={{ '--method-li-method-slip-rotate-from': "-5deg", '--method-li-method-slip-translate-from': "-20px" } as CSSProperties}>
            <span className="method__num m-badge-4" data-8b-motion="ink">Step 3</span>
            {" "}
            <h3 className="m-text-6">Proving every link</h3>
            <p className="m-text">An ancestor goes on the chart only when two independent records agree on who they were and where they came from.</p>
          </li>
          <li className="method__slip m-slip" style={{ '--method-li-method-slip-rotate-from': "6deg", '--method-li-method-slip-translate-from': "24px" } as CSSProperties}>
            <span className="method__num m-badge-4" data-8b-motion="ink">Step 4</span>
            {" "}
            <h3 className="m-text-6">Handing over the folder</h3>
            <p className="m-text">We post the bound folder, or you collect it from the reading room and we walk you through it over a pot of tea.</p>
          </li>
        </ol>
        {" "}
        <span className="method__ghost m-ghost-4" aria-hidden="true" data-8b-motion="press">Method</span>
      </div>
    </section>
  );
}
