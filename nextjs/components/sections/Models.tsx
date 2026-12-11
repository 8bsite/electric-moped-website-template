/** models: three models on a pinned switcher: each photo grows from a stack of thumbnails at the right edge, with name, badge, text, four specs and a price tab (demo: Uno, Nero, Argento) (animation: scene:models) */
export default function Models() {
  return (
    <section id="models" className="mo" data-8b-section="models" aria-labelledby="mo-title">
      <div className="l-wrap mo__head">
        <h2 id="mo-title" className="m-text-2" data-8b-motion="rise" data-8b-split="lines">Three Arcos.<br />One charger.</h2>
        <p className="m-text-4 mo__lead">Every model shares the battery, the hub motor and the app. Pick the one that suits your street.</p>
      </div>
      <div className="mo__stage">
        <div className="mo__sticky l-wrap">
          <ol className="mo__stack" aria-label="Jump to a model" data-8b-items=":scope > li" data-8b-fixed="3">
            <li>
              <a className="mo__thumb m-surface" href="#mo-uno">
                <img src="https://images.unsplash.com/photo-1697646382333-0d14cf52b20e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8c2Nvb3RlciUyMGlzb2xhdGVkJTIwd2hpdGUlMjBiYWNrZ3JvdW5kfGVufDF8MHx8fDE3OTEyMzIzMzd8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1100&q=60" width="1600" height="1200" alt="" />
                <span>
                  <strong>Uno</strong>
                  <span className="m-text-3">City model</span>
                </span>
              </a>
            </li>
            <li>
              <a className="mo__thumb m-surface" href="#mo-nero">
                <img src="https://images.unsplash.com/photo-1598475208509-e8bc55613d93?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8ZWxlY3RyaWMlMjBzY29vdGVyJTIwbW9wZWQlMjBwYXJrZWR8ZW58MXwwfHx8MTc5MTIzMjMzOXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=220&q=60" width="1600" height="1067" alt="" loading="lazy" />
                <span>
                  <strong>Nero</strong>
                  <span className="m-text-3">Night edition</span>
                </span>
              </a>
            </li>
            <li>
              <a className="mo__thumb m-surface" href="#mo-argento">
                <img src="https://images.unsplash.com/photo-1550789458-5c1504fbbf55?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8c2Nvb3RlciUyMGlzb2xhdGVkJTIwd2hpdGUlMjBiYWNrZ3JvdW5kfGVufDF8MHx8fDE3OTEyMzIzMzd8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=220&q=60" width="1600" height="1067" alt="" loading="lazy" />
                <span>
                  <strong>Argento</strong>
                  <span className="m-text-3">Classic line</span>
                </span>
              </a>
            </li>
          </ol>
          <div className="mo__list" data-8b-items=":scope > .mo__item" data-8b-fixed="3">
            <article id="mo-uno" className="mo__item">
              <div className="mo__info">
                <h3 className="m-text-5 mo__name">Uno</h3>
                <p className="m-badge-2">City model</p>
                <p className="m-text mo__desc">The everyday one. Round, red and quick off the lights, with a top box and a pillion seat as standard.</p>
                <dl className="mo__specs">
                  <div>
                    <dt className="m-text-3">Top speed</dt>
                    <dd>45 km/h</dd>
                  </div>
                  <div>
                    <dt className="m-text-3">Range</dt>
                    <dd>80 km</dd>
                  </div>
                  <div>
                    <dt className="m-text-3">Weight</dt>
                    <dd>78 kg</dd>
                  </div>
                  <div>
                    <dt className="m-text-3">Seats</dt>
                    <dd>Two</dd>
                  </div>
                </dl>
                {" "}
                <a className="m-btn" href="#contact">
                  <span className="m-btn__label">Ride an Uno</span>
                  <span className="m-btn__icon" aria-hidden="true">
                    <svg viewBox="0 0 20 20">
                      <path d="M4 10h11M11 5l5 5-5 5" />
                    </svg>
                  </span>
                </a>
              </div>
              <figure className="mo__photo">
                <img src="https://images.unsplash.com/photo-1697646382333-0d14cf52b20e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8c2Nvb3RlciUyMGlzb2xhdGVkJTIwd2hpdGUlMjBiYWNrZ3JvdW5kfGVufDF8MHx8fDE3OTEyMzIzMzd8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1100&q=60" width="1600" height="1200" alt="The red Arco Uno with its top box, side view" />
                {" "}
                <figcaption className="mo__price m-tab-2">
                  <span className="m-text-5">£2,490</span>
                  <span className="m-text-3">or £69 a month</span>
                </figcaption>
              </figure>
            </article>
            <article id="mo-nero" className="mo__item">
              <div className="mo__info">
                <h3 className="m-text-5 mo__name">Nero</h3>
                <p className="m-badge-2">Night edition</p>
                <p className="m-text mo__desc">Black with cream panels, a brighter lamp and a USB-C port in the glovebox, for riders who come home late.</p>
                <dl className="mo__specs">
                  <div>
                    <dt className="m-text-3">Top speed</dt>
                    <dd>45 km/h</dd>
                  </div>
                  <div>
                    <dt className="m-text-3">Range</dt>
                    <dd>90 km</dd>
                  </div>
                  <div>
                    <dt className="m-text-3">Weight</dt>
                    <dd>82 kg</dd>
                  </div>
                  <div>
                    <dt className="m-text-3">Seats</dt>
                    <dd>Two</dd>
                  </div>
                </dl>
                {" "}
                <a className="m-btn" href="#contact">
                  <span className="m-btn__label">Ride a Nero</span>
                  <span className="m-btn__icon" aria-hidden="true">
                    <svg viewBox="0 0 20 20">
                      <path d="M4 10h11M11 5l5 5-5 5" />
                    </svg>
                  </span>
                </a>
              </div>
              <figure className="mo__photo">
                <img src="https://images.unsplash.com/photo-1598475208509-e8bc55613d93?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8ZWxlY3RyaWMlMjBzY29vdGVyJTIwbW9wZWQlMjBwYXJrZWR8ZW58MXwwfHx8MTc5MTIzMjMzOXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=220&q=60" width="1600" height="1067" alt="The black and cream Arco Nero parked by a white clapboard wall" loading="lazy" />
                {" "}
                <figcaption className="mo__price m-tab-2">
                  <span className="m-text-5">£2,890</span>
                  <span className="m-text-3">or £79 a month</span>
                </figcaption>
              </figure>
            </article>
            <article id="mo-argento" className="mo__item">
              <div className="mo__info">
                <h3 className="m-text-5 mo__name">Argento</h3>
                <p className="m-badge-2">Classic line</p>
                <p className="m-text mo__desc">Brushed silver, a long flat seat and the softest suspension we make. The one people stop to ask about.</p>
                <dl className="mo__specs">
                  <div>
                    <dt className="m-text-3">Top speed</dt>
                    <dd>45 km/h</dd>
                  </div>
                  <div>
                    <dt className="m-text-3">Range</dt>
                    <dd>70 km</dd>
                  </div>
                  <div>
                    <dt className="m-text-3">Weight</dt>
                    <dd>74 kg</dd>
                  </div>
                  <div>
                    <dt className="m-text-3">Seats</dt>
                    <dd>Two</dd>
                  </div>
                </dl>
                {" "}
                <a className="m-btn" href="#contact">
                  <span className="m-btn__label">Ride an Argento</span>
                  <span className="m-btn__icon" aria-hidden="true">
                    <svg viewBox="0 0 20 20">
                      <path d="M4 10h11M11 5l5 5-5 5" />
                    </svg>
                  </span>
                </a>
              </div>
              <figure className="mo__photo">
                <img src="https://images.unsplash.com/photo-1550789458-5c1504fbbf55?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8c2Nvb3RlciUyMGlzb2xhdGVkJTIwd2hpdGUlMjBiYWNrZ3JvdW5kfGVufDF8MHx8fDE3OTEyMzIzMzd8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=220&q=60" width="1600" height="1067" alt="The silver Arco Argento on its stand in front of a white door" loading="lazy" />
                {" "}
                <figcaption className="mo__price m-tab-2">
                  <span className="m-text-5">£2,690</span>
                  <span className="m-text-3">or £74 a month</span>
                </figcaption>
              </figure>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
