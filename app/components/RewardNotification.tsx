'use client';

import { useEffect, useState } from 'react';
import { GiftIcon, XMarkIcon } from '@heroicons/react/24/outline';

interface RewardNotificationProps {
  reward: {
    type: 'nft' | 'token';
    name: string;
    amount?: number;
  } | null;
  onClose: () => void;
  variant?: 'toast' | 'modal';
}

export function RewardNotification({
  reward,
  onClose,
  variant = 'toast',
}: RewardNotificationProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (reward) {
      setIsVisible(true);
      if (variant === 'toast') {
        const timer = setTimeout(() => {
          setIsVisible(false);
          setTimeout(onClose, 300);
        }, 5000);
        return () => clearTimeout(timer);
      }
    }
  }, [reward, variant, onClose]);

  if (!reward) return null;

  if (variant === 'modal') {
    return (
      <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
        <div
          className={`bg-gray-800 rounded-lg border-2 border-purple-500 p-8 max-w-md w-full transform transition-all duration-300 ${
            isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
          }`}
        >
          <div className="flex justify-between items-start mb-6">
            <div className="flex items-center gap-3">
              <div className="bg-purple-600 p-3 rounded-lg">
                <GiftIcon className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">Reward Earned!</h3>
                <p className="text-gray-400">Congratulations on your achievement</p>
              </div>
            </div>
            <button
              onClick={() => {
                setIsVisible(false);
                setTimeout(onClose, 300);
              }}
              className="text-gray-400 hover:text-white"
            >
              <XMarkIcon className="w-6 h-6" />
            </button>
          </div>
          <div className="bg-gray-900 p-6 rounded-lg border border-gray-700">
            <p className="text-sm text-gray-400 mb-2">You received:</p>
            <p className="text-xl font-bold text-purple-400">{reward.name}</p>
            {reward.amount && (
              <p className="text-lg text-yellow-400 mt-2">+{reward.amount} MON</p>
            )}
          </div>
          <button
            onClick={() => {
              setIsVisible(false);
              setTimeout(onClose, 300);
            }}
            className="w-full mt-6 bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-lg font-semibold transition-all duration-200"
          >
            Claim Reward
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`fixed top-4 right-4 bg-gray-800 border-2 border-purple-500 rounded-lg p-4 shadow-xl z-50 max-w-sm transform transition-all duration-300 ${
        isVisible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
      }`}
    >
      <div className="flex items-start gap-3">
        <div className="bg-purple-600 p-2 rounded-lg">
          <GiftIcon className="w-5 h-5 text-white" />
        </div>
        <div className="flex-1">
          <h4 className="font-semibold text-white">Reward Earned!</h4>
          <p className="text-sm text-gray-300">{reward.name}</p>
          {reward.amount && (
            <p className="text-sm text-yellow-400 mt-1">+{reward.amount} MON</p>
          )}
        </div>
        <button
          onClick={() => {
            setIsVisible(false);
            setTimeout(onClose, 300);
          }}
          className="text-gray-400 hover:text-white"
        >
          <XMarkIcon className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
