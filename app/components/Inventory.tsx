'use client';

import { useState } from 'react';
import { CubeIcon, SparklesIcon, TrophyIcon, StarIcon } from '@heroicons/react/24/solid';

interface NFTAsset {
  id: string;
  name: string;
  type: 'character' | 'item' | 'achievement';
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  level: number;
}

export default function Inventory() {
  const [assets] = useState<NFTAsset[]>([
    {
      id: '1',
      name: 'Starter Badge',
      type: 'achievement',
      rarity: 'common',
      level: 1,
    },
    {
      id: '2',
      name: 'Speed Boost',
      type: 'item',
      rarity: 'rare',
      level: 1,
    },
    {
      id: '3',
      name: 'Level 5 Trophy',
      type: 'achievement',
      rarity: 'epic',
      level: 5,
    },
  ]);

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common':
        return 'from-gray-500 to-gray-600';
      case 'rare':
        return 'from-blue-500 to-blue-600';
      case 'epic':
        return 'from-purple-500 to-purple-600';
      case 'legendary':
        return 'from-yellow-500 to-yellow-600';
      default:
        return 'from-gray-500 to-gray-600';
    }
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'character':
        return <SparklesIcon className="w-8 h-8" />;
      case 'item':
        return <CubeIcon className="w-8 h-8" />;
      case 'achievement':
        return <TrophyIcon className="w-8 h-8" />;
      default:
        return <StarIcon className="w-8 h-8" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold mb-1">Your Collection</h2>
          <p className="text-gray-400 text-sm">
            {assets.length} NFT{assets.length !== 1 ? 's' : ''} owned
          </p>
        </div>
        <div className="bg-gray-800 rounded-lg px-4 py-2 border border-gray-700">
          <div className="text-sm text-gray-400">Total Value</div>
          <div className="text-lg font-semibold text-purple-400">
            {(assets.length * 0.1).toFixed(2)} MON
          </div>
        </div>
      </div>

      {assets.length === 0 ? (
        <div className="bg-gray-800 rounded-lg p-12 border border-gray-700 text-center">
          <CubeIcon className="w-16 h-16 text-gray-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">No Assets Yet</h3>
          <p className="text-gray-400">
            Play the game and level up to earn your first NFT!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {assets.map((asset) => (
            <div
              key={asset.id}
              className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden hover:border-purple-500 transition-colors group"
            >
              <div className={`bg-gradient-to-br ${getRarityColor(asset.rarity)} p-8 flex items-center justify-center`}>
                <div className="text-white group-hover:scale-110 transition-transform">
                  {getIcon(asset.type)}
                </div>
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-semibold text-white mb-1">{asset.name}</h3>
                    <div className="flex items-center gap-2">
                      <span className="text-xs px-2 py-1 rounded bg-gray-700 text-gray-300 capitalize">
                        {asset.type}
                      </span>
                      <span className={`text-xs px-2 py-1 rounded capitalize ${
                        asset.rarity === 'legendary' ? 'bg-yellow-500 bg-opacity-20 text-yellow-400' :
                        asset.rarity === 'epic' ? 'bg-purple-500 bg-opacity-20 text-purple-400' :
                        asset.rarity === 'rare' ? 'bg-blue-500 bg-opacity-20 text-blue-400' :
                        'bg-gray-700 text-gray-300'
                      }`}>
                        {asset.rarity}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-gray-400">Level</div>
                    <div className="text-lg font-bold text-purple-400">{asset.level}</div>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-700 flex gap-2">
                  <button className="flex-1 bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded text-sm transition-colors">
                    View Details
                  </button>
                  <button className="flex-1 bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded text-sm transition-colors">
                    Trade
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="bg-gray-800 bg-opacity-50 rounded-lg p-4 border border-gray-700">
        <div className="text-sm text-gray-400">
          <strong className="text-white">NFT Ownership:</strong> All assets are stored on Monad Testnet 
          as ERC-721 tokens. You have full ownership and can trade them on compatible marketplaces.
        </div>
      </div>
    </div>
  );
}
