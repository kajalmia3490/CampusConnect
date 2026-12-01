import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../theme/theme';

export const StatusBadge = ({ label, size = 'medium', light = false }) => {
  const norm = (label || '').toLowerCase();

  let text = light ? '#FFFFFF' : COLORS.textSecondary;

  if (!light) {
    if (['urgent', 'danger', 'late', 'rejected'].includes(norm)) {
      text = COLORS.danger;
    } else if (['high', 'in progress', 'under review', 'pending', 'active'].includes(norm)) {
      text = COLORS.warning;
    } else if (['resolved', 'graded', 'submitted', 'completed', 'claimed', 'returned', 'normal', 'low'].includes(norm)) {
      text = COLORS.success;
    } else if (['upcoming', 'open', 'academic', 'general', 'exam'].includes(norm)) {
      text = COLORS.info;
    }
  }

  const isSmall = size === 'small';

  return (
    <View style={styles.badge}>
      <Text style={[styles.text, { color: text }, isSmall && styles.textSmall]}>
        {label}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    backgroundColor: 'transparent',
    borderRadius: 0,
    paddingHorizontal: 0,
    paddingVertical: 0,
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: 11,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  textSmall: {
    fontSize: 10,
  },
});
