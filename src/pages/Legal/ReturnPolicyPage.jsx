import { Link } from 'react-router-dom';
import { BUSINESS_INFO } from '../../data/cakesData';
import { usePageSeo, getBreadcrumbSchema } from '../../utils/seo';

export default function ReturnPolicyPage() {
  usePageSeo({
    title: 'Return, Refund & Cancellation Policy | Lany Cakes',
    description:
      'Read Lany Cake Shop return, refund, transit damage guarantee, and cancellation policy for freshly baked cakes in Nairobi, Ruiru, and Kiambu.',
    canonicalPath: '/return-policy',
    schema: getBreadcrumbSchema([
      { name: 'Home', url: '/' },
      { name: 'Return Policy', url: '/return-policy' },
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
          Return, Refund &amp; Cancellation Policy
        </h1>
        <p style={{ color: '#6E554B', fontSize: '0.92rem', marginBottom: '32px' }}>
          Effective Date: November 2026 &bull; {BUSINESS_INFO.name} ({BUSINESS_INFO.legalName}) &bull;{' '}
          {BUSINESS_INFO.address}
        </p>

        <div style={{ color: '#2E1A16', lineHeight: '1.8', fontSize: '0.99rem' }}>
          <p>
            At <strong>{BUSINESS_INFO.name}</strong>, every birthday cake, bento box, cupcake set, and custom tier is
            baked fresh to order using real dairy butter and natural ingredients. Because our bakes are perishable and
            personalized, please review how returns, transit issues, and cancellations work.
          </p>

          <h2 style={{ fontSize: '1.3rem', marginTop: '28px', marginBottom: '10px', color: '#24080D' }}>
            1. Fresh &amp; Custom-Made Cakes (No Standard Returns)
          </h2>
          <p>
            Due to food safety standards and the custom nature of freshly baked cakes, we do not accept general returns
            or exchanges once a cake has been picked up or accepted at delivery in good condition.
          </p>

          <h2 style={{ fontSize: '1.3rem', marginTop: '28px', marginBottom: '10px', color: '#24080D' }}>
            2. Transit Damage or Order Error Guarantee
          </h2>
          <p>
            We guarantee your cake leaves our Kamakis studio neat, chilled, and properly boxed. Please inspect your cake
            visually at pickup or doorstep handover. If your order arrives damaged in transit or differs materially from
            your confirmed design, flavor, or inscription due to our error:
          </p>
          <ul style={{ paddingLeft: '20px', marginTop: '10px' }}>
            <li>Let the delivery rider know at handover and send a clear photo within <strong>2 hours</strong> via WhatsApp ({BUSINESS_INFO.phoneFormatted}) or email ({BUSINESS_INFO.email}).</li>
            <li>Depending on the issue and event timing, we will either dispatch an immediate repair/replacement or issue a fair partial or full refund.</li>
            <li>Claims raised after the cake has been cut or consumed, or damage caused by improper storage in direct heat after handover, cannot be refunded.</li>
          </ul>

          <h2 style={{ fontSize: '1.3rem', marginTop: '28px', marginBottom: '10px', color: '#24080D' }}>
            3. Order Cancellations &amp; Date Changes
          </h2>
          <ul style={{ paddingLeft: '20px', marginTop: '10px' }}>
            <li>
              <strong>Standard Birthday Cakes &amp; Bento Combos:</strong> Free cancellation or date rescheduling up to{' '}
              <strong>24 hours</strong> before your scheduled pickup or delivery slot.
            </li>
            <li>
              <strong>Custom Sculpted, Multi-Tier &amp; Wedding Cakes:</strong> Deposits are refundable or transferable
              when cancelled or rescheduled at least <strong>72 hours</strong> before your event date. Within 48 hours of
              delivery, prep and custom topper work have already begun, so deposits are non-refundable (though we will
              always try to help move your date if baking has not started).
            </li>
          </ul>

          <h2 style={{ fontSize: '1.3rem', marginTop: '28px', marginBottom: '10px', color: '#24080D' }}>
            4. How Refunds Are Processed
          </h2>
          <p>
            Approved refunds are sent back via <strong>M-Pesa</strong> or original bank transfer within{' '}
            <strong>2 to 3 business days</strong> of confirmation.
          </p>

          <h2 style={{ fontSize: '1.3rem', marginTop: '28px', marginBottom: '10px', color: '#24080D' }}>
            5. Contact Our Team
          </h2>
          <p>
            Need help with an order or date change? Reach Carol Jenny and our studio team at{' '}
            <a href={`mailto:${BUSINESS_INFO.email}`} style={{ color: '#24080D', fontWeight: 600 }}>
              {BUSINESS_INFO.email}
            </a>{' '}
            or WhatsApp{' '}
            <a
              href={`https://wa.me/${BUSINESS_INFO.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: '#24080D', fontWeight: 600 }}
            >
              {BUSINESS_INFO.phoneFormatted}
            </a>
            , or visit our <Link to="/contact" style={{ color: '#24080D', fontWeight: 600 }}>Contact page</Link>.
          </p>
        </div>
      </div>
    </div>
  );
}
