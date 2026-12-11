// The one section script that stays imperative: letters.
// It clones the letter slips into a second copy for the endless sideways roll. The copies must exist before the
// motion kit numbers the items (--i, --n), so it runs first, as in the pure HTML and CSS version; rendering the
// copies from React state would add them after the kit has run.
export function startSectionScripts() {

  // section-script:letters
  (() => {
    if (!document.documentElement.hasAttribute('data-8b-live')) return;
    document.querySelectorAll('[data-8b-motion~="roll"] .letters__track').forEach(track => {
      [...track.children].forEach(item => {
        const copy = item.cloneNode(true);
        copy.setAttribute('aria-hidden', 'true');
        track.append(copy);
      });
    });
  })();
}
