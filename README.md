# Dynamic Product Dashboard

A React + Vite shopping dashboard that renders product cards dynamically, supports controlled search/filter inputs, and lets users add new items with a controlled form.

## Features

- Iterative rendering of product cards from a data array
- Controlled search input (updates the list while typing)
- Controlled category filter select
- Controlled add-item form with submit handling
- Conditional rendering for:
  - Empty product lists
  - Product availability status
  - Out-of-stock messaging
- Availability filter toggle (`Show In-Stock Only`)
- Styling with CSS Modules and Material UI

## Component Tree

- `App`
- `SearchFilter`
- `ItemForm`
- `ProductList`
- `ProductCard`

## Project Structure

- `src/App.jsx`: Main dashboard container, state, filter logic, and callbacks
- `src/components/SearchFilter.jsx`: Controlled search + category filter inputs
- `src/components/ItemForm.jsx`: Controlled form to add new shopping items
- `src/components/ProductList.jsx`: Product list iteration and conditional states
- `src/components/ProductCard.jsx`: Individual card display
- `src/styles/ProductCard.module.css`: Card styles and out-of-stock styling
- `src/setupTests.js`: Jest/RTL setup

## Setup

```bash
npm install
```

## Run Locally

```bash
npm run dev
```

## Run Tests

```bash
npm test
```

## Build

```bash
npm run build
```
