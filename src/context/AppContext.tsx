import React, {createContext, useContext, useReducer, useCallback, useEffect, ReactNode} from 'react';
import ApiService from '../services/apiService';
import {AppState, EducationalContentResponse, TinuResponse} from '../types';

// Action types
const ACTIONS = {
  SET_LOADING: 'SET_LOADING',
  SET_EDUCATIONAL_DATA: 'SET_EDUCATIONAL_DATA',
  SET_TINU_DATA: 'SET_TINU_DATA',
  SET_BOTTOM_SHEET_VISIBLE: 'SET_BOTTOM_SHEET_VISIBLE',
  SET_CURRENT_SCREEN: 'SET_CURRENT_SCREEN',
  SET_ERROR: 'SET_ERROR',
  CLEAR_ERROR: 'CLEAR_ERROR'
} as const;

type ActionType = typeof ACTIONS[keyof typeof ACTIONS];

interface AppAction {
  type: ActionType;
  payload?: any;
}

// Initial state
const initialState: AppState = {
  loading: false,
  educationalData: null,
  dykCards: [],
  flashCards: [],
  tinuData: null,
  tinuCards: [],
  tinuChips: [],
  bottomSheetVisible: false,
  currentScreen: 'didYouKnow',
  error: null,
  contextLabel: ''
};

// Reducer function
const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case ACTIONS.SET_LOADING:
      return {...state, loading: action.payload};
    
    case ACTIONS.SET_EDUCATIONAL_DATA:
      return {
        ...state,
        educationalData: action.payload.data,
        dykCards: action.payload.dykCards,
        flashCards: action.payload.flashCards,
        loading: false,
        error: null
      };
    
    case ACTIONS.SET_TINU_DATA:
      return {
        ...state,
        tinuData: action.payload.data,
        tinuCards: action.payload.cards,
        tinuChips: action.payload.chips,
        contextLabel: action.payload.contextLabel,
        loading: false,
        error: null
      };
    
    case ACTIONS.SET_BOTTOM_SHEET_VISIBLE:
      return {...state, bottomSheetVisible: action.payload};
    
    case ACTIONS.SET_CURRENT_SCREEN:
      return {...state, currentScreen: action.payload};
    
    case ACTIONS.SET_ERROR:
      return {...state, error: action.payload, loading: false};
    
    case ACTIONS.CLEAR_ERROR:
      return {...state, error: null};
    
    default:
      return state;
  }
};

// Context type
interface AppContextType extends AppState {
  loadEducationalContent: () => Promise<void>;
  activateTinu: (context?: string, topic?: string) => Promise<void>;
  closeTinuBottomSheet: () => void;
  setCurrentScreen: (screen: 'didYouKnow' | 'flashcard') => void;
  clearError: () => void;
}

// Create context
const AppContext = createContext<AppContextType | undefined>(undefined);

// Context provider component
interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({children}) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load educational content on app start
  const loadEducationalContent = useCallback(async () => {
    dispatch({type: ACTIONS.SET_LOADING, payload: true});
    dispatch({type: ACTIONS.CLEAR_ERROR});
    
    try {
      const result = await ApiService.fetchEducationalContent();
      
      if (result.success) {
        dispatch({
          type: ACTIONS.SET_EDUCATIONAL_DATA,
          payload: {
            data: result.data,
            dykCards: result.dykCards,
            flashCards: result.flashCards
          }
        });
      } else {
        dispatch({
          type: ACTIONS.SET_ERROR,
          payload: result.error || 'Failed to load educational content'
        });
      }
    } catch (error: any) {
      dispatch({
        type: ACTIONS.SET_ERROR,
        payload: error.message || 'Network error occurred'
      });
    }
  }, []);

  // Activate Tinu bottom sheet
  const activateTinu = useCallback(async (context: string = 'flash_card', topic: string = 'nutrition_impacts_mood') => {
    dispatch({type: ACTIONS.SET_LOADING, payload: true});
    dispatch({type: ACTIONS.CLEAR_ERROR});
    
    try {
      const result = await ApiService.activateTinu(context, topic);
      
      if (result.success) {
        dispatch({
          type: ACTIONS.SET_TINU_DATA,
          payload: {
            data: result.data,
            cards: result.cards,
            chips: result.chips,
            contextLabel: result.contextLabel
          }
        });
        dispatch({type: ACTIONS.SET_BOTTOM_SHEET_VISIBLE, payload: true});
      } else {
        dispatch({
          type: ACTIONS.SET_ERROR,
          payload: result.error || 'Failed to activate Tinu'
        });
      }
    } catch (error: any) {
      dispatch({
        type: ACTIONS.SET_ERROR,
        payload: error.message || 'Network error occurred'
      });
    }
  }, []);

  // Close bottom sheet
  const closeTinuBottomSheet = useCallback(() => {
    dispatch({type: ACTIONS.SET_BOTTOM_SHEET_VISIBLE, payload: false});
  }, []);

  // Switch between screens
  const setCurrentScreen = useCallback((screen: 'didYouKnow' | 'flashcard') => {
    dispatch({type: ACTIONS.SET_CURRENT_SCREEN, payload: screen});
  }, []);

  // Clear error
  const clearError = useCallback(() => {
    dispatch({type: ACTIONS.CLEAR_ERROR});
  }, []);

  // Load data on app start
  useEffect(() => {
    loadEducationalContent();
  }, [loadEducationalContent]);

  // Context value
  const contextValue: AppContextType = {
    // State
    ...state,
    
    // Actions
    loadEducationalContent,
    activateTinu,
    closeTinuBottomSheet,
    setCurrentScreen,
    clearError
  };

  return (
    <AppContext.Provider value={contextValue}>
      {children}
    </AppContext.Provider>
  );
};

// Custom hook to use the app context
export const useApp = (): AppContextType => {
  const context = useContext(AppContext);
  
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  
  return context;
};

export default AppContext;
