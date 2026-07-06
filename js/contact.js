/* ============================================================
   OPEN DOOR DECOR — contact.js
   Client-side validation + simulated submission (no backend).
   Logs the payload to console and shows a success state, per spec.
   ============================================================ */

(function () {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const fields = {
    name: { el: document.getElementById('f-name'), required: true, label: 'Name' },
    phone: { el: document.getElementById('f-phone'), required: true, label: 'Phone number' },
    email: { el: document.getElementById('f-email'), required: false, label: 'Email' },
    city: { el: document.getElementById('f-city'), required: false, label: 'City' },
    interest: { el: document.getElementById('f-interest'), required: false, label: 'Product interest' },
    message: { el: document.getElementById('f-message'), required: true, label: 'Message' },
  };

  function showError(key, show) {
    const wrapper = fields[key].el.closest('.field-wrapper');
    if (wrapper) wrapper.classList.toggle('field-invalid', show);
  }

  function validate() {
    let valid = true;

    if (!fields.name.el.value.trim()) {
      showError('name', true);
      valid = false;
    } else showError('name', false);

    const phone = fields.phone.el.value.trim();
    if (!phone || !/^[\d\s()+-]{7,}$/.test(phone)) {
      showError('phone', true);
      valid = false;
    } else showError('phone', false);

    const email = fields.email.el.value.trim();
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showError('email', true);
      valid = false;
    } else showError('email', false);

    if (!fields.message.el.value.trim()) {
      showError('message', true);
      valid = false;
    } else showError('message', false);

    return valid;
  }

  function buildWhatsAppMessage(data) {
    const lines = [
      `Hi Open Door Decor, my name is ${data.name}.`,
      data.city ? `I'm based in ${data.city}.` : '',
      data.interest ? `I'm interested in: ${data.interest}.` : '',
      `Message: ${data.message}`,
      `Reach me at ${data.phone}${data.email ? ' / ' + data.email : ''}.`,
    ].filter(Boolean);
    return lines.join(' ');
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!validate()) {
      ODD.toast('Please check the highlighted fields.');
      return;
    }

    const data = {
      name: fields.name.el.value.trim(),
      phone: fields.phone.el.value.trim(),
      email: fields.email.el.value.trim(),
      city: fields.city.el.value.trim(),
      interest: fields.interest.el.value,
      message: fields.message.el.value.trim(),
      submittedAt: new Date().toISOString(),
    };

    const submitBtn = document.getElementById('contact-submit');
    const submitLabel = submitBtn.querySelector('.btn-label');
    const spinner = submitBtn.querySelector('.spin-loader');
    submitBtn.disabled = true;
    submitBtn.classList.add('opacity-80', 'cursor-not-allowed');
    submitLabel.textContent = 'Sending…';
    spinner.classList.remove('hidden');

    // Simulated network request — replace with a real endpoint when ready.
    setTimeout(() => {
      console.log('[Open Door Decor] Contact form submission:', data);

      submitBtn.disabled = false;
      submitBtn.classList.remove('opacity-80', 'cursor-not-allowed');
      spinner.classList.add('hidden');
      submitLabel.textContent = 'Send Message';

      document.getElementById('form-success').classList.remove('hidden');
      document.getElementById('form-success').scrollIntoView({ behavior: 'smooth', block: 'center' });

      const waLink = document.getElementById('wa-followup');
      waLink.href = ODD.waLink(buildWhatsAppMessage(data));

      form.reset();
      ODD.toast("Message received — we'll be in touch shortly.");
    }, 1100);
  });
})();
