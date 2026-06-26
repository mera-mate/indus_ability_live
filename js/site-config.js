/* eslint-disable no-unused-vars */
window.SITE_CONFIG = {
  leadsEmail: 'info@indusability.com',
  leadsEmailDisplay: 'Info@indusability.com',
  phoneE164: '+61493902505',
  phoneTel: 'tel:+61493902505',
  phoneDisplay: '0493 902 505',
  phoneWhatsApp: '61493902505',
};

function sitePhoneTel() {
  return (window.SITE_CONFIG && window.SITE_CONFIG.phoneTel) || 'tel:+61493902505';
}

function sitePhoneDisplay() {
  return (window.SITE_CONFIG && window.SITE_CONFIG.phoneDisplay) || '0493 902 505';
}

function sitePhoneE164() {
  return (window.SITE_CONFIG && window.SITE_CONFIG.phoneE164) || '+61493902505';
}

function sitePhoneWhatsApp() {
  return (window.SITE_CONFIG && window.SITE_CONFIG.phoneWhatsApp) || '61493902505';
}
