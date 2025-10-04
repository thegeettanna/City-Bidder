import React, { useState } from 'react';
import { Player, ChanceCard } from '../types/game';
import { CreditCard, Play, Skip, Info } from 'lucide-react';

interface ChanceCardPanelProps {
  player: Player;
  onPlayCard: (cardId: string) => void;
  onSkipCards: () => void;
}

export const ChanceCardPanel: React.FC<ChanceCardPanelProps> = ({
  player,
  onPlayCard,
  onSkipCards
}) => {
  const [selectedCard, setSelectedCard] = useState<string | null>(null);

  const getCardTypeColor = (type: string) => {
    switch (type) {
      case 'positive': return 'bg-green-100 border-green-300 text-green-800';
      case 'negative': return 'bg-red-100 border-red-300 text-red-800';
      case 'neutral': return 'bg-gray-100 border-gray-300 text-gray-800';
      default: return 'bg-gray-100 border-gray-300 text-gray-800';
    }
  };

  const getCardTypeIcon = (type: string) => {
    switch (type) {
      case 'positive': return '📈';
      case 'negative': return '📉';
      case 'neutral': return '⚖️';
      default: return '❓';
    }
  };

  if (player.chanceCards.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6 text-center">
        <CreditCard className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-gray-600 mb-2">No Chance Cards</h3>
        <p className="text-gray-500">You don't have any chance cards to play</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-gray-800 flex items-center">
          <CreditCard className="w-6 h-6 mr-2" />
          Chance Cards ({player.chanceCards.length})
        </h3>
        <button
          onClick={onSkipCards}
          className="flex items-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
        >
          <Skip className="w-4 h-4" />
          <span>Skip All</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {player.chanceCards.map((card) => (
          <div
            key={card.id}
            className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
              selectedCard === card.id
                ? 'border-blue-400 bg-blue-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
            onClick={() => setSelectedCard(selectedCard === card.id ? null : card.id)}
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center space-x-2">
                <span className="text-2xl">{getCardTypeIcon(card.type)}</span>
                <h4 className="font-medium text-gray-800">{card.name}</h4>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCardTypeColor(card.type)}`}>
                {card.type}
              </span>
            </div>
            
            <p className="text-sm text-gray-600 mb-3">{card.description}</p>
            
            <div className="bg-gray-50 rounded p-2 text-xs text-gray-700">
              <div className="flex items-center space-x-1 mb-1">
                <Info className="w-3 h-3" />
                <span className="font-medium">Effect:</span>
              </div>
              <div>{card.effect.description}</div>
            </div>
          </div>
        ))}
      </div>

      {selectedCard && (
        <div className="border-t pt-4">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">
              Selected: {player.chanceCards.find(c => c.id === selectedCard)?.name}
            </div>
            <button
              onClick={() => onPlayCard(selectedCard)}
              className="flex items-center space-x-2 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Play className="w-4 h-4" />
              <span>Play Card</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
