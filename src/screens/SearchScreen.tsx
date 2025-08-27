import React, { useState } from 'react';
import { View, TextInput, Button, FlatList, Text, Image, TouchableOpacity, ActivityIndicator, StyleSheet } from 'react-native';
import axios from 'axios';
import { useNavigation } from '@react-navigation/native';

const SearchScreen = () => {
  const [query, setQuery] = useState('');
  const [books, setBooks] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigation = useNavigation<any>();

  const searchBooks = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await axios.get(`https://www.googleapis.com/books/v1/volumes?q=${query}`);
      setBooks(res.data.items || []);
    } catch (e) {
      setError('Error al buscar libros');
    } finally {
      setLoading(false);
    }
  };

  const renderItem = ({ item }: { item: any }) => (
    <TouchableOpacity style={styles.item} onPress={() => navigation.navigate('Details', { book: item })}>
      <Image source={{ uri: item.volumeInfo.imageLinks?.thumbnail }} style={styles.thumbnail} />
      <View style={{ flex: 1 }}>
        <Text style={styles.title}>{item.volumeInfo.title}</Text>
        <Text style={styles.author}>{item.volumeInfo.authors?.join(', ')}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Buscar libros..."
        value={query}
        onChangeText={setQuery}
        onSubmitEditing={searchBooks}
      />
      <Button title="Buscar" onPress={searchBooks} />
      {loading && <ActivityIndicator style={{ margin: 20 }} />}
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <FlatList
        data={books}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        style={{ marginTop: 10 }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 8, marginBottom: 8 },
  item: { flexDirection: 'row', alignItems: 'center', marginBottom: 12, backgroundColor: '#f9f9f9', borderRadius: 8, padding: 8 },
  thumbnail: { width: 50, height: 75, marginRight: 12, borderRadius: 4, backgroundColor: '#eee' },
  title: { fontWeight: 'bold', fontSize: 16 },
  author: { color: '#555' },
  error: { color: 'red', marginVertical: 8 },
});

export default SearchScreen;
