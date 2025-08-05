// script.js

document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector('.contact-form');

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = form.querySelector('input[type="text"]').value;
      alert(`Thanks, ${name || 'coffee lover'}! We'll get back to you shortly ☕`);
      form.reset();
    });
  }
});

