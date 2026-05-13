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

### Install Node.js with NVM (Recommended)

**What is NVM?**
NVM (Node Version Manager) allows you to install and manage multiple Node.js versions easily.

**Install NVM:**
```bash
# macOS/Linux
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash

# Windows
# Download and install from: https://github.com/coreybutler/nvm-windows/releases

# After installation, restart your terminal
```

**Install Node.js with NVM:**
```bash
# Install Node.js 20 (LTS)
nvm install 20

# Use Node.js 20
nvm use 20

# Set Node.js 20 as default
nvm alias default 20

# Verify installation
node --version  # Should show v20.x.x
npm --version   # Should show 10.x.x
```

**Alternative: Direct Installation**
If you prefer not to use NVM, you can download Node.js directly from:
- Official website: https://nodejs.org
- Download Node.js 20.x LTS version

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
