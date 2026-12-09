// Contact form (contacts.html)
// A static site has no server to send email, so when the form is valid
// it opens the visitor's email app with the message already filled in.

const MY_EMAIL = 'r.hassan8361@miva.edu.ng';

const contactForm = document.getElementById('contact-form');

if (contactForm) {
  const nameInput = document.getElementById('name');
  const nameError = document.getElementById('nameerror');
  const emailInput = document.getElementById('mail');
  const emailError = document.getElementById('mailerror');
  const phoneInput = document.getElementById('phone');
  const phoneError = document.getElementById('phoneerror');
  const msgInput = document.getElementById('msg');
  const msgError = document.getElementById('msgerror');

  // something@something.something with no spaces: accepts .com, .ng, .edu.ng etc.
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  // Nigerian numbers: 11 digits starting with 0 (08012345678) or +234 then 10 digits.
  const phonePattern = /^(0\d{10}|\+234\d{10})$/;

  function showError(element, message) {
    element.textContent = message;
  }

  contactForm.addEventListener('submit', function (event) {
    event.preventDefault();

    let valid = true;
    nameError.textContent = '';
    emailError.textContent = '';
    phoneError.textContent = '';
    msgError.textContent = '';

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const phone = phoneInput.value.replace(/[\s-]/g, ''); // allow "0801 234 5678"
    const message = msgInput.value.trim();

    if (name === '') {
      showError(nameError, 'Please enter your name.');
      valid = false;
    }
    if (!emailPattern.test(email)) {
      showError(emailError, 'Please enter a valid email address.');
      valid = false;
    }
    // Phone is optional, but if given it must be valid.
    if (phone !== '' && !phonePattern.test(phone)) {
      showError(phoneError, 'Enter an 11-digit number (e.g. 08012345678) or +234 format.');
      valid = false;
    }
    if (message === '') {
      showError(msgError, 'Please enter a message.');
      valid = false;
    }

    if (!valid) {
      return;
    }

    const subject = 'Portfolio message from ' + name;
    const body =
      message + '\n\n' +
      'From: ' + name + '\n' +
      'Email: ' + email + '\n' +
      (phone ? 'Phone: ' + phone + '\n' : '');

    // encodeURIComponent makes spaces, & and new lines safe inside a link.
    window.location.href =
      'mailto:' + MY_EMAIL +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body);
  });
}
