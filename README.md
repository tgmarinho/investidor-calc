# Investor Calculator

A school-style financial calculator built with Next.js, React, and shadcn/ui. It mirrors the [CVM Investor Calculator](https://www.gov.br/investidor/pt-br/ferramentas/calculadora-do-investidor) (Brazil's securities regulator) in a modern web interface.

**Live demo:** https://tgmarinho.github.io/investidor-calc/

![Next.js](https://img.shields.io/badge/Next.js-15-000000?logo=next.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-38BDF8?logo=tailwindcss&logoColor=white)
![shadcn/ui](https://img.shields.io/badge/shadcn/ui-000000?logo=shadcnui&logoColor=white)

## Features

The calculator is split into tabs:

- **Basic** — arithmetic calculator with a numeric keypad.
- **Financial** — PMT, present value, future value, number of periods, interest rate, IRR, and NPV.
- **Loans** — Price (fixed installments) and SAC (constant amortization) simulations, with a full payment table and summary.
- **Budget** — track income and expenses by category, with an automatic balance.
- **Advanced** — successive markups and discounts, product of factors, and accumulated price indexes.

It is responsive, works offline once loaded, and ships with a dark theme.

## Stack

Next.js 15 (App Router), TypeScript, Tailwind CSS, shadcn/ui, and Lucide icons.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## About the CVM calculator

This project is inspired by the official [CVM Investor Calculator](https://www.gov.br/investidor/pt-br/ferramentas/calculadora-do-investidor), a free educational tool. It offers the same set of functions in a web app.

## License

MIT. Built for educational purposes.
