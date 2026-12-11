/** plans: two plans side by side on a split panel with an "or" disc: own it or ride monthly */
export default function Plans() {
  return (
    <section id="plans" className="pl" data-8b-section="plans" aria-labelledby="pl-title">
      <div className="l-wrap">
        <div className="pl__head">
          <h2 id="pl-title" className="m-text-2" data-8b-motion="rise" data-8b-split="lines">Buy it, or ride it monthly.</h2>
          <p className="m-text-4">Same moped, same kerbside service. One is yours for good, the other you can hand back with a month's notice.</p>
        </div>
        <div className="pl__panel">
          <article className="pl__plan">
            <h3 className="m-text-5">Own it</h3>
            <p className="pl__price">£2,490<span>once</span></p>
            <ul className="pl__list" data-8b-motion="dock" data-8b-items=":scope > li">
              <li className="m-text">Two-year warranty on the frame, motor and battery</li>
              <li className="m-text">First service at your kerb, free</li>
              <li className="m-text">A helmet and a disc lock in the box</li>
              <li className="m-text">Spread it over twelve months at no interest</li>
            </ul>
            {" "}
            <a className="m-btn" href="#contact">
              <span className="m-btn__label">Book a test ride</span>
              <span className="m-btn__icon" aria-hidden="true">
                <svg viewBox="0 0 20 20">
                  <path d="M4 10h11M11 5l5 5-5 5" />
                </svg>
              </span>
            </a>
          </article>
          <article className="pl__plan">
            <h3 className="m-text-5">Ride monthly</h3>
            <p className="pl__price">£69<span>a month</span></p>
            <ul className="pl__list" data-8b-motion="dock" data-8b-items=":scope > li">
              <li className="m-text">Insurance, servicing and tyres included</li>
              <li className="m-text">Swap to another model once a year</li>
              <li className="m-text">A replacement within a day if yours is off the road</li>
              <li className="m-text">Hand it back with a month's notice</li>
            </ul>
            {" "}
            <a className="m-btn-2" href="#contact">
              <span className="m-btn-2__label">Start monthly</span>
              <span className="m-btn-2__icon" aria-hidden="true">
                <svg viewBox="0 0 20 20">
                  <path d="M4 10h11M11 5l5 5-5 5" />
                </svg>
              </span>
            </a>
          </article>
          {" "}
          <span className="pl__or" aria-hidden="true">or</span>
        </div>
      </div>
    </section>
  );
}
