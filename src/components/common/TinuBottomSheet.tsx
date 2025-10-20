import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  TextInput,
  ScrollView,
  Dimensions
} from 'react-native';
import Modal from 'react-native-modal';
import {useApp} from '../../context/AppContext';
import {colors, typography, spacing, borderRadius} from '../../styles/themes';
import {TinuCard, TinuChip} from '../../types';

const {height: screenHeight} = Dimensions.get('window');

const TinuBottomSheet: React.FC = () => {
  const {
    bottomSheetVisible,
    tinuCards,
    tinuChips,
    contextLabel,
    closeTinuBottomSheet
  } = useApp();
  
  const [inputText, setInputText] = useState('');

  const renderTinuCard = ({item}: {item: TinuCard}) => (
    <View style={styles.tinuCard}>
      <View style={styles.tinuCardHeader}>
        <Text style={styles.tinuCardType}>{item.type.toUpperCase()}</Text>
        <TouchableOpacity style={styles.bookmarkButton}>
          <Text style={styles.bookmarkIcon}>
            {item.isBookmarked ? '🔖' : '📑'}
          </Text>
        </TouchableOpacity>
      </View>
      
      <Text style={styles.tinuCardTitle}>{item.title}</Text>
      <Text style={styles.tinuCardContent}>{item.content}</Text>
      
      {item.merchant_url && (
        <TouchableOpacity style={styles.productLink}>
          <Text style={styles.productLinkText}>View Product</Text>
        </TouchableOpacity>
      )}
    </View>
  );

  const renderChip = ({item}: {item: TinuChip}) => (
    <TouchableOpacity style={styles.chip}>
      <Text style={styles.chipIcon}>{item.icon}</Text>
      <Text style={styles.chipLabel}>{item.label}</Text>
    </TouchableOpacity>
  );

  return (
    <Modal
      isVisible={bottomSheetVisible}
      onBackdropPress={closeTinuBottomSheet}
      onSwipeComplete={closeTinuBottomSheet}
      swipeDirection={['down']}
      style={styles.modal}
      backdropOpacity={0.5}
      animationIn="slideInUp"
      animationOut="slideOutDown"
    >
      <View style={styles.bottomSheet}>
        {/* Handle */}
        <View style={styles.handle} />
        
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.tinuAvatar}>
            <Text style={styles.avatarEmoji}>👧</Text>
          </View>
          <View style={styles.headerContent}>
            <Text style={styles.headerTitle}>Tinu Deep Dive</Text>
            <Text style={styles.headerSubtitle}>What are considered distractions?</Text>
          </View>
          <TouchableOpacity
            style={styles.closeButton}
            onPress={closeTinuBottomSheet}
          >
            <Text style={styles.closeButtonText}>✕</Text>
          </TouchableOpacity>
        </View>

        {/* Content Cards */}
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {tinuCards.length > 0 && (
            <FlatList
              data={tinuCards}
              renderItem={renderTinuCard}
              keyExtractor={(item) => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.cardsContainer}
            />
          )}

          {/* Suggestion Chips */}
          {tinuChips.length > 0 && (
            <View style={styles.chipsSection}>
              <Text style={styles.contextLabel}>
                {contextLabel || 'Share more context of Arya'}
              </Text>
              <View style={styles.chipsContainer}>
                {tinuChips.map((item, index) => (
                  <TouchableOpacity key={`chip-${index}`} style={styles.chip}>
                    <Text style={styles.chipIcon}>{item.icon}</Text>
                    <Text style={styles.chipLabel}>{item.label}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          {/* Text Input */}
          <View style={styles.inputSection}>
            <TextInput
              style={styles.textInput}
              placeholder="Ask me anything..."
              placeholderTextColor={colors.textSecondary}
              value={inputText}
              onChangeText={setInputText}
              multiline
            />
            <TouchableOpacity style={styles.sendButton}>
              <Text style={styles.sendButtonText}>🎤</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modal: {
    justifyContent: 'flex-end',
    margin: 0,
  },
  bottomSheet: {
    backgroundColor: colors.white,
    borderTopLeftRadius: borderRadius.xl,
    borderTopRightRadius: borderRadius.xl,
    maxHeight: screenHeight * 0.8,
    paddingBottom: spacing.xl,
  },
  handle: {
    width: 40,
    height: 4,
    backgroundColor: colors.textSecondary,
    borderRadius: 2,
    alignSelf: 'center',
    marginTop: spacing.sm,
    marginBottom: spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.surface,
  },
  tinuAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.lightPink,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  avatarEmoji: {
    fontSize: 24,
  },
  headerContent: {
    flex: 1,
  },
  headerTitle: {
    ...typography.headerMedium,
    fontSize: 18,
    color: colors.text,
  },
  headerSubtitle: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeButtonText: {
    fontSize: 16,
    color: colors.textSecondary,
  },
  content: {
    flex: 1,
  },
  cardsContainer: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
  },
  tinuCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginRight: spacing.md,
    width: 280,
  },
  tinuCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  tinuCardType: {
    ...typography.caption,
    fontWeight: 'bold',
    color: colors.primary,
    backgroundColor: colors.lightPink,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  bookmarkButton: {
    padding: spacing.xs,
  },
  bookmarkIcon: {
    fontSize: 16,
  },
  tinuCardTitle: {
    ...typography.headerMedium,
    fontSize: 16,
    marginBottom: spacing.sm,
    color: colors.text,
  },
  tinuCardContent: {
    ...typography.body,
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  productLink: {
    marginTop: spacing.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.primary,
    borderRadius: borderRadius.sm,
    alignSelf: 'flex-start',
  },
  productLinkText: {
    ...typography.button,
    fontSize: 14,
    color: colors.white,
  },
  chipsSection: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
  },
  contextLabel: {
    ...typography.body,
    fontSize: 14,
    color: colors.primary,
    marginBottom: spacing.md,
    textAlign: 'center',
  },
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.lightPink,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    marginBottom: spacing.sm,
    width: '48%',
  },
  chipIcon: {
    fontSize: 16,
    marginRight: spacing.sm,
  },
  chipLabel: {
    ...typography.body,
    fontSize: 14,
    color: colors.text,
    flex: 1,
  },
  inputSection: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    backgroundColor: colors.lightPink,
    margin: spacing.md,
    borderRadius: borderRadius.md,
    paddingBottom: spacing.md,
  },
  textInput: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    marginRight: spacing.sm,
    maxHeight: 100,
    ...typography.body,
    fontSize: 14,
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendButtonText: {
    fontSize: 20,
  },
});

export default TinuBottomSheet;
