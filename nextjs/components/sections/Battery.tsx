/** battery: dark section: a removable battery lifts out and fills ten segments while three evening times tick off (animation: scene:battery) */
export default function Battery() {
  return (
    <section id="battery" className="ba" data-8b-section="battery" aria-labelledby="ba-title">
      <div className="l-wrap ba__grid">
        <div className="ba__text">
          <h2 id="ba-title" className="m-text-2">Lift it out. <span className="ba__last">Charge it anywhere.</span></h2>
          <p className="m-text-4">The battery weighs nine kilos and has a handle. Carry it up to the flat, plug it into any socket, and it is full before the evening is over.</p>
        </div>
        <div className="ba__rig">
          <div className="ba__dock">
            <div className="ba__cell" role="img" aria-label="The Arco battery, ten charge segments, shown filling up">
              <span className="ba__handle" />
              {" "}
              <ol className="ba__segs" data-8b-items=":scope > li" data-8b-fixed="10">
                <li />
                <li />
                <li />
                <li />
                <li />
                <li />
                <li />
                <li />
                <li />
                <li />
              </ol>
            </div>
            <p className="ba__slot m-text-3">Under the seat, two clips</p>
          </div>
          <ol className="ba__times" data-8b-items=":scope > li" data-8b-fixed="3">
            <li>
              <span className="ba__tick" aria-hidden="true" />
              <time dateTime="19:00">19:00</time>
              <p className="m-text">Plugged in by the kettle</p>
            </li>
            <li>
              <span className="ba__tick" aria-hidden="true" />
              <time dateTime="20:45">20:45</time>
              <p className="m-text">Half full after dinner</p>
            </li>
            <li>
              <span className="ba__tick" aria-hidden="true" />
              <time dateTime="22:30">22:30</time>
              <p className="m-text">Full before bed</p>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
