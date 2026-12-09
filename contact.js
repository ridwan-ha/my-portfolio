// Contact form (contacts.html)
// A static site has no server to send email, so when the form is valid
// it opens the visitor's email app with the message already filled in.

const MY_EMAIL = 'r.hassan8361@miva.edu.ng';

// something@something.something with no spaces: accepts .com, .ng, .edu.ng etc.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Nigerian numbers: 11 digits starting with 0 (08012345678) or +234 then 10 digits.
const PHONE_PATTERN = /^(0\d{10}|\+234\d{10})$/;

const contactForm = document.getElementById('contact-form');

if (contactForm) {
  contactForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const name = contactForm.elements.name.value.trim();
    const email = contactForm.elements.email.value.trim();
    const phone = contactForm.elements.phone.value.replace(/[\s-]/g, ''); // allow "0801 234 5678"
    const message = contactForm.elements.message.value.trim();

    // Each check sets its message, or clears it when the field is fine.
    const errors = {
      nameerror: name === '' ? 'Please enter your name.' : '',
      mailerror: EMAIL_PATTERN.test(email) ? '' : 'Please enter a valid email address.',
      phoneerror: phone === '' || PHONE_PATTERN.test(phone) ? '' : 'Enter an 11-digit number (e.g. 08012345678) or +234 format.',
      msgerror: message === '' ? 'Please enter a message.' : '',
    };

    let valid = true;
    for (const id in errors) {
      document.getElementById(id).textContent = errors[id];
      if (errors[id]) {
        valid = false;
      }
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

  // The Reset button also clears any error messages.
  contactForm.addEventListener('reset', function () {
    contactForm.querySelectorAll('.error').forEach(function (p) {
      p.textContent = '';
    });
  });
}
