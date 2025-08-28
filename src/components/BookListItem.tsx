import React, { useEffect, useRef } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import type { GoogleVolume } from '../types/book';

interface Props {
  item: GoogleVolume;
  onPress?: () => void;
}

const BookListItem: React.FC<Props> = ({ item, onPress }) => {
  const fade = useRef(new Animated.Value(0)).current;
  const translate = useRef(new Animated.Value(8)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fade, { toValue: 1, duration: 250, useNativeDriver: true }),
      Animated.timing(translate, { toValue: 0, duration: 250, useNativeDriver: true }),
    ]).start();
  }, [fade, translate]);

  const thumbnail = item.volumeInfo.imageLinks?.thumbnail || item.volumeInfo.imageLinks?.smallThumbnail;

  return (
    <Animated.View style={[styles.card, { opacity: fade, transform: [{ translateY: translate }] }] }>
      <TouchableOpacity style={styles.row} onPress={onPress} activeOpacity={0.8}>
        <Image source={{ uri: thumbnail }} style={styles.thumbnail} />
        <View style={{ flex: 1 }}>
          <Text style={styles.title} numberOfLines={2}>{item.volumeInfo.title}</Text>
          {!!item.volumeInfo.authors && (
            <Text style={styles.author} numberOfLines={1}>{item.volumeInfo.authors.join(', ')}</Text>
          )}
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 10,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  thumbnail: {
    width: 56,
    height: 84,
    marginRight: 12,
    borderRadius: 6,
    backgroundColor: '#eee',
  },
  title: { fontWeight: 'bold', fontSize: 16, color: '#222' },
  author: { color: '#666', marginTop: 4 },
});

export default BookListItem;
