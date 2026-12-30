import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, space } from '../theme';

interface BottomBarProps {
  active: 'home' | 'favorites' | 'bookings';
  favoriteCount: number;
  bookingCount: number;
  onSelect: (tab: 'home' | 'favorites' | 'bookings') => void;
}

export default function BottomBar({
  active,
  favoriteCount,
  bookingCount,
  onSelect,
}: BottomBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.bar, { paddingBottom: insets.bottom + space.sm }]}>
      <Pressable style={styles.tab} onPress={() => onSelect('home')}>
        <Text style={[styles.icon, active === 'home' && styles.activeText]}>🏠</Text>
        <Text style={[styles.label, active === 'home' && styles.activeText]}>Danh sách</Text>
      </Pressable>

      <Pressable style={styles.tab} onPress={() => onSelect('favorites')}>
        <Text style={[styles.icon, active === 'favorites' && styles.activeHeart]}>♥</Text>
        <Text style={[styles.label, active === 'favorites' && styles.activeText]}>
          Yêu thích{favoriteCount > 0 ? ` (${favoriteCount})` : ''}
        </Text>
      </Pressable>

      <Pressable style={styles.tab} onPress={() => onSelect('bookings')}>
        <Text style={[styles.icon, active === 'bookings' && styles.activeText]}>📋</Text>
        <Text style={[styles.label, active === 'bookings' && styles.activeText]}>
          Đã đặt{bookingCount > 0 ? ` (${bookingCount})` : ''}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderTopWidth: 1,
    borderTopColor: '#e5e5ea',
    paddingTop: space.sm,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  icon: { fontSize: 20, color: colors.mute },
  label: { fontSize: 12, fontWeight: '600', color: colors.mute },
  activeText: { color: colors.brand },
  activeHeart: { color: colors.accent },
});
