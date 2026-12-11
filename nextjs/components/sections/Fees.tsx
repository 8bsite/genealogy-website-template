/** fees: three fixed-price packages with a price slip that turns over to the one being read (animation: scene:fee-slip) */
export default function Fees() {
  return (
    <section id="fees" data-8b-section="fees" aria-labelledby="fees-title">
      <div className="fees__sheet l-sheet m-surface-2">
        <h2 className="fees__title m-text-2" id="fees-title">Fees</h2>
        <p className="fees__lead m-text-5">Fixed prices, agreed before we start. If a line runs out early, we stop and refund the difference.</p>
        <div className="fees__body">
          <ol className="fees__list" data-8b-items=":scope > li">
            <li className="fees__item">
              <h3 className="fees__name m-text-6">One line back</h3>
              <p className="fees__price">
                <span className="fees__amount">£480</span>
                <span className="fees__time m-text-3">About three weeks</span>
              </p>
              <p className="m-text">One surname followed back from you as far as the records allow, usually five or six generations.</p>
              <ul className="fees__inc">
                <li className="m-badge-2">Chart and copies</li>
                <li className="m-badge-3">Digital folder</li>
              </ul>
            </li>
            <li className="fees__item">
              <h3 className="fees__name m-text-6">Four generations</h3>
              <p className="fees__price">
                <span className="fees__amount">£1,250</span>
                <span className="fees__time m-text-3">About eight weeks</span>
              </p>
              <p className="m-text">Every line back to your great-great-grandparents, with the bound folder, the marked maps and the written story.</p>
              <ul className="fees__inc">
                <li className="m-badge-2">Bound folder</li>
                <li className="m-badge-3">Maps and story</li>
              </ul>
            </li>
            <li className="fees__item">
              <h3 className="fees__name m-text-6">The whole tree</h3>
              <p className="fees__price">
                <span className="fees__amount">from £2,900</span>
                <span className="fees__time m-text-3">Four to six months</span>
              </p>
              <p className="m-text">Every line as far as it goes, overseas record agents included, and a day out to the places that matter if you would like to come.</p>
              <ul className="fees__inc">
                <li className="m-badge-2">Overseas research</li>
                <li className="m-badge-3">A guided day</li>
              </ul>
            </li>
          </ol>
        </div>
        {" "}
        <span className="fees__ghost m-ghost-2" aria-hidden="true" data-8b-motion="press">Prices</span>
      </div>
    </section>
  );
}
