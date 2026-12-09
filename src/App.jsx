import React, { useMemo, useState } from "react";

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

function calculateEmi(principal, annualRate, months) {
  const monthlyRate = annualRate / 12 / 100;

  // At 0% interest, the principal is divided equally across all months.
  if (monthlyRate === 0) {
    return principal / months;
  }

  const factor = Math.pow(1 + monthlyRate, months);
  return (principal * monthlyRate * factor) / (factor - 1);
}

export default function App() {
  const [amount, setAmount] = useState("500000");
  const [rate, setRate] = useState("8.5");
  const [tenure, setTenure] = useState("60");
  const [submitted, setSubmitted] = useState(true);

  const errors = useMemo(() => {
    const result = {};
    const principal = Number(amount);
    const annualRate = Number(rate);
    const months = Number(tenure);

    if (amount.trim() === "" || !Number.isFinite(principal) || principal <= 0) {
      result.amount = "Enter a loan amount greater than 0.";
    } else if (principal > 100000000) {
      result.amount = "Loan amount must not exceed ₹10 crore.";
    }

    if (rate.trim() === "" || !Number.isFinite(annualRate) || annualRate < 0) {
      result.rate = "Enter an interest rate of 0% or more.";
    } else if (annualRate > 100) {
      result.rate = "Interest rate cannot exceed 100%.";
    }

    if (tenure.trim() === "" || !Number.isInteger(months) || months < 1) {
      result.tenure = "Enter a whole number of months (minimum 1).";
    } else if (months > 600) {
      result.tenure = "Tenure cannot exceed 600 months (50 years).";
    }

    return result;
  }, [amount, rate, tenure]);

  const result = useMemo(() => {
    if (Object.keys(errors).length > 0) return null;

    const principal = Number(amount);
    const annualRate = Number(rate);
    const months = Number(tenure);
    const emi = calculateEmi(principal, annualRate, months);
    const totalPayment = emi * months;

    return {
      emi,
      totalPayment,
      totalInterest: totalPayment - principal,
    };
  }, [amount, rate, tenure, errors]);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  function handleReset() {
    setAmount("500000");
    setRate("8.5");
    setTenure("60");
    setSubmitted(true);
  }

  return (
    <main className="page-shell">
      <section className="calculator" aria-labelledby="page-title">
        <div className="intro">
          <p className="eyebrow">PLAN YOUR REPAYMENTS</p>
          <h1 id="page-title">Loan EMI Calculator</h1>
          <p className="subtitle">
            Estimate your monthly payment and understand the total cost of your loan.
          </p>
        </div>

        <div className="content-grid">
          <form className="input-panel" onSubmit={handleSubmit} noValidate>
            <div className="section-heading">
              <h2>Loan details</h2>
              <span className="step-label">INPUTS</span>
            </div>

            <div className="field">
              <label htmlFor="amount">Loan amount (₹)</label>
              <input
                id="amount"
                type="number"
                min="1"
                max="100000000"
                step="1000"
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
                aria-invalid={Boolean(errors.amount)}
                aria-describedby={errors.amount ? "amount-error" : "amount-help"}
              />
              {errors.amount ? (
                <p className="error" id="amount-error">{errors.amount}</p>
              ) : (
                <p className="help" id="amount-help">From ₹1 up to ₹10 crore</p>
              )}
            </div>

            <div className="field">
              <label htmlFor="rate">Annual interest rate (%)</label>
              <div className="input-suffix">
                <input
                  id="rate"
                  type="number"
                  min="0"
                  max="100"
                  step="0.01"
                  value={rate}
                  onChange={(event) => setRate(event.target.value)}
                  aria-invalid={Boolean(errors.rate)}
                  aria-describedby={errors.rate ? "rate-error" : "rate-help"}
                />
                <span aria-hidden="true">%</span>
              </div>
              {errors.rate ? (
                <p className="error" id="rate-error">{errors.rate}</p>
              ) : (
                <p className="help" id="rate-help">Enter 0% to 100% per year</p>
              )}
            </div>

            <div className="field">
              <label htmlFor="tenure">Loan tenure (months)</label>
              <input
                id="tenure"
                type="number"
                min="1"
                max="600"
                step="1"
                value={tenure}
                onChange={(event) => setTenure(event.target.value)}
                aria-invalid={Boolean(errors.tenure)}
                aria-describedby={errors.tenure ? "tenure-error" : "tenure-help"}
              />
              {errors.tenure ? (
                <p className="error" id="tenure-error">{errors.tenure}</p>
              ) : (
                <p className="help" id="tenure-help">1 to 600 months</p>
              )}
            </div>

            <div className="actions">
              <button className="primary-button" type="submit">Calculate EMI</button>
              <button className="reset-button" type="button" onClick={handleReset}>Reset</button>
            </div>
          </form>

          <section className="result-panel" aria-live="polite" aria-labelledby="result-title">
            <div className="section-heading">
              <h2 id="result-title">Your estimate</h2>
              <span className="step-label">RESULTS</span>
            </div>

            {result ? (
              <>
                <div className="emi-highlight">
                  <p className="result-caption">Monthly EMI</p>
                  <p className="emi-value">{currency.format(result.emi)}</p>
                  <p className="result-note">Estimated monthly repayment</p>
                </div>

                <div className="result-row">
                  <span>Total interest</span>
                  <strong>{currency.format(result.totalInterest)}</strong>
                </div>
                <div className="result-row">
                  <span>Total payment</span>
                  <strong>{currency.format(result.totalPayment)}</strong>
                </div>

                <div className="breakdown" aria-label="Payment breakdown">
                  <div className="breakdown-bar">
                    <span
                      className="principal-part"
                      style={{
                        width: `${(Number(amount) / result.totalPayment) * 100}%`,
                      }}
                    />
                    <span className="interest-part" />
                  </div>
                  <div className="legend">
                    <span><i className="dot principal-dot" /> Principal</span>
                    <span><i className="dot interest-dot" /> Interest</span>
                  </div>
                </div>
              </>
            ) : (
              <div className="empty-state">
                <div className="empty-icon" aria-hidden="true">₹</div>
                <h3>Check your loan details</h3>
                <p>Correct the highlighted fields to see your EMI estimate.</p>
              </div>
            )}
          </section>
        </div>

        <p className="disclaimer">
          This calculator provides an estimate for learning and planning purposes.
          Actual payments may vary based on lender terms, fees and rounding.
        </p>
      </section>
    </main>
  );
}
