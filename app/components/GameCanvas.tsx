'use client';

import { useEffect, useRef, useState } from 'react';
import { GameState } from '../types/game';

interface GameCanvasProps {
  onScoreUpdate: (score: number) => void;
  onLevelComplete: () => void;
}

export function GameCanvas({ onScoreUpdate, onLevelComplete }: GameCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [gameState, setGameState] = useState<GameState>({
    position: { x: 50, y: 50 },
    score: 0,
    level: 1,
    collectibles: 0,
    obstacles: [],
    powerups: [],
  });
  const [isPlaying, setIsPlaying] = useState(false);
  const animationFrameRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const drawGame = () => {
      // Clear canvas
      ctx.fillStyle = 'hsl(240, 10%, 8%)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw grid
      ctx.strokeStyle = 'rgba(168, 85, 247, 0.1)';
      ctx.lineWidth = 1;
      for (let i = 0; i < canvas.width; i += 40) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, canvas.height);
        ctx.stroke();
      }
      for (let i = 0; i < canvas.height; i += 40) {
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(canvas.width, i);
        ctx.stroke();
      }

      // Draw player
      ctx.fillStyle = 'hsl(280, 85%, 60%)';
      ctx.beginPath();
      ctx.arc(gameState.position.x, gameState.position.y, 15, 0, Math.PI * 2);
      ctx.fill();

      // Draw collectibles
      gameState.powerups.forEach((powerup) => {
        ctx.fillStyle = 'hsl(45, 95%, 55%)';
        ctx.beginPath();
        ctx.arc(powerup.x, powerup.y, 8, 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw obstacles
      gameState.obstacles.forEach((obstacle) => {
        ctx.fillStyle = 'hsl(0, 85%, 60%)';
        ctx.fillRect(obstacle.x - 10, obstacle.y - 10, 20, 20);
      });
    };

    drawGame();
  }, [gameState]);

  useEffect(() => {
    if (!isPlaying) return;

    const gameLoop = () => {
      // Generate random collectibles
      if (Math.random() < 0.02 && gameState.powerups.length < 5) {
        setGameState((prev) => ({
          ...prev,
          powerups: [
            ...prev.powerups,
            {
              x: Math.random() * 560 + 20,
              y: Math.random() * 360 + 20,
              type: 'coin',
            },
          ],
        }));
      }

      // Generate random obstacles
      if (Math.random() < 0.01 && gameState.obstacles.length < 3) {
        setGameState((prev) => ({
          ...prev,
          obstacles: [
            ...prev.obstacles,
            {
              x: Math.random() * 560 + 20,
              y: Math.random() * 360 + 20,
              type: 'spike',
            },
          ],
        }));
      }

      animationFrameRef.current = requestAnimationFrame(gameLoop);
    };

    animationFrameRef.current = requestAnimationFrame(gameLoop);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isPlaying, gameState.powerups.length, gameState.obstacles.length]);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isPlaying) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Check collision with collectibles
    const collectedPowerups = gameState.powerups.filter((powerup) => {
      const distance = Math.sqrt(
        Math.pow(powerup.x - x, 2) + Math.pow(powerup.y - y, 2)
      );
      return distance < 20;
    });

    if (collectedPowerups.length > 0) {
      const newScore = gameState.score + collectedPowerups.length * 10;
      setGameState((prev) => ({
        ...prev,
        position: { x, y },
        score: newScore,
        collectibles: prev.collectibles + collectedPowerups.length,
        powerups: prev.powerups.filter(
          (p) => !collectedPowerups.some((cp) => cp.x === p.x && cp.y === p.y)
        ),
      }));
      onScoreUpdate(newScore);

      // Check level completion
      if (newScore >= gameState.level * 100) {
        onLevelComplete();
        setGameState((prev) => ({
          ...prev,
          level: prev.level + 1,
        }));
      }
    } else {
      setGameState((prev) => ({
        ...prev,
        position: { x, y },
      }));
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
        <div className="flex justify-between items-center mb-4">
          <div className="flex gap-6">
            <div>
              <p className="text-sm text-gray-400">Score</p>
              <p className="text-2xl font-bold text-purple-400">{gameState.score}</p>
            </div>
            <div>
              <p className="text-sm text-gray-400">Level</p>
              <p className="text-2xl font-bold text-yellow-400">{gameState.level}</p>
            </div>
            <div>
              <p className="text-sm text-gray-400">Collectibles</p>
              <p className="text-2xl font-bold text-green-400">{gameState.collectibles}</p>
            </div>
          </div>
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className={`px-6 py-2 rounded-lg font-semibold transition-all duration-200 ${
              isPlaying
                ? 'bg-red-600 hover:bg-red-700 text-white'
                : 'bg-green-600 hover:bg-green-700 text-white'
            }`}
          >
            {isPlaying ? 'Pause' : 'Start Game'}
          </button>
        </div>
        <canvas
          ref={canvasRef}
          width={600}
          height={400}
          onClick={handleCanvasClick}
          className="w-full border-2 border-purple-600 rounded-lg cursor-pointer bg-gray-900"
        />
        <p className="text-sm text-gray-400 mt-2 text-center">
          Click to move and collect yellow coins. Avoid red obstacles!
        </p>
      </div>
    </div>
  );
}
