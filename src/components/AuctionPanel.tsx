import React, { useState } from 'react';
import { City, Player, AuctionBid } from '../types/game';
import { Gavel, Clock, DollarSign, Users } from 'lucide-react';

interface AuctionPanelProps {
  auctionCities: City[];
  players: Player[];
  currentPlayerId: string;
  onBid: (cityId: string, amount: number) => void;
  onPass: () => void;
  onEndAuction: (cityId: string) => void;
  timeLeft?: number;
}

export const AuctionPanel: React.FC<AuctionPanelProps> = ({
  auctionCities,
  players,
  currentPlayerId,
  onBid,
  onPass,
  onEndAuction,
  timeLeft = 30
}) => {
  const [bidAmount, setBidAmount] = useState<number>(0);
  const [selectedCity, setSelectedCity] = useState<string>(auctionCities[0]?.id || '');
  const [bids, setBids] = useState<Record<string, AuctionBid[]>>({});

  const currentPlayer = players.find(p => p.id === currentPlayerId);
  const selectedCityData = auctionCities.find(c => c.id === selectedCity);

  const handleBid = () => {
    if (bidAmount > 0 && selectedCity && currentPlayer && bidAmount <= currentPlayer.money) {
      onBid(selectedCity, bidAmount);
      setBidAmount(0);
    }
  };

  const formatMoney = (amount: number) => {
    if (amount >= 1000000) {
      return `$${(amount / 1000000).toFixed(1)}M`;
    }
    return `$${(amount / 1000).toFixed(0)}K`;
  };

  const getHighestBid = (cityId: string) => {
    const cityBids = bids[cityId] || [];
    return cityBids.length > 0 ? Math.max(...cityBids.map(b => b.amount)) : 0;
  };

  const getBidderCount = (cityId: string) => {
    return (bids[cityId] || []).length;
  };

  if (auctionCities.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6 text-center">
        <Gavel className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-gray-600 mb-2">No Active Auctions</h3>
        <p className="text-gray-500">Wait for the next round to begin</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-gray-800 flex items-center">
          <Gavel className="w-6 h-6 mr-2" />
          City Auctions
        </h3>
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <Clock className="w-4 h-4" />
          <span>{timeLeft}s remaining</span>
        </div>
      </div>

      {/* City Selection */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Select City to Bid On
        </label>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {auctionCities.map((city) => (
            <button
              key={city.id}
              onClick={() => setSelectedCity(city.id)}
              className={`p-3 rounded-lg border-2 text-left transition-all ${
                selectedCity === city.id
                  ? 'border-blue-400 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="font-medium text-gray-800">{city.name}</div>
              <div className="text-sm text-gray-600">
                Base: {formatMoney(city.baseValue)}
              </div>
              <div className="text-sm text-gray-600">
                Current: {formatMoney(city.currentValue)}
              </div>
              <div className="flex items-center justify-between mt-2">
                <div className="text-xs text-gray-500">
                  Highest: {formatMoney(getHighestBid(city.id))}
                </div>
                <div className="flex items-center text-xs text-gray-500">
                  <Users className="w-3 h-3 mr-1" />
                  {getBidderCount(city.id)}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Bidding Interface */}
      {selectedCityData && (
        <div className="border-t pt-6">
          <div className="mb-4">
            <h4 className="text-lg font-medium text-gray-800 mb-2">
              Bidding on {selectedCityData.name}
            </h4>
            <div className="text-sm text-gray-600 mb-4">
              {selectedCityData.characteristics.map((char, index) => (
                <span key={index} className="inline-block bg-gray-100 rounded px-2 py-1 mr-2 mb-1">
                  {char.name}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center space-x-4 mb-4">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Bid Amount
              </label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="number"
                  value={bidAmount || ''}
                  onChange={(e) => setBidAmount(Number(e.target.value))}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter bid amount"
                  min="0"
                  max={currentPlayer?.money || 0}
                />
              </div>
            </div>
            <div className="text-sm text-gray-600">
              <div>Available: {formatMoney(currentPlayer?.money || 0)}</div>
              <div>Min bid: {formatMoney(getHighestBid(selectedCity) + 1000000)}</div>
            </div>
          </div>

          <div className="flex space-x-3">
            <button
              onClick={handleBid}
              disabled={!bidAmount || bidAmount <= getHighestBid(selectedCity) || bidAmount > (currentPlayer?.money || 0)}
              className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
            >
              Place Bid
            </button>
            <button
              onClick={onPass}
              className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Pass
            </button>
            <button
              onClick={() => onEndAuction(selectedCity)}
              className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              End Auction
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
