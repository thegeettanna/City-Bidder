import { useState, useCallback, useEffect } from 'react';
import { GameState, Player, City, ChanceCard, AuctionBid } from '../types/game';
import { PLAYER_PROFILES, CHANCE_CARDS, GAME_SETTINGS, generateCities } from '../data/gameData';

const createPlayer = (id: string, name: string, profileType: string): Player => {
  const profile = PLAYER_PROFILES.find(p => p.type === profileType) || PLAYER_PROFILES[0];
  const randomCards = CHANCE_CARDS
    .sort(() => 0.5 - Math.random())
    .slice(0, 5)
    .map(card => ({ ...card, id: `${card.id}_${id}_${Date.now()}` }));

  return {
    id,
    name,
    profile,
    money: GAME_SETTINGS.startingMoney,
    cities: [],
    chanceCards: randomCards,
    netWorth: GAME_SETTINGS.startingMoney,
    isActive: true
  };
};

const calculateNetWorth = (player: Player, cities: City[]): number => {
  const cityValue = player.cities.reduce((total, cityId) => {
    const city = cities.find(c => c.id === cityId);
    return total + (city?.currentValue || 0);
  }, 0);
  
  return player.money + cityValue;
};

export const useGameState = () => {
  const [gameState, setGameState] = useState<GameState>(() => {
    const cities = generateCities();
    const players: Player[] = [];
    
    return {
      players,
      cities,
      currentRound: 1,
      currentPhase: 'auction',
      auctionCities: [],
      currentPlayer: 0,
      gameSettings: GAME_SETTINGS,
      winner: undefined
    };
  });

  const [auctionBids, setAuctionBids] = useState<Record<string, AuctionBid[]>>({});
  const [selectedCity, setSelectedCity] = useState<string | undefined>();

  // Update net worth for all players
  const updateNetWorth = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      players: prev.players.map(player => ({
        ...player,
        netWorth: calculateNetWorth(player, prev.cities)
      }))
    }));
  }, []);

  // Add a new player
  const addPlayer = useCallback((name: string, profileType: string) => {
    const newPlayer = createPlayer(
      `player_${Date.now()}`,
      name,
      profileType
    );

    setGameState(prev => ({
      ...prev,
      players: [...prev.players, newPlayer]
    }));
  }, []);

  // Remove a player
  const removePlayer = useCallback((playerId: string) => {
    setGameState(prev => ({
      ...prev,
      players: prev.players.filter(p => p.id !== playerId),
      currentPlayer: prev.currentPlayer >= prev.players.length - 1 ? 0 : prev.currentPlayer
    }));
  }, []);

  // Start a new game
  const startGame = useCallback(() => {
    const cities = generateCities();
    const auctionCities = cities
      .sort(() => 0.5 - Math.random())
      .slice(0, Math.min(GAME_SETTINGS.citiesPerRound, cities.length))
      .map(c => c.id);

    setGameState(prev => ({
      ...prev,
      cities,
      currentRound: 1,
      currentPhase: 'auction',
      auctionCities,
      currentPlayer: 0,
      winner: undefined
    }));

    setAuctionBids({});
    setSelectedCity(undefined);
  }, []);

  // Place a bid on a city
  const placeBid = useCallback((cityId: string, amount: number) => {
    const currentPlayer = gameState.players[gameState.currentPlayer];
    if (!currentPlayer || amount > currentPlayer.money) return;

    const newBid: AuctionBid = {
      playerId: currentPlayer.id,
      amount,
      timestamp: Date.now()
    };

    setAuctionBids(prev => ({
      ...prev,
      [cityId]: [...(prev[cityId] || []), newBid]
    }));
  }, [gameState.players, gameState.currentPlayer]);

  // End auction for a city
  const endAuction = useCallback((cityId: string) => {
    const cityBids = auctionBids[cityId] || [];
    if (cityBids.length === 0) return;

    const winningBid = cityBids.reduce((highest, bid) => 
      bid.amount > highest.amount ? bid : highest
    );

    setGameState(prev => {
      const newPlayers = prev.players.map(player => {
        if (player.id === winningBid.playerId) {
          return {
            ...player,
            money: player.money - winningBid.amount,
            cities: [...player.cities, cityId]
          };
        }
        return player;
      });

      const newCities = prev.cities.map(city => {
        if (city.id === cityId) {
          return { ...city, owner: winningBid.playerId };
        }
        return city;
      });

      return {
        ...prev,
        players: newPlayers,
        cities: newCities,
        auctionCities: prev.auctionCities.filter(id => id !== cityId)
      };
    });

    // Clear bids for this city
    setAuctionBids(prev => {
      const newBids = { ...prev };
      delete newBids[cityId];
      return newBids;
    });
  }, [auctionBids]);

  // Play a chance card
  const playChanceCard = useCallback((cardId: string) => {
    const currentPlayer = gameState.players[gameState.currentPlayer];
    if (!currentPlayer) return;

    const card = currentPlayer.chanceCards.find(c => c.id === cardId);
    if (!card) return;

    setGameState(prev => {
      let newCities = [...prev.cities];
      let newPlayers = [...prev.players];

      // Apply card effect
      if (card.effect.type === 'value_change') {
        newCities = newCities.map(city => {
          if (card.targetType === 'global' || 
              (card.targetType === 'city' && card.targetId === city.id) ||
              (card.targetType === 'city' && city.characteristics.some(char => 
                char.type === card.effect.type
              ))) {
            return {
              ...city,
              currentValue: Math.max(0, Math.floor(city.currentValue * (1 + card.effect.value)))
            };
          }
          return city;
        });
      } else if (card.effect.type === 'money_change') {
        newPlayers = newPlayers.map(player => {
          if (player.id === currentPlayer.id) {
            return {
              ...player,
              money: Math.max(0, player.money + card.effect.value)
            };
          }
          return player;
        });
      }

      // Remove the played card
      newPlayers = newPlayers.map(player => {
        if (player.id === currentPlayer.id) {
          return {
            ...player,
            chanceCards: player.chanceCards.filter(c => c.id !== cardId)
          };
        }
        return player;
      });

      return {
        ...prev,
        cities: newCities,
        players: newPlayers
      };
    });
  }, [gameState.players, gameState.currentPlayer]);

  // Skip chance cards phase
  const skipChanceCards = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      currentPhase: 'calculation'
    }));
  }, []);

  // Move to next player
  const nextPlayer = useCallback(() => {
    setGameState(prev => {
      const nextPlayerIndex = (prev.currentPlayer + 1) % prev.players.length;
      let newPhase = prev.currentPhase;
      
      // If we've gone through all players in auction phase, move to chance cards
      if (prev.currentPhase === 'auction' && nextPlayerIndex === 0) {
        newPhase = 'chance_cards';
      }
      // If we've gone through all players in chance cards phase, move to calculation
      else if (prev.currentPhase === 'chance_cards' && nextPlayerIndex === 0) {
        newPhase = 'calculation';
      }
      
      return {
        ...prev,
        currentPlayer: nextPlayerIndex,
        currentPhase: newPhase
      };
    });
  }, []);

  // Move to next round
  const nextRound = useCallback(() => {
    setGameState(prev => {
      const cities = generateCities();
      const availableCities = cities.filter(city => !city.owner);
      const auctionCities = availableCities
        .sort(() => 0.5 - Math.random())
        .slice(0, Math.min(GAME_SETTINGS.citiesPerRound, availableCities.length))
        .map(c => c.id);

      return {
        ...prev,
        currentRound: prev.currentRound + 1,
        currentPhase: 'auction',
        auctionCities,
        currentPlayer: 0
      };
    });

    setAuctionBids({});
    setSelectedCity(undefined);
  }, []);

  // Check for game end
  useEffect(() => {
    const allCitiesOwned = gameState.cities.every(city => city.owner);
    const maxRoundsReached = gameState.currentRound >= GAME_SETTINGS.maxRounds;
    
    if (allCitiesOwned || maxRoundsReached) {
      const winner = gameState.players.reduce((prev, current) => 
        current.netWorth > prev.netWorth ? current : prev
      );
      
      setGameState(prev => ({
        ...prev,
        currentPhase: 'finished',
        winner: winner.id
      }));
    }
  }, [gameState.cities, gameState.currentRound, gameState.players]);

  // Update net worth when cities change
  useEffect(() => {
    updateNetWorth();
  }, [gameState.cities, updateNetWorth]);

  return {
    gameState,
    auctionBids,
    selectedCity,
    setSelectedCity,
    addPlayer,
    removePlayer,
    startGame,
    placeBid,
    endAuction,
    playChanceCard,
    skipChanceCards,
    nextPlayer,
    nextRound,
    updateNetWorth
  };
};
