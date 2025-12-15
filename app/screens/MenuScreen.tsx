import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Alert
} from 'react-native';
import { LEVELS } from '../config/levels';

interface GameState {
  coins: number;
  lives: number;
  currentLevel: number;
  unlockedLevels: number[];
}

interface MenuScreenProps {
  onStartGame: (level: number) => void;
  onOpenShop: () => void;
  gameState: GameState;
  setGameState: (state: GameState | ((prev: GameState) => GameState)) => void;
}

export default function MenuScreen({ onStartGame, onOpenShop, gameState, setGameState }: MenuScreenProps) {
  
  const handleLevelSelect = (levelId: number) => {
    if (gameState.lives <= 0) {
      Alert.alert(
        'No Lives Left!',
        'Visit the shop to buy more lives or wait for them to regenerate.',
        [{ text: 'OK' }]
      );
      return;
    }

    if (!gameState.unlockedLevels.includes(levelId)) {
      Alert.alert(
        'Level Locked',
        'Complete previous levels to unlock this one!',
        [{ text: 'OK' }]
      );
      return;
    }

    onStartGame(levelId);
  };

  const resetProgress = () => {
    Alert.alert(
      'Reset Progress',
      'Are you sure you want to reset all progress? This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: () => {
            setGameState({
              coins: 0,
              lives: 5,
              currentLevel: 1,
              unlockedLevels: [1]
            });
          }
        }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🌿 JUNGLE RUNNER 🌿</Text>
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Lives:</Text>
            <Text style={styles.statValue}>{gameState.lives}</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Coins:</Text>
            <Text style={styles.statValue}>{gameState.coins}</Text>
          </View>
        </View>
      </View>

      <ScrollView style={styles.levelsContainer} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>Select Level</Text>
        {LEVELS.map((level) => {
          const isUnlocked = gameState.unlockedLevels.includes(level.id);
          const isCompleted = gameState.unlockedLevels.includes(level.id + 1) || level.id < Math.max(...gameState.unlockedLevels);
          
          return (
            <TouchableOpacity
              key={level.id}
              style={[
                styles.levelButton,
                !isUnlocked && styles.levelButtonLocked,
                isCompleted && styles.levelButtonCompleted
              ]}
              onPress={() => handleLevelSelect(level.id)}
              disabled={!isUnlocked}
            >
              <View style={styles.levelInfo}>
                <Text style={[
                  styles.levelName,
                  !isUnlocked && styles.levelNameLocked
                ]}>
                  {level.name}
                </Text>
                <Text style={[
                  styles.levelDetails,
                  !isUnlocked && styles.levelDetailsLocked
                ]}>
                  Difficulty: {level.difficulty.toUpperCase()} | Target: {level.targetScore}
                </Text>
              </View>
              <View style={styles.levelStatus}>
                {!isUnlocked && <Text style={styles.lockIcon}>🔒</Text>}
                {isCompleted && <Text style={styles.completedIcon}>✅</Text>}
                {isUnlocked && !isCompleted && <Text style={styles.playIcon}>▶️</Text>}
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.shopButton}
          onPress={onOpenShop}
        >
          <Text style={styles.shopButtonText}>🛒 SHOP</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={styles.resetButton}
          onPress={resetProgress}
        >
          <Text style={styles.resetButtonText}>Reset Progress</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.instructions}>
        <Text style={styles.instructionTitle}>How to Play:</Text>
        <Text style={styles.instructionText}>
          • Tap to JUMP over obstacles{'\n'}
          • Swipe DOWN to SLIDE under barriers{'\n'}
          • Tap and HOLD to perform MELEE attacks{'\n'}
          • Collect coins and reach the target score!
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2d5016', // Dark jungle green
  },
  header: {
    padding: 20,
    alignItems: 'center',
    backgroundColor: '#1a3009', // Darker green
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#90EE90', // Light green
    marginBottom: 15,
    textAlign: 'center',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  statItem: {
    alignItems: 'center',
    backgroundColor: '#3d6b1f',
    padding: 10,
    borderRadius: 10,
    minWidth: 80,
  },
  statLabel: {
    color: '#90EE90',
    fontSize: 14,
    fontWeight: '600',
  },
  statValue: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  levelsContainer: {
    flex: 1,
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#90EE90',
    marginBottom: 15,
    textAlign: 'center',
  },
  levelButton: {
    backgroundColor: '#3d6b1f',
    padding: 15,
    marginBottom: 10,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 2,
    borderColor: '#4d7b2f',
  },
  levelButtonLocked: {
    backgroundColor: '#666666',
    borderColor: '#888888',
  },
  levelButtonCompleted: {
    backgroundColor: '#1a5c1a',
    borderColor: '#2d8b2d',
  },
  levelInfo: {
    flex: 1,
  },
  levelName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 5,
  },
  levelNameLocked: {
    color: '#CCCCCC',
  },
  levelDetails: {
    fontSize: 14,
    color: '#90EE90',
  },
  levelDetailsLocked: {
    color: '#999999',
  },
  levelStatus: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 40,
  },
  lockIcon: {
    fontSize: 20,
  },
  completedIcon: {
    fontSize: 20,
  },
  playIcon: {
    fontSize: 20,
  },
  buttonContainer: {
    padding: 20,
    gap: 10,
  },
  shopButton: {
    backgroundColor: '#8B4513', // Brown for shop
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  shopButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  resetButton: {
    backgroundColor: '#8B0000', // Dark red
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  resetButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  instructions: {
    padding: 20,
    backgroundColor: '#1a3009',
  },
  instructionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#90EE90',
    marginBottom: 8,
  },
  instructionText: {
    fontSize: 14,
    color: '#FFFFFF',
    lineHeight: 20,
  },
});