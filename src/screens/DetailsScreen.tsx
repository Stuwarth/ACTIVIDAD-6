import React, { useEffect, useState } from 'react';
import { View, Text, Image, Button, StyleSheet, ScrollView, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRoute } from '@react-navigation/native';

const DetailsScreen = () => {
  const route = useRoute<any>();
  const { book } = route.params;
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    checkFavorite();
  }, []);

  const checkFavorite = async () => {
    const favs = await AsyncStorage.getItem('favorites');
    if (favs) {
      const favList = JSON.parse(favs);
      setIsFavorite(favList.some((b: any) => b.id === book.id));
    }
  };

  const addToFavorites = async () => {
    try {
      const favs = await AsyncStorage.getItem('favorites');
      let favList = favs ? JSON.parse(favs) : [];
      if (!favList.some((b: any) => b.id === book.id)) {
        favList.push(book);
        await AsyncStorage.setItem('favorites', JSON.stringify(favList));
        setIsFavorite(true);
        Alert.alert('Éxito', 'Libro añadido a favoritos');
      }
    } catch (e) {
      Alert.alert('Error', 'No se pudo guardar el libro');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={{ uri: book.volumeInfo.imageLinks?.thumbnail }} style={styles.thumbnail} />
      <Text style={styles.title}>{book.volumeInfo.title}</Text>
      <Text style={styles.author}>{book.volumeInfo.authors?.join(', ')}</Text>
      <Text style={styles.desc}>{book.volumeInfo.description || 'Sin descripción'}</Text>
      <Text style={styles.info}>Publicado: {book.volumeInfo.publishedDate || 'N/A'}</Text>
      <Button title={isFavorite ? 'Ya en Favoritos' : 'Añadir a Favoritos'} onPress={addToFavorites} disabled={isFavorite} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { alignItems: 'center', padding: 16 },
  thumbnail: { width: 120, height: 180, borderRadius: 8, marginBottom: 16, backgroundColor: '#eee' },
  title: { fontWeight: 'bold', fontSize: 22, marginBottom: 8, textAlign: 'center' },
  author: { color: '#555', marginBottom: 8 },
  desc: { marginBottom: 12, textAlign: 'justify' },
  info: { color: '#888', marginBottom: 16 },
});

export default DetailsScreen;
