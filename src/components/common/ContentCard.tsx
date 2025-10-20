import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet, Image, Dimensions} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {themes, colors, typography, spacing, borderRadius} from '../../styles/themes';
import {ContentCardProps} from '../../types';

const {width: screenWidth} = Dimensions.get('window');
const CARD_WIDTH = Math.min(screenWidth * 0.85, 350);

const ContentCard: React.FC<ContentCardProps> = ({
  card,
  theme = 'didYouKnow',
  onAskTinu
}) => {
  const currentTheme = themes[theme];

  const handleAskTinu = () => {
    if (onAskTinu && card?.tinu_activation) {
      const context = theme === 'didYouKnow' ? 'dyk_card' : 'flash_card';
      onAskTinu(context, card.tinu_activation.parameters?.topic || 'default_topic');
    }
  };

  if (!card) {
    return null;
  }

  return (
    <View style={styles.container}>
      {/* Header Section */}
      <View style={styles.headerContainer}>
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>UNLEARN OLD PATTERNS</Text>
          <Text style={styles.headerSubtitle}>CONSTRUCTING NEW...</Text>
        </View>
      </View>

      {/* Main Content Card */}
      <LinearGradient
        colors={currentTheme.gradient}
        style={styles.card}
        start={{x: 0, y: 0}}
        end={{x: 1, y: 1}}
      >
        {/* Illustration */}
        {card.image_url && (
          <View style={styles.imageContainer}>
            <Image 
              source={{uri: `https://genai-images-4ea9c0ca90c8.herokuapp.com${card.image_url}`}}
              style={styles.image}
              resizeMode="cover"
            />
          </View>
        )}

        {/* Badge */}
        <View style={styles.badgeContainer}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>
              {theme === 'didYouKnow' ? 'DID YOU KNOW?' : card.heading || 'FLASH CARD'}
            </Text>
          </View>
        </View>

        {/* Content */}
        <View style={styles.contentContainer}>
          <Text style={styles.title}>
            {card.title || card.heading}
          </Text>
          
          <Text style={styles.content}>
            {card.content}
          </Text>

          {/* Citation */}
          {'citation' in card && card.citation && (
            <Text style={styles.citation}>
              {card.citation.label}
            </Text>
          )}
        </View>
      </LinearGradient>

      {/* Ask Tinu Section */}
      <View style={styles.askTinuContainer}>
        <View style={styles.tinuAvatar}>
          <Text style={styles.avatarEmoji}>👧</Text>
        </View>
        
        <View style={styles.askTinuContent}>
          <Text style={styles.askTinuQuestion}>
            {theme === 'didYouKnow' ? 'What are considered distractions?' : 'What can I talk about instead?'}
          </Text>
          
          <TouchableOpacity 
            style={styles.askTinuButton}
            onPress={handleAskTinu}
          >
            <Text style={styles.askTinuButtonText}>Ask Tinu</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: CARD_WIDTH,
    marginHorizontal: spacing.sm,
  },
  headerContainer: {
    backgroundColor: colors.darkNavy,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderTopLeftRadius: borderRadius.md,
    borderTopRightRadius: borderRadius.md,
  },
  headerContent: {
    alignItems: 'center',
  },
  headerTitle: {
    ...typography.headerLarge,
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.white,
  },
  headerSubtitle: {
    ...typography.bodySmall,
    color: colors.white,
    opacity: 0.8,
    marginTop: spacing.xs,
  },
  card: {
    borderBottomLeftRadius: borderRadius.md,
    borderBottomRightRadius: borderRadius.md,
    overflow: 'hidden',
    minHeight: 300,
  },
  imageContainer: {
    height: 120,
    marginBottom: spacing.md,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  badgeContainer: {
    position: 'absolute',
    top: spacing.lg,
    left: spacing.md,
    right: spacing.md,
    alignItems: 'center',
  },
  badge: {
    backgroundColor: colors.white,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
  },
  badgeText: {
    ...typography.button,
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.primary,
  },
  contentContainer: {
    padding: spacing.md,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    margin: spacing.md,
    borderRadius: borderRadius.sm,
  },
  title: {
    ...typography.headerMedium,
    fontSize: 18,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  content: {
    ...typography.body,
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  citation: {
    ...typography.caption,
    fontStyle: 'italic',
    textAlign: 'center',
    color: colors.textSecondary,
  },
  askTinuContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: spacing.md,
    borderRadius: borderRadius.sm,
    marginTop: spacing.sm,
  },
  tinuAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.lightPink,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  avatarEmoji: {
    fontSize: 20,
  },
  askTinuContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  askTinuQuestion: {
    ...typography.body,
    fontSize: 14,
    flex: 1,
    marginRight: spacing.md,
  },
  askTinuButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
  },
  askTinuButtonText: {
    ...typography.button,
    fontSize: 14,
    color: colors.white,
  },
});

export default ContentCard;
