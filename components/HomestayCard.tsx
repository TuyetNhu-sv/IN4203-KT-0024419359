import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius, space } from '../theme';
import type { Homestay } from '../types';

interface HomestayCardProps {
  homestay: Homestay;
  liked: boolean;
  onPress: () => void;
  onToggleLike: () => void;
}

export default function HomestayCard({ homestay, liked, onPress, onToggleLike }: HomestayCardProps) {
  const initial = homestay.name.trim().charAt(0).toUpperCase();

  return (
    <Pressable style={styles.card} onPress={onPress} onLongPress={onToggleLike}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{initial}</Text>
      </View>

      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>
          {homestay.name} {liked ? <Text style={styles.heart}>♥</Text> : null}
        </Text>
        <Text style={styles.area}>{homestay.area}</Text>
      </View>

      <Text style={styles.price}>{homestay.price.toLocaleString('vi-VN')} đ</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: space.md,
    borderRadius: radius.card,
    backgroundColor: colors.card,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: colors.brand,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: '#fff', fontSize: 18, fontWeight: '700' },
  info: { flex: 1 },
  name: { fontSize: 16, fontWeight: '600', color: colors.ink },
  area: { marginTop: 2, fontSize: 13, color: colors.mute },
  price: { fontSize: 14, fontWeight: '700', color: colors.brand },
  heart: { color: colors.accent },
});
