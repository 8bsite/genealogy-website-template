/** footer: footer: name and note, two link columns, a huge pressed word and the copyright line with the Design: 8B credit (animation: scene:footer-press) */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="footer__inner l-sheet">
        <div className="footer__cols">
          <div className="footer__brand">
            <p className="m-text-6">Kinfold</p>
            <p className="m-text">Family history research from a reading room in York, for families who live anywhere.</p>
          </div>
          <nav className="footer__nav" aria-label="Footer">
            <ul>
              <li>
                <a className="m-link" href="#archives">The archives</a>
              </li>
              <li>
                <a className="m-link" href="#method">Method</a>
              </li>
              <li>
                <a className="m-link" href="#folder">The folder</a>
              </li>
              <li>
                <a className="m-link" href="#case">A case</a>
              </li>
            </ul>
          </nav>
          <nav className="footer__nav" aria-label="More">
            <ul>
              <li>
                <a className="m-link" href="#room">Visiting</a>
              </li>
              <li>
                <a className="m-link" href="#questions">Questions</a>
              </li>
              <li>
                <a className="m-link" href="#fees">Prices</a>
              </li>
              <li>
                <a className="m-link" href="#contact">Write to us</a>
              </li>
            </ul>
          </nav>
        </div>
        <div className="footer__press" aria-hidden="true">
          <span className="footer__word">Yours</span>
          {" "}
          <span className="footer__light" />
        </div>
        <p className="footer__small m-text-3">
          <span>&copy; 2026 Kinfold Research Ltd, York · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></span>
          <span>Member of the Register of Qualified Genealogists</span>
        </p>
      </div>
    </footer>
  );
}
