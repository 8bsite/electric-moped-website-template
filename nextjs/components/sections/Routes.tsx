/** routes: pinned map: a street map where a red rider drives a drawn route through five stops while a charge bar empties (demo: a week of errands in Bristol) (animation: scene:routes) */
export default function Routes() {
  return (
    <section id="routes" className="ro" data-8b-section="routes" aria-labelledby="ro-title">
      <div className="ro__stage">
        <div className="ro__sticky l-wrap">
          <div className="ro__text">
            <h2 id="ro-title" className="m-text-2" data-8b-motion="rise" data-8b-split="lines">A week on one charge.</h2>
            <p className="m-text-4">Five ordinary days in Bristol, ridden on the battery that came off the charger on Monday morning.</p>
            <div className="ro__charge">
              <span className="m-text-3">Battery through the week</span>
              {" "}
              <div className="ro__bar">
                <span className="ro__fill" />
              </div>
              <p className="m-text-3">Still a fifth left on Friday night, after sixty-two kilometres</p>
            </div>
            <ol className="ro__days" data-8b-items=":scope > li" data-8b-fixed="5">
              <li>
                <span className="m-badge-2">Mon</span>
                <p className="m-text">To the studio and back, 14 km</p>
                <span className="ro__dot" aria-hidden="true" />
              </li>
              <li>
                <span className="m-badge-2">Tue</span>
                <p className="m-text">The market on the way home, 9 km</p>
                <span className="ro__dot" aria-hidden="true" />
              </li>
              <li>
                <span className="m-badge-2">Wed</span>
                <p className="m-text">Swimming across the river, 12 km</p>
                <span className="ro__dot" aria-hidden="true" />
              </li>
              <li>
                <span className="m-badge-2">Thu</span>
                <p className="m-text">Dinner at Gran's, 19 km</p>
                <span className="ro__dot" aria-hidden="true" />
              </li>
              <li>
                <span className="m-badge-2">Fri</span>
                <p className="m-text">Friends round the corner, 8 km</p>
                <span className="ro__dot" aria-hidden="true" />
              </li>
            </ol>
          </div>
          <div className="ro__map" role="img" aria-label="A street map of the week's route: home, the studio, the market, the pool, Gran's, friends and back home">
            <svg viewBox="0 0 800 660" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              {" "}
              <path className="ro__river" d="M-20 290 C 150 250 260 370 420 330 S 690 240 820 290 L 820 360 C 690 310 560 410 420 400 S 150 320 -20 360 Z" />
              {" "}
              <path className="ro__lanes" d="M0 230 H800 M0 410 H800 M270 0 V660 M520 0 V660 M30 0 L 770 660 M760 0 L 520 220" />
              {" "}
              <path className="ro__streets" d="M0 120 H800 M0 470 H800 M0 590 H800 M150 0 V660 M400 0 V660 M640 0 V660" />
              {" "}
              <path className="ro__route" d="M150 590 V120 H640 V590 H400 V470 H150 V590" />
              {" "}
              <circle className="ro__stop" cx="400" cy="120" r="11" />
              {" "}
              <circle className="ro__stop" cx="640" cy="120" r="11" />
              {" "}
              <circle className="ro__stop" cx="640" cy="470" r="11" />
              {" "}
              <circle className="ro__stop" cx="400" cy="590" r="11" />
              {" "}
              <circle className="ro__stop" cx="270" cy="470" r="11" />
              {" "}
              <circle className="ro__home" cx="150" cy="590" r="14" />
              {" "}
            </svg>
            {" "}
            <span className="ro__label m-text-3" style={{ left: "50%", top: "18.2%" }}>Studio</span>
            {" "}
            <span className="ro__label m-text-3" style={{ left: "80%", top: "18.2%" }}>Market</span>
            {" "}
            <span className="ro__label m-text-3" style={{ left: "80%", top: "71.2%" }}>Pool</span>
            {" "}
            <span className="ro__label m-text-3" style={{ left: "50%", top: "89.4%" }}>Gran's</span>
            {" "}
            <span className="ro__label m-text-3" style={{ left: "33.75%", top: "71.2%" }}>Friends</span>
            {" "}
            <span className="ro__label m-text-3" style={{ left: "18.75%", top: "89.4%" }}>Home</span>
            {" "}
            <span className="ro__rider" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
