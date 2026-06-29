/* ==========================================================================
   WanderVista Travels - Form & Input Validation
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initContactFormValidation();
  initNewsletterValidation();
});

/* ==========================================================================
   1. Contact Form Validation
   ========================================================================== */
function initContactFormValidation() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const fields = {
    name: document.getElementById('form-name'),
    email: document.getElementById('form-email'),
    phone: document.getElementById('form-phone'),
    destination: document.getElementById('form-destination'),
    date: document.getElementById('form-date'),
    message: document.getElementById('form-message')
  };

  // Live input validation on blur/input
  Object.keys(fields).forEach(key => {
    const field = fields[key];
    if (!field) return;

    field.addEventListener('blur', () => validateField(field, key));
    field.addEventListener('input', () => {
      // If error exists, validate on typing to clear it quickly
      if (field.classList.contains('input-error')) {
        validateField(field, key);
      }
    });
  });

  // Handle Form Submission
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    let isValid = true;
    
    // Validate all fields
    Object.keys(fields).forEach(key => {
      const field = fields[key];
      if (field && !validateField(field, key)) {
        isValid = false;
      }
    });

    if (isValid) {
      showSuccessModal(fields.name.value);
      form.reset();
      
      // Clear any valid styling states
      Object.values(fields).forEach(field => {
        if (field) {
          field.classList.remove('input-success');
        }
      });
    }
  });
}

/* ==========================================================================
   2. Newsletter Form Validation
   ========================================================================== */
function initNewsletterValidation() {
  const newsletterForms = document.querySelectorAll('.newsletter-form, .footer-newsletter-form');
  
  newsletterForms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const emailInput = form.querySelector('input[type="email"]');
      if (!emailInput) return;

      const emailVal = emailInput.value.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (emailVal === '' || !emailRegex.test(emailVal)) {
        showFeedback(emailInput, 'Please enter a valid email address.', 'error');
      } else {
        showFeedback(emailInput, 'Thank you for subscribing!', 'success');
        emailInput.value = '';
        setTimeout(() => {
          clearFeedback(emailInput);
        }, 3000);
      }
    });
  });
}

/* ==========================================================================
   Helper Validation Functions
   ========================================================================== */
function validateField(field, type) {
  const value = field.value.trim();
  let isValid = true;
  let errorMessage = '';

  // Required checks
  if (value === '') {
    isValid = false;
    errorMessage = 'This field is required.';
  } else {
    // Specific field type checks
    if (type === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        isValid = false;
        errorMessage = 'Please enter a valid email address.';
      }
    } else if (type === 'phone') {
      // Allows optional leading +, spaces, dashes, parentheses and minimum 10 digits
      const phoneRegex = /^\+?(\d[\s-]?){10,}$/;
      if (!phoneRegex.test(value.replace(/[\s()+-]/g, '')) || value.replace(/\D/g, '').length < 10) {
        isValid = false;
        errorMessage = 'Please enter a valid phone number (min 10 digits).';
      }
    } else if (type === 'date') {
      const selectedDate = new Date(value);
      const today = new Date();
      today.setHours(0,0,0,0);
      
      if (selectedDate < today) {
        isValid = false;
        errorMessage = 'Travel date cannot be in the past.';
      }
    } else if (type === 'message') {
      if (value.length < 10) {
        isValid = false;
        errorMessage = 'Message must be at least 10 characters long.';
      }
    }
  }

  // Update visual state
  const group = field.closest('.form-group');
  if (!group) return isValid;

  let errorLabel = group.querySelector('.error-message');

  if (!isValid) {
    field.classList.add('input-error');
    field.classList.remove('input-success');
    field.setAttribute('aria-invalid', 'true');

    if (!errorLabel) {
      errorLabel = document.createElement('span');
      errorLabel.className = 'error-message';
      group.appendChild(errorLabel);
    }
    errorLabel.innerText = errorMessage;
    errorLabel.style.display = 'block';
  } else {
    field.classList.remove('input-error');
    field.classList.add('input-success');
    field.setAttribute('aria-invalid', 'false');
    if (errorLabel) {
      errorLabel.style.display = 'none';
    }
  }

  return isValid;
}

/* --- Form Feedback Labels (Toasts/Subtext) --- */
function showFeedback(input, message, type) {
  const group = input.parentElement;
  let feedback = group.querySelector('.newsletter-feedback');

  if (!feedback) {
    feedback = document.createElement('div');
    feedback.className = 'newsletter-feedback';
    group.after(feedback);
  }

  feedback.innerText = message;
  feedback.className = `newsletter-feedback ${type}`;
  feedback.style.display = 'block';
  
  if (type === 'error') {
    input.style.borderColor = 'var(--error-color)';
  } else {
    input.style.borderColor = 'var(--success-color)';
  }
}

function clearFeedback(input) {
  const group = input.parentElement;
  const feedback = group.nextElementSibling;
  if (feedback && feedback.classList.contains('newsletter-feedback')) {
    feedback.style.display = 'none';
  }
  input.style.borderColor = '';
}

/* --- Success Popup Modal --- */
function showSuccessModal(name) {
  // Create modal overlay element
  const modalOverlay = document.createElement('div');
  modalOverlay.className = 'modal-overlay';
  
  // Create modal body
  const modalContent = document.createElement('div');
  modalContent.className = 'modal-content-card';
  
  modalContent.innerHTML = `
    <div class="modal-success-icon">
      <i class="fa-solid fa-circle-check"></i>
    </div>
    <h2>Thank you, ${name}!</h2>
    <p>Your travel request has been received. One of our dedicated WanderVista travel consultants will reach out to you within 24 hours to help plan your dream trip.</p>
    <button class="btn btn-primary" id="close-modal-btn">Explore More</button>
  `;
  
  modalOverlay.appendChild(modalContent);
  document.body.appendChild(modalOverlay);
  document.body.style.overflow = 'hidden'; // Lock scrolling
  
  // Animate fade-in
  setTimeout(() => {
    modalOverlay.classList.add('active');
  }, 10);

  // Close handler
  const closeModal = () => {
    modalOverlay.classList.remove('active');
    setTimeout(() => {
      document.body.removeChild(modalOverlay);
      document.body.style.overflow = ''; // Unlock scrolling
    }, 300);
  };

  const closeBtn = modalContent.querySelector('#close-modal-btn');
  closeBtn.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
      closeModal();
    }
  });

  // Esc key closure
  document.addEventListener('keydown', function escListener(e) {
    if (e.key === 'Escape') {
      closeModal();
      document.removeEventListener('keydown', escListener);
    }
  });
}
