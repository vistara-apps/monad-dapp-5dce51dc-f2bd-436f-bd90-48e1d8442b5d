# Monad Mini-Game

A fun and rewarding mini-game built on Monad Testnet with Web3 ownership and tokenized rewards.

## Features

- **Dynamic Gameplay**: Interactive game with collectibles and obstacles
- **Web3 Integration**: Connect wallet and interact with Monad blockchain
- **NFT Ownership**: Earn and own in-game assets as NFTs
- **Token Rewards**: Earn MON tokens through gameplay
- **Player Progression**: Level up and unlock new content
- **Real-time Stats**: Track your performance and earnings

## Tech Stack

- Next.js 15 with App Router
- React 19
- Wagmi v2 for wallet connection
- Viem v2 for blockchain interactions
- Tailwind CSS for styling
- TypeScript

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Create `.env.local` file:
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

1. Connect your wallet (MetaMask, WalletConnect, etc.)
2. Ensure you're on Monad Testnet
3. Click "Start Game" to begin
4. Click to move your character and collect yellow coins
5. Avoid red obstacles
6. Complete levels to earn MON tokens and NFT rewards
7. View your assets in the Inventory tab

## Smart Contract Integration

The game integrates with Monad smart contracts for:
- NFT minting (ERC-721)
- Token rewards (ERC-20)
- Achievement tracking
- Player progression

## License

MIT
