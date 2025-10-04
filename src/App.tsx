import React, { useState } from 'react';
import { GameSetup } from './components/GameSetup';
import { GameBoard } from './components/GameBoard';
import { useGameState } from './hooks/useGameState';
import { Player } from './types/game';

function App() {
  const [gameStarted, setGameStarted] = useState(false);
  const {
    gameState,
    addPlayer,
    startGame,
    placeBid,
    endAuction,
    playChanceCard,
    skipChanceCards,
    nextPlayer,
    nextRound,
    updateNetWorth
  } = useGameState();

  const handleStartGame = (players: Array<{ id: string; name: string; profileType: string }>) => {
    // Add new players
    players.forEach(player => {
      addPlayer(player.name, player.profileType);
    });

    // Start the game
    setTimeout(() => {
      startGame();
      setGameStarted(true);
    }, 100);
  };

  const handleRestartGame = () => {
    startGame();
  };

  const handleBackToSetup = () => {
    setGameStarted(false);
  };

  const handleNextPlayer = () => {
    nextPlayer();
  };

  const handleNextRound = () => {
    nextRound();
  };

  if (!gameStarted) {
    return <GameSetup onStartGame={handleStartGame} />;
  }

  return (
    <GameBoard
      gameState={gameState}
      onPlaceBid={placeBid}
      onEndAuction={endAuction}
      onPlayChanceCard={playChanceCard}
      onSkipChanceCards={skipChanceCards}
      onNextPlayer={handleNextPlayer}
      onNextRound={handleNextRound}
      onRestartGame={handleRestartGame}
      onBackToSetup={handleBackToSetup}
    />
  );
}

export default App;
