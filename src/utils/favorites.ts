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

export const removeFavorite = async (bookId: string) => {
  const favs = await getFavorites();
  const next = favs.filter((b: any) => b.id !== bookId);
  await AsyncStorage.setItem('favorites', JSON.stringify(next));
  return next;
};

export const toggleFavorite = async (book: any) => {
  const favs = await getFavorites();
  const exists = favs.some((b: any) => b.id === book.id);
  let next;
  if (exists) {
    next = favs.filter((b: any) => b.id !== book.id);
  } else {
    next = [...favs, book];
  }
  await AsyncStorage.setItem('favorites', JSON.stringify(next));
  return { isFavorite: !exists, list: next };
};
