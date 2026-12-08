import { Link } from 'react-router';
import { ContactSection } from '../components/ContactSection';
import { ServiceCard } from '../components/ServiceCard';
import { business, coverageAreas, serviceImages, services } from '../content/site';
import { Icon, type IconName } from '../icons';

const credentialIcons: IconName[] = ['shield', 'snowflake', 'certificate'];

export function HomePage({ season }: { season: 'winter' | 'summer' }) {
  return (
    <main id="top">
      <section className="hero section-wrap">
        <div className="hero-copy" data-reveal>
          <div className="eyebrow"><span className="eyebrow-line" /> LONDON-WIDE ENGINEERING</div>
          <h1>Plumbing, heating<br />&amp; <span>air conditioning.</span><br />Across London.</h1>
          <p className="hero-intro">Gas Safe registered heating, plumbing and air conditioning engineers based in Wimbledon. We fix, service and install boilers, hot water and air conditioning for homes, landlords and businesses across London and the surrounding area.</p>
          <div className="hero-buttons">
            <Link className="button button-primary" to="/contact">Get a free quote <Icon name="arrow" size={17} /></Link>
            <a className="text-link" href={business.phoneHref}>Call now <span className="link-arrow"><Icon name="phone" size={15} /></span></a>
          </div>
          <div className="hero-footnotes">
            {business.credentials.map((credential, index) => (
              <span key={credential}><Icon name={credentialIcons[index]} size={17} /> {credential}</span>
            ))}
          </div>
        </div>
        <div className="hero-visual" data-reveal>
          <div className="hero-photo-wrap">
            <img className="hero-photo" src="/images/heating.webp" alt="A modern, neatly installed heating system with contemporary boiler and pipework" />
            <div className="photo-overlay" />
            <div className="image-top-label"><span className="status-dot" /> COMFORT, UNDER CONTROL</div>
            <div className="image-caption">
              <span className="caption-mark"><Icon name={season === 'winter' ? 'snowflake' : 'sun'} size={21} /></span>
              <div><strong>{season === 'winter' ? 'Ready for the colder days' : 'A cooler kind of comfort'}</strong><span>{season === 'winter' ? 'Heating · Gas · Hot water' : 'Air conditioning · Climate control'}</span></div>
            </div>
            <div className="image-index"><span>Heating</span></div>
          </div>
          <div className="hero-side-note"><span className="side-note-line" /> <span>{business.taglineWarm}<br />{business.taglineCool}</span></div>
          <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
        </div>
        <div className="hero-scroll-cue"><span /> SCROLL TO EXPLORE</div>
      </section>

      <div className="marquee-band" aria-label="QZ Engineers services: heating, gas safety, plumbing and air conditioning">
        <div className="marquee-track"><span>HEATING</span><Icon name="spark" size={17} /><span>GAS SAFETY</span><Icon name="snowflake" size={17} /><span>PLUMBING</span><Icon name="spark" size={17} /><span>AIR CONDITIONING</span><Icon name="snowflake" size={17} /><span>COMMERCIAL GAS</span><Icon name="spark" size={17} /><span>HEATING</span><Icon name="snowflake" size={17} /><span>GAS SAFETY</span><Icon name="spark" size={17} /><span>PLUMBING</span><Icon name="snowflake" size={17} /><span>AIR CONDITIONING</span></div>
      </div>

      <section className="services-section section-wrap" id="services">
        <div className="section-heading services-heading" data-reveal>
          <div><div className="eyebrow"><span className="eyebrow-line" /> WHAT WE DO</div><h2>Everything that keeps<br /><span>a space comfortable.</span></h2></div>
          <p>From a boiler service to underfloor heating and bespoke air conditioning — one practical team for heat, water and air.</p>
        </div>
        <div className="service-grid">
          {services.map((service, index) => <ServiceCard key={service.slug} service={service} index={index} />)}
        </div>
        <div className="service-endnote" data-reveal><span className="endnote-line" /><p>Not sure where to start? <Link to="/contact">Get a free quote <Icon name="arrow" size={14} /></Link></p></div>
      </section>

      <section className="feature-section section-wrap" id="approach">
        <div className="feature-visual" data-reveal>
          <img {...serviceImages.cooling} loading="lazy" />
          <div className="feature-photo-badge"><span><Icon name="leaf" size={17} /></span> GOOD AIR. GOOD FEELING.</div>
          <div className="feature-number"><span>Air conditioning</span></div>
        </div>
        <div className="feature-copy" data-reveal>
          <div className="eyebrow"><span className="eyebrow-line" /> ABOUT QZ ENGINEERS</div>
          <h2>Engineering comfort.<br /><span>Delivering confidence.</span></h2>
          <p className="feature-lead">Based in Wimbledon since 2022, QZ Engineers looks after homes, landlords and businesses across London. Every job is carried out by qualified, Gas Safe registered engineers. We explain your options clearly before any work starts, and we leave the site clean and tidy.</p>
          <div className="feature-points">
            <div><span className="point-icon"><Icon name="check" size={16} /></span><p><strong>Clear next steps</strong><span>Understand the options before work begins.</span></p></div>
            <div><span className="point-icon"><Icon name="check" size={16} /></span><p><strong>Certified expertise</strong><span>Gas Safe registered and REFCOM certified F-Gas installation expertise.</span></p></div>
            <div><span className="point-icon"><Icon name="check" size={16} /></span><p><strong>Domestic to commercial</strong><span>Solutions for homes, offices, retail spaces and commercial premises.</span></p></div>
          </div>
          <Link className="text-link feature-link" to="/contact">Get a free quote <span className="link-arrow"><Icon name="arrow" size={15} /></span></Link>
        </div>
      </section>

      {/* Faisal: add a reviews section here, between About and Process. Use 3–5 real Google reviews (name, area and text), a link to all Google reviews, and the Google Business Profile star rating. */}
      <section className="approach-band">
        <div className="approach-inner section-wrap">
          <div className="approach-title" data-reveal><div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> THE QZ ENGINEERS WAY</div><h2>Simple, from<br /><span>first enquiry to finish.</span></h2><p>Clear prices. Tidy work. No surprises.</p></div>
          <div className="approach-steps">
            <article data-reveal><span className="step-number">01 <i /></span><div><h3>Tell us what you need</h3><p>A repair, a service, an installation or a safety check — start with what you need.</p></div></article>
            <article data-reveal><span className="step-number">02 <i /></span><div><h3>Get a clear plan</h3><p>We’ll talk through the next steps and what makes sense for your space.</p></div></article>
            <article data-reveal><span className="step-number">03 <i /></span><div><h3>Job done properly</h3><p>We complete the work, test everything and hand over the certificates and warranty paperwork.</p></div></article>
          </div>
        </div>
        <div className="approach-decoration"><span>QZ</span></div>
      </section>

      <section className="safety-section section-wrap" data-reveal>
        <div className="safety-emblem"><Icon name="shield" size={32} /></div>
        <div className="safety-copy"><span className="eyebrow">QUALIFIED FOR YOUR COMFORT</span><h2>Gas Safe Registered.<br /><span>REFCOM Certified.</span></h2></div>
        {/* Faisal: add official Gas Safe Register, REFCOM and Vaillant Advance logos here. Link the Gas Safe logo to the Gas Safe Register check page. */}
        <p>Our engineers are Gas Safe registered (no. {business.gasSafeNumber}) for domestic and commercial gas work, and REFCOM certified to install and service air conditioning. We are also a Vaillant Advance accredited installer, so eligible new boilers come with an extended manufacturer warranty.</p>
        <Link className="safety-link" to="/services/gas-safety-checks">Read about gas safety <span><Icon name="arrow" size={16} /></span></Link>
      </section>

      <section className="coverage-section section-wrap" id="coverage">
        <div className="section-heading" data-reveal>
          <div><div className="eyebrow"><span className="eyebrow-line" /> AREAS WE COVER</div><h2>South London roots.<br /><span>London-wide reach.</span></h2></div>
          <p>We’re based in Wimbledon and cover all London boroughs and the surrounding area. Not sure if we cover you? Send us your postcode.</p>
        </div>
        <div className="coverage-grid">
          {coverageAreas.map((area) => <article key={area.title} data-reveal><h3>{area.title}</h3><p>{area.places}</p></article>)}
        </div>
        <p className="coverage-note">Registered office: {business.registeredOffice}. <Link to="/contact">Get a free quote <Icon name="arrow" size={14} /></Link></p>
      </section>

      <ContactSection
        title={<>A better season<br /><span>starts here.</span></>}
        intro="Tell us a little about the job. Whether it’s a repair, a boiler service, an installation or a question about gas safety, we’ll help you find the right next step."
      />
    </main>
  );
}
