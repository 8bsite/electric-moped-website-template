import type { CSSProperties } from 'react';

/** reviews: six review cards with stars, a quote and a rider, dealt out from a pile in the middle of the grid (animation: scene:reviews) */
export default function Reviews() {
  return (
    <section id="reviews" className="rv" data-8b-section="reviews" aria-labelledby="rv-title">
      <div className="l-wrap">
        <div className="rv__head">
          <h2 id="rv-title" className="m-text-2" data-8b-motion="rise" data-8b-split="lines">Riders rate it 4.8 out of 5.</h2>
          <p className="m-text-4">From more than twelve thousand reviews left in the app after a month of riding.</p>
        </div>
        <ul className="rv__grid" data-8b-items=":scope > li">
          <li className="rv__card m-surface" style={{ '--reviews-li-rv-card-rotate-from': "-7deg" } as CSSProperties}>
            <span className="rv__stars" aria-label="Five stars">★★★★★</span>
            {" "}
            <blockquote>
              <p>I sold the car. The Uno does the school run, the shopping and the gym, and I charge it next to the toaster.</p>
            </blockquote>
            <div className="rv__who">
              <img src="https://images.unsplash.com/photo-1625241152315-4a698f74ceb7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8c21pbGluZyUyMG1hbiUyMHBvcnRyYWl0JTIwZmFjZXxlbnwxfDJ8fHwxNzkxMjcyMTkyfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=90&q=60" width="1600" height="1600" alt="Portrait of Yusuf" loading="lazy" />
              <p className="m-text">Yusuf<span className="m-text-3">Easton, rides an Uno</span></p>
            </div>
          </li>
          <li className="rv__card m-surface" style={{ '--reviews-li-rv-card-rotate-from': "5deg" } as CSSProperties}>
            <span className="rv__stars" aria-label="Five stars">★★★★★</span>
            {" "}
            <blockquote>
              <p>The technician came to my office car park on a Tuesday lunchtime. I didn't even miss a meeting.</p>
            </blockquote>
            <div className="rv__who">
              <img src="https://images.unsplash.com/photo-1785568485066-cc127f7e8aeb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8cG9ydHJhaXQlMjBzbWlsaW5nJTIwZmFjZXxlbnwxfDJ8fHwxNzkxMjMyMjQ3fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=80&q=60" width="1600" height="1600" alt="Portrait of Dev" loading="lazy" />
              <p className="m-text">Dev<span className="m-text-3">Clifton, rides a Nero</span></p>
            </div>
          </li>
          <li className="rv__card m-surface" style={{ '--reviews-li-rv-card-rotate-from': "-3deg" } as CSSProperties}>
            <span className="rv__stars" aria-label="Five stars">★★★★★</span>
            {" "}
            <blockquote>
              <p>Quiet enough that I hear the birds on the Downs. Quick enough that the vans don't bully me on Whiteladies Road.</p>
            </blockquote>
            <div className="rv__who">
              <span aria-hidden="true">HM</span>
              <p className="m-text">Hannah<span className="m-text-3">Redland, rides an Argento</span></p>
            </div>
          </li>
          <li className="rv__card m-surface" style={{ '--reviews-li-rv-card-rotate-from': "8deg" } as CSSProperties}>
            <span className="rv__stars" aria-label="Four stars">★★★★</span>
            {" "}
            <blockquote>
              <p>Range drops in January, as they warn you. A spare battery fixed that for my longer commute.</p>
            </blockquote>
            <div className="rv__who">
              <img src="https://images.unsplash.com/photo-1484684096794-03e03b5e713e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8cG9ydHJhaXQlMjBzbWlsaW5nJTIwZmFjZXxlbnwxfDJ8fHwxNzkxMjMyMjQ3fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=90&q=60" width="1600" height="1601" alt="Portrait of Arthur" loading="lazy" />
              <p className="m-text">Arthur<span className="m-text-3">Keynsham, rides an Uno</span></p>
            </div>
          </li>
          <li className="rv__card m-surface" style={{ '--reviews-li-rv-card-rotate-from': "-5deg" } as CSSProperties}>
            <span className="rv__stars" aria-label="Five stars">★★★★★</span>
            {" "}
            <blockquote>
              <p>Monthly was the right call for a student. Insurance, tyres and a swap to the Nero after my first year.</p>
            </blockquote>
            <div className="rv__who">
              <img src="https://images.unsplash.com/photo-1713173922799-42c38fc7359c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8cG9ydHJhaXQlMjBzbWlsaW5nJTIwZmFjZXxlbnwxfDJ8fHwxNzkxMjMyMjQ3fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=80&q=60" width="1600" height="1600" alt="Portrait of Rafi" loading="lazy" />
              <p className="m-text">Rafi<span className="m-text-3">Cotham, rides monthly</span></p>
            </div>
          </li>
          <li className="rv__card m-surface" style={{ '--reviews-li-rv-card-rotate-from': "3deg" } as CSSProperties}>
            <span className="rv__stars" aria-label="Five stars">★★★★★</span>
            {" "}
            <blockquote>
              <p>People stop me at traffic lights to ask what it is. It's the first thing I've owned that gets compliments.</p>
            </blockquote>
            <div className="rv__who">
              <span aria-hidden="true">LC</span>
              <p className="m-text">Lucy<span className="m-text-3">Southville, rides an Argento</span></p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
