export interface Player {
  playerId: string;
  walletAddress: string;
  username: string;
  level: number;
  experiencePoints: number;
  lastLogin: number;
  inventory: string[];
  earnedTokens: number;
}

export interface GameSession {
  sessionId: string;
  playerId: string;
  startTime: number;
  endTime?: number;
  score: number;
  rewardsEarned: string[];
  gameMode: string;
}

export interface Asset {
  assetId: string;
  contractAddress: string;
  ownerAddress: string;
  type: 'character' | 'item' | 'achievement';
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  metadataURI: string;
  mintTimestamp: number;
  name: string;
  image: string;
}

export interface GameLevel {
  levelId: number;
  name: string;
  requiredXP: number;
  unlockedContent: string[];
  rewards: string[];
}

export interface GameState {
  position: { x: number; y: number };
  score: number;
  level: number;
  collectibles: number;
  obstacles: Array<{ x: number; y: number; type: string }>;
  powerups: Array<{ x: number; y: number; type: string }>;
}
