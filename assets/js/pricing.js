const PRICING_MATRIX = {
  baseRates: { starter: 29, pro: 79, enterprise: 199 },
  currencies: {
    USD: { symbol: '$', targetMultiplier: 1.0 },
    INR: { symbol: '₹', targetMultiplier: 83.5 },
    EUR: { symbol: '€', targetMultiplier: 0.93 }
  },
  discountRateMultiplier: 0.80
};

let stateBillingIsAnnual = false;
let stateActiveCurrency = 'USD';

function computeIsolatedPricingMatrix() {
  const activeCurrencyConfig = PRICING_MATRIX.currencies[stateActiveCurrency];
  const tierKeys = ['starter', 'pro', 'enterprise'];
  
  tierKeys.forEach(tier => {
    const structuralTextNode = document.getElementById(`price-node-${tier}`);
    if (!structuralTextNode) return;
    
    let rawCalculatedOutput = PRICING_MATRIX.baseRates[tier] * activeCurrencyConfig.targetMultiplier;
    if (stateBillingIsAnnual) rawCalculatedOutput *= PRICING_MATRIX.discountRateMultiplier;
    
    structuralTextNode.textContent = `${activeCurrencyConfig.symbol}${Math.round(rawCalculatedOutput)}${stateBillingIsAnnual ? '/yr' : '/mo'}`;
  });
}

const domCycleBtn = document.getElementById('cycle-trigger');
const domCurrencyDropdown = document.getElementById('currency-menu');

if (domCycleBtn && domCurrencyDropdown) {
  domCycleBtn.addEventListener('click', () => {
    stateBillingIsAnnual = !stateBillingIsAnnual;
    domCycleBtn.textContent = `Cycle: ${stateBillingIsAnnual ? 'Annual (-20%)' : 'Monthly'}`;
    computeIsolatedPricingMatrix();
  });
  domCurrencyDropdown.addEventListener('change', (e) => {
    stateActiveCurrency = e.target.value;
    computeIsolatedPricingMatrix();
  });
}
