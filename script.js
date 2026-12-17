// Menu toggle
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

menuBtn.addEventListener('click', () => {
  navLinks.classList.toggle('show');
});

// Filter products
const filterBtns = document.querySelectorAll('.filter-btn');
const products = document.querySelectorAll('.product');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    products.forEach(product => {
      if (filter === 'all' || product.dataset.category === filter) {
        product.style.display = 'block';
      } else {
        product.style.display = 'none';
      }
    });
  });
});

// Form validation
const form = document.getElementById('orderForm');
const error = document.getElementById('formError');
const success = document.getElementById('formSuccess');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const item = document.getElementById('item').value;
  const message = document.getElementById('message').value.trim();

  if (!name || !phone || !item || !message) {
    error.textContent = 'Please fill in all fields.';
    success.textContent = '';
    return;
  }

  error.textContent = '';
  success.textContent = `Thank you ${name}! Your enquiry for ${item} has been received. We will contact you on ${phone}.`;
  form.reset();
});
