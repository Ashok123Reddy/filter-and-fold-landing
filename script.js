const form = document.getElementById('contactForm');
const successMsg = document.getElementById('formSuccess');

const rules = {
  name: value => value.trim().length >= 2 ? '' : 'Please enter your name.',
  email: value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? '' : 'Enter a valid email address.',
  message: value => value.trim().length >= 10 ? '' : 'Message should be at least 10 characters.',
};

function validateField(input) {
  const rule = rules[input.name];
  if (!rule) return true;
  const errorEl = form.querySelector(`.error[data-for="${input.name}"]`);
  const message = rule(input.value);
  input.closest('.field').classList.toggle('invalid', Boolean(message));
  errorEl.textContent = message;
  return !message;
}

Object.keys(rules).forEach(name => {
  const input = form.elements[name];
  input.addEventListener('blur', () => validateField(input));
  input.addEventListener('input', () => {
    if (input.closest('.field').classList.contains('invalid')) validateField(input);
  });
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const fields = Object.keys(rules).map(name => form.elements[name]);
  const allValid = fields.map(validateField).every(Boolean);

  if (allValid) {
    successMsg.classList.add('show');
    form.reset();
    setTimeout(() => successMsg.classList.remove('show'), 4000);
  } else {
    successMsg.classList.remove('show');
  }
});
