export interface City {
  id: string;
  name: string;
  baseValue: number;
  currentValue: number;
  characteristics: CityCharacteristic[];
  position: { x: number; y: number };
  owner?: string;
  multiplier: number;
}

export interface CityCharacteristic {
  type: 'water_access' | 'r_d_resources' | 'agricultural_land' | 'mineral_deposits' | 'transportation_hub' | 'cultural_heritage' | 'energy_resources' | 'tech_infrastructure';
  name: string;
  description: string;
  bonusMultiplier: number;
}

export interface Player {
  id: string;
  name: string;
  profile: PlayerProfile;
  money: number;
  cities: string[];
  chanceCards: ChanceCard[];
  netWorth: number;
  isActive: boolean;
}

export interface PlayerProfile {
  type: 'industrialist' | 'politician' | 'tech_guru' | 'sadguru' | 'medical_expert' | 'farmer';
  name: string;
  description: string;
  bonusMultipliers: Record<string, number>;
  color: string;
}

export interface ChanceCard {
  id: string;
  name: string;
  description: string;
  type: 'positive' | 'negative' | 'neutral';
  effect: CardEffect;
  targetType: 'city' | 'player' | 'global';
  targetId?: string;
}

export interface CardEffect {
  type: 'value_change' | 'money_change' | 'special_event';
  value: number;
  duration?: number;
  description: string;
}

export interface GameState {
  players: Player[];
  cities: City[];
  currentRound: number;
  currentPhase: 'auction' | 'chance_cards' | 'calculation' | 'finished';
  auctionCities: string[];
  currentPlayer: number;
  gameSettings: GameSettings;
  winner?: string;
}

export interface GameSettings {
  maxPlayers: number;
  minPlayers: number;
  startingMoney: number;
  citiesPerRound: number;
  maxRounds: number;
}

export interface AuctionBid {
  playerId: string;
  amount: number;
  timestamp: number;
}
