import {TextStyle} from 'react-native';
import {AppThemes} from '../types';

export const themes: AppThemes = {
  didYouKnow: {
    gradient: ['#E91E63', '#9C27B0'],
    cardBackground: '#F8BBD9',
    chipBackground: '#F8BBD9',
    chipText: '#7B1FA2'
  },
  flashcard: {
    gradient: ['#2196F3', '#1976D2'],
    cardBackground: '#BBDEFB',
    chipBackground: '#BBDEFB', 
    chipText: '#1565C0'
  }
};

export const colors = {
  primary: '#E91E63',
  secondary: '#9C27B0',
  background: '#FFFFFF',
  surface: '#F5F5F5',
  text: '#212121',
  textSecondary: '#757575',
  white: '#FFFFFF',
  darkNavy: '#1A237E',
  pink: '#E91E63',
  blue: '#2196F3',
  lightPink: '#F8BBD9',
  lightBlue: '#BBDEFB'
};

export const typography: Record<string, TextStyle> = {
  headerLarge: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.white
  },
  headerMedium: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text
  },
  body: {
    fontSize: 16,
    color: colors.text,
    lineHeight: 24
  },
  bodySmall: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20
  },
  caption: {
    fontSize: 12,
    color: colors.textSecondary
  },
  button: {
    fontSize: 16,
    fontWeight: '600'
  }
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48
};

export const borderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999
};
