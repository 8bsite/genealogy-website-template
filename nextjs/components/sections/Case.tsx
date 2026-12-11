import ChartLines from '@/components/ui/ChartLines';

/** case: a worked example: a family tree of twelve named people and three open question marks, growing back four generations (animation: scene:generations) */
export default function Case() {
  return (
    <section id="case" data-8b-section="case" aria-labelledby="case-title">
      <div className="case__sheet l-sheet m-surface-3">
        <div className="case__head">
          <h2 className="case__title m-text-2" id="case-title">The Marr folder</h2>
          <p className="case__lead m-text-5">Ruth Marr came to us with her grandmother&rsquo;s photograph and two surnames. Nine weeks later her folder held eleven ancestors across four generations, from Hull to Cork to Calabar, and three honest question marks.</p>
        </div>
        <div className="case__track">
          <div className="case__stage">
            <ol className="case__chart" data-8b-items=":scope > li" data-8b-fixed="15" aria-label="Four generations of the Marr family">
              <ChartLines />
              <li className="case__person case__person--g0">
                <span className="case__dot" />
                <span className="case__name m-text-6">Ruth Marr</span>
                <span className="case__meta m-text-3">Our client, Leeds</span>
              </li>
              <li className="case__person case__person--g1">
                <span className="case__dot" />
                <span className="case__name m-text-6">Thomas Marr</span>
                <span className="case__meta m-text-3">b. 1949, Hull</span>
              </li>
              <li className="case__person case__person--g1">
                <span className="case__dot" />
                <span className="case__name m-text-6">Grace Okafor</span>
                <span className="case__meta m-text-3">b. 1952, Lagos</span>
              </li>
              <li className="case__person case__person--g2">
                <span className="case__dot" />
                <span className="case__name m-text-6">George Marr</span>
                <span className="case__meta m-text-3">b. 1918, Hull</span>
              </li>
              <li className="case__person case__person--g2">
                <span className="case__dot" />
                <span className="case__name m-text-6">Edith Dunn</span>
                <span className="case__meta m-text-3">b. 1921, Whitby</span>
              </li>
              <li className="case__person case__person--g2">
                <span className="case__dot" />
                <span className="case__name m-text-6">Samuel Okafor</span>
                <span className="case__meta m-text-3">b. 1924, Calabar</span>
              </li>
              <li className="case__person case__person--g2">
                <span className="case__dot" />
                <span className="case__name m-text-6">Comfort Eze</span>
                <span className="case__meta m-text-3">b. 1927, Onitsha</span>
              </li>
              <li className="case__person case__person--g3">
                <span className="case__dot" />
                <span className="case__name m-text-6">William Marr</span>
                <span className="case__meta m-text-3">trawlerman, Hull</span>
              </li>
              <li className="case__person case__person--g3">
                <span className="case__dot" />
                <span className="case__name m-text-6">Ada Pickering</span>
                <span className="case__meta m-text-3">b. 1893, Beverley</span>
              </li>
              <li className="case__person case__person--g3">
                <span className="case__dot" />
                <span className="case__name m-text-6">John Dunne</span>
                <span className="case__meta m-text-3">b. 1889, Cork</span>
              </li>
              <li className="case__person case__person--g3">
                <span className="case__dot" />
                <span className="case__name m-text-6">Mary Ann Webster</span>
                <span className="case__meta m-text-3">b. 1895, Whitby</span>
              </li>
              <li className="case__person case__person--g3">
                <span className="case__dot" />
                <span className="case__name m-text-6">Daniel Okafor</span>
                <span className="case__meta m-text-3">b. 1898, Calabar</span>
              </li>
              <li className="case__person case__person--g3 is-open">
                <span className="case__dot" />
                <span className="case__open m-text-4">still looking</span>
              </li>
              <li className="case__person case__person--g3 is-open">
                <span className="case__dot" />
                <span className="case__open m-text-4">mission records?</span>
              </li>
              <li className="case__person case__person--g3 is-open">
                <span className="case__dot" />
                <span className="case__open m-text-4">ask Aunt Ngozi</span>
              </li>
            </ol>
          </div>
        </div>
        {" "}
        <span className="case__ghost m-ghost-3" aria-hidden="true" data-8b-motion="press">Lineage</span>
      </div>
    </section>
  );
}
