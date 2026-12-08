import { Link } from 'react-router';
import { business } from '../content/site';

export function Brand({ footer = false, onClick }: { footer?: boolean; onClick?: () => void }) {
  return (
    <Link className={footer ? 'footer-brand' : 'brand-lockup'} to="/" aria-label={`${business.name} home`} onClick={onClick}>
      <img src="/qz-engineers-logo.png" alt="" width={513} height={513} />
      <span className="business-copy">
        <span className="business-wordmark">
          <span className="wordmark-mark">QZ</span>
          <span className="wordmark-name">Engineers</span>
        </span>
        <span className="business-descriptor">{business.descriptor}</span>
        <strong className="business-tagline">
          <span className="tag-warm">{business.taglineWarm}</span> <span className="tag-cool">{business.taglineCool}</span>
        </strong>
      </span>
    </Link>
  );
}
