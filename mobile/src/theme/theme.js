import { Platform } from 'react-native';

export const FONT_FAMILY =
  Platform.OS === 'web'
    ? "'Trebuchet MS', 'Lucida Sans Unicode', 'Lucida Grande', 'Lucida Sans', Arial, sans-serif"
    : 'Trebuchet MS';

export const COLORS = {
  // Primary BUBT Brand & Surfaces
  primary: '#1D3BB9',         // Royal blue (buttons, active tabs, badges)
  primaryDark: '#0F2478',     // Deep navy (headings & strong contrast)
  primaryLight: '#3B82F6',    // Bright blue accent
  secondary: '#0D9488',       // Teal secondary accent

  // Backgrounds & Borders
  canvasBg: '#8EAAFB',        // Soft blue outer web canvas
  deviceBg: '#F8FAFC',        // Clean mobile surface
  background: '#F8FAFC',      // Screen background
  surface: '#FFFFFF',         // Card & header surface
  cardBg: '#FFFFFF',
  border: '#ECEFF4',          // Crisp off-white border
  borderLight: '#F1F4F8',     // Subtle off-white divider

  // Gradient blues & Gold accents
  headerBlueDark: '#142E9B',
  headerBlue: '#1D3BB9',
  headerBlueLight: '#2F54EB',
  headerGold: '#FBBF24',
  headerGoldDark: '#F59E0B',

  // Role Card Colors
  studentCard: '#FFA928',
  adminCard: '#10B981',
  teacherCard: '#1E3A8A',
  staffCard: '#8B5CF6',

  // Buttons & Controls
  loginBtn: '#1D3BB9',
  signUpBtn: '#F59E0B',
  inputBg: '#EFF4FF',
  inputBorder: '#CBD5E1',

  // Progress bar indicators
  barYellow: '#FBBF24',
  barRed: '#EF4444',
  barCyan: '#06B6D4',
  barGreen: '#10B981',
  barPurple: '#A855F7',
  barBlue: '#3B82F6',

  // High-Contrast Typography
  textPrimary: '#0F172A',     // Deep slate (primary readable text)
  textSecondary: '#475569',   // Medium-dark slate (body & labels)
  textMuted: '#64748B',       // Readable muted metadata
  textWhite: '#FFFFFF',

  // Semantic Colors & Soft Tints
  success: '#059669',
  successLight: '#DCFCE7',
  danger: '#DC2626',
  dangerLight: '#FEE2E2',
  warning: '#D97706',
  warningLight: '#FEF3C7',
  info: '#2563EB',
  infoLight: '#DBEAFE',
};

export const SHADOWS = {
  small: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  card: {
    shadowColor: '#1E3BB9',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
  },
  glow: {
    shadowColor: '#1D3BB9',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 6,
  },
};
