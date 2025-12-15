import React, { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import AsyncStorage from '@react-native-async-storage/async-storage';
import MenuScreen from './screens/MenuScreen';
import GameScreen from './screens/GameScreen';
import ShopScreen from './screens/ShopScreen';

type Screen = 'menu' | 'game' | 'shop';

interface GameState {
  coins: number;
  lives: number;
  currentLevel: number;
  unlockedLevels: number[];
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('menu');
  const [gameState, setGameState] = useState<GameState>({
    coins: 0,
    lives: 5,
    currentLevel: 1,
    unlockedLevels: [1]
  });

  // Load saved game state on app start
  useEffect(() => {
    loadGameState();
  }, []);

  // Save game state whenever it changes
  useEffect(() => {
    saveGameState();
  }, [gameState]);

  const loadGameState = async () => {
    try {
      const savedState = await AsyncStorage.getItem('jungleGameState');
      if (savedState) {
        setGameState(JSON.parse(savedState));
      }
    } catch (error) {
      console.log('Error loading game state:', error);
    }
  };

  const saveGameState = async () => {
    try {
      await AsyncStorage.setItem('jungleGameState', JSON.stringify(gameState));
    } catch (error) {
      console.log('Error saving game state:', error);
    }
  };

  const handleStartGame = (level: number) => {
    setGameState(prev => ({ ...prev, currentLevel: level }));
    setCurrentScreen('game');
  };

  const handleOpenShop = () => {
    setCurrentScreen('shop');
  };

  const handleLevelComplete = () => {
    const nextLevel = gameState.currentLevel + 1;
    const coinsEarned = 50 * gameState.currentLevel; // More coins for harder levels
    
    setGameState(prev => ({
      ...prev,
      coins: prev.coins + coinsEarned,
      unlockedLevels: prev.unlockedLevels.includes(nextLevel) 
        ? prev.unlockedLevels 
        : [...prev.unlockedLevels, nextLevel]
    }));
    
    setCurrentScreen('menu');
  };

  const handleGameOver = () => {
    setGameState(prev => ({
      ...prev,
      lives: Math.max(0, prev.lives - 1)
    }));
    setCurrentScreen('menu');
  };

  const handleExitGame = () => {
    setCurrentScreen('menu');
  };

  const handleCloseShop = () => {
    setCurrentScreen('menu');
  };

  const renderCurrentScreen = () => {
    switch (currentScreen) {
      case 'menu':
        return (
          <MenuScreen
            onStartGame={handleStartGame}
            onOpenShop={handleOpenShop}
            gameState={gameState}
            setGameState={setGameState}
          />
        );
      case 'game':
        return (
          <GameScreen
            levelId={gameState.currentLevel}
            onLevelComplete={handleLevelComplete}
            onGameOver={handleGameOver}
            onExit={handleExitGame}
            currentLives={gameState.lives}
          />
        );
      case 'shop':
        return (
          <ShopScreen
            onClose={handleCloseShop}
            gameState={gameState}
            setGameState={setGameState}
          />
        );
      default:
        return null;
    }
  };

  return (
    <>
      <StatusBar style="auto" />
      {renderCurrentScreen()}
    </>
  );
}