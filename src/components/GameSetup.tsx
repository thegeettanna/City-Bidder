import React, { useState } from 'react';
import { PLAYER_PROFILES } from '../data/gameData';
import { User, Plus, Trash2, Play } from 'lucide-react';

interface PlayerSetup {
  id: string;
  name: string;
  profileType: string;
}

interface GameSetupProps {
  onStartGame: (players: PlayerSetup[]) => void;
}

export const GameSetup: React.FC<GameSetupProps> = ({ onStartGame }) => {
  const [players, setPlayers] = useState<PlayerSetup[]>([]);
  const [newPlayerName, setNewPlayerName] = useState('');
  const [newPlayerProfile, setNewPlayerProfile] = useState(PLAYER_PROFILES[0].type);

  const addPlayer = () => {
    if (newPlayerName.trim() && players.length < 8) {
      const newPlayer: PlayerSetup = {
        id: `player_${Date.now()}`,
        name: newPlayerName.trim(),
        profileType: newPlayerProfile
      };
      setPlayers([...players, newPlayer]);
      setNewPlayerName('');
      setNewPlayerProfile(PLAYER_PROFILES[0].type);
    }
  };

  const removePlayer = (playerId: string) => {
    setPlayers(players.filter(p => p.id !== playerId));
  };

  const startGame = () => {
    if (players.length >= 2) {
      onStartGame(players);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-4xl w-full">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">City Tycoon</h1>
          <p className="text-xl text-gray-600 mb-2">Strategic City Acquisition Game</p>
          <p className="text-gray-500">Build your empire by acquiring cities across the imaginary country</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Player Setup */}
          <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-6 flex items-center">
              <User className="w-6 h-6 mr-2" />
              Setup Players
            </h2>

            {/* Add Player Form */}
            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <h3 className="text-lg font-medium text-gray-700 mb-4">Add New Player</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Player Name
                  </label>
                  <input
                    type="text"
                    value={newPlayerName}
                    onChange={(e) => setNewPlayerName(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter player name"
                    maxLength={20}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Player Profile
                  </label>
                  <select
                    value={newPlayerProfile}
                    onChange={(e) => setNewPlayerProfile(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {PLAYER_PROFILES.map((profile) => (
                      <option key={profile.type} value={profile.type}>
                        {profile.name} - {profile.description}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  onClick={addPlayer}
                  disabled={!newPlayerName.trim() || players.length >= 8}
                  className="w-full flex items-center justify-center space-x-2 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Player</span>
                </button>
              </div>
            </div>

            {/* Player List */}
            <div className="space-y-3">
              <h3 className="text-lg font-medium text-gray-700">Players ({players.length}/8)</h3>
              {players.map((player) => {
                const profile = PLAYER_PROFILES.find(p => p.type === player.profileType);
                return (
                  <div
                    key={player.id}
                    className="flex items-center justify-between p-3 bg-white border border-gray-200 rounded-lg"
                  >
                    <div className="flex items-center space-x-3">
                      <div
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: profile?.color }}
                      />
                      <div>
                        <div className="font-medium text-gray-800">{player.name}</div>
                        <div className="text-sm text-gray-500">{profile?.name}</div>
                      </div>
                    </div>
                    <button
                      onClick={() => removePlayer(player.id)}
                      className="p-1 text-red-500 hover:text-red-700 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Game Rules */}
          <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">Game Rules</h2>
            
            <div className="space-y-4 text-gray-600">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-semibold text-blue-800 mb-2">Objective</h3>
                <p>Acquire cities through auctions and build the highest net worth to win!</p>
              </div>

              <div className="bg-green-50 p-4 rounded-lg">
                <h3 className="font-semibold text-green-800 mb-2">Starting Resources</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li>$100M starting money</li>
                  <li>5 random chance cards</li>
                  <li>Unique player profile with bonuses</li>
                </ul>
              </div>

              <div className="bg-yellow-50 p-4 rounded-lg">
                <h3 className="font-semibold text-yellow-800 mb-2">Gameplay</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li>Bid on 2-4 cities per round</li>
                  <li>Play chance cards after auctions</li>
                  <li>City values change based on events</li>
                  <li>Net worth = Money + City Values</li>
                </ul>
              </div>

              <div className="bg-purple-50 p-4 rounded-lg">
                <h3 className="font-semibold text-purple-800 mb-2">Winning</h3>
                <p>Player with highest net worth when all cities are owned or max rounds reached wins!</p>
              </div>
            </div>

            <button
              onClick={startGame}
              disabled={players.length < 2}
              className="w-full mt-8 flex items-center justify-center space-x-2 bg-green-600 text-white py-3 px-6 rounded-lg hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors text-lg font-semibold"
            >
              <Play className="w-5 h-5" />
              <span>Start Game</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
