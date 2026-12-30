import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { distanceKm, SCHOOL } from '../utils/distance';
import { colors, radius, space } from '../theme';
import type { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Detail'>;

export default function DetailScreen({ route, navigation }: Props) {
  const insets = useSafeAreaInsets();
  const { homestay } = route.params;
  const distance = distanceKm(SCHOOL, { lat: homestay.lat, lng: homestay.lng });

  return (
    <ScrollView
      contentContainerStyle={[
        styles.container,
        { paddingBottom: insets.bottom + space.md },
      ]}
    >
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{homestay.area}</Text>
      </View>

      <Text style={styles.title}>{homestay.name}</Text>
      <Text style={styles.price}>{homestay.price.toLocaleString('vi-VN')} đ / đêm</Text>

      <View style={styles.box}>
        <Text style={styles.label}>Mô tả</Text>
        <Text style={styles.desc}>{homestay.desc}</Text>
      </View>

      <View style={styles.box}>
        <Text style={styles.label}>Khoảng cách tới Trường</Text>
        <Text style={styles.distance}>{distance.toFixed(2)} km</Text>
      </View>

      <Pressable
        style={styles.button}
        onPress={() => navigation.navigate('Booking', { homestay })}
      >
        <Text style={styles.buttonText}>Đặt phòng</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: space.md,
    gap: space.md,
    backgroundColor: colors.bg,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#e8f2ff',
    borderRadius: radius.pill,
    paddingHorizontal: space.md,
    paddingVertical: 6,
  },
  badgeText: { color: colors.brand, fontSize: 13, fontWeight: '600' },
  title: { color: colors.ink, fontSize: 26, fontWeight: '700' },
  price: { color: colors.brand, fontSize: 20, fontWeight: '700' },
  box: {
    backgroundColor: colors.card,
    borderRadius: radius.card,
    padding: space.md,
    gap: space.sm,
  },
  label: { color: colors.mute, fontSize: 13, fontWeight: '600' },
  desc: { color: colors.ink, fontSize: 15, lineHeight: 22 },
  distance: { color: colors.ink, fontSize: 17, fontWeight: '600' },
  button: {
    backgroundColor: colors.brand,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: space.md,
  },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});
