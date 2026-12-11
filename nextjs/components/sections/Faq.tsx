/** faq: heading and a photo with a phone caption beside five questions as native details elements (demo: licence, winter range, flats, rain, theft) */
export default function Faq() {
  return (
    <section id="faq" className="fq" data-8b-section="faq" aria-labelledby="fq-title">
      <div className="l-wrap fq__grid">
        <div className="fq__aside">
          <h2 id="fq-title" className="m-text-2" data-8b-motion="rise" data-8b-split="lines">Before you ride.</h2>
          <figure className="fq__call" data-8b-motion="notch" data-8b-enter="82%">
            <img src="https://images.unsplash.com/photo-1773577516632-9a9720379750?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8c2Nvb3RlciUyMHdoaXRlJTIwd2FsbCUyMG1pbmltYWx8ZW58MXwwfHx8MTc5MTIzMjA3Nnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=730&q=60" width="1600" height="1067" alt="A white moped parked on a kerb in front of a grey brick wall" loading="lazy" />
            {" "}
            <figcaption className="m-tab-2">
              <span className="m-text">Still unsure? Talk to a rider in our Bristol shop.</span>
              <a data-8b-placeholder="phone" className="m-link m-text-5" href="tel:+441170000000">0117 000 0000</a>
            </figcaption>
          </figure>
        </div>
        <div className="fq__list" data-8b-items=":scope > details">
          <details open>
            <summary>Which licence do I need?<span className="m-icon-2" aria-hidden="true"><svg viewBox="0 0 20 20"><path d="M10 4v12M4 10h12" /></svg></span></summary>
            <p className="m-text">A full car licence lets you ride any Arco. Without one, you need a CBT certificate from the age of sixteen; we can book the course for you.</p>
          </details>
          <details>
            <summary>How far does it really go in winter?<span className="m-icon-2" aria-hidden="true"><svg viewBox="0 0 20 20"><path d="M10 4v12M4 10h12" /></svg></span></summary>
            <p className="m-text">Cold batteries give up about a fifth of their range, so plan on sixty kilometres on a frosty week. Charging indoors keeps the cells warm and helps.</p>
          </details>
          <details>
            <summary>Can I charge it in a flat?<span className="m-icon-2" aria-hidden="true"><svg viewBox="0 0 20 20"><path d="M10 4v12M4 10h12" /></svg></span></summary>
            <p className="m-text">Yes. The battery lifts out and plugs into any ordinary socket with the charger from the box. A spare battery doubles your range if you have nowhere to park near a socket.</p>
          </details>
          <details>
            <summary>Is it all right in the rain?<span className="m-icon-2" aria-hidden="true"><svg viewBox="0 0 20 20"><path d="M10 4v12M4 10h12" /></svg></span></summary>
            <p className="m-text">The motor and battery are sealed, so a Bristol downpour is no trouble. Riding through deep standing water is the one thing we ask you to avoid.</p>
          </details>
          <details>
            <summary>What if it is stolen?<span className="m-icon-2" aria-hidden="true"><svg viewBox="0 0 20 20"><path d="M10 4v12M4 10h12" /></svg></span></summary>
            <p className="m-text">Every Arco has a tracker and an alarm in the app, and it will not start without your phone or key card nearby. Monthly riders get a replacement within a day.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
