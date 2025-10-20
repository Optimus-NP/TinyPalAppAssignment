# TinyPal App - System Design Document

## Overview
TinyPal is a React Native educational app that provides personalized parenting content through two main screens: "Did You Know" and "Flash Cards". The app features an interactive AI assistant called "Tinu" accessible via a bottom sheet interface.

## Architecture & Component Hierarchy

### App Structure
```
TinyPalApp/
├── App.tsx (Root component with AppProvider)
├── src/
│   ├── screens/
│   │   ├── DidYouKnowScreen.tsx (Educational content cards)
│   │   └── FlashCardScreen.tsx (Interactive flash cards)
│   ├── components/
│   │   └── common/
│   │       ├── ContentCard.tsx (Reusable card component)
│   │       └── TinuBottomSheet.tsx (AI assistant interface)
│   ├── navigation/
│   │   └── MainNavigator.tsx (Tab navigation between screens)
│   ├── context/
│   │   └── AppContext.tsx (Global state management)
│   ├── services/
│   │   └── apiService.ts (API integration layer)
│   ├── styles/
│   │   └── themes.ts (Design system & styling)
│   └── types/
│       └── index.ts (TypeScript type definitions)
```

## Component Breakdown

### 1. Root Level (App.tsx)
- **Purpose**: App initialization and provider setup
- **Key Features**:
  - SafeAreaProvider for device-safe layouts
  - AppProvider for global state management
  - Status bar configuration
  - Main navigation integration

### 2. Navigation Layer (MainNavigator.tsx)
- **Purpose**: Tab-based navigation between main screens
- **Key Features**:
  - Custom tab implementation
  - Active/inactive state management
  - Screen switching logic
  - Consistent header styling

### 3. Screen Components

#### DidYouKnowScreen.tsx
- **Purpose**: Display educational "Did You Know" content
- **Key Features**:
  - Horizontal card scrolling with pagination
  - Loading and error states
  - Empty state handling
  - Tinu activation on card interaction

#### FlashCardScreen.tsx
- **Purpose**: Interactive flash card learning experience
- **Key Features**:
  - Horizontal card scrolling
  - Interactive flash card functionality
  - State management for card interactions
  - Tinu integration for contextual help

### 4. Reusable Components

#### ContentCard.tsx
- **Purpose**: Unified card component for both screens
- **Key Features**:
  - Theme-based styling (didYouKnow vs flashcard)
  - Responsive design with dynamic sizing
  - "Ask Tinu" interaction handling
  - Content formatting and display

#### TinuBottomSheet.tsx
- **Purpose**: AI assistant interface with chat functionality
- **Key Features**:
  - Modal bottom sheet with swipe-to-dismiss
  - Dynamic content cards from API
  - Suggestion chips for quick interactions
  - **"Ask me anything..." text input** as per requirements
  - Microphone integration for voice input
  - Context-aware responses

## State Management (AppContext.tsx)

### Global State Structure
```typescript
interface AppState {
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
```

### State Management Pattern
- **Reducer Pattern**: Clean state updates with predefined actions
- **Context API**: Global state accessible across all components
- **Custom Hook (useApp)**: Type-safe state consumption
- **Error Handling**: Centralized error management
- **Loading States**: User-friendly loading indicators

## API Integration (apiService.ts)

### API Endpoints Integration

#### 1. Educational Content API (`/p13n_answers`)
- **Method**: POST
- **Purpose**: Fetch Did You Know cards and Flash Cards
- **Request Body**: Exactly as specified in assignment
```json
{
  "module_id": "1",
  "parent_id": "EXAMPLEPARENT",
  "child_id": "EXAMPLECHILD",
  "responses": [...]
}
```
- **Response Handling**: Extracts `dyk_cards` and `flash_cards` arrays

#### 2. Tinu Activation API (`/activate_tinu`)
- **Method**: POST  
- **Purpose**: Get contextual content for Tinu bottom sheet
- **Request Body**: Exactly as specified in assignment
```json
{
  "child_id": "EXAMPLECHILD",
  "context": "flash_card",
  "module_id": "1", 
  "topic": "nutrition_impacts_mood"
}
```
- **Response Handling**: Extracts `cards` and `chips` arrays

### API Features
- **Error Handling**: Comprehensive try-catch with user-friendly messages
- **Retry Logic**: Exponential backoff for failed requests
- **Type Safety**: Full TypeScript integration
- **Timeout Configuration**: 10-second timeout for requests

## Design System & Styling (themes.ts)

### Design Tokens
- **Colors**: Primary, secondary, background, text variations
- **Typography**: Consistent font scales and weights
- **Spacing**: Standardized spacing system
- **Border Radius**: Consistent rounding values
- **Responsive Values**: Screen size adaptations

### Responsive Design Strategy
- **Dynamic Sizing**: Components adapt to screen dimensions
- **Safe Area Handling**: Proper insets for different devices
- **Font Scaling**: Accessibility-compliant text sizing
- **Flexible Layouts**: Flexbox-based responsive components

## Technical Implementation Highlights

### Performance Optimizations
- **useMemo**: Prevents unnecessary re-renders of card lists
- **FlatList**: Efficient list rendering with pagination
- **Lazy Loading**: Components loaded as needed
- **Image Optimization**: Proper asset handling

### User Experience Features
- **Smooth Animations**: React Native Reanimated for fluid transitions
- **Gesture Handling**: Swipe interactions and touch feedback
- **Loading States**: Visual feedback during API calls
- **Error Recovery**: User-friendly error handling and retry options

### Code Quality Standards
- **TypeScript**: Full type safety throughout the application
- **Modular Architecture**: Clean separation of concerns
- **Reusable Components**: DRY principles applied
- **Consistent Styling**: Centralized design system
- **Error Boundaries**: Graceful error handling

## Data Flow

### Application Data Flow
1. **App Launch** → Load educational content via API
2. **Screen Navigation** → Switch between Did You Know / Flash Cards
3. **Card Interaction** → Trigger Tinu activation with context
4. **Bottom Sheet** → Display contextual AI assistance
5. **User Input** → Handle "Ask me anything" interactions

### API Response Handling
1. **Success Path**: Parse response → Update state → Re-render UI
2. **Error Path**: Show error message → Provide retry options
3. **Loading Path**: Show loading indicators → Handle user feedback

## Deployment & Build

### Build Configuration
- **React Native 0.82**: Latest stable version
- **TypeScript**: Full type safety
- **Metro Bundler**: JavaScript bundling and hot reloading
- **Gradle**: Android build system with Java 21 support
- **Android SDK**: Target API levels 21-34

### Platform Support
- **Android**: Full support with generated APK
- **Cross-device**: Responsive design for various screen sizes
- **Development**: Hot reloading and debugging support

This architecture ensures maintainable, scalable, and high-performance mobile application that meets all specified requirements while providing an excellent user experience.
