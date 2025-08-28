import React, { useEffect, useLayoutEffect, useState } from 'react';
import { View, Text, Image, StyleSheet, ScrollView, Alert, TouchableOpacity } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import type { GoogleVolume } from '../types/book';
import { isFavorite as isFav, toggleFavorite } from '../utils/favorites';

const DetailsScreen = () => {
  const route = useRoute<any>();
  const { book } = route.params as { book: GoogleVolume };
  const [isFavorite, setIsFavorite] = useState(false);
  const navigation = useNavigation<any>();

  useEffect(() => {
    (async () => {
      const f = await isFav(book.id);
      setIsFavorite(f);
    })();
  }, [book.id]);

  const onToggleFavorite = async () => {
    try {
      const result = await toggleFavorite(book);
      setIsFavorite(result.isFavorite);
      if (result.isFavorite) {
        Alert.alert('Éxito', 'Libro añadido a favoritos');
      } else {
        Alert.alert('Eliminado', 'Libro eliminado de favoritos');
      }
    } catch (e) {
      Alert.alert('Error', 'No se pudo actualizar el estado del favorito');
    }
  };

  useLayoutEffect(() => {
    navigation.setOptions({
      headerTitle: book.volumeInfo.title?.slice(0, 24) || 'Detalles del Libro',
      headerRight: () => (
        <TouchableOpacity onPress={onToggleFavorite} style={{ paddingHorizontal: 8 }}>
          <Ionicons
            name={isFavorite ? 'heart' : 'heart-outline'}
            size={22}
            color={isFavorite ? '#EF4444' : '#111827'}
          />
        </TouchableOpacity>
      ),
    });
  }, [navigation, isFavorite, book.volumeInfo.title]);

  const thumbnail = book.volumeInfo.imageLinks?.thumbnail || book.volumeInfo.imageLinks?.smallThumbnail;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={{ uri: thumbnail }} style={styles.thumbnail} />
      <Text style={styles.title}>{book.volumeInfo.title}</Text>
      <Text style={styles.author}>{book.volumeInfo.authors?.join(', ')}</Text>
      <Text style={styles.desc}>{book.volumeInfo.description || 'Sin descripción'}</Text>
      <Text style={styles.info}>Publicado: {book.volumeInfo.publishedDate || 'N/A'}</Text>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { alignItems: 'center', padding: 16 },
  thumbnail: {
    width: 140,
    height: 210,
    borderRadius: 12,
    marginBottom: 16,
    backgroundColor: '#eee',
  },
  title: { fontWeight: '600', fontSize: 22, marginBottom: 8, textAlign: 'center', color: '#111827' },
  author: { color: '#6B7280', marginBottom: 8 },
  desc: { marginBottom: 12, textAlign: 'justify', color: '#111827' },
  info: { color: '#9CA3AF', marginBottom: 16 },
});

export default DetailsScreen;
