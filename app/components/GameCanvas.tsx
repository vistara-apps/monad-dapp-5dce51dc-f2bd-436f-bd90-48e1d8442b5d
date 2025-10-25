'use client';

import { useState, useEffect } from 'react';
import { useSendTransaction, useAccount, useSwitchChain } from 'wagmi';
import { parseEther } from 'viem';
import { monadTestnet } from '../providers';
import { 
  PlayIcon, 
  TrophyIcon, 
  SparklesIcon,
  BoltIcon 
} from '@heroicons/react/24/solid';

interface GameState {
  score: number;
  level: number;
  clicks: number;
  multiplier: number;
  isPlaying: boolean;
}

export default function GameCanvas() {
  const { address, chain } = useAccount();
  const { sendTransaction, isPending, isSuccess } = useSendTransaction();
  const { switchChain } = useSwitchChain();
  const [gameState, setGameState] = useState<GameState>({
    score: 0,
    level: 1,
    clicks: 0,
    multiplier: 1,
    isPlaying: false,
  });
  const [showReward, setShowReward] = useState(false);

  useEffect(() => {
    if (gameState.clicks > 0 && gameState.clicks % 10 === 0) {
      setGameState(prev => ({
        ...prev,
        multiplier: Math.min(prev.multiplier + 0.5, 5),
      }));
    }

    if (gameState.score >= gameState.level * 100) {
      setGameState(prev => ({
        ...prev,
        level: prev.level + 1,
      }));
      setShowReward(true);
      setTimeout(() => setShowReward(false), 3000);
    }
  }, [gameState.clicks, gameState.score, gameState.level]);

  const handleClick = () => {
    if (!gameState.isPlaying) {
      setGameState(prev => ({ ...prev, isPlaying: true }));
    }

    const points = Math.floor(Math.random() * 10 + 5) * gameState.multiplier;
    setGameState(prev => ({
      ...prev,
      score: prev.score + points,
      clicks: prev.clicks + 1,
    }));
  };

  const handleClaimReward = async () => {
    if (chain?.id !== monadTestnet.id) {
      await switchChain({ chainId: monadTestnet.id });
    }

    // Simulate NFT minting transaction
    sendTransaction({
      to: address as `0x${string}`,
      value: parseEther('0.0001'),
    });
  };

  return (
    <div className="space-y-6">
      {showReward && (
        <div className="bg-gradient-to-r from-purple-500 to-yellow-500 rounded-lg p-4 animate-pulse">
          <div className="flex items-center gap-3">
            <SparklesIcon className="w-6 h-6 text-white" />
            <div>
              <div className="font-semibold text-white">Level Up!</div>
              <div className="text-sm text-white text-opacity-90">
                You've reached Level {gameState.level}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <div className="text-sm text-gray-400 mb-1">Score</div>
          <div className="text-2xl font-bold text-purple-400">{gameState.score}</div>
        </div>
        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <div className="text-sm text-gray-400 mb-1">Level</div>
          <div className="text-2xl font-bold text-yellow-400">{gameState.level}</div>
        </div>
        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <div className="text-sm text-gray-400 mb-1">Multiplier</div>
          <div className="text-2xl font-bold text-green-400">{gameState.multiplier}x</div>
        </div>
      </div>

      <div className="bg-gray-800 rounded-lg p-8 border border-gray-700 min-h-[400px] flex flex-col items-center justify-center">
        {!gameState.isPlaying ? (
          <div className="text-center">
            <div className="w-20 h-20 rounded-full bg-purple-500 bg-opacity-20 flex items-center justify-center mx-auto mb-6">
              <PlayIcon className="w-10 h-10 text-purple-500" />
            </div>
            <h3 className="text-2xl font-semibold mb-3">Ready to Play?</h3>
            <p className="text-gray-400 mb-6">Click the button to start earning points</p>
            <button
              onClick={handleClick}
              className="bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white px-8 py-4 rounded-lg font-medium transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              Start Game
            </button>
          </div>
        ) : (
          <div className="text-center w-full">
            <div className="mb-8">
              <div className="text-sm text-gray-400 mb-2">Progress to Next Level</div>
              <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-purple-500 to-yellow-500 h-full transition-all duration-300"
                  style={{
                    width: `${Math.min((gameState.score % (gameState.level * 100)) / (gameState.level * 100) * 100, 100)}%`,
                  }}
                ></div>
              </div>
            </div>

            <button
              onClick={handleClick}
              className="w-48 h-48 rounded-full bg-gradient-to-br from-purple-500 to-yellow-500 hover:from-purple-600 hover:to-yellow-600 text-white font-bold text-xl transition-all duration-200 shadow-2xl hover:shadow-purple-500/50 hover:scale-105 active:scale-95 mx-auto mb-6 flex items-center justify-center"
            >
              <BoltIcon className="w-20 h-20" />
            </button>

            <div className="text-gray-400 text-sm mb-6">
              Clicks: {gameState.clicks} | Next reward at {gameState.level * 100} points
            </div>

            {gameState.level >= 2 && (
              <button
                onClick={handleClaimReward}
                disabled={isPending}
                className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 disabled:from-gray-600 disabled:to-gray-700 text-white px-6 py-3 rounded-lg font-medium transition-all duration-200 shadow-lg hover:shadow-xl flex items-center gap-2 mx-auto"
              >
                <TrophyIcon className="w-5 h-5" />
                {isPending ? 'Claiming...' : isSuccess ? 'Claimed!' : 'Claim NFT Reward'}
              </button>
            )}
          </div>
        )}
      </div>

      <div className="bg-gray-800 bg-opacity-50 rounded-lg p-4 border border-gray-700">
        <div className="text-sm text-gray-400">
          <strong className="text-white">How to Play:</strong> Click the button to earn points. 
          Every 10 clicks increases your multiplier. Reach score milestones to level up and unlock NFT rewards!
        </div>
      </div>
    </div>
  );
}
