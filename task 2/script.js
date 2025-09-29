
(() => {
  const form = document.getElementById('contactForm');
  const submitBtn = document.getElementById('submitBtn');
  const formMessage = document.getElementById('formMessage');

  const fields = [
    { el: document.getElementById('fullname'), name: 'Full name' },
    { el: document.getElementById('email'), name: 'Email' },
    { el: document.getElementById('subject'), name: 'Subject' },
    { el: document.getElementById('message'), name: 'Message' },
  ];

  function showError(fieldEl, message) {
    const err = document.getElementById(fieldEl.id + '-error');
    fieldEl.setAttribute('aria-invalid', 'true');
    err.textContent = message;
  }

  function clearError(fieldEl) {
    const err = document.getElementById(fieldEl.id + '-error');
    fieldEl.removeAttribute('aria-invalid');
    err.textContent = '';
  }

  function validateField(fieldEl) {

    if (!fieldEl.checkValidity()) {
      if (fieldEl.validity.valueMissing) {
        showError(fieldEl, 'This field is required.');
        return false;
      }
      if (fieldEl.type === 'email' && fieldEl.validity.typeMismatch) {
        showError(fieldEl, 'Please enter a valid email address.');
        return false;
      }
      if (fieldEl.validity.tooShort) {
        showError(fieldEl, `Please enter at least ${fieldEl.minLength} characters.`);
        return false;
      }
   
      showError(fieldEl, 'Please fix this field.');
      return false;
    }

    if (fieldEl.type === 'email') {
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!re.test(fieldEl.value.trim())) {
        showError(fieldEl, 'Please enter a valid email address.');
        return false;
      }
    }

    clearError(fieldEl);
    return true;
  }


  fields.forEach(({ el }) => {
    el.addEventListener('input', () => {
      validateField(el);
      toggleSubmit();
    });
    el.addEventListener('blur', () => validateField(el));
  });

  function isFormValid() {
    return fields.every(({ el }) => validateField(el));
  }

  function toggleSubmit() {
    submitBtn.disabled = !fields.every(({ el }) => el.value.trim().length > 0);

  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    formMessage.textContent = '';

    const allValid = fields.map(f => validateField(f.el)).every(Boolean);
    if (!allValid) {
      formMessage.textContent = 'Please fix the errors above.';
      formMessage.style.color = '';
      return;
    }


    const data = {
      fullname: document.getElementById('fullname').value.trim(),
      email: document.getElementById('email').value.trim(),
      subject: document.getElementById('subject').value.trim(),
      message: document.getElementById('message').value.trim(),
    };


    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';
    formMessage.textContent = '';

    try {
  
      await new Promise(r => setTimeout(r, 700));

      formMessage.style.color = 'green';
      formMessage.textContent = 'Thanks — your message was sent successfully.';
      form.reset();
    } catch (err) {
      console.error(err);
      formMessage.style.color = 'var(--error)';
      formMessage.textContent = 'Something went wrong. Please try again later.';
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Send Message';
      toggleSubmit();
    }
  });


  toggleSubmit();
})();
