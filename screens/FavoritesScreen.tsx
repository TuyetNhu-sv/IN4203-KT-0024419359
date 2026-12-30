import React, { useContext } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import HomestayCard from '../components/HomestayCard';
import { HOMESTAYS } from '../data/homestays';
import { FavoritesContext } from '../utils/favorites';
import { colors, space } from '../theme';
import type { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Favorites'>;

export default function FavoritesScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const { likedIds, toggleLike } = useContext(FavoritesContext);
  const list = HOMESTAYS.filter((item) => likedIds.includes(item.id));

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Homestay yêu thích</Text>

      <FlatList
        data={list}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[
          styles.list,
          { paddingBottom: insets.bottom + space.lg },
        ]}
        ItemSeparatorComponent={() => <View style={{ height: space.sm }} />}
        renderItem={({ item }) => (
          <HomestayCard
            homestay={item}
            liked
            onPress={() => navigation.navigate('Detail', { homestay: item })}
            onToggleLike={() => toggleLike(item.id)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.mute}>Chưa có homestay yêu thích</Text>
            <Text style={styles.hint}>Nhấn giữ thẻ trong Danh sách để thêm ♥</Text>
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
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: space.sm },
  mute: { color: colors.mute, fontSize: 15 },
  hint: { color: colors.mute, fontSize: 13 },
});
