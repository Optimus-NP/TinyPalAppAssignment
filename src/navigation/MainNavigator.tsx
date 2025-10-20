import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import {useApp} from '../context/AppContext';
import DidYouKnowScreen from '../screens/DidYouKnowScreen';
import FlashCardScreen from '../screens/FlashCardScreen';
import TinuBottomSheet from '../components/common/TinuBottomSheet';
import {colors, typography, spacing} from '../styles/themes';

const MainNavigator: React.FC = () => {
  const {currentScreen, setCurrentScreen} = useApp();

  const renderScreen = () => {
    switch (currentScreen) {
      case 'didYouKnow':
        return <DidYouKnowScreen />;
      case 'flashcard':
        return <FlashCardScreen />;
      default:
        return <DidYouKnowScreen />;
    }
  };

  return (
    <View style={styles.container}>
      {/* Tab Navigation */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[
            styles.tab,
            currentScreen === 'didYouKnow' && styles.activeTab
          ]}
          onPress={() => setCurrentScreen('didYouKnow')}
        >
          <Text
            style={[
              styles.tabText,
              currentScreen === 'didYouKnow' && styles.activeTabText
            ]}
          >
            Did You Know?
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[
            styles.tab,
            currentScreen === 'flashcard' && styles.activeTab
          ]}
          onPress={() => setCurrentScreen('flashcard')}
        >
          <Text
            style={[
              styles.tabText,
              currentScreen === 'flashcard' && styles.activeTabText
            ]}
          >
            Flashcard
          </Text>
        </TouchableOpacity>
      </View>

      {/* Screen Content */}
      <View style={styles.screenContainer}>
        {renderScreen()}
      </View>

      {/* Tinu Bottom Sheet */}
      <TinuBottomSheet />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
  },
  tab: {
    flex: 1,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    alignItems: 'center',
    borderRadius: 8,
    marginHorizontal: spacing.xs,
  },
  activeTab: {
    backgroundColor: colors.primary,
  },
  tabText: {
    ...typography.button,
    color: colors.textSecondary,
  },
  activeTabText: {
    color: colors.white,
  },
  screenContainer: {
    flex: 1,
  },
});

export default MainNavigator;
