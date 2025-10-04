import React from 'react';
import { City, Player } from '../types/game';
import { MapPin, Building2, Waves, Microscope, Wheat, Mountain, Train, Landmark, Zap, Cpu } from 'lucide-react';

interface MapProps {
  cities: City[];
  players: Player[];
  selectedCity?: string;
  onCityClick: (cityId: string) => void;
  auctionCities: string[];
}

const characteristicIcons = {
  water_access: Waves,
  r_d_resources: Microscope,
  agricultural_land: Wheat,
  mineral_deposits: Mountain,
  transportation_hub: Train,
  cultural_heritage: Landmark,
  energy_resources: Zap,
  tech_infrastructure: Cpu
};

export const Map: React.FC<MapProps> = ({ 
  cities, 
  players, 
  selectedCity, 
  onCityClick, 
  auctionCities 
}) => {
  const getPlayerColor = (playerId?: string) => {
    if (!playerId) return '#6B7280';
    const player = players.find(p => p.id === playerId);
    return player?.profile.color || '#6B7280';
  };

  const formatValue = (value: number) => {
    if (value >= 1000000) {
      return `$${(value / 1000000).toFixed(1)}M`;
    }
    return `$${(value / 1000).toFixed(0)}K`;
  };

  return (
    <div className="relative w-full h-full bg-gradient-to-br from-blue-50 to-green-50 border-2 border-gray-200 rounded-lg overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-4 left-4 w-32 h-32 bg-blue-200 rounded-full"></div>
        <div className="absolute top-20 right-20 w-24 h-24 bg-green-200 rounded-full"></div>
        <div className="absolute bottom-16 left-32 w-40 h-40 bg-yellow-200 rounded-full"></div>
        <div className="absolute bottom-8 right-8 w-28 h-28 bg-purple-200 rounded-full"></div>
      </div>

      {/* Cities */}
      {cities.map((city) => {
        const isSelected = selectedCity === city.id;
        const isAuction = auctionCities.includes(city.id);
        const ownerColor = getPlayerColor(city.owner);
        const IconComponent = characteristicIcons[city.characteristics[0]?.type] || Building2;

        return (
          <div
            key={city.id}
            className={`absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-200 hover:scale-110 ${
              isSelected ? 'z-20' : 'z-10'
            }`}
            style={{ left: city.position.x, top: city.position.y }}
            onClick={() => onCityClick(city.id)}
          >
            {/* City marker */}
            <div
              className={`relative w-8 h-8 rounded-full border-2 shadow-lg ${
                isSelected 
                  ? 'border-yellow-400 bg-yellow-100' 
                  : city.owner 
                    ? 'border-white' 
                    : 'border-gray-400 bg-white'
              } ${isAuction ? 'animate-pulse' : ''}`}
              style={{ 
                backgroundColor: city.owner ? ownerColor : isAuction ? '#FEF3C7' : '#FFFFFF'
              }}
            >
              {/* Characteristic icon */}
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-white rounded-full border border-gray-300 flex items-center justify-center">
                <IconComponent className="w-2.5 h-2.5 text-gray-600" />
              </div>
            </div>

            {/* City name and value */}
            <div
              className={`absolute top-10 left-1/2 transform -translate-x-1/2 whitespace-nowrap px-2 py-1 rounded text-xs font-medium shadow-sm ${
                isSelected 
                  ? 'bg-yellow-100 text-yellow-800 border border-yellow-300' 
                  : 'bg-white text-gray-700 border border-gray-200'
              }`}
            >
              <div className="font-semibold">{city.name}</div>
              <div className="text-xs opacity-75">{formatValue(city.currentValue)}</div>
            </div>

            {/* Owner indicator */}
            {city.owner && (
              <div
                className="absolute -bottom-1 -left-1 w-3 h-3 rounded-full border border-white"
                style={{ backgroundColor: ownerColor }}
              />
            )}

            {/* Auction indicator */}
            {isAuction && (
              <div className="absolute -top-2 -left-2 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold">!</span>
              </div>
            )}
          </div>
        );
      })}

      {/* Legend */}
      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg">
        <h3 className="text-sm font-semibold text-gray-700 mb-2">Characteristics</h3>
        <div className="space-y-1">
          {Object.entries(characteristicIcons).map(([type, Icon]) => (
            <div key={type} className="flex items-center space-x-2 text-xs">
              <Icon className="w-3 h-3 text-gray-600" />
              <span className="text-gray-600 capitalize">
                {type.replace('_', ' ')}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Map title */}
      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-2 shadow-lg">
        <h2 className="text-lg font-bold text-gray-800">Imaginary Country</h2>
        <p className="text-sm text-gray-600">48 Cities • Strategic Acquisition</p>
      </div>
    </div>
  );
};
