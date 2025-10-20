import React, {useMemo} from 'react';
import {View, FlatList, StyleSheet, ActivityIndicator, Text} from 'react-native';
import {useApp} from '../context/AppContext';
import ContentCard from '../components/common/ContentCard';
import {colors, typography, spacing} from '../styles/themes';
import {EducationalCard} from '../types';

const DidYouKnowScreen: React.FC = () => {
  const {dykCards, loading, error, activateTinu} = useApp();

  const handleAskTinu = (context: string, topic: string) => {
    activateTinu(context, topic);
  };

  const renderCard = ({item}: {item: EducationalCard}) => (
    <ContentCard
      card={item}
      theme="didYouKnow"
      onAskTinu={handleAskTinu}
    />
  );

  const memoizedCards = useMemo(() => dykCards, [dykCards]);

  if (loading && dykCards.length === 0) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.loadingText}>Loading educational content...</Text>
      </View>
    );
  }

  if (error && dykCards.length === 0) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>😔</Text>
        <Text style={styles.errorMessage}>Unable to load content</Text>
        <Text style={styles.errorSubMessage}>Please check your connection and try again</Text>
      </View>
    );
  }

  if (dykCards.length === 0) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.emptyText}>📚</Text>
        <Text style={styles.emptyMessage}>No educational content available</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={memoizedCards}
        renderItem={renderCard}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        pagingEnabled
        snapToInterval={Math.min(350 + spacing.md * 2, 400)}
        decelerationRate="fast"
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
    paddingHorizontal: spacing.xl,
  },
  listContainer: {
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.md,
  },
  loadingText: {
    ...typography.body,
    color: colors.textSecondary,
    marginTop: spacing.md,
    textAlign: 'center',
  },
  errorText: {
    fontSize: 48,
    marginBottom: spacing.md,
  },
  errorMessage: {
    ...typography.headerMedium,
    color: colors.text,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  errorSubMessage: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  emptyText: {
    fontSize: 48,
    marginBottom: spacing.md,
  },
  emptyMessage: {
    ...typography.headerMedium,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});

export default DidYouKnowScreen;
