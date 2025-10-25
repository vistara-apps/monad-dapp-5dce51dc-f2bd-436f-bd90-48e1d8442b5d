'use client';

import { useAccount, useBalance } from 'wagmi';
import { monadTestnet } from '../providers';
import { 
  UserCircleIcon, 
  CurrencyDollarIcon, 
  ChartBarIcon,
  FireIcon 
} from '@heroicons/react/24/outline';

export default function PlayerStats() {
  const { address } = useAccount();
  const { data: balance } = useBalance({
    address: address,
    chainId: monadTestnet.id,
  });

  const stats = [
    { label: 'Total Games', value: '12', icon: ChartBarIcon },
    { label: 'Win Rate', value: '75%', icon: FireIcon },
    { label: 'NFTs Owned', value: '3', icon: UserCircleIcon },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-gray-900 rounded-lg border border-gray-800 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-yellow-500 flex items-center justify-center">
            <UserCircleIcon className="w-7 h-7 text-white" />
          </div>
          <div>
            <h2 className="font-semibold text-white">Player Profile</h2>
            <p className="text-sm text-gray-400 font-mono">
              {address?.slice(0, 6)}...{address?.slice(-4)}
            </p>
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg p-4 mb-6 border border-gray-700">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-400">MON Balance</span>
            <CurrencyDollarIcon className="w-5 h-5 text-yellow-400" />
          </div>
          <div className="text-2xl font-bold text-white">
            {balance ? parseFloat(balance.formatted).toFixed(4) : '0.0000'}
          </div>
          <div className="text-xs text-gray-400 mt-1">
            ≈ ${balance ? (parseFloat(balance.formatted) * 1.5).toFixed(2) : '0.00'} USD
          </div>
        </div>

        <div className="space-y-3">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-gray-800 rounded-lg p-4 border border-gray-700 flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gray-700 flex items-center justify-center">
                  <stat.icon className="w-5 h-5 text-purple-400" />
                </div>
                <span className="text-sm text-gray-400">{stat.label}</span>
              </div>
              <span className="text-lg font-semibold text-white">{stat.value}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gray-900 rounded-lg border border-gray-800 p-6">
        <h3 className="font-semibold text-white mb-4">Recent Activity</h3>
        <div className="space-y-3">
          {[
            { action: 'Level Up', time: '2 hours ago', points: '+50 XP' },
            { action: 'NFT Claimed', time: '5 hours ago', points: 'Epic Badge' },
            { action: 'Game Won', time: '1 day ago', points: '+100 XP' },
          ].map((activity, index) => (
            <div
              key={index}
              className="flex items-center justify-between py-3 border-b border-gray-800 last:border-0"
            >
              <div>
                <div className="text-sm text-white font-medium">{activity.action}</div>
                <div className="text-xs text-gray-400">{activity.time}</div>
              </div>
              <div className="text-sm font-semibold text-purple-400">{activity.points}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg p-6 text-white">
        <h3 className="font-semibold mb-2">Network Status</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-purple-100">Chain</span>
            <span className="font-semibold">Monad Testnet</span>
          </div>
          <div className="flex justify-between">
            <span className="text-purple-100">TPS</span>
            <span className="font-semibold">10,000+</span>
          </div>
          <div className="flex justify-between">
            <span className="text-purple-100">Finality</span>
            <span className="font-semibold">Instant</span>
          </div>
        </div>
      </div>
    </div>
  );
}
