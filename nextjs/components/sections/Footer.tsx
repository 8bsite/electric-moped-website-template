import type { CSSProperties } from 'react';

/** footer: footer: brand line, three link columns, a large Arco wordmark and a base line with the company line and the Design: 8B credit (animation: scene:footer) */
export default function Footer() {
  return (
    <footer id="footer" className="ft" data-8b-section="footer" aria-labelledby="ft-title">
      <div className="l-wrap">
        <div className="ft__grid">
          <div className="ft__brand">
            <h2 id="ft-title" className="m-text-5">Arco Electric</h2>
            <p className="m-text">Quick and quiet mopeds, designed and built at Harbourside Works in Bristol.</p>
          </div>
          <div>
            <h2 className="m-text-3">Models</h2>
            <ul>
              <li>
                <a className="m-link" href="#mo-uno">Uno</a>
              </li>
              <li>
                <a className="m-link" href="#mo-nero">Nero</a>
              </li>
              <li>
                <a className="m-link" href="#mo-argento">Argento</a>
              </li>
              <li>
                <a className="m-link" href="#plans">Plans</a>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="m-text-3">Riding</h2>
            <ul>
              <li>
                <a className="m-link" href="#battery">Battery</a>
              </li>
              <li>
                <a className="m-link" href="#routes">Range</a>
              </li>
              <li>
                <a className="m-link" href="#service">Service</a>
              </li>
              <li>
                <a className="m-link" href="#faq">Questions</a>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="m-text-3">Talk to us</h2>
            <ul>
              <li>
                <a data-8b-placeholder="phone" className="m-link" href="tel:+441170000000">0117 000 0000</a>
              </li>
              <li>
                <a data-8b-placeholder="email" className="m-link" href="mailto:ride@arco.example">ride@arco.example</a>
              </li>
              <li>
                <a className="m-link" href="#contact">Book a test ride</a>
              </li>
            </ul>
          </div>
        </div>
        <p className="ft__mark m-text-6" style={{ '--len': "5" } as CSSProperties} aria-hidden="true" data-8b-split="chars">Arco<span>.</span></p>
        <div className="ft__base">
          <p className="m-text-3">© 2026 Arco Electric Ltd, registered in England. · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
          <p className="m-text-3">
            <a className="m-link" href="#opening">Back to the top</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
