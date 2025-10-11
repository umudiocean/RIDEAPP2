# RIDE — Crypto Ride-Sharing Platform

**Austin, Texas-based Web3 ride-sharing platform with secure escrow payments**

## 🚀 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Web3**: wagmi + viem + Web3Modal v4
- **Blockchain**: Binance Smart Chain (BSC)
- **Icons**: lucide-react
- **Language**: TypeScript

## 🌟 Features

- ✨ **Dark Mode Design**: Ultra-premium dark theme with #62CBC1 (turquoise) and #DBC658 (gold) accents
- 🔗 **Web3 Integration**: Connect MetaMask, Trust Wallet, Coinbase Wallet
- 🔒 **BSC Network Guard**: Auto-detect and switch to BSC network
- 📱 **Fully Responsive**: Mobile-first design for all screen sizes
- 🎭 **Smooth Animations**: Framer Motion powered transitions and effects
- ⚡ **Edge Runtime API**: Fast beta registration endpoint
- 🎯 **SEO Optimized**: Complete meta tags and Open Graph support

## 📦 Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 🔧 Configuration

### Web3 Setup

The app uses WalletConnect v2 with the following configuration:

- **Project ID**: `c1814df663b82b65bb5927ad59566843`
- **Supported Chains**: BSC Mainnet (56), BSC Testnet (97)
- **RIDE Token**: `0x5887c003844214cce2206883feaa2c647db84444`

Edit `app/config/web3.ts` to modify Web3 settings.

### Environment Variables

Create a `.env.local` file (optional):

```env
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=c1814df663b82b65bb5927ad59566843
```

## 📁 Project Structure

```
ride-landing/
├── app/
│   ├── api/
│   │   └── subscribe/
│   │       └── route.ts          # Beta subscription endpoint
│   ├── config/
│   │   └── web3.ts               # Web3 configuration
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout with metadata
│   ├── page.tsx                  # Main landing page
│   └── providers.tsx             # Web3 providers wrapper
├── public/
│   └── favicon.ico               # Favicon
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## 🎨 Design System

### Colors

- **Background**: `#0B0F14`
- **Surface**: `#11161C`
- **Primary**: `#62CBC1` (Turquoise)
- **Secondary**: `#DBC658` (Gold)
- **Text Primary**: `#E6E8EC`
- **Text Secondary**: `#9AA3AE`

### Typography

- **Font Family**: SF Pro Display, SF Pro Text, Inter, system-ui

### Border Radius

- `xl`: 16px
- `2xl`: 20px
- `3xl`: 24px

## 🔗 Links

- **Website**: [https://ride.app](https://ride.app) (placeholder)
- **Twitter**: Coming soon
- **Discord**: Coming soon
- **Telegram**: Coming soon

## 📄 License

© 2025 RIDE Labs. All rights reserved.

## 🚧 Roadmap

- **Q4 2025**: MVP Web Launch, Closed Beta, Escrow Contract (BSC Testnet)
- **Q1 2026**: iOS/Android Beta, Fiat-to-RIDE On-Ramp, Dispute Center
- **Q2 2026**: Oracle Auto-Completion, 3+ Pilot Cities, Loyalty Program
- **Q3 2026**: Enterprise Partnerships, Insurance, Public Launch

## 🤝 Contributing

This is a proprietary project. For collaboration inquiries, please contact the RIDE Labs team.

---

Built with ❤️ in Austin, Texas

