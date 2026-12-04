// Initialization preview: connect an email service before accepting signups.
const form = document.querySelector('#signup-form');
const status = document.querySelector('#signup-status');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  status.textContent = 'Thanks for your interest. Signups are not open yet; your email has not been saved or sent.';
});
