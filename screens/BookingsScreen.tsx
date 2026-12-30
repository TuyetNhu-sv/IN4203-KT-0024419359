import React, { useContext } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BookingsContext } from '../utils/booking';
import { colors, radius, space } from '../theme';

export default function BookingsScreen() {
  const insets = useSafeAreaInsets();
  const { bookings } = useContext(BookingsContext);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Phòng đã đặt</Text>

      <FlatList
        data={bookings}
        keyExtractor={(item) => item.code}
        contentContainerStyle={[
          styles.list,
          { paddingBottom: insets.bottom + space.lg },
        ]}
        ItemSeparatorComponent={() => <View style={{ height: space.sm }} />}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.code}>{item.code}</Text>
            <Text style={styles.name}>{item.homestayName}</Text>
            <Text style={styles.line}>Họ tên: {item.fullName}</Text>
            <Text style={styles.line}>Số điện thoại: {item.phone}</Text>
            <Text style={styles.line}>Có ăn sáng: {item.breakfast ? 'Có' : 'Không'}</Text>
            <Text style={styles.price}>{item.price.toLocaleString('vi-VN')} đ / đêm</Text>
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.mute}>Chưa có phòng đã đặt</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: space.md, backgroundColor: colors.bg },
  title: { color: colors.ink, fontSize: 20, fontWeight: '700', marginBottom: space.md },
  list: { paddingBottom: space.lg },
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.card,
    padding: space.md,
    gap: 4,
  },
  code: { color: colors.brand, fontSize: 13, fontWeight: '700' },
  name: { color: colors.ink, fontSize: 17, fontWeight: '700' },
  line: { color: colors.ink, fontSize: 14 },
  price: { color: colors.brand, fontSize: 14, fontWeight: '700', marginTop: 4 },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  mute: { color: colors.mute, fontSize: 15 },
});
