# Loan EMI Calculator

A responsive React web component that calculates monthly loan EMI, total interest and total repayment.

## Features

- Inputs for loan amount, annual interest rate and tenure in months
- Input validation with helpful error messages
- EMI calculation using the standard reducing-balance formula
- Handles a 0% interest rate separately
- Displays monthly EMI, total interest and total payment
- Principal-versus-interest visual breakdown
- Responsive layout for desktop and mobile
- Reset button and accessible input labels

## Tech stack

- React
- JavaScript
- CSS
- Vite

## Run locally

You need Node.js and npm installed.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

To create a production build:

```bash
npm run build
```

## EMI formula

For a loan with a non-zero monthly interest rate:

`EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)`

Where:

- `P` = loan principal
- `r` = monthly interest rate (annual rate / 12 / 100)
- `n` = tenure in months

For a 0% interest rate, `EMI = P / n`.

## Validation rules

- Loan amount must be greater than 0 and no more than ₹10 crore.
- Annual interest rate must be between 0% and 100%.
- Tenure must be a whole number between 1 and 600 months.

## Notes

This is a sample task implementation for demonstration and learning. Results are estimates; actual lender calculations may differ due to fees, payment dates and rounding.
