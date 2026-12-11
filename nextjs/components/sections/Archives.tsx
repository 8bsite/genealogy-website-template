/** archives: a ledger photo with a moving magnifier beside five kinds of entries that are read off it (animation: scene:reading-window) */
export default function Archives() {
  return (
    <section id="archives" data-8b-section="archives" aria-labelledby="archives-title">
      <div className="archives__inner l-sheet">
        <div className="archives__page">
          <div className="archives__frame">
            <img className="archives__ledger" src="https://images.unsplash.com/photo-1780246033063-b058393796a0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8YW50aXF1ZSUyMGxlZGdlciUyMGhhbmR3cml0aW5nfGVufDF8MXx8fDE3OTE0NzExNTh8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1130&q=60" alt="An open ledger filled with handwritten entries in brown ink, an inkwell beside it" width="900" height="1200" loading="lazy" />
          </div>
        </div>
        <div className="archives__text">
          <h2 className="archives__title m-text-2" id="archives-title">Every hand is readable</h2>
          <p className="archives__lead m-text-5">Clerks wrote fast, abbreviated everything and spelled by ear. We read registers, rolls and wills line by line, and type out every entry we use, so nobody in your family has to squint at a scan.</p>
          <ol className="archives__list" data-8b-items=":scope > li">
            <li className="archives__item">
              <h3 className="archives__name m-text-6">Names, however they were spelled</h3>
              <p className="m-text">Every version a clerk wrote down, kept side by side until two records agree.</p>
            </li>
            <li className="archives__item">
              <h3 className="archives__name m-text-6">Baptisms, marriages, burials</h3>
              <p className="m-text">Dates, parishes and the minister who signed, from the earliest surviving registers.</p>
            </li>
            <li className="archives__item">
              <h3 className="archives__name m-text-6">Where they actually lived</h3>
              <p className="m-text">Street by street through the census, then onto the old town plans.</p>
            </li>
            <li className="archives__item">
              <h3 className="archives__name m-text-6">What they did for a living</h3>
              <p className="m-text">The cooper, the net maker, the servant girl who became a mill hand.</p>
            </li>
            <li className="archives__item">
              <h3 className="archives__name m-text-6">Witnesses and godparents</h3>
              <p className="m-text">The neighbours in the margin who so often turn out to be cousins.</p>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
