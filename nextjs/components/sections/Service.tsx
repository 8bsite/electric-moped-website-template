/** service: four service steps on one horizontal track: two text cards with chips and two photo cards (demo: kerbside servicing) (animation: scene:service) */
export default function Service() {
  return (
    <section id="service" className="se" data-8b-section="service" aria-labelledby="se-title">
      <div className="l-wrap se__head">
        <h2 id="se-title" className="m-text-2" data-8b-motion="rise" data-8b-split="lines">Service comes to your kerb.</h2>
        <p className="m-text-4">No garage, no lift, no waiting room. A technician rides over and fixes it where it is parked.</p>
      </div>
      <div className="se__stage">
        <div className="se__sticky">
          <ol className="se__track" data-8b-items=":scope > li" data-8b-fixed="4">
            <li className="se__step">
              <span className="se__num m-tab">1</span>
              {" "}
              <ul className="se__slots" aria-label="Example slots">
                <li className="m-badge-2">Tue 08:00</li>
                <li className="m-badge-2 se__pick">Tue 18:30</li>
                <li className="m-badge-2">Wed 07:30</li>
                <li className="m-badge-2">Wed 19:00</li>
              </ul>
              <div className="se__text">
                <h3 className="m-text-5">Tap Service in the app</h3>
                <p className="m-text">Pick a morning or an evening slot. We read your moped's report before we set off, so we bring the right parts.</p>
              </div>
            </li>
            <li className="se__step se__step--photo">
              <figure>
                <img src="https://images.unsplash.com/photo-1597755269789-89407cf1a199?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8cmlkaW5nJTIwc2Nvb3RlciUyMHN0cmVldHxlbnwxfDB8fHwxNzkxMjMyMjQ4fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=850&q=60" width="1600" height="1067" alt="A rider in a helmet crossing the city on a dark moped, the street blurred with speed" loading="lazy" />
              </figure>
              {" "}
              <span className="se__num m-tab">2</span>
              {" "}
              <div className="se__text">
                <h3 className="m-text-5">A technician rides over</h3>
                <p className="m-text">On an Arco, of course, with brake pads, tubes and bulbs in the top box.</p>
              </div>
            </li>
            <li className="se__step">
              <span className="se__num m-tab">3</span>
              {" "}
              <ul className="se__checks" aria-label="What we check">
                <li className="m-badge-2">Brakes</li>
                <li className="m-badge-2">Tyres</li>
                <li className="m-badge-2">Lights</li>
                <li className="m-badge-2">Software</li>
              </ul>
              <div className="se__text">
                <h3 className="m-text-5">Forty minutes at your kerb</h3>
                <p className="m-text">Brakes, tyres, lights and a software check. Nothing drips, so it all happens on the pavement.</p>
              </div>
            </li>
            <li className="se__step se__step--photo">
              <figure>
                <img src="https://images.unsplash.com/photo-1787058129675-33787135c1ff?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8c2Nvb3RlciUyMHdoaXRlJTIwd2FsbCUyMG1pbmltYWx8ZW58MXwwfHx8MTc5MTIzMjA3Nnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=850&q=60" width="1600" height="1067" alt="A white moped parked by a sunlit white wall next to a planter" loading="lazy" />
              </figure>
              {" "}
              <span className="se__num m-tab">4</span>
              {" "}
              <div className="se__text">
                <h3 className="m-text-5">Ride on</h3>
                <p className="m-text">The report lands in your inbox. Monthly riders pay nothing extra.</p>
              </div>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
