// calculator.js — real-time pricing engine

const RATES = {
  baseBedroom: 25,   // per bedroom beyond the first
  baseBathroom: 18,  // per bathroom beyond the first
  basePrice: 89,     // 1 bed / 1 bath standard baseline
  serviceMultiplier: {
    standard: 1,
    deep: 1.65,
    moveout: 1.95,
  },
  frequencyDiscount: {
    onetime: 0,
    biweekly: 0.10,
    weekly: 0.15,
  },
  frequencyLabel: {
    onetime: 'One-Time',
    biweekly: 'Bi-Weekly (10% off)',
    weekly: 'Weekly (15% off)',
  },
  serviceLabel: {
    standard: 'Standard Clean',
    deep: 'Deep Clean',
    moveout: 'Move-In / Move-Out',
  },
};

const state = {
  bedrooms: 1,
  bathrooms: 1,
  serviceType: 'standard',
  frequency: 'onetime',
  extras: [], // { label, price }
};

function formatCurrency(n) {
  return `$${Math.round(n).toLocaleString('en-US')}`;
}

function computePrice() {
  const bedroomAdd = (state.bedrooms - 1) * RATES.baseBedroom;
  const bathroomAdd = (state.bathrooms - 1) * RATES.baseBathroom;
  const base = RATES.basePrice + bedroomAdd + bathroomAdd;
  const serviceAdjusted = base * RATES.serviceMultiplier[state.serviceType];
  const extrasTotal = state.extras.reduce((sum, e) => sum + e.price, 0);
  const subtotal = serviceAdjusted + extrasTotal;
  const discount = subtotal * RATES.frequencyDiscount[state.frequency];
  const total = subtotal - discount;
  return {
    base,
    serviceAdjusted,
    extrasTotal,
    discount,
    total,
  };
}

function renderSummary() {
  const { base, serviceAdjusted, extrasTotal, discount, total } = computePrice();

  const totalEl = document.getElementById('calcTotal');
  const freqNoteEl = document.getElementById('calcFrequencyNote');
  const listEl = document.getElementById('calcSummaryList');
  if (!totalEl || !listEl) return;

  totalEl.textContent = formatCurrency(total);
  freqNoteEl.textContent = state.frequency === 'onetime' ? 'per visit' : 'per visit, recurring';

  const rows = [];
  rows.push(`<li><span>Base (${state.bedrooms} bed / ${state.bathrooms} bath)</span><span>${formatCurrency(base)}</span></li>`);
  rows.push(`<li><span>${RATES.serviceLabel[state.serviceType]}</span><span>${formatCurrency(serviceAdjusted)}</span></li>`);

  if (state.extras.length) {
    state.extras.forEach((e) => {
      rows.push(`<li><span>+ ${e.label}</span><span>${formatCurrency(e.price)}</span></li>`);
    });
  }

  if (discount > 0) {
    rows.push(`<li><span>${RATES.frequencyLabel[state.frequency]}</span><span>−${formatCurrency(discount)}</span></li>`);
  }

  listEl.innerHTML = rows.join('');

  syncModalRecap(total);
}

function syncModalRecap(total) {
  const recapService = document.getElementById('recapService');
  const recapSize = document.getElementById('recapSize');
  const recapFrequency = document.getElementById('recapFrequency');
  const recapTotal = document.getElementById('recapTotal');
  if (!recapService) return;

  recapService.textContent = RATES.serviceLabel[state.serviceType];
  recapSize.textContent = `${state.bedrooms} bed / ${state.bathrooms} bath`;
  recapFrequency.textContent = RATES.frequencyLabel[state.frequency];
  recapTotal.textContent = formatCurrency(total);
}

function updateExtras() {
  const checked = document.querySelectorAll('#calcForm input[name="extras"]:checked');
  state.extras = Array.from(checked).map((el) => ({
    label: el.closest('.check-card').textContent.trim(),
    price: Number(el.dataset.price || 0),
  }));
}

export function initCalculator() {
  const form = document.getElementById('calcForm');
  if (!form) return;

  // Steppers
  form.querySelectorAll('.js-step').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.target; // bedrooms | bathrooms
      const dir = Number(btn.dataset.dir);
      const min = 1;
      const max = target === 'bedrooms' ? 8 : 6;
      state[target] = Math.min(max, Math.max(min, state[target] + dir));
      document.getElementById(`${target}Output`).textContent = state[target];
      renderSummary();
    });
  });

  // Radios (service type + frequency)
  form.addEventListener('change', (e) => {
    if (e.target.name === 'serviceType') {
      state.serviceType = e.target.value;
      renderSummary();
    }
    if (e.target.name === 'frequency') {
      state.frequency = e.target.value;
      renderSummary();
    }
    if (e.target.name === 'extras') {
      updateExtras();
      renderSummary();
    }
  });

  renderSummary();
}

export function getCalculatorState() {
  const { total } = computePrice();
  return {
    ...state,
    serviceLabel: RATES.serviceLabel[state.serviceType],
    frequencyLabel: RATES.frequencyLabel[state.frequency],
    total,
  };
}
