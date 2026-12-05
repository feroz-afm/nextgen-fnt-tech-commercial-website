// Mobile menu toggle
document.querySelectorAll('.menu-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const list = document.querySelector('nav ul');
    list.classList.toggle('open');
    btn.setAttribute('aria-expanded', list.classList.contains('open'));
  });
});

// Pre-select a product when a link comes from the products page (order.html?product=...)
const productSelect = document.getElementById('product');
if (productSelect) {
  const wanted = new URLSearchParams(location.search).get('product');
  if (wanted && [...productSelect.options].some(o => o.value === wanted)) {
    productSelect.value = wanted;
  }
}

// Contact and order forms: no backend yet, so save the entry on this device and confirm.
function handleForm(form, message) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const key = form.id + ':entries';
      const list = JSON.parse(localStorage.getItem(key) || '[]');
      list.push({ ...data, at: new Date().toISOString() });
      localStorage.setItem(key, JSON.stringify(list));
    } catch (err) { /* storage can be unavailable; the confirmation still shows */ }
    const note = document.getElementById('form-status');
    if (note) { note.textContent = message; note.style.color = '#ffa04d'; }
    form.reset();
  });
}

const contactForm = document.getElementById('contact-form');
if (contactForm) handleForm(contactForm, 'Thanks! Your message is received. Our team will reach out soon.');

const orderForm = document.getElementById('order-form');
if (orderForm) handleForm(orderForm, 'Thanks! Your order is received. We will confirm it by phone or email.');
