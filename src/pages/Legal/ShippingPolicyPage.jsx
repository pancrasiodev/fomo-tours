import { Link } from 'react-router-dom';
import { BUSINESS_INFO } from '../../data/cakesData';
import { usePageSeo, getBreadcrumbSchema } from '../../utils/seo';

export default function ShippingPolicyPage() {
  usePageSeo({
    title: 'Shipping & Cake Delivery Policy | Lany Cakes',
    description:
      'Read Lany Cake Shop delivery zones, same-day cut-off times, delivery fees, and free Kamakis pickup details across Nairobi, Ruiru, Juja, and Kiambu.',
    canonicalPath: '/shipping-policy',
    schema: getBreadcrumbSchema([
      { name: 'Home', url: '/' },
      { name: 'Shipping Policy', url: '/shipping-policy' },
    ]),
  });

  return (
    <div style={{ background: '#FAF7F2', minHeight: '75vh', paddingTop: '88px' }}>
      <div className="lany-container" style={{ padding: '44px 24px 80px', maxWidth: '860px', margin: '0 auto' }}>
        <span className="section-sub-badge">Store Policy</span>
        <h1
          style={{
            fontFamily: 'Playfair Display, Georgia, serif',
            fontSize: 'clamp(2rem, 4vw, 2.6rem)',
            margin: '12px 0 18px',
            color: '#24080D',
          }}
        >
          Shipping &amp; Cake Delivery Policy
        </h1>
        <p style={{ color: '#6E554B', fontSize: '0.92rem', marginBottom: '32px' }}>
          Effective Date: November 2026 &bull; {BUSINESS_INFO.name} ({BUSINESS_INFO.legalName}) &bull;{' '}
          {BUSINESS_INFO.address}
        </p>

        <div style={{ color: '#2E1A16', lineHeight: '1.8', fontSize: '0.99rem' }}>
          <p>
            At <strong>{BUSINESS_INFO.name}</strong>, all cakes and cupcakes are baked fresh at our{' '}
            <strong>Greek Towers, Kamakis (Eastern Bypass, Ruiru)</strong> kitchen and dispatched in chilled, sturdy
            boxes so your celebration cake arrives neat and intact.
          </p>

          <h2 style={{ fontSize: '1.3rem', marginTop: '28px', marginBottom: '10px', color: '#24080D' }}>
            1. Same-Day &amp; Advance Order Cut-Off Times
          </h2>
          <ul style={{ paddingLeft: '20px', marginTop: '10px' }}>
            <li>
              <strong>Same-Day Delivery (Classic Birthday Cakes, Bento Boxes &amp; Cupcakes):</strong> Place your order
              before <strong>1:00 PM</strong> (Monday to Sunday) for same-day afternoon delivery between{' '}
              <strong>10:00 AM and 9:00 PM</strong>.
            </li>
            <li>
              <strong>Custom Themed, Sculpted &amp; 2-Tier Cakes:</strong> Please order <strong>24 to 48 hours</strong>{' '}
              in advance so our decorators can craft your custom toppers and color palette.
            </li>
            <li>
              <strong>Wedding &amp; Multi-Tier Event Cakes:</strong> Please book <strong>3 to 7 days</strong> ahead to
              reserve dedicated vehicle delivery and setup.
            </li>
          </ul>

          <h2 style={{ fontSize: '1.3rem', marginTop: '28px', marginBottom: '10px', color: '#24080D' }}>
            2. Delivery Zones, Timings &amp; Rates
          </h2>
          <p>
            Delivery fees are calculated by distance from our Kamakis Eastern Bypass studio and confirmed upfront before
            dispatch:
          </p>
          <ul style={{ paddingLeft: '20px', marginTop: '10px' }}>
            <li><strong>Ruiru, Kamakis, Green Spot &amp; Membley:</strong> 25 – 45 mins (KSh 200 – KSh 350)</li>
            <li><strong>Tatu City, Kijani Ridge &amp; Oaklands:</strong> 25 – 40 mins (KSh 300 – KSh 450)</li>
            <li><strong>Kahawa Sukari, Kahawa Wendani, Kahawa West &amp; KU:</strong> 25 – 40 mins (KSh 250 – KSh 400)</li>
            <li><strong>Juja &amp; JKUAT (Gate A, B, C &amp; Juja South):</strong> 40 – 55 mins (KSh 300 – KSh 450)</li>
            <li><strong>Kasarani, Roysambu (TRM), Garden City &amp; Thika Road:</strong> 35 – 50 mins (KSh 350 – KSh 550)</li>
            <li><strong>Utawala, Ruai &amp; Kamulu (Eastern Bypass):</strong> 30 – 45 mins (KSh 300 – KSh 500)</li>
            <li><strong>Wider Nairobi (Westlands, Kilimani, CBD, Karen, South C, Lang&apos;ata):</strong> Scheduled courier or dedicated vehicle dispatch (KSh 450 – KSh 900 depending on distance and tier size)</li>
          </ul>

          <h2 style={{ fontSize: '1.3rem', marginTop: '28px', marginBottom: '10px', color: '#24080D' }}>
            3. Free Studio Pickup (KSh 0)
          </h2>
          <p>
            You can pick up your order free of charge any day between <strong>10:00 AM and 9:00 PM</strong> at{' '}
            <strong>Lany Cake Shop, Greek Towers, Kamakis Eastern Bypass (Ruiru)</strong> with convenient roadside
            parking.
          </p>

          <h2 style={{ fontSize: '1.3rem', marginTop: '28px', marginBottom: '10px', color: '#24080D' }}>
            4. Handover, Inspection &amp; Failed Delivery
          </h2>
          <p>
            Our rider will call the recipient phone number upon arrival. Please ensure someone is available at the
            delivery pin to receive and inspect the cake. If a recipient is unreachable after multiple calls, the cake is
            returned safely to our Kamakis chiller and a second dispatch fee will apply for re-delivery. For transit
            damage or order issues, see our{' '}
            <Link to="/return-policy" style={{ color: '#24080D', fontWeight: 600 }}>
              Return &amp; Refund Policy
            </Link>
            .
          </p>

          <h2 style={{ fontSize: '1.3rem', marginTop: '28px', marginBottom: '10px', color: '#24080D' }}>
            5. Delivery Support
          </h2>
          <p>
            Need to update your delivery pin or time slot? Message us on WhatsApp at{' '}
            <a
              href={`https://wa.me/${BUSINESS_INFO.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: '#24080D', fontWeight: 600 }}
            >
              {BUSINESS_INFO.phoneFormatted}
            </a>{' '}
            or email{' '}
            <a href={`mailto:${BUSINESS_INFO.email}`} style={{ color: '#24080D', fontWeight: 600 }}>
              {BUSINESS_INFO.email}
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
