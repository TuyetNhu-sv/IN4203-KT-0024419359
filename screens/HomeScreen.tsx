import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import HomestayCard from '../components/HomestayCard';
import { fetchHomestays } from '../services/api';
import { colors, space } from '../theme';
import type { Homestay, RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

type Snack = { id: string; name: string; liked: boolean };

export default function HomeScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const [data, setData] = useState<Homestay[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [likedIds, setLikedIds] = useState<string[]>([]);
  const [snack, setSnack] = useState<Snack | null>(null);

  useEffect(() => {
    fetchHomestays().then((list) => {
      setData(list);
      setLoading(false);
    });
  }, []);

  // Tự ẩn thanh Snackbar sau 3,5 giây
  useEffect(() => {
    if (!snack) return;
    const timer = setTimeout(() => setSnack(null), 3500);
    return () => clearTimeout(timer);
  }, [snack]);

  const q = query.trim().toLowerCase();
  const result = q
    ? data.filter((item) => item.name.toLowerCase().includes(q))
    : data;

  const toggleLike = (item: Homestay) => {
    const wasLiked = likedIds.includes(item.id);
    setLikedIds(
      wasLiked
        ? likedIds.filter((x) => x !== item.id)
        : [...likedIds, item.id]
    );
    setSnack({ id: item.id, name: item.name, liked: !wasLiked });
  };

  const undoLike = () => {
    if (!snack) return;
    setLikedIds(
      snack.liked
        ? likedIds.filter((x) => x !== snack.id)
        : [...likedIds, snack.id]
    );
    setSnack(null);
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.search}
        placeholder="Tìm theo tên homestay..."
        placeholderTextColor={colors.mute}
        value={query}
        onChangeText={setQuery}
      />

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={colors.brand} />
          <Text style={styles.mute}>Đang tải...</Text>
        </View>
      ) : (
        <FlatList
          data={result}
          keyExtractor={(item) => item.id}
          contentContainerStyle={[
            styles.list,
            { paddingBottom: insets.bottom + space.lg },
          ]}
          ItemSeparatorComponent={() => <View style={{ height: space.sm }} />}
          renderItem={({ item }) => (
            <HomestayCard
              homestay={item}
              liked={likedIds.includes(item.id)}
              onPress={() => navigation.navigate('Detail', { homestay: item })}
              onToggleLike={() => toggleLike(item)}
            />
          )}
          ListEmptyComponent={
            <View style={styles.center}>
              <Text style={styles.mute}>Không tìm thấy</Text>
            </View>
          }
        />
      )}

      {/* Thanh Snackbar cho phép hoàn tác thao tác nhấn giữ tim */}
      {snack && (
        <View style={[styles.snackbar, { bottom: insets.bottom + space.md }]}>
          <Text style={styles.snackText}>
            {snack.liked
              ? `Đã yêu thích ${snack.name}`
              : `Đã bỏ yêu thích ${snack.name}`}
          </Text>
          <Pressable onPress={undoLike}>
            <Text style={styles.snackUndo}>Hoàn tác</Text>
          </Pressable>
        </View>
      )}

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: space.md, backgroundColor: colors.bg },
  search: {
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e5ea',
    paddingHorizontal: space.md,
    paddingVertical: 12,
    fontSize: 15,
    color: colors.ink,
    marginBottom: space.md,
  },
  list: { paddingBottom: space.lg },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  mute: { color: colors.mute, fontSize: 15 },
  snackbar: {
    position: 'absolute',
    left: space.md,
    right: space.md,
    backgroundColor: colors.ink,
    borderRadius: 12,
    paddingHorizontal: space.md,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  snackText: { color: '#fff', fontSize: 14, flex: 1 },
  snackUndo: { color: '#64d2ff', fontSize: 14, fontWeight: '700', marginLeft: space.sm },
});
