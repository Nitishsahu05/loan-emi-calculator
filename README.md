# Loan EMI Calculator

A responsive loan EMI calculator built with React and Vite. It accepts a loan amount, annual interest rate and tenure, then displays the estimated monthly EMI, total interest and total repayment.

## Features

- Loan amount, annual interest rate and tenure inputs
- Validation for empty, negative and invalid values
- Supports a 0% interest rate
- Monthly EMI, total interest and total repayment summary
- Principal-versus-interest visual breakdown
- Responsive layout and accessible form labels

## Run locally

You need Node.js 18 or later.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

## EMI formula

For a non-zero monthly interest rate:

`EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)`

Where:
- `P` is the principal loan amount
- `r` is the monthly interest rate (annual rate / 12 / 100)
- `n` is the number of monthly instalments (years × 12)

When the interest rate is zero, EMI is calculated as `P / n`.

## Project structure

```text
loan-emi-calculator/
├── index.html
├── package.json
├── README.md
└── src/
    ├── App.jsx
    ├── main.jsx
    └── styles.css
```

## Notes

This is an estimate for demonstration purposes. Actual lender calculations may differ due to fees, payment dates, rounding and loan-specific terms.
