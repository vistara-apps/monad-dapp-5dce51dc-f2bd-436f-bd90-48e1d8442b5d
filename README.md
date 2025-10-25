# Monad Mini-Game

A fun and rewarding mini-game built on Monad Testnet that leverages Web3 for unique ownership and incentives.

## Features

- **Dynamic Gameplay**: Click-based game with progressive difficulty and multipliers
- **NFT Rewards**: Earn and own unique NFT achievements as you level up
- **Player-Driven Economy**: Trade NFTs and earn MON tokens through gameplay
- **Real-time Stats**: Track your progress, balance, and achievements
- **Monad Integration**: Built on Monad's high-performance blockchain (10,000+ TPS, instant finality)

## Tech Stack

- Next.js 15 with App Router
- React 19
- Wagmi v2 for wallet connection
- Viem v2 for blockchain interactions
- TailwindCSS for styling
- TypeScript

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Create a `.env.local` file:
```bash
cp .env.local.example .env.local
```

3. Add your WalletConnect Project ID to `.env.local`

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## Monad Testnet Configuration

- Chain ID: 10143
- RPC: https://testnet.monad.xyz
- Explorer: https://explorer.monad.xyz
- Native Token: MON

## How to Play

1. Connect your wallet (MetaMask, WalletConnect, or Coinbase Wallet)
2. Switch to Monad Testnet when prompted
3. Click the game button to earn points
4. Build up your multiplier with consecutive clicks
5. Level up to unlock NFT rewards
6. Claim your NFTs and trade them with other players

## Smart Contract Integration

The game integrates with Monad Testnet for:
- NFT minting (ERC-721)
- Token transfers (MON)
- Asset ownership verification
- Marketplace transactions

## License

MIT
