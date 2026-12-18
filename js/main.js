const header = document.getElementById('header');
const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

const form = document.getElementById('contact-form');
const statusEl = document.getElementById('form-status');
const emailLink = document.getElementById('contact-email');
const myEmail = emailLink ? emailLink.href.replace('mailto:', '') : '';

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }
  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  button.textContent = 'Sending...';
  statusEl.textContent = '';
  statusEl.className = 'form-status';

  try {
    const response = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' }
    });
    if (!response.ok) throw new Error('Request failed');
    form.reset();
    statusEl.textContent = "Thanks! Your message is on its way. I'll reply within 12 hours.";
    statusEl.classList.add('is-success');
  } catch (error) {
    statusEl.textContent = `Sorry, something went wrong. Please email me at ${myEmail} or message me on Fiverr.`;
    statusEl.classList.add('is-error');
  } finally {
    button.disabled = false;
    button.textContent = 'Send message';
  }
});

document.querySelectorAll('[data-package]').forEach((link) => {
  link.addEventListener('click', () => {
    document.getElementById('service').value = link.dataset.package;
  });
});
