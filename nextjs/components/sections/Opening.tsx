/** opening: the first sheet: heading "One photo. Four spellings.", intro, two links, four spellings of a surname with their sources, two stamped photos and a ghost word (animation: scene:inside-rises) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening" aria-labelledby="opening-title">
      <div className="opening__screen opening__screen--inside">
        <div className="opening__inside l-sheet m-surface-2">
          <h1 className="opening__title m-text-2" id="opening-title">One photo. Four spellings.</h1>
          <p className="opening__intro m-text-5">Most families arrive with a single picture, a few dates pencilled on the back and a surname the clerks spelled however they liked. We follow every version until the papers agree.</p>
          <div className="opening__actions">
            <a className="m-btn" href="#contact">
              <span className="m-btn__label">Open a case</span>
            </a>
            {" "}
            <a className="m-link" href="#folder">See what's in a folder &rarr;</a>
          </div>
          <ul className="opening__spell">
            <li>
              <span className="opening__name">Dunn</span>
              <span className="m-badge-2">1891 census, Whitby</span>
            </li>
            <li>
              <span className="opening__name">Dun</span>
              <span className="m-badge-3">Baptism, St Mary&rsquo;s</span>
            </li>
            <li>
              <span className="opening__name">Dunne</span>
              <span className="m-badge-2">Ship list, Liverpool</span>
            </li>
            <li>
              <span className="opening__name">Donne</span>
              <span className="m-badge-3">Marriage, Cork</span>
            </li>
          </ul>
          <div className="opening__pics">
            <figure className="opening__pic">
              <div className="m-stamp">
                <img src="https://images.unsplash.com/photo-1778165489281-3ee7b0b148ec?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8b2xkJTIwcGhvdG9ncmFwaCUyMHdvbWFuJTIwMTkyMHN8ZW58MXwxfHx8MTc5MTQ3MTE1NXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=250&q=60" alt="An old studio portrait of a young woman with her hair pinned up" width="600" height="800" />
              </div>
              <figcaption className="m-text-4">Great-aunt Mary, or is it?</figcaption>
            </figure>
            <figure className="opening__pic">
              <div className="m-stamp">
                <img fetchPriority="high" src="https://images.unsplash.com/photo-1691067891543-95ffdeae1ea7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8dmludGFnZSUyMGZhbWlseSUyMHBvcnRyYWl0JTIwYmxhY2slMjBhbmQlMjB3aGl0ZXxlbnwxfDF8fHwxNzkxNDcxMTU0fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=250&q=60" alt="An old photograph of a mother and her children with their bundles at a quayside" width="600" height="800" />
              </div>
              <figcaption className="m-text-4">The crossing, 1905</figcaption>
            </figure>
          </div>
          {" "}
          <span className="opening__ghost2 m-ghost-2" aria-hidden="true">Origins</span>
          {" "}
          <span className="opening__cast" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
