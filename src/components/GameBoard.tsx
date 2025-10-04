import React, { useState, useEffect } from 'react';
import { Map } from './Map';
import { PlayerPanel } from './PlayerPanel';
import { AuctionPanel } from './AuctionPanel';
import { ChanceCardPanel } from './ChanceCardPanel';
import { GameState } from '../types/game';
import { Trophy, RotateCcw, Home } from 'lucide-react';

interface GameBoardProps {
  gameState: GameState;
  onPlaceBid: (cityId: string, amount: number) => void;
  onEndAuction: (cityId: string) => void;
  onPlayChanceCard: (cardId: string) => void;
  onSkipChanceCards: () => void;
  onNextPlayer: () => void;
  onNextRound: () => void;
  onRestartGame: () => void;
  onBackToSetup: () => void;
}

export const GameBoard: React.FC<GameBoardProps> = ({
  gameState,
  onPlaceBid,
  onEndAuction,
  onPlayChanceCard,
  onSkipChanceCards,
  onNextPlayer,
  onNextRound,
  onRestartGame,
  onBackToSetup
}) => {
  const [selectedCity, setSelectedCity] = useState<string | undefined>();
  const [timeLeft, setTimeLeft] = useState(30);

  const currentPlayer = gameState.players[gameState.currentPlayer];
  const auctionCities = gameState.cities.filter(city => 
    gameState.auctionCities.includes(city.id)
  );

  // Timer for auction phase
  useEffect(() => {
    if (gameState.currentPhase === 'auction' && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && gameState.currentPhase === 'auction') {
      // Auto-end auction when time runs out
      if (auctionCities.length > 0) {
        onEndAuction(auctionCities[0].id);
      }
    }
  }, [timeLeft, gameState.currentPhase, auctionCities, onEndAuction]);

  // Reset timer when phase changes
  useEffect(() => {
    setTimeLeft(30);
  }, [gameState.currentPhase]);

  const handleCityClick = (cityId: string) => {
    setSelectedCity(selectedCity === cityId ? undefined : cityId);
  };

  const getPhaseTitle = () => {
    switch (gameState.currentPhase) {
      case 'auction': return 'Auction Phase';
      case 'chance_cards': return 'Chance Cards Phase';
      case 'calculation': return 'Calculation Phase';
      case 'finished': return 'Game Finished';
      default: return 'Game Phase';
    }
  };

  const getPhaseDescription = () => {
    switch (gameState.currentPhase) {
      case 'auction': return 'Bid on available cities';
      case 'chance_cards': return 'Play your chance cards';
      case 'calculation': return 'Calculating results...';
      case 'finished': return 'Game over!';
      default: return '';
    }
  };

  if (gameState.currentPhase === 'finished') {
    const winner = gameState.players.find(p => p.id === gameState.winner);
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-2xl w-full text-center">
          <Trophy className="w-16 h-16 text-yellow-500 mx-auto mb-6" />
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Game Over!</h1>
          <h2 className="text-2xl font-semibold text-gray-600 mb-6">
            {winner?.name} Wins!
          </h2>
          
          <div className="bg-gray-50 rounded-lg p-6 mb-8">
            <h3 className="text-lg font-semibold text-gray-700 mb-4">Final Rankings</h3>
            <div className="space-y-2">
              {gameState.players
                .sort((a, b) => b.netWorth - a.netWorth)
                .map((player, index) => (
                  <div
                    key={player.id}
                    className={`flex items-center justify-between p-3 rounded-lg ${
                      index === 0 ? 'bg-yellow-100 border-2 border-yellow-300' : 'bg-white border border-gray-200'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="text-2xl font-bold text-gray-600">#{index + 1}</div>
                      <div
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: player.profile.color }}
                      />
                      <div>
                        <div className="font-medium text-gray-800">{player.name}</div>
                        <div className="text-sm text-gray-500">{player.profile.name}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-gray-800">
                        ${(player.netWorth / 1000000).toFixed(1)}M
                      </div>
                      <div className="text-sm text-gray-500">
                        {player.cities.length} cities
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>

          <div className="flex space-x-4">
            <button
              onClick={onRestartGame}
              className="flex-1 flex items-center justify-center space-x-2 bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <RotateCcw className="w-5 h-5" />
              <span>Play Again</span>
            </button>
            <button
              onClick={onBackToSetup}
              className="flex-1 flex items-center justify-center space-x-2 bg-gray-600 text-white py-3 px-6 rounded-lg hover:bg-gray-700 transition-colors"
            >
              <Home className="w-5 h-5" />
              <span>New Game</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-lg p-4 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">City Tycoon</h1>
              <p className="text-gray-600">
                Round {gameState.currentRound} • {getPhaseTitle()}
              </p>
              <p className="text-sm text-gray-500">{getPhaseDescription()}</p>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-600">Current Player</div>
              <div className="flex items-center space-x-2">
                <div
                  className="w-4 h-4 rounded-full"
                  style={{ backgroundColor: currentPlayer?.profile.color }}
                />
                <span className="font-medium text-gray-800">
                  {currentPlayer?.name}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
          {/* Map */}
          <div className="xl:col-span-2">
            <div className="bg-white rounded-lg shadow-lg p-4 h-96">
              <Map
                cities={gameState.cities}
                players={gameState.players}
                selectedCity={selectedCity}
                onCityClick={handleCityClick}
                auctionCities={gameState.auctionCities}
              />
            </div>
          </div>

          {/* Right Panel */}
          <div className="xl:col-span-2 space-y-6">
            {/* Player Panel */}
            <PlayerPanel
              players={gameState.players}
              currentPlayerId={currentPlayer?.id}
            />

            {/* Game Phase Panels */}
            {gameState.currentPhase === 'auction' && (
              <AuctionPanel
                auctionCities={auctionCities}
                players={gameState.players}
                currentPlayerId={currentPlayer?.id || ''}
                onBid={onPlaceBid}
                onPass={onNextPlayer}
                onEndAuction={onEndAuction}
                timeLeft={timeLeft}
              />
            )}

            {gameState.currentPhase === 'chance_cards' && currentPlayer && (
              <ChanceCardPanel
                player={currentPlayer}
                onPlayCard={onPlayChanceCard}
                onSkipCards={onSkipChanceCards}
              />
            )}

            {gameState.currentPhase === 'calculation' && (
              <div className="bg-white rounded-lg shadow-lg p-6 text-center">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">
                  Round Complete
                </h3>
                <p className="text-gray-600 mb-6">
                  All auctions and chance cards have been processed.
                </p>
                <button
                  onClick={onNextRound}
                  className="bg-green-600 text-white py-2 px-6 rounded-lg hover:bg-green-700 transition-colors"
                >
                  Next Round
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
