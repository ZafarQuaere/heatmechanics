import { ContactSection } from '../components/ContactSection';
import { whatsapp } from '../content/site';

export function ContactPage() {
  return (
    <main id="top">
      <ContactSection
        headingLevel="h1"
        title={<>Get a free<br /><span>quote.</span></>}
        intro={`Based in Wimbledon and covering London and the surrounding area. Tell us about your home or business, or contact us on ${whatsapp.display}. Your message opens in WhatsApp so you can check it and press send.`}
      />
    </main>
  );
}
