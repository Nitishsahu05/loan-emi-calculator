import { useMemo, useState } from 'react';

const currency = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

function calculateEMI(principal, annualRate, months) {
  const monthlyRate = annualRate / 12 / 100;

  // At 0% interest, the principal is divided equally across all months.
  if (monthlyRate === 0) return principal / months;

  const factor = Math.pow(1 + monthlyRate, months);
  return (principal * monthlyRate * factor) / (factor - 1);
}

export default function App() {
  const [amount, setAmount] = useState('500000');
  const [rate, setRate] = useState('8.5');
  const [years, setYears] = useState('5');
  const [errors, setErrors] = useState({});

  const result = useMemo(() => {
    const principal = Number(amount);
    const annualRate = Number(rate);
    const tenureYears = Number(years);
    const months = tenureYears * 12;

    if (
      !Number.isFinite(principal) || principal <= 0 ||
      !Number.isFinite(annualRate) || annualRate < 0 ||
      !Number.isFinite(tenureYears) || tenureYears <= 0
    ) return null;

    const emi = calculateEMI(principal, annualRate, months);
    const totalPayment = emi * months;

    return {
      emi,
      totalInterest: totalPayment - principal,
      totalPayment,
      months,
    };
  }, [amount, rate, years]);

  function validateAndCalculate(event) {
    event.preventDefault();
    const nextErrors = {};
    const principal = Number(amount);
    const annualRate = Number(rate);
    const tenureYears = Number(years);

    if (amount.trim() === '' || !Number.isFinite(principal) || principal <= 0) {
      nextErrors.amount = 'Enter a loan amount greater than 0.';
    }
    if (rate.trim() === '' || !Number.isFinite(annualRate) || annualRate < 0) {
      nextErrors.rate = 'Enter a valid interest rate (0 or more).';
    }
    if (years.trim() === '' || !Number.isFinite(tenureYears) || tenureYears <= 0) {
      nextErrors.years = 'Enter a tenure greater than 0 years.';
    }

    setErrors(nextErrors);
  }

  function update(setter, field) {
    return (event) => {
      setter(event.target.value);
      setErrors((current) => ({ ...current, [field]: undefined }));
    };
  }

  const hasErrors = Object.values(errors).some(Boolean);
  const showResults = result && !hasErrors;

  return (
    <main className="page-shell">
      <section className="calculator" aria-labelledby="page-title">
        <header className="header">
          <div className="brand-mark" aria-hidden="true">₹</div>
          <div>
            <p className="eyebrow">PLAN YOUR FINANCES</p>
            <h1 id="page-title">Loan EMI Calculator</h1>
            <p className="subtitle">Know your monthly payment before you borrow.</p>
          </div>
        </header>

        <div className="content-grid">
          <form className="form-panel" onSubmit={validateAndCalculate} noValidate>
            <h2>Loan details</h2>

            <div className="field">
              <label htmlFor="amount">Loan amount</label>
              <div className="input-wrap">
                <span aria-hidden="true">₹</span>
                <input
                  id="amount"
                  type="number"
                  min="1"
                  step="any"
                  value={amount}
                  onChange={update(setAmount, 'amount')}
                  aria-invalid={Boolean(errors.amount)}
                  aria-describedby={errors.amount ? 'amount-error' : undefined}
                  placeholder="e.g. 500000"
                />
              </div>
              {errors.amount && <p className="error" id="amount-error">{errors.amount}</p>}
            </div>

            <div className="field">
              <label htmlFor="rate">Annual interest rate</label>
              <div className="input-wrap">
                <input
                  id="rate"
                  type="number"
                  min="0"
                  step="any"
                  value={rate}
                  onChange={update(setRate, 'rate')}
                  aria-invalid={Boolean(errors.rate)}
                  aria-describedby={errors.rate ? 'rate-error' : undefined}
                  placeholder="e.g. 8.5"
                />
                <span aria-hidden="true">%</span>
              </div>
              {errors.rate && <p className="error" id="rate-error">{errors.rate}</p>}
            </div>

            <div className="field">
              <label htmlFor="years">Loan tenure (in years)</label>
              <div className="input-wrap">
                <input
                  id="years"
                  type="number"
                  min="0.0834"
                  step="any"
                  value={years}
                  onChange={update(setYears, 'years')}
                  aria-invalid={Boolean(errors.years)}
                  aria-describedby={errors.years ? 'years-error' : undefined}
                  placeholder="e.g. 5"
                />
                <span>Years</span>
              </div>
              {errors.years && <p className="error" id="years-error">{errors.years}</p>}
            </div>

            <button type="submit">Calculate EMI <span aria-hidden="true">→</span></button>
            <p className="helper">Interest rate is annual. Tenure is converted into monthly instalments.</p>
          </form>

          <section className="results-panel" aria-live="polite" aria-label="EMI calculation results">
            <div className="result-heading">
              <div>
                <p className="eyebrow">YOUR ESTIMATE</p>
                <h2>Repayment summary</h2>
              </div>
              <span className="result-icon" aria-hidden="true">↗</span>
            </div>

            {showResults ? (
              <>
                <div className="emi-card">
                  <p>Monthly EMI</p>
                  <strong>{currency.format(result.emi)}</strong>
                  <span>For {result.months.toLocaleString('en-IN')} monthly payments</span>
                </div>
                <div className="summary-row">
                  <span>Principal amount</span>
                  <strong>{currency.format(Number(amount))}</strong>
                </div>
                <div className="summary-row">
                  <span>Total interest</span>
                  <strong>{currency.format(result.totalInterest)}</strong>
                </div>
                <div className="summary-row total-row">
                  <span>Total repayment</span>
                  <strong>{currency.format(result.totalPayment)}</strong>
                </div>
                <div className="breakdown" aria-label="Principal and interest breakdown">
                  <div className="breakdown-bar">
                    <span style={{ width: `${(Number(amount) / result.totalPayment) * 100}%` }} />
                  </div>
                  <div className="legend">
                    <span><i className="principal-dot" /> Principal</span>
                    <span><i className="interest-dot" /> Interest</span>
                  </div>
                </div>
              </>
            ) : (
              <div className="empty-state">
                <span aria-hidden="true">↗</span>
                <p>Enter valid loan details and calculate to see your EMI breakdown.</p>
              </div>
            )}
          </section>
        </div>
        <footer>Estimate only. Actual lender payments may vary due to fees, rounding and loan terms.</footer>
      </section>
    </main>
  );
}