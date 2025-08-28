import React, { useCallback, useEffect, useRef, useState } from 'react';
import { View, Text, FlatList, Alert, StyleSheet, TouchableOpacity, RefreshControl, ToastAndroid, Platform } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { getFavorites, removeFavorite } from '../utils/favorites';
import type { GoogleVolume } from '../types/book';
import BookListItem from '../components/BookListItem';
import { Swipeable } from 'react-native-gesture-handler';

const FavoritesScreen = () => {
  const [favorites, setFavorites] = useState<GoogleVolume[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const openRowRef = useRef<Swipeable | null>(null);
  const navigation = useNavigation<any>();

  const loadFavorites = useCallback(async () => {
    try {
      const favs = await getFavorites();
      setFavorites(favs);
    } catch (e) {
      Alert.alert('Error', 'No se pudieron cargar los favoritos');
    }
  }, []);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', loadFavorites);
    return unsubscribe;
  }, [navigation, loadFavorites]);

  const confirmRemove = (id: string) => {
    Alert.alert('Eliminar', '¿Quieres eliminar este libro de favoritos?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Eliminar',
        style: 'destructive',
        onPress: async () => {
          const next = await removeFavorite(id);
          setFavorites(next);
          if (Platform.OS === 'android') {
            ToastAndroid.show('Eliminado de favoritos', ToastAndroid.SHORT);
          }
        },
      },
    ]);
  };

  const renderRightActions = (id: string) => (
    <TouchableOpacity
      onPress={() => confirmRemove(id)}
      style={styles.rightAction}
      activeOpacity={0.9}
    >
      <Ionicons name="trash-outline" size={22} color="#fff" />
      <Text style={styles.rightActionText}>Eliminar</Text>
    </TouchableOpacity>
  );

  const renderItem = useCallback(
    ({ item }: { item: GoogleVolume }) => (
      <Swipeable
        ref={(ref: Swipeable | null) => {
          if (ref) openRowRef.current = ref;
        }}
        renderRightActions={() => renderRightActions(item.id)}
        overshootRight={false}
      >
        <TouchableOpacity onLongPress={() => confirmRemove(item.id)} activeOpacity={1}>
          <BookListItem item={item} onPress={() => navigation.navigate('Details', { book: item })} />
        </TouchableOpacity>
      </Swipeable>
    ),
    [navigation]
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={favorites}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={favorites.length === 0 ? styles.emptyContainer : { paddingBottom: 20 }}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={async () => {
              setRefreshing(true);
              await loadFavorites();
              setRefreshing(false);
            }}
          />
        }
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons name="heart-outline" size={48} color="#9CA3AF" />
            <Text style={styles.emptyTitle}>Sin favoritos</Text>
            <Text style={styles.emptyDesc}>Marca libros con el corazón para verlos aquí.</Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#F7F8FA' },
  emptyContainer: { flexGrow: 1, justifyContent: 'center', alignItems: 'center' },
  emptyState: { alignItems: 'center', gap: 8 },
  emptyTitle: { marginTop: 8, fontSize: 16, fontWeight: '600', color: '#111827' },
  emptyDesc: { color: '#6B7280' },
  rightAction: {
    width: 96,
    backgroundColor: '#EF4444',
    justifyContent: 'center',
    alignItems: 'center',
  },
  rightActionText: { color: '#fff', marginTop: 4, fontWeight: '600' },
});

export default FavoritesScreen;
