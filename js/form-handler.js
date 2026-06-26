/* eslint-disable no-unused-vars */
function getLeadsEmail() {
  return (window.SITE_CONFIG && window.SITE_CONFIG.leadsEmail) || 'info@indusability.com';
}

function getLeadsEmailDisplay() {
  return (window.SITE_CONFIG && window.SITE_CONFIG.leadsEmailDisplay) || 'Info@indusability.com';
}

async function submitLeadForm(form, options = {}) {
  const formType = options.formType || form.dataset.formType || form.getAttribute('aria-label') || 'Website enquiry';
  const submitBtn = form.querySelector('[type="submit"]');
  const originalHtml = submitBtn ? submitBtn.innerHTML : '';
  const originalText = submitBtn ? submitBtn.textContent : '';

  if (submitBtn) {
    submitBtn.disabled = true;
    if (submitBtn.tagName === 'BUTTON') submitBtn.textContent = 'Sending…';
  }

  const payload = {};
  new FormData(form).forEach((value, key) => {
    if (key.startsWith('_')) return;
    payload[key] = value;
  });
  payload._subject = `Indus Ability — ${formType}`;
  payload._template = 'table';
  payload._captcha = 'false';
  payload.form_type = formType;
  payload.page_url = window.location.href;
  payload.page_title = document.title;
  payload.submitted_at = new Date().toLocaleString('en-AU', { timeZone: 'Australia/Sydney' });

  try {
    const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(getLeadsEmail())}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || data.success === 'false') throw new Error(data.message || 'Submit failed');
    return true;
  } catch (err) {
    console.error('Lead form error:', err);
    return false;
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      if (originalHtml && submitBtn.innerHTML !== originalHtml) submitBtn.innerHTML = originalHtml;
      else if (originalText) submitBtn.textContent = originalText;
    }
  }
}

function showFormError(form) {
  let el = form.querySelector('.form-submit-error');
  if (!el) {
    el = document.createElement('p');
    el.className = 'form-submit-error mt-3 text-sm text-destructive font-medium';
    form.appendChild(el);
  }
  el.textContent = `We couldn't send your message right now. Please email ${getLeadsEmailDisplay()} directly.`;
  el.classList.remove('hidden');
}

function initLeadForms() {
  document.querySelectorAll('form[data-success]').forEach((form) => {
    if (form.dataset.leadBound === 'true') return;
    form.dataset.leadBound = 'true';
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      form.querySelector('.form-submit-error')?.classList.add('hidden');
      const ok = await submitLeadForm(form);
      const target = document.querySelector(form.dataset.success);
      if (ok && target) {
        form.style.display = 'none';
        target.classList.remove('hidden');
      } else if (!ok) {
        showFormError(form);
      }
    });
  });

  document.querySelectorAll('.newsletter-form').forEach((form) => {
    if (form.dataset.leadBound === 'true') return;
    form.dataset.leadBound = 'true';
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const ok = await submitLeadForm(form, { formType: 'Newsletter signup' });
      if (ok) {
        form.reset();
        let note = form.parentElement?.querySelector('.newsletter-success');
        if (!note) {
          note = document.createElement('p');
          note.className = 'newsletter-success mt-2 text-xs text-accent font-semibold';
          form.parentElement?.appendChild(note);
        }
        note.textContent = 'Thanks — you\'re on the list!';
      } else {
        showFormError(form);
      }
    });
  });

  const guideForm = document.getElementById('resource-guide-form');
  const guideSuccess = document.getElementById('resource-guide-success');
  if (guideForm && guideSuccess && guideForm.dataset.leadBound !== 'true') {
    guideForm.dataset.leadBound = 'true';
    guideForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const ok = await submitLeadForm(guideForm, { formType: 'SDA Guide download' });
      if (ok) {
        guideForm.classList.add('hidden');
        guideSuccess.classList.remove('hidden');
      } else {
        showFormError(guideForm);
      }
    });
  }
}
