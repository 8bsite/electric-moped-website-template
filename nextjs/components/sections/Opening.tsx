import type { CSSProperties } from 'react';
import PausedSection from '@/components/ui/PausedSection';

/** opening: first screen: a two-line headline, a test ride button with a price line, three fact pills, and a red moped photo behind them (animation: scene:opening) */
export default function Opening() {
  return (
    <PausedSection id="opening" className="op" data-8b-section="opening" aria-labelledby="op-title">
      <div className="op__stage">
        <div className="op__frame">
          <div className="op__photo">
            <div className="op__drift">
              <div className="op__photo-in">
                <img fetchPriority="high" src="https://images.unsplash.com/photo-1697646382333-0d14cf52b20e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8c2Nvb3RlciUyMGlzb2xhdGVkJTIwd2hpdGUlMjBiYWNrZ3JvdW5kfGVufDF8MHx8fDE3OTEyMzIzMzd8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1100&q=60" width="1600" height="1081" alt="A red Arco Uno moped with a top box, parked against a pale grey wall" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="op__s2">
        <h1 id="op-title" className="op__statement" aria-label="Hear the city, not the engine.">
          <span className="op__line m-text-6" style={{ '--len': "14" } as CSSProperties}>Hear the city,</span>
          <span className="op__line m-text-6" style={{ '--len': "15" } as CSSProperties}>not the engine.</span>
        </h1>
        <div className="op__meta">
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Book a test ride</span>
            <span className="m-btn__icon" aria-hidden="true">
              <svg viewBox="0 0 20 20">
                <path d="M4 10h11M11 5l5 5-5 5" />
              </svg>
            </span>
          </a>
          {" "}
          <p className="m-text">From £2,490, or £69 a month with servicing included.</p>
        </div>
        <ul className="op__facts" data-8b-items=":scope > li">
          <li className="op__fact m-surface">
            <span className="m-badge" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M13 2 5 13h6l-1 9 8-11h-6z" />
              </svg>
            </span>
            <p className="m-text">Rides at 45 km/h, and a car licence is all you need.</p>
          </li>
          <li className="op__fact m-surface">
            <span className="m-badge" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M4 18c3-8 13-8 16 0M12 18l4-6" />
              </svg>
            </span>
            <p className="m-text">Goes about 80 km on a charge: a week of errands.</p>
          </li>
          <li className="op__fact m-surface">
            <span className="m-badge" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4" />
              </svg>
            </span>
            <p className="m-text">Fills up from a kitchen socket in three and a half hours.</p>
          </li>
        </ul>
      </div>
    </PausedSection>
  );
}
