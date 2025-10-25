'use client';

import { useState } from 'react';
import { useAccount } from 'wagmi';
import WalletConnect from './components/WalletConnect';
import GameCanvas from './components/GameCanvas';
import Inventory from './components/Inventory';
import PlayerStats from './components/PlayerStats';
import { ArrowPathIcon, TrophyIcon, CubeIcon } from '@heroicons/react/24/outline';

export default function Home() {
  const { isConnected } = useAccount();
  const [activeTab, setActiveTab] = useState<'game' | 'inventory'>('game');

  if (!isConnected) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6">
        <div className="max-w-md w-full">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-purple-500 bg-opacity-20 mb-6">
              <TrophyIcon className="w-10 h-10 text-purple-500" />
            </div>
            <h1 className="text-4xl font-semibold mb-4 bg-gradient-to-r from-purple-400 to-yellow-400 bg-clip-text text-transparent">
              Monad Mini-Game
            </h1>
            <p className="text-gray-400 text-lg mb-8">
              Play, earn, and own your achievements on Monad's high-performance blockchain
            </p>
          </div>
          <WalletConnect />
          <div className="mt-8 grid grid-cols-3 gap-4 text-center">
            <div className="bg-gray-800 bg-opacity-50 rounded-lg p-4">
              <div className="text-2xl font-bold text-purple-400 mb-1">10,000+</div>
              <div className="text-xs text-gray-400">TPS</div>
            </div>
            <div className="bg-gray-800 bg-opacity-50 rounded-lg p-4">
              <div className="text-2xl font-bold text-yellow-400 mb-1">Instant</div>
              <div className="text-xs text-gray-400">Finality</div>
            </div>
            <div className="bg-gray-800 bg-opacity-50 rounded-lg p-4">
              <div className="text-2xl font-bold text-green-400 mb-1">Ultra-Low</div>
              <div className="text-xs text-gray-400">Gas Fees</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <header className="border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-yellow-500 flex items-center justify-center">
                <CubeIcon className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-xl font-semibold">Monad Mini-Game</h1>
            </div>
            <WalletConnect />
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="bg-gray-900 rounded-lg border border-gray-800 overflow-hidden">
              <div className="border-b border-gray-800">
                <div className="flex">
                  <button
                    onClick={() => setActiveTab('game')}
                    className={`flex-1 px-6 py-4 text-sm font-medium transition-colors ${
                      activeTab === 'game'
                        ? 'bg-gray-800 text-white border-b-2 border-purple-500'
                        : 'text-gray-400 hover:text-white hover:bg-gray-800 hover:bg-opacity-50'
                    }`}
                  >
                    <div className="flex items-center justify-center gap-2">
                      <ArrowPathIcon className="w-4 h-4" />
                      Game
                    </div>
                  </button>
                  <button
                    onClick={() => setActiveTab('inventory')}
                    className={`flex-1 px-6 py-4 text-sm font-medium transition-colors ${
                      activeTab === 'inventory'
                        ? 'bg-gray-800 text-white border-b-2 border-purple-500'
                        : 'text-gray-400 hover:text-white hover:bg-gray-800 hover:bg-opacity-50'
                    }`}
                  >
                    <div className="flex items-center justify-center gap-2">
                      <CubeIcon className="w-4 h-4" />
                      Inventory
                    </div>
                  </button>
                </div>
              </div>
              <div className="p-6">
                {activeTab === 'game' ? <GameCanvas /> : <Inventory />}
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <PlayerStats />
          </div>
        </div>
      </div>
    </div>
  );
}
