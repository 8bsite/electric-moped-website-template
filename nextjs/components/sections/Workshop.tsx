/** workshop: split section: heading, paragraph and two columns beside a workshop photo with a notch caption */
export default function Workshop() {
  return (
    <section id="workshop" className="ws" data-8b-section="workshop" aria-labelledby="ws-title">
      <div className="l-wrap ws__grid">
        <div className="ws__text">
          <h2 id="ws-title" className="m-text-2" data-8b-motion="rise" data-8b-split="lines">Built in Bristol from fewer parts.</h2>
          <p className="m-text-4">A petrol moped has around two thousand parts. An Arco has two hundred and forty. No oil, no chain, no spark plugs: the motor sits sealed inside the rear wheel.</p>
          <div className="ws__cols" data-8b-motion="dock" data-8b-items=".m-text">
            <p className="m-text">Frames are welded and painted at our Harbourside works, then every moped rides a test loop of the docks before it leaves.</p>
            <p className="m-text">Fewer parts means fewer things to wear out. A yearly service is mostly tyres, brakes, a software check and a cup of tea.</p>
          </div>
        </div>
        <figure className="ws__photo" data-8b-motion="notch" data-8b-enter="82%">
          <img src="https://images.unsplash.com/photo-1578474005126-89909099fed6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8bW90b3JjeWNsZSUyMHdvcmtzaG9wJTIwbWVjaGFuaWN8ZW58MXwwfHx8MTc5MTIzMjI0Nnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=60" width="1600" height="1351" alt="A technician in the workshop wiping a helmet beside a motorbike, tools on the wall behind" loading="lazy" />
          {" "}
          <figcaption className="ws__cap m-tab-3 m-text-3">Final checks at the Harbourside works</figcaption>
        </figure>
      </div>
    </section>
  );
}
