// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

// Educational Content Types
export interface Citation {
  label: string;
  url: string;
}

export interface CauseAndEffect {
  cause: string;
  effect: string;
  relation_type: 'direct' | 'inverse';
}

export interface TinuActivationParameters {
  child_id: string;
  context: string;
  module_id: string;
  topic: string;
}

export interface TinuActivation {
  cta_label: string;
  endpoint: string;
  label: string;
  parameters: TinuActivationParameters;
}

export interface EducationalCard {
  id: string;
  title: string;
  heading: string;
  sub_heading: string;
  content: string;
  image_url: string;
  citation: Citation;
  cause_and_effect: CauseAndEffect;
  tinu_activation: TinuActivation;
}

export interface FlashCard {
  id: string;
  title: string;
  heading: string;
  sub_heading: string;
  content: string;
  image_url: string;
  tinu_activation: TinuActivation;
}

export interface WaitMessage {
  image: string;
  text: string;
}

export interface EducationalContentResponse {
  cta: string;
  dyk_cards: EducationalCard[];
  flash_cards: FlashCard[];
  subtitle: string;
  title: string;
  wait_message: WaitMessage[];
}

// Tinu Bottom Sheet Types
export interface TinuCard {
  id: string;
  title: string;
  content: string;
  type: 'hack' | 'script' | 'product';
  isBookmarked: boolean;
  image_url?: string;
  merchant_url?: string;
}

export interface TinuChip {
  icon: string;
  label: string;
}

export interface TinuResponse {
  cards: TinuCard[];
  chips: TinuChip[];
  context_label: string;
}

// App State Types
export interface AppState {
  loading: boolean;
  educationalData: EducationalContentResponse | null;
  dykCards: EducationalCard[];
  flashCards: FlashCard[];
  tinuData: TinuResponse | null;
  tinuCards: TinuCard[];
  tinuChips: TinuChip[];
  bottomSheetVisible: boolean;
  currentScreen: 'didYouKnow' | 'flashcard';
  error: string | null;
  contextLabel: string;
}

// Component Props Types
export interface ContentCardProps {
  card: EducationalCard | FlashCard;
  theme?: 'didYouKnow' | 'flashcard';
  onAskTinu?: (context: string, topic: string) => void;
}

export interface ChipButtonProps {
  label: string;
  icon?: string;
  onPress?: () => void;
  theme?: 'didYouKnow' | 'flashcard';
}

export interface TinuBottomSheetProps {
  visible: boolean;
  onClose: () => void;
  cards: TinuCard[];
  chips: TinuChip[];
  contextLabel: string;
}

// Navigation Types
export type ScreenType = 'didYouKnow' | 'flashcard';

// Theme Types
export interface ThemeColors {
  gradient: string[];
  cardBackground: string;
  chipBackground: string;
  chipText: string;
}

export interface AppThemes {
  didYouKnow: ThemeColors;
  flashcard: ThemeColors;
}
