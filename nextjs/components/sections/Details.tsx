/** details: three close-ups on a pinned stage that trade width: the focused strip opens wide, the others close to slivers (demo: lamp, wheel, grips) (animation: scene:details) */
export default function Details() {
  return (
    <section id="details" className="de" data-8b-section="details" aria-labelledby="de-title">
      <div className="l-wrap de__head">
        <h2 id="de-title" className="m-text-2" data-8b-motion="rise" data-8b-split="lines">Three things you touch every day.</h2>
        <p className="m-text-4">We spent the longest on the parts your eyes and hands meet on every ride.</p>
      </div>
      <div className="de__stage">
        <div className="de__sticky l-wrap">
          <ul className="de__strips" data-8b-items=":scope > li" data-8b-fixed="3">
            <li className="de__strip">
              <figure>
                <img src="https://images.unsplash.com/photo-1639585981169-b80f5e6b4b1e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8c2Nvb3RlciUyMGhlYWRsaWdodCUyMGNsb3NlJTIwdXB8ZW58MXwxfHx8MTc5MTIzMjI0NXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=1170&q=60" width="1600" height="2400" alt="Close-up of a white moped's headlamp and mirror on a city street" loading="lazy" />
              </figure>
              <div className="de__cap m-surface">
                <h3 className="m-text-5">The lamp</h3>
                <p className="m-text">A round LED lamp that sees sixty metres ahead and dips itself for oncoming traffic.</p>
              </div>
            </li>
            <li className="de__strip">
              <figure>
                <img src="https://images.unsplash.com/photo-1770316937406-79eb36f9554c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8c2Nvb3RlciUyMHdoZWVsJTIwY2xvc2UlMjB1cHxlbnwxfDB8fHwxNzkxMjMyMjQ1fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1530&q=60" width="1600" height="1067" alt="Close-up of a red wheel hub with a white-wall tyre under a red mudguard" loading="lazy" />
              </figure>
              <div className="de__cap m-surface">
                <h3 className="m-text-5">The wheel</h3>
                <p className="m-text">Twelve-inch wheels with the motor inside the hub: no chain, no belt, nothing to oil.</p>
              </div>
            </li>
            <li className="de__strip">
              <figure>
                <img src="https://images.unsplash.com/photo-1545982217-1227c1eb95ca?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8c2Nvb3RlciUyMGlzb2xhdGVkJTIwd2hpdGUlMjBiYWNrZ3JvdW5kfGVufDF8MHx8fDE3OTEyMzIzMzd8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1530&q=60" width="1600" height="1067" alt="Black foam grips on a silver handlebar against a pale background" loading="lazy" />
              </figure>
              <div className="de__cap m-surface">
                <h3 className="m-text-5">The grips</h3>
                <p className="m-text">Heated grips with every control under your thumbs, so winter gloves stay on.</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
