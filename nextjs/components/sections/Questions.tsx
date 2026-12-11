/** questions: six questions and answers in native <details> elements */
export default function Questions() {
  return (
    <section id="questions" data-8b-section="questions" aria-labelledby="questions-title">
      <div className="questions__sheet l-sheet m-surface-3">
        <div className="questions__head">
          <h2 className="questions__title m-text-2" id="questions-title">Questions</h2>
          <p className="m-text-5">The ones we hear on almost every first call.</p>
        </div>
        <div className="questions__list" data-8b-items=":scope > details">
          <details className="questions__item">
            <summary className="questions__q">
              <span className="questions__label m-text-6">How far back can you go?</span>
              <span className="questions__mark" aria-hidden="true" />
            </summary>
            <p className="questions__a m-text">Usually into the 1700s in England and Wales, where parish registers survive. Ireland and Scotland are patchier before about 1820. After the first fortnight we tell you what is realistic for your family.</p>
          </details>
          <details className="questions__item">
            <summary className="questions__q">
              <span className="questions__label m-text-6">What do I need to start?</span>
              <span className="questions__mark" aria-hidden="true" />
            </summary>
            <p className="questions__a m-text">A name and roughly when and where someone lived is enough. Photographs, certificates and family stories save time, so bring what you have.</p>
          </details>
          <details className="questions__item">
            <summary className="questions__q">
              <span className="questions__label m-text-6">Do you use DNA tests?</span>
              <span className="questions__mark" aria-hidden="true" />
            </summary>
            <p className="questions__a m-text">We don&rsquo;t sell kits, but if you have results from one of the big testing companies we read your matches alongside the paper trail.</p>
          </details>
          <details className="questions__item">
            <summary className="questions__q">
              <span className="questions__label m-text-6">What if you find something hard?</span>
              <span className="questions__mark" aria-hidden="true" />
            </summary>
            <p className="questions__a m-text">Workhouses, prison registers, children born outside marriage: every family has something. We tell you before it goes in the folder, and you decide how it is written.</p>
          </details>
          <details className="questions__item">
            <summary className="questions__q">
              <span className="questions__label m-text-6">Can you search outside Britain and Ireland?</span>
              <span className="questions__mark" aria-hidden="true" />
            </summary>
            <p className="questions__a m-text">Yes, through record agents we have worked with for years in Nigeria, Jamaica, Poland, Italy and India. If a country&rsquo;s records are thin, we say so before you pay.</p>
          </details>
          <details className="questions__item">
            <summary className="questions__q">
              <span className="questions__label m-text-6">How does paying work?</span>
              <span className="questions__mark" aria-hidden="true" />
            </summary>
            <p className="questions__a m-text">A third when we open the case and the rest when the folder is ready. No subscriptions, no extras we didn&rsquo;t agree first.</p>
          </details>
        </div>
        {" "}
        <span className="questions__ghost m-ghost-3" aria-hidden="true" data-8b-motion="press">Asked</span>
      </div>
    </section>
  );
}
