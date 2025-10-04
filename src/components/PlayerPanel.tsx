import React from 'react';
import { Player } from '../types/game';
import { DollarSign, MapPin, CreditCard, TrendingUp } from 'lucide-react';

interface PlayerPanelProps {
  players: Player[];
  currentPlayerId?: string;
}

export const PlayerPanel: React.FC<PlayerPanelProps> = ({ players, currentPlayerId }) => {
  const formatMoney = (amount: number) => {
    if (amount >= 1000000) {
      return `$${(amount / 1000000).toFixed(1)}M`;
    }
    return `$${(amount / 1000).toFixed(0)}K`;
  };

  const sortedPlayers = [...players].sort((a, b) => b.netWorth - a.netWorth);

  return (
    <div className="bg-white rounded-lg shadow-lg p-4">
      <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
        <TrendingUp className="w-5 h-5 mr-2" />
        Player Rankings
      </h3>
      
      <div className="space-y-3">
        {sortedPlayers.map((player, index) => (
          <div
            key={player.id}
            className={`p-3 rounded-lg border-2 transition-all ${
              player.id === currentPlayerId
                ? 'border-blue-400 bg-blue-50'
                : 'border-gray-200 bg-gray-50'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: player.profile.color }}
                />
                <span className="font-medium text-gray-800">
                  {player.name}
                </span>
                <span className="text-sm text-gray-500">
                  ({player.profile.name})
                </span>
              </div>
              <div className="text-sm font-bold text-gray-600">
                #{index + 1}
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-2 text-sm">
              <div className="flex items-center space-x-1">
                <DollarSign className="w-4 h-4 text-green-600" />
                <span className="text-gray-600">Money:</span>
                <span className="font-medium">{formatMoney(player.money)}</span>
              </div>
              
              <div className="flex items-center space-x-1">
                <MapPin className="w-4 h-4 text-blue-600" />
                <span className="text-gray-600">Cities:</span>
                <span className="font-medium">{player.cities.length}</span>
              </div>
              
              <div className="flex items-center space-x-1">
                <CreditCard className="w-4 h-4 text-purple-600" />
                <span className="text-gray-600">Cards:</span>
                <span className="font-medium">{player.chanceCards.length}</span>
              </div>
            </div>
            
            <div className="mt-2 pt-2 border-t border-gray-200">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Net Worth:</span>
                <span className="text-lg font-bold text-green-600">
                  {formatMoney(player.netWorth)}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
