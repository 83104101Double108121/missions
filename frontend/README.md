# E-commerce Product Detail Page (PDP)

A fully functional Product Detail Page built with Next.js, TypeScript, and Tailwind CSS. This project demonstrates strong TypeScript typing and implements a complete e-commerce PDP with variant selection, quantity control, and add-to-cart functionality.

## Project Structure

```
frontend/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Home page (PDP entry point)
│   └── globals.css         # Global styles with Tailwind
├── components/
│   ├── ProductDetailPage.tsx   # Main PDP component with all logic
│   ├── ProductImage.tsx        # Product image display
│   ├── ProductInfo.tsx         # Product name, price, stock info
│   ├── VariantSelector.tsx     # Color and size selection
│   ├── QuantitySelector.tsx    # Quantity control with limits
│   ├── AddToCartButton.tsx     # Add to cart button with loading state
│   ├── CartBadge.tsx           # Cart count badge in header
│   ├── LoadingSpinner.tsx      # Loading state indicator
│   └── ErrorMessage.tsx       # Error display with retry option
├── lib/
│   └── mockData.ts        # Mock API functions and data
├── types/
│   └── index.ts           # TypeScript type definitions
├── package.json           # Dependencies and scripts
├── tsconfig.json          # TypeScript configuration
├── tailwind.config.ts     # Tailwind CSS configuration
├── postcss.config.js      # PostCSS configuration
└── next.config.js         # Next.js configuration
```

## Prerequisites
- Node.js >= 20.20.2
- npm >= 10.8.2

## Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)
