import type { CSSProperties } from 'react';

/** people: four researchers as stamp portraits with a name and a specialty (animation: scene:stamps-part) */
export default function People() {
  return (
    <section id="people" data-8b-section="people" aria-labelledby="people-title">
      <div className="people__sheet l-sheet m-surface">
        <h2 className="people__title m-text-2" id="people-title">Who does the reading</h2>
        <p className="people__lead m-text-5">Four researchers with sixty years in record offices between them, from Truro to Inverness, and one rule: we only write down what we can prove.</p>
        <ul className="people__grid" data-8b-items=":scope > li" data-8b-fixed="4">
          <li className="people__card" style={{ '--people-div-people-stamp-translate-from': "207px", '--people-div-people-stamp-translate-from-2': "0px", '--people-div-people-stamp-rotate-to': "-1.5deg", '--people-div-people-stamp-translate-from-m': "6.5px", '--people-div-people-stamp-translate-from-2-m': "0px" } as CSSProperties}>
            <div className="people__stamp m-stamp">
              <img src="https://images.unsplash.com/photo-1665218045783-b19b30e11ed1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8d29tYW4lMjBwb3J0cmFpdCUyMGxpYnJhcnl8ZW58MXwxfHx8MTc5MTQ3MTE4NXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=260&q=60" alt="Portrait of Hannah Clough, a researcher with long hair and glasses, in front of bookshelves" width="480" height="600" loading="lazy" />
            </div>
            <h3 className="people__name m-text-6">Hannah Clough</h3>
            <p className="m-badge-2">Yorkshire parishes</p>
          </li>
          <li className="people__card" style={{ '--people-div-people-stamp-translate-from': "187px", '--people-div-people-stamp-translate-from-2': "0px", '--people-div-people-stamp-rotate-to': "1.2deg", '--people-div-people-stamp-translate-from-m': "-7.5px", '--people-div-people-stamp-translate-from-2-m': "0px" } as CSSProperties}>
            <div className="people__stamp m-stamp">
              <img src="https://images.unsplash.com/photo-1647004042394-fa213a40d4fe?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8b2xkZXIlMjBtYW4lMjBwb3J0cmFpdCUyMGdsYXNzZXN8ZW58MXwxfHx8MTc5MTQ3MTE4N3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=260&q=60" alt="Portrait of Joseph Adeyemi, an older researcher in glasses and a scarf" width="480" height="600" loading="lazy" />
            </div>
            <h3 className="people__name m-text-6">Joseph Adeyemi</h3>
            <p className="m-badge">West Africa and the Caribbean</p>
          </li>
          <li className="people__card" style={{ '--people-div-people-stamp-translate-from': "-187px", '--people-div-people-stamp-translate-from-2': "221px", '--people-div-people-stamp-rotate-to': "-0.8deg", '--people-div-people-stamp-translate-from-m': "6.5px", '--people-div-people-stamp-translate-from-2-m': "-110px" } as CSSProperties}>
            <div className="people__stamp m-stamp">
              <img src="https://images.unsplash.com/photo-1600178572204-6ac8886aae63?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8d29tYW4lMjBwb3J0cmFpdCUyMGxpYnJhcnl8ZW58MXwxfHx8MTc5MTQ3MTE4NXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=260&q=60" alt="Portrait of Niamh Kearney, a researcher with short grey hair, standing in a library" width="480" height="600" loading="lazy" />
            </div>
            <h3 className="people__name m-text-6">Niamh Kearney</h3>
            <p className="m-badge-3">Irish and Scottish lines</p>
          </li>
          <li className="people__card" style={{ '--people-div-people-stamp-translate-from': "-207px", '--people-div-people-stamp-translate-from-2': "221px", '--people-div-people-stamp-rotate-to': "1.6deg", '--people-div-people-stamp-translate-from-m': "-7.5px", '--people-div-people-stamp-translate-from-2-m': "-110px" } as CSSProperties}>
            <div className="people__stamp m-stamp">
              <img src="https://images.unsplash.com/photo-1687377559195-87aa52e57acb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8b2xkZXIlMjBtYW4lMjBwb3J0cmFpdCUyMGdsYXNzZXN8ZW58MXwxfHx8MTc5MTQ3MTE4N3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=260&q=60" alt="Portrait of Arthur Penhale, a researcher with a white beard and glasses" width="480" height="600" loading="lazy" />
            </div>
            <h3 className="people__name m-text-6">Arthur Penhale</h3>
            <p className="m-badge-2">Army, navy and trade</p>
          </li>
        </ul>
        {" "}
        <span className="people__ghost m-ghost" aria-hidden="true" data-8b-motion="press">People</span>
      </div>
    </section>
  );
}
