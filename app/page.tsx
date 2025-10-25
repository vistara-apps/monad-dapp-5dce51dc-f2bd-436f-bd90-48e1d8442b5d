'use client';

import { useState } from 'react';
import { useAccount, useSendTransaction, useSwitchChain } from 'wagmi';
import { parseEther } from 'viem';
import { WalletConnect } from './components/WalletConnect';
import { GameCanvas } from './components/GameCanvas';
import { InventoryDisplay } from './components/InventoryDisplay';
import { RewardNotification } from './components/RewardNotification';
import { TransactionStatus } from './components/TransactionStatus';
import { monadTestnet } from './providers';
import { Asset } from './types/game';
import { TrophyIcon, CubeIcon, ChartBarIcon } from '@heroicons/react/24/outline';

export default function Home() {
  const { address, isConnected, chain } = useAccount();
  const { sendTransaction, data: txHash, isPending, isSuccess, isError } = useSendTransaction();
  const { switchChain } = useSwitchChain();
  const [currentScore, setCurrentScore] = useState(0);
  const [totalEarnings, setTotalEarnings] = useState(0);
  const [currentReward, setCurrentReward] = useState<{
    type: 'nft' | 'token';
    name: string;
    amount?: number;
  } | null>(null);
  const [showRewardModal, setShowRewardModal] = useState(false);
  const [activeTab, setActiveTab] = useState<'game' | 'inventory' | 'stats'>('game');

  // Mock inventory data
  const [inventory] = useState<Asset[]>([
    {
      assetId: '0x1234567890abcdef',
      contractAddress: '0xabcdef1234567890',
      ownerAddress: address || '',
      type: 'achievement',
      rarity: 'legendary',
      metadataURI: 'ipfs://...',
      mintTimestamp: Date.now(),
      name: 'First Victory',
      image: '',
    },
    {
      assetId: '0xfedcba0987654321',
      contractAddress: '0xabcdef1234567890',
      ownerAddress: address || '',
      type: 'item',
      rarity: 'epic',
      metadataURI: 'ipfs://...',
      mintTimestamp: Date.now(),
      name: 'Speed Boost',
      image: '',
    },
    {
      assetId: '0x1111222233334444',
      contractAddress: '0xabcdef1234567890',
      ownerAddress: address || '',
      type: 'character',
      rarity: 'rare',
      metadataURI: 'ipfs://...',
      mintTimestamp: Date.now(),
      name: 'Cosmic Explorer',
      image: '',
    },
  ]);

  const handleScoreUpdate = (score: number) => {
    setCurrentScore(score);
  };

  const handleLevelComplete = async () => {
    const reward = {
      type: 'token' as const,
      name: 'Level Complete Bonus',
      amount: 10,
    };
    setCurrentReward(reward);
    setShowRewardModal(true);
    setTotalEarnings((prev) => prev + 10);
  };

  const handleClaimReward = async () => {
    if (!isConnected || !address) return;

    if (chain?.id !== monadTestnet.id) {
      await switchChain({ chainId: monadTestnet.id });
    }

    // Simulate reward claim transaction
    sendTransaction({
      to: address,
      value: parseEther('0.01'),
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-gray-800 bg-surface">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-white">Monad Mini-Game</h1>
              <p className="text-gray-400 text-sm mt-1">
                Play, earn, and own your achievements
              </p>
            </div>
            <WalletConnect />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {!isConnected ? (
          <div className="bg-gray-800 rounded-lg border border-gray-700 p-12 text-center">
            <div className="max-w-md mx-auto">
              <div className="bg-purple-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <CubeIcon className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">
                Connect Your Wallet to Start
              </h2>
              <p className="text-gray-400 mb-6">
                Connect your wallet to play the game, earn rewards, and own your achievements
                on Monad Testnet.
              </p>
              <div className="bg-gray-900 p-4 rounded-lg border border-gray-700">
                <p className="text-sm text-gray-400 mb-2">Network: Monad Testnet</p>
                <p className="text-sm text-gray-400">Chain ID: 10143</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Stats Bar */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
                <div className="flex items-center gap-3">
                  <div className="bg-purple-600 p-3 rounded-lg">
                    <ChartBarIcon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Current Score</p>
                    <p className="text-2xl font-bold text-white">{currentScore}</p>
                  </div>
                </div>
              </div>
              <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
                <div className="flex items-center gap-3">
                  <div className="bg-yellow-600 p-3 rounded-lg">
                    <TrophyIcon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Total Earnings</p>
                    <p className="text-2xl font-bold text-white">{totalEarnings} MON</p>
                  </div>
                </div>
              </div>
              <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
                <div className="flex items-center gap-3">
                  <div className="bg-green-600 p-3 rounded-lg">
                    <CubeIcon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Assets Owned</p>
                    <p className="text-2xl font-bold text-white">{inventory.length}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Tab Navigation */}
            <div className="flex gap-2 border-b border-gray-700">
              <button
                onClick={() => setActiveTab('game')}
                className={`px-6 py-3 font-semibold transition-all duration-200 ${
                  activeTab === 'game'
                    ? 'text-purple-400 border-b-2 border-purple-400'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Game
              </button>
              <button
                onClick={() => setActiveTab('inventory')}
                className={`px-6 py-3 font-semibold transition-all duration-200 ${
                  activeTab === 'inventory'
                    ? 'text-purple-400 border-b-2 border-purple-400'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Inventory
              </button>
              <button
                onClick={() => setActiveTab('stats')}
                className={`px-6 py-3 font-semibold transition-all duration-200 ${
                  activeTab === 'stats'
                    ? 'text-purple-400 border-b-2 border-purple-400'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Stats
              </button>
            </div>

            {/* Tab Content */}
            <div className="mt-6">
              {activeTab === 'game' && (
                <div className="space-y-4">
                  <GameCanvas
                    onScoreUpdate={handleScoreUpdate}
                    onLevelComplete={handleLevelComplete}
                  />
                  {(isPending || isSuccess || isError) && (
                    <TransactionStatus
                      status={isPending ? 'pending' : isSuccess ? 'instant' : 'error'}
                      hash={txHash}
                      message={
                        isPending
                          ? 'Processing your reward claim...'
                          : isSuccess
                          ? 'Reward claimed successfully!'
                          : 'Transaction failed. Please try again.'
                      }
                    />
                  )}
                </div>
              )}

              {activeTab === 'inventory' && (
                <div>
                  <div className="mb-4">
                    <h2 className="text-2xl font-bold text-white mb-2">Your Assets</h2>
                    <p className="text-gray-400">
                      NFTs and achievements you've earned through gameplay
                    </p>
                  </div>
                  <InventoryDisplay assets={inventory} variant="grid" />
                </div>
              )}

              {activeTab === 'stats' && (
                <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
                  <h2 className="text-2xl font-bold text-white mb-6">Player Statistics</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <p className="text-sm text-gray-400 mb-2">Total Games Played</p>
                      <p className="text-3xl font-bold text-white">42</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-400 mb-2">Highest Score</p>
                      <p className="text-3xl font-bold text-purple-400">1,250</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-400 mb-2">Total MON Earned</p>
                      <p className="text-3xl font-bold text-yellow-400">{totalEarnings}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-400 mb-2">Achievements Unlocked</p>
                      <p className="text-3xl font-bold text-green-400">
                        {inventory.filter((a) => a.type === 'achievement').length}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Reward Notification */}
      {showRewardModal && currentReward && (
        <RewardNotification
          reward={currentReward}
          onClose={() => {
            setShowRewardModal(false);
            setCurrentReward(null);
            handleClaimReward();
          }}
          variant="modal"
        />
      )}

      {/* Footer */}
      <footer className="border-t border-gray-800 bg-surface mt-12">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex justify-between items-center">
            <p className="text-gray-400 text-sm">
              Built on Monad Testnet • Chain ID: 10143
            </p>
            <a
              href="https://docs.monad.xyz"
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-400 hover:text-purple-300 text-sm"
            >
              Documentation →
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
