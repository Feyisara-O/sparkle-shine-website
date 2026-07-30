// modal.js — multi-step booking modal with validation and focus trap
import { getCalculatorState } from './calculator.js';

const TOTAL_STEPS = 3; // step 4 is the confirmation panel

const validators = {
  zipCode: (val) => /^\d{5}$/.test(val.trim()) ? '' : 'Please enter a valid 5-digit ZIP code.',
  fullName: (val) => val.trim().length >= 2 ? '' : 'Please enter your full name.',
  phoneNumber: (val) => /^[\d\s()+-]{7,20}$/.test(val.trim()) ? '' : 'Please enter a valid phone number.',
  emailAddress: (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim()) ? '' : 'Please enter a valid email address.',
  streetAddress: (val) => val.trim().length >= 4 ? '' : 'Please enter your street address.',
  preferredDate: (val) => val ? '' : 'Please select a preferred date.',
};

export function initModal() {
  const overlay = document.getElementById('bookingModal');
  const closeBtn = document.getElementById('modalCloseBtn');
  const doneBtn = document.getElementById('modalDoneBtn');
  const form = document.getElementById('bookingForm');
  const stepIndicator = document.getElementById('stepIndicator');
  if (!overlay || !form) return;

  let currentStep = 1;
  let lastFocusedEl = null;

  const dateInput = document.getElementById('preferredDate');
  if (dateInput) {
    const today = new Date();
    dateInput.min = today.toISOString().split('T')[0];
  }

  function getFocusableEls() {
    return overlay.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
  }

  function openModal(sourceBtn) {
    lastFocusedEl = sourceBtn || document.activeElement;
    syncRecapFromCalculator();
    overlay.setAttribute('data-open', 'true');
    document.body.style.overflow = 'hidden';
    goToStep(1);
    // Focus the first field shortly after paint
    requestAnimationFrame(() => {
      const zip = document.getElementById('zipCode');
      if (zip) zip.focus();
    });
  }

  function closeModal() {
    overlay.setAttribute('data-open', 'false');
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  function syncRecapFromCalculator() {
    const calcState = getCalculatorState();
    document.getElementById('recapService').textContent = calcState.serviceLabel;
    document.getElementById('recapSize').textContent = `${calcState.bedrooms} bed / ${calcState.bathrooms} bath`;
    document.getElementById('recapFrequency').textContent = calcState.frequencyLabel;
    document.getElementById('recapTotal').textContent = `$${Math.round(calcState.total).toLocaleString('en-US')}`;
  }

  function goToStep(step) {
    currentStep = step;
    form.querySelectorAll('.form-step').forEach((el) => {
      el.classList.toggle('active', Number(el.dataset.step) === step);
    });

    if (stepIndicator) {
      const dots = stepIndicator.querySelectorAll('li');
      dots.forEach((dot, i) => {
        const dotStep = i + 1;
        dot.setAttribute('data-active', String(dotStep === step));
        dot.setAttribute('data-complete', String(dotStep < step));
      });
    }

    // Move focus to the new step's first field for screen reader continuity
    const activeStepEl = form.querySelector(`.form-step[data-step="${step}"]`);
    const firstField = activeStepEl?.querySelector('input, select, textarea, button');
    if (firstField) firstField.focus();
  }

  function validateField(field) {
    const validator = validators[field.name];
    const errorEl = document.getElementById(`${field.id}Error`) || document.getElementById(errorIdFor(field.id));
    if (!validator) return true;

    const message = validator(field.value);
    field.setAttribute('aria-invalid', message ? 'true' : 'false');
    const errEl = document.getElementById(errorElId(field.id));
    if (errEl) errEl.textContent = message;
    return !message;
  }

  function errorElId(fieldId) {
    const map = {
      zipCode: 'zipError',
      fullName: 'nameError',
      phoneNumber: 'phoneError',
      emailAddress: 'emailError',
      streetAddress: 'addressError',
      preferredDate: 'dateError',
    };
    return map[fieldId] || `${fieldId}Error`;
  }

  function errorIdFor(fieldId) {
    return errorElId(fieldId);
  }

  function validateStep(step) {
    const stepFieldsByStep = {
      1: ['zipCode'],
      2: ['fullName', 'phoneNumber', 'emailAddress', 'streetAddress'],
      3: ['preferredDate'],
    };
    const fieldNames = stepFieldsByStep[step] || [];
    let allValid = true;
    fieldNames.forEach((name) => {
      const field = form.querySelector(`[name="${name}"]`);
      if (field && !validateField(field)) allValid = false;
    });
    return allValid;
  }

  // Open triggers
  document.querySelectorAll('.js-open-modal').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn));
  });

  closeBtn.addEventListener('click', closeModal);
  doneBtn.addEventListener('click', closeModal);

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (overlay.getAttribute('data-open') !== 'true') return;

    if (e.key === 'Escape') {
      closeModal();
      return;
    }

    // Focus trap
    if (e.key === 'Tab') {
      const focusable = Array.from(getFocusableEls()).filter((el) => el.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  // Step navigation
  form.querySelectorAll('.js-next-step').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (validateStep(currentStep)) {
        goToStep(Math.min(currentStep + 1, TOTAL_STEPS));
      }
    });
  });

  form.querySelectorAll('.js-prev-step').forEach((btn) => {
    btn.addEventListener('click', () => {
      goToStep(Math.max(currentStep - 1, 1));
    });
  });

  // Inline validation on blur
  form.querySelectorAll('input[name], select[name], textarea[name]').forEach((field) => {
    if (validators[field.name]) {
      field.addEventListener('blur', () => validateField(field));
    }
  });

  // Final submit
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateStep(3)) return;

    const nameField = document.getElementById('fullName');
    const firstName = nameField.value.trim().split(' ')[0] || 'there';
    document.getElementById('confirmName').textContent = firstName;

    goToStep(4);
  });
}
