import ContactForm from '@/components/ui/ContactForm';

/** contact: test ride form over a photo, with three pills for the shop address, phone and email */
export default function Contact() {
  return (
    <section id="contact" className="ct" data-8b-section="contact" aria-labelledby="ct-title">
      <div className="l-wrap">
        <div className="ct__panel">
          <figure data-8b-motion="notch" data-8b-enter="82%">
            <img src="https://images.unsplash.com/photo-1581598681059-18f5871e1d48?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8cmV0cm8lMjBzY29vdGVyJTIwZ3JleXxlbnwxfDB8fHwxNzkxMjMyMDc3fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1170&q=60" width="1600" height="1067" alt="A rider putting on his helmet beside a grey moped parked against a concrete wall" loading="lazy" />
          </figure>
          <ContactForm />
          <ul className="ct__pills" data-8b-motion="dock" data-8b-items=".m-surface">
            <li className="m-surface">
              <span className="m-text-3">Shop and test rides</span>
              <address>1 Example Street, Bristol BS0 0AA</address>
            </li>
            <li className="m-surface">
              <span className="m-text-3">Call</span>
              <a data-8b-placeholder="phone" className="m-link" href="tel:+441170000000">0117 000 0000</a>
            </li>
            <li className="m-surface">
              <span className="m-text-3">Write</span>
              <a data-8b-placeholder="email" className="m-link" href="mailto:ride@arco.example">ride@arco.example</a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
