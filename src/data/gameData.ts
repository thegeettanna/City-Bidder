import { City, PlayerProfile, ChanceCard, GameSettings } from '../types/game';

export const PLAYER_PROFILES: PlayerProfile[] = [
  {
    type: 'industrialist',
    name: 'Industrialist',
    description: 'Masters of manufacturing and production',
    bonusMultipliers: { water_access: 1.5, transportation_hub: 1.3, energy_resources: 1.4 },
    color: '#3B82F6'
  },
  {
    type: 'politician',
    name: 'Politician',
    description: 'Influential leaders with government connections',
    bonusMultipliers: { cultural_heritage: 1.4, transportation_hub: 1.2 },
    color: '#DC2626'
  },
  {
    type: 'tech_guru',
    name: 'Tech Guru',
    description: 'Innovation and technology pioneers',
    bonusMultipliers: { r_d_resources: 1.6, tech_infrastructure: 1.5 },
    color: '#10B981'
  },
  {
    type: 'sadguru',
    name: 'Sadguru',
    description: 'Spiritual leaders with unique insights',
    bonusMultipliers: { cultural_heritage: 1.8, agricultural_land: 1.2 },
    color: '#8B5CF6'
  },
  {
    type: 'medical_expert',
    name: 'Medical Expert',
    description: 'Healthcare and pharmaceutical specialists',
    bonusMultipliers: { r_d_resources: 1.5, tech_infrastructure: 1.3 },
    color: '#F59E0B'
  },
  {
    type: 'farmer',
    name: 'Farmer',
    description: 'Agricultural and food production experts',
    bonusMultipliers: { agricultural_land: 1.7, water_access: 1.3 },
    color: '#84CC16'
  }
];

export const CITY_CHARACTERISTICS = {
  water_access: {
    type: 'water_access' as const,
    name: 'Water Access',
    description: 'Close to water body - good for industries and farming',
    bonusMultiplier: 1.2
  },
  r_d_resources: {
    type: 'r_d_resources' as const,
    name: 'R&D Resources',
    description: 'Research and development facilities',
    bonusMultiplier: 1.3
  },
  agricultural_land: {
    type: 'agricultural_land' as const,
    name: 'Agricultural Land',
    description: 'Fertile soil perfect for farming',
    bonusMultiplier: 1.25
  },
  mineral_deposits: {
    type: 'mineral_deposits' as const,
    name: 'Mineral Deposits',
    description: 'Rich in natural resources',
    bonusMultiplier: 1.4
  },
  transportation_hub: {
    type: 'transportation_hub' as const,
    name: 'Transportation Hub',
    description: 'Major transportation connections',
    bonusMultiplier: 1.3
  },
  cultural_heritage: {
    type: 'cultural_heritage' as const,
    name: 'Cultural Heritage',
    description: 'Historical and cultural significance',
    bonusMultiplier: 1.2
  },
  energy_resources: {
    type: 'energy_resources' as const,
    name: 'Energy Resources',
    description: 'Abundant energy sources',
    bonusMultiplier: 1.35
  },
  tech_infrastructure: {
    type: 'tech_infrastructure' as const,
    name: 'Tech Infrastructure',
    description: 'Advanced technological infrastructure',
    bonusMultiplier: 1.4
  }
};

export const CHANCE_CARDS: ChanceCard[] = [
  // Positive Events
  {
    id: 'flood_control',
    name: 'Flood Control System',
    description: 'Government invests in flood control infrastructure',
    type: 'positive',
    effect: { type: 'value_change', value: 0.2, description: 'All water-access cities gain 20% value' },
    targetType: 'global'
  },
  {
    id: 'tax_rebate',
    name: 'Tax Rebate',
    description: 'Government announces tax incentives for city development',
    type: 'positive',
    effect: { type: 'money_change', value: 5000000, description: 'Gain $5M in tax rebates' },
    targetType: 'player'
  },
  {
    id: 'election_year',
    name: 'Election Year',
    description: 'Political candidates promise city development',
    type: 'positive',
    effect: { type: 'value_change', value: 0.15, description: 'All cultural heritage cities gain 15% value' },
    targetType: 'global'
  },
  {
    id: 'tech_boom',
    name: 'Tech Boom',
    description: 'Major tech companies announce expansion',
    type: 'positive',
    effect: { type: 'value_change', value: 0.25, description: 'All tech infrastructure cities gain 25% value' },
    targetType: 'global'
  },
  {
    id: 'medical_breakthrough',
    name: 'Medical Breakthrough',
    description: 'New medical research facility opens',
    type: 'positive',
    effect: { type: 'value_change', value: 0.3, description: 'All R&D cities gain 30% value' },
    targetType: 'global'
  },
  {
    id: 'agricultural_subsidy',
    name: 'Agricultural Subsidy',
    description: 'Government increases farming subsidies',
    type: 'positive',
    effect: { type: 'value_change', value: 0.2, description: 'All agricultural cities gain 20% value' },
    targetType: 'global'
  },

  // Negative Events
  {
    id: 'flood_damage',
    name: 'Flood Damage',
    description: 'Severe flooding damages water-access cities',
    type: 'negative',
    effect: { type: 'value_change', value: -0.3, description: 'All water-access cities lose 30% value' },
    targetType: 'global'
  },
  {
    id: 'disease_outbreak',
    name: 'Disease Outbreak',
    description: 'Health crisis affects city values',
    type: 'negative',
    effect: { type: 'value_change', value: -0.2, description: 'All cities lose 20% value' },
    targetType: 'global'
  },
  {
    id: 'economic_recession',
    name: 'Economic Recession',
    description: 'Economic downturn affects all investments',
    type: 'negative',
    effect: { type: 'value_change', value: -0.15, description: 'All cities lose 15% value' },
    targetType: 'global'
  },
  {
    id: 'corruption_scandal',
    name: 'Corruption Scandal',
    description: 'Political scandal affects government cities',
    type: 'negative',
    effect: { type: 'value_change', value: -0.25, description: 'All cultural heritage cities lose 25% value' },
    targetType: 'global'
  },
  {
    id: 'tech_crash',
    name: 'Tech Crash',
    description: 'Technology sector faces major downturn',
    type: 'negative',
    effect: { type: 'value_change', value: -0.35, description: 'All tech infrastructure cities lose 35% value' },
    targetType: 'global'
  },
  {
    id: 'natural_disaster',
    name: 'Natural Disaster',
    description: 'Earthquake damages infrastructure',
    type: 'negative',
    effect: { type: 'value_change', value: -0.4, description: 'All transportation hub cities lose 40% value' },
    targetType: 'global'
  },

  // Neutral Events
  {
    id: 'market_volatility',
    name: 'Market Volatility',
    description: 'Unpredictable market conditions',
    type: 'neutral',
    effect: { type: 'value_change', value: 0.1, description: 'Random city values fluctuate by 10%' },
    targetType: 'global'
  },
  {
    id: 'government_investment',
    name: 'Government Investment',
    description: 'New government infrastructure project',
    type: 'neutral',
    effect: { type: 'value_change', value: 0.1, description: 'All cities gain 10% value' },
    targetType: 'global'
  }
];

export const GAME_SETTINGS: GameSettings = {
  maxPlayers: 8,
  minPlayers: 2,
  startingMoney: 100000000, // 100 million
  citiesPerRound: 3,
  maxRounds: 16
};

// Generate 48 cities with random characteristics and positions
export const generateCities = (): City[] => {
  const cityNames = [
    'Aurora', 'Bridgeton', 'Crystal Falls', 'Diamond City', 'Eagle Ridge', 'Falcon Heights',
    'Golden Valley', 'Harbor Town', 'Iron Mountain', 'Jade Springs', 'Kingston', 'Lakeside',
    'Meadowbrook', 'Newport', 'Oakdale', 'Pinecrest', 'Quartz Hill', 'Riverside',
    'Sunset Bay', 'Thunder Ridge', 'Utopia', 'Valley View', 'Westbrook', 'Xanadu',
    'Yellowstone', 'Zephyr Cove', 'Alpha City', 'Beta Bay', 'Gamma Grove', 'Delta Downs',
    'Echo Valley', 'Foxtrot Falls', 'Golf Green', 'Hotel Heights', 'India Isle', 'Juliet Junction',
    'Kilo Creek', 'Lima Lake', 'Mike Mountain', 'November Nook', 'Oscar Oaks', 'Papa Plains',
    'Quebec Quay', 'Romeo Ridge', 'Sierra Springs', 'Tango Town', 'Uniform Union', 'Victor Valley'
  ];

  const characteristics = Object.values(CITY_CHARACTERISTICS);
  
  return cityNames.map((name, index) => {
    const numCharacteristics = Math.floor(Math.random() * 3) + 1; // 1-3 characteristics
    const selectedCharacteristics = characteristics
      .sort(() => 0.5 - Math.random())
      .slice(0, numCharacteristics);

    const baseValue = Math.floor(Math.random() * 50000000) + 10000000; // 10M - 60M
    const multiplier = selectedCharacteristics.reduce((acc, char) => acc * char.bonusMultiplier, 1);

    return {
      id: `city_${index}`,
      name,
      baseValue,
      currentValue: Math.floor(baseValue * multiplier),
      characteristics: selectedCharacteristics,
      position: {
        x: Math.random() * 800 + 50, // 50-850
        y: Math.random() * 500 + 50  // 50-550
      },
      multiplier
    };
  });
};
