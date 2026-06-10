// form.js — contact form real-time validation & submission
// Loaded on: contact.html ONLY
// Touches:
//   - #name input
//   - #email input
//   - #message textarea
//   - #name-error, #email-error, #message-error
//                    (the <span> error elements under each field)
//   - #form-submit button (disables during submit)
//   - #form-success (hidden div, shown on success)
//   - #form-error-summary (shown if submit attempted
//                    with errors still present)
//   - .form-input (adds/removes .input--error and
//                    .input--valid CSS classes for visual feedback)
// What it does:
//   - Validates each field on blur (when user leaves the field)
//   - Validates in real time on input (after first blur)
//   - On submit button click: validates all fields, shows errors
//     or shows success message
//   - Does NOT send data anywhere (no backend): simulates submit
//     with a loading state then shows success message


document.addEventListener('DOMContentLoaded', () => {

  // ELEMENT REFERENCES 
  const nameInput    = document.getElementById('name');
  const emailInput   = document.getElementById('email');
  const messageInput = document.getElementById('message');
  const submitBtn    = document.getElementById('form-submit');
  const successMsg   = document.getElementById('form-success');
  const errorSummary = document.getElementById('form-error-summary');

  if (!nameInput || !emailInput || !messageInput || !submitBtn) return;

  // Track which fields have been blurred (touched)
  // so we only show errors after the user has interacted
  const touched = { name: false, email: false, message: false };


  // VALIDATION RULES 
  // Each returns an error string, or empty string if valid.

  function validateName(value) {
    if (!value.trim()) return 'Name is required.';
    if (value.trim().length < 2) return 'Name must be at least 2 characters.';
    return '';
  }

  function validateEmail(value) {
    if (!value.trim()) return 'Email address is required.';
    // Basic RFC-compliant email pattern check
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!pattern.test(value.trim())) return 'Please enter a valid email address.';
    return '';
  }

  function validateMessage(value) {
    if (!value.trim()) return 'Message is required.';
    if (value.trim().length < 10) return 'Message must be at least 10 characters.';
    return '';
  }


  // SHOW / CLEAR ERROR 
  // Touches:
  //   - The <input> or <textarea>: adds .input--error or .input--valid
  //   - The paired <span id="*-error">: sets textContent, toggles hidden

  function showError(input, errorEl, message) {
    input.classList.add('input--error');
    input.classList.remove('input--valid');
    errorEl.textContent = message;
    errorEl.hidden = false;
  }

  function clearError(input, errorEl) {
    input.classList.remove('input--error');
    input.classList.add('input--valid');
    errorEl.textContent = '';
    errorEl.hidden = true;
  }


  // VALIDATE SINGLE FIELD 
  // Called on blur and on input (once touched).
  // Returns true if valid, false if not.

  function validateField(input, errorEl, validatorFn) {
    const error = validatorFn(input.value);
    if (error) {
      showError(input, errorEl, error);
      return false;
    } else {
      clearError(input, errorEl);
      return true;
    }
  }


  // BLUR LISTENERS (validate on leave) 
  // Touches: #name, #email, #message, sets .input--error / .input--valid
  // Touches: #name-error, #email-error, #message-error — shows message

  nameInput.addEventListener('blur', () => {
    touched.name = true;
    validateField(nameInput, document.getElementById('name-error'), validateName);
  });

  emailInput.addEventListener('blur', () => {
    touched.email = true;
    validateField(emailInput, document.getElementById('email-error'), validateEmail);
  });

  messageInput.addEventListener('blur', () => {
    touched.message = true;
    validateField(messageInput, document.getElementById('message-error'), validateMessage);
  });


  // INPUT LISTENERS (real-time after first blur) 
  // Only fires validation once the user has already left the field once.
  // Prevents showing "Name is required" while they're still typing.

  nameInput.addEventListener('input', () => {
    if (touched.name)
      validateField(nameInput, document.getElementById('name-error'), validateName);
  });

  emailInput.addEventListener('input', () => {
    if (touched.email)
      validateField(emailInput, document.getElementById('email-error'), validateEmail);
  });

  messageInput.addEventListener('input', () => {
    if (touched.message)
      validateField(messageInput, document.getElementById('message-error'), validateMessage);
  });


  // SUBMIT
  // Touches:
  //   - All three inputs:forces validation even if untouched
  //   - #form-error-summary: shown if any field is invalid
  //   - #form-submit button:text changes to "Sending..." + disabled
  //   - #contact-form: hidden on success
  //   - #form-success: shown on success

  submitBtn.addEventListener('click', () => {

    // Force validate all fields regardless of touched state
    touched.name = touched.email = touched.message = true;

    const nameValid    = validateField(nameInput, document.getElementById('name-error'), validateName);
    const emailValid   = validateField(emailInput, document.getElementById('email-error'), validateEmail);
    const messageValid = validateField(messageInput, document.getElementById('message-error'), validateMessage);

    if (!nameValid || !emailValid || !messageValid) {
      // Show error summary at top of form
      // Touches: #form-error-summary
      errorSummary.hidden = false;
      nameInput.focus(); // move focus to first invalid field
      return;
    }

    // All valid: hide error summary, simulate sending
    // Touches: #form-error-summary, #form-submit
    errorSummary.hidden = true;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';

    // Simulate async submission (replace with fetch() if you add a backend)
    // Touches: #contact-form (hides it), #form-success (shows it)
    setTimeout(() => {
      document.getElementById('contact-form').hidden = true;
      successMsg.hidden = false;
      successMsg.focus(); // move focus to success message for screen readers
    }, 1500);

  });

});