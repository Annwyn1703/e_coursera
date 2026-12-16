document.querySelector('#contact-form').addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  const feedback = document.querySelector('#form-feedback');
  if (!form.reportValidity()) return;
  feedback.textContent = 'Thanks! Your form passed validation. This demo does not send messages.';
  form.reset();
});
