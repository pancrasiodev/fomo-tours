/**
 * Google Customer Reviews Opt-In Integration
 * Merchant ID: 5923431396 (lanycakes.co.ke)
 */
const MERCHANT_ID = 5923431396;
const triggeredOrders = new Set();

function formatIsoDate(dateInput) {
  if (typeof dateInput === 'string' && /^\d{4}-\d{2}-\d{2}/.test(dateInput.trim())) {
    return dateInput.trim().slice(0, 10);
  }
  const tomorrow = new Date(Date.now() + 86400000);
  return tomorrow.toISOString().slice(0, 10);
}

export function triggerGoogleCustomerReviewsOptIn({ orderId, email, estimatedDeliveryDate }) {
  if (typeof window === 'undefined' || !orderId || !email || !String(email).includes('@')) {
    return;
  }

  const cleanOrderId = String(orderId).trim();
  const cleanEmail = String(email).trim();
  if (!cleanOrderId || triggeredOrders.has(cleanOrderId)) return;
  triggeredOrders.add(cleanOrderId);

  const deliveryDateIso = formatIsoDate(estimatedDeliveryDate);

  const renderSurvey = () => {
    if (!window.gapi || typeof window.gapi.load !== 'function') return;
    window.gapi.load('surveyoptin', () => {
      if (window.gapi?.surveyoptin?.render) {
        window.gapi.surveyoptin.render({
          merchant_id: MERCHANT_ID,
          order_id: cleanOrderId,
          email: cleanEmail,
          delivery_country: 'KE',
          estimated_delivery_date: deliveryDateIso,
        });
      }
    });
  };

  window.renderOptIn = renderSurvey;

  if (window.gapi && typeof window.gapi.load === 'function') {
    renderSurvey();
    return;
  }

  const existing = document.getElementById('google-customer-reviews-platform');
  if (!existing) {
    const script = document.createElement('script');
    script.id = 'google-customer-reviews-platform';
    script.src = 'https://apis.google.com/js/platform.js?onload=renderOptIn';
    script.async = true;
    script.defer = true;
    document.head.appendChild(script);
  }
}
