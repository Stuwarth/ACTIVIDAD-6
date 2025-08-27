import AsyncStorage from '@react-native-async-storage/async-storage';

export const getFavorites = async () => {
  const favs = await AsyncStorage.getItem('favorites');
  return favs ? JSON.parse(favs) : [];
};

export const addFavorite = async (book: any) => {
  const favs = await getFavorites();
  if (!favs.some((b: any) => b.id === book.id)) {
    favs.push(book);
    await AsyncStorage.setItem('favorites', JSON.stringify(favs));
  }
};

export const isFavorite = async (bookId: string) => {
  const favs = await getFavorites();
  return favs.some((b: any) => b.id === bookId);
};
