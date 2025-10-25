'use client';

import { Asset } from '../types/game';
import { CubeIcon, TrophyIcon, SparklesIcon } from '@heroicons/react/24/outline';

interface InventoryDisplayProps {
  assets: Asset[];
  variant?: 'grid' | 'list';
}

export function InventoryDisplay({ assets, variant = 'grid' }: InventoryDisplayProps) {
  const getIcon = (type: Asset['type']) => {
    switch (type) {
      case 'character':
        return <CubeIcon className="w-6 h-6" />;
      case 'achievement':
        return <TrophyIcon className="w-6 h-6" />;
      case 'item':
        return <SparklesIcon className="w-6 h-6" />;
    }
  };

  const getRarityColor = (rarity: Asset['rarity']) => {
    switch (rarity) {
      case 'common':
        return 'border-gray-500 bg-gray-800';
      case 'rare':
        return 'border-blue-500 bg-blue-900/20';
      case 'epic':
        return 'border-purple-500 bg-purple-900/20';
      case 'legendary':
        return 'border-yellow-500 bg-yellow-900/20';
    }
  };

  if (assets.length === 0) {
    return (
      <div className="bg-gray-800 p-8 rounded-lg border border-gray-700 text-center">
        <p className="text-gray-400">No assets yet. Play the game to earn rewards!</p>
      </div>
    );
  }

  if (variant === 'list') {
    return (
      <div className="space-y-2">
        {assets.map((asset) => (
          <div
            key={asset.assetId}
            className={`flex items-center gap-4 p-4 rounded-lg border-2 ${getRarityColor(
              asset.rarity
            )}`}
          >
            <div className="text-purple-400">{getIcon(asset.type)}</div>
            <div className="flex-1">
              <h3 className="font-semibold text-white">{asset.name}</h3>
              <p className="text-sm text-gray-400 capitalize">
                {asset.type} • {asset.rarity}
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-500 font-mono">
                #{asset.assetId.slice(0, 8)}
              </p>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {assets.map((asset) => (
        <div
          key={asset.assetId}
          className={`p-4 rounded-lg border-2 ${getRarityColor(
            asset.rarity
          )} hover:shadow-lg transition-all duration-200`}
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="text-purple-400">{getIcon(asset.type)}</div>
            <div className="flex-1">
              <h3 className="font-semibold text-white">{asset.name}</h3>
              <p className="text-xs text-gray-400 capitalize">{asset.rarity}</p>
            </div>
          </div>
          <div className="bg-gray-900 p-3 rounded-md">
            <p className="text-xs text-gray-500 font-mono">
              Token ID: #{asset.assetId.slice(0, 12)}...
            </p>
            <p className="text-xs text-gray-500 mt-1 capitalize">Type: {asset.type}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
