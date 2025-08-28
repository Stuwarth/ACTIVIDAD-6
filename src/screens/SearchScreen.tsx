import React, { useCallback, useEffect, useRef, useState } from 'react';
import { View, TextInput, FlatList, Text, ActivityIndicator, StyleSheet, TouchableOpacity, RefreshControl, Animated, Easing, Pressable, Vibration, ScrollView } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { searchBooks as apiSearch } from '../utils/booksApi';
import type { GoogleVolume } from '../types/book';
import BookListItem from '../components/BookListItem';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SearchScreen = () => {
  const [query, setQuery] = useState('');
  const [books, setBooks] = useState<GoogleVolume[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState('');
  const [totalItems, setTotalItems] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const [suggestions, setSuggestions] = useState<GoogleVolume[]>([]);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);
  const navigation = useNavigation<any>();
  // Separate timers to avoid canceling one another
  const searchDebounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const suggestDebounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const inputRef = useRef<TextInput | null>(null);
  const [inputFocused, setInputFocused] = useState(false);
  type Filter = 'all' | 'title' | 'author' | 'publisher';
  const [filter, setFilter] = useState<Filter>('all');
  const [showFilterMenu, setShowFilterMenu] = useState(false);
  const menuOpacity = useRef(new Animated.Value(0)).current;
  const menuScale = useRef(new Animated.Value(0.95)).current;

  const openMenu = () => {
    setShowFilterMenu(true);
    Animated.parallel([
      Animated.timing(menuOpacity, { toValue: 1, duration: 140, easing: Easing.out(Easing.ease), useNativeDriver: true }),
      Animated.spring(menuScale, { toValue: 1, useNativeDriver: true, friction: 7, tension: 90 }),
    ]).start();
  };

  const closeMenu = () => {
    Animated.parallel([
      Animated.timing(menuOpacity, { toValue: 0, duration: 120, easing: Easing.in(Easing.ease), useNativeDriver: true }),
      Animated.timing(menuScale, { toValue: 0.95, duration: 120, useNativeDriver: true }),
    ]).start(({ finished }) => {
      if (finished) setShowFilterMenu(false);
    });
  };

  const loadBooks = useCallback(
    async (reset = false) => {
      const q = query.trim();
      if (q.length < 2) {
        setBooks([]);
        setTotalItems(0);
        setError('');
        return;
      }
      reset ? setLoading(true) : setLoadingMore(true);
      setError('');
      try {
        const startIndex = reset ? 0 : books.length;
        const qualified =
          filter === 'title' ? `intitle:${q}` :
          filter === 'author' ? `inauthor:${q}` :
          filter === 'publisher' ? `inpublisher:${q}` : q;
        const { items, totalItems } = await apiSearch({ query: qualified, startIndex, maxResults: 20 });
        setTotalItems(totalItems);
        setBooks(prev => (reset ? items : [...prev, ...items]));
      } catch (e: any) {
        setError('Error al buscar libros. Verifica tu conexión o intenta más tarde.');
      } finally {
        setLoading(false);
        setLoadingMore(false);
        setRefreshing(false);
      }
    },
    [query, books.length, filter]
  );

  useEffect(() => {
    if (searchDebounceRef.current) clearTimeout(searchDebounceRef.current);
    searchDebounceRef.current = setTimeout(() => loadBooks(true), 450);
    return () => {
      if (searchDebounceRef.current) clearTimeout(searchDebounceRef.current);
    };
  }, [query, filter, loadBooks]);

  // Persist and restore selected filter
  useEffect(() => {
    (async () => {
      try {
        const saved = await AsyncStorage.getItem('searchFilter');
        if (saved === 'title' || saved === 'author' || saved === 'publisher' || saved === 'all') {
          setFilter(saved as any);
        }
      } catch {}
    })();
  }, []);

  useEffect(() => {
    AsyncStorage.setItem('searchFilter', filter).catch(() => {});
  }, [filter]);

  const renderItem = useCallback(
    ({ item }: { item: GoogleVolume }) => (
      <BookListItem item={item} onPress={() => navigation.navigate('Details', { book: item })} />
    ),
    [navigation]
  );

  const canLoadMore = books.length < totalItems;

  // Fetch lightweight suggestions while typing
  useEffect(() => {
    const q = query.trim();
    if (suggestDebounceRef.current) clearTimeout(suggestDebounceRef.current);
    if (q.length < 2) {
      setSuggestions([]);
      setLoadingSuggestions(false);
      return;
    }
    const t = setTimeout(async () => {
      try {
        setLoadingSuggestions(true);
        const qualified =
          filter === 'title' ? `intitle:${q}` :
          filter === 'author' ? `inauthor:${q}` :
          filter === 'publisher' ? `inpublisher:${q}` : q;
        const { items } = await apiSearch({ query: qualified, startIndex: 0, maxResults: 6 });
        setSuggestions(items);
      } catch {
        setSuggestions([]);
      } finally {
        setLoadingSuggestions(false);
      }
    }, 300);
    suggestDebounceRef.current = t as any;
    return () => clearTimeout(t);
  }, [query, filter]);

  const onSelectSuggestion = (item: GoogleVolume) => {
    const title = item.volumeInfo.title || '';
    setQuery(title);
    // Cerrar sugerencias y lanzar búsqueda con el título
    setSuggestions([]);
    setInputFocused(false);
    inputRef.current?.blur();
    loadBooks(true);
  };

  return (
    <View style={styles.container}>
      <View style={styles.searchBar}>
        <Ionicons name="search" size={18} color="#6B7280" style={{ marginHorizontal: 10 }} />
        <TextInput
          ref={inputRef}
          style={styles.input}
          placeholder="Buscar libros..."
          value={query}
          onChangeText={setQuery}
          onSubmitEditing={() => loadBooks(true)}
          returnKeyType="search"
          placeholderTextColor="#9CA3AF"
          onFocus={() => setInputFocused(true)}
          onBlur={() => setInputFocused(false)}
        />
        {/* Filter icon */}
        <TouchableOpacity
          onPress={() => (showFilterMenu ? closeMenu() : openMenu())}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          style={{ paddingHorizontal: 6 }}
        >
          <Ionicons name="filter-outline" size={18} color={filter === 'all' ? '#6B7280' : '#4F46E5'} />
        </TouchableOpacity>
        {!!query && (
          <TouchableOpacity onPress={() => { setQuery(''); setSuggestions([]); setError(''); }} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
            <Ionicons name="close-circle" size={18} color="#9CA3AF" style={{ marginHorizontal: 10 }} />
          </TouchableOpacity>
        )}
      </View>
      {/* Filter menu dropdown */}
      {showFilterMenu && (
        <>
          {/* Overlay to close when tapping outside */}
          <Pressable style={styles.overlay} onPress={closeMenu} />
          <Animated.View style={[styles.filterMenu, { opacity: menuOpacity, transform: [{ scale: menuScale }] }]}>
          {([
            { key: 'all', label: 'Todos' },
            { key: 'title', label: 'Título' },
            { key: 'author', label: 'Autor' },
            { key: 'publisher', label: 'Editorial' },
          ] as { key: Filter; label: string }[]).map(opt => (
            <TouchableOpacity
              key={opt.key}
              style={styles.filterMenuItem}
              onPress={() => {
                Vibration.vibrate(10);
                setFilter(opt.key);
                closeMenu();
                // refrescar resultados con el filtro seleccionado
                searchDebounceRef.current && clearTimeout(searchDebounceRef.current);
                loadBooks(true);
              }}
            >
              <Ionicons
                name={
                  opt.key === 'title' ? 'book-outline' :
                  opt.key === 'author' ? 'person-outline' :
                  opt.key === 'publisher' ? 'business-outline' : 'globe-outline'
                }
                size={16}
                color={filter === opt.key ? '#4F46E5' : '#6B7280'}
              />
              <Text style={[styles.filterMenuText, filter === opt.key && { color: '#4F46E5', fontWeight: '600' }]}>
                {opt.label}
              </Text>
              {filter === opt.key ? <Ionicons name="checkmark" size={16} color="#4F46E5" /> : null}
            </TouchableOpacity>
          ))}
          </Animated.View>
        </>
      )}
      {/* Suggestions dropdown */}
      {inputFocused && query.trim().length >= 2 && (
        <View style={styles.suggestContainer}>
          {loadingSuggestions ? (
            <ActivityIndicator style={{ marginVertical: 10 }} />
          ) : suggestions.length > 0 ? (
            <ScrollView style={styles.suggestScroll} keyboardShouldPersistTaps="handled">
              {suggestions.map(s => (
                <TouchableOpacity key={s.id} style={styles.suggestItem} onPress={() => onSelectSuggestion(s)}>
                  <Ionicons name="search-outline" size={16} color="#6B7280" />
                  <Text style={styles.suggestText} numberOfLines={1}>
                    {s.volumeInfo.title}
                    {s.volumeInfo.authors?.length ? ` · ${s.volumeInfo.authors[0]}` : ''}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          ) : null}
        </View>
      )}
      {loading && books.length === 0 ? (
        <View style={{ paddingTop: 10 }}>
          {[...Array(6)].map((_, i) => (
            <View key={i} style={styles.skeletonCard}>
              <View style={styles.skeletonThumb} />
              <View style={{ flex: 1 }}>
                <View style={styles.skeletonLineWide} />
                <View style={styles.skeletonLine} />
              </View>
            </View>
          ))}
        </View>
      ) : null}
      {error ? (
        <View style={styles.errorRow}>
          <Text style={styles.error}>{error}</Text>
          <TouchableOpacity onPress={() => loadBooks(true)} style={styles.retryBtn}>
            <Text style={styles.retryText}>Reintentar</Text>
          </TouchableOpacity>
        </View>
      ) : null}
      <FlatList
        data={books}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingTop: 10, paddingBottom: 20 }}
        onScrollBeginDrag={() => {
          if (inputFocused) setInputFocused(false);
          if (showFilterMenu) setShowFilterMenu(false);
        }}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); loadBooks(true); }} />}
        onEndReachedThreshold={0.5}
        onEndReached={() => {
          if (!loading && !loadingMore && canLoadMore) loadBooks(false);
        }}
        ListEmptyComponent={
          !loading ? (
            <Text style={{ textAlign: 'center', marginTop: 20 }}>
              {query.trim().length < 2 ? 'Empieza a escribir para buscar (mín. 2 caracteres).' : 'Sin resultados.'}
            </Text>
          ) : null
        }
        ListFooterComponent={
          loadingMore ? (
            <ActivityIndicator style={{ marginVertical: 16 }} />
          ) : books.length > 0 && !canLoadMore ? (
            <Text style={styles.endList}>No hay más resultados</Text>
          ) : null
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#F7F8FA' },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#E5E7EB',
    height: 44,
    marginBottom: 12,
    elevation: 1,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 2,
  },
  input: {
    flex: 1,
    paddingVertical: 10,
    color: '#111827',
  },
  errorRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 12, marginTop: 8 },
  error: { color: 'red' },
  retryBtn: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8, backgroundColor: '#EEF2FF' },
  retryText: { color: '#4F46E5', fontWeight: '600' },
  endList: { textAlign: 'center', color: '#6B7280', marginVertical: 12 },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'transparent',
    zIndex: 20,
  },
  filterMenu: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#E5E7EB',
    marginTop: 6,
    marginBottom: 6,
    overflow: 'hidden',
    // subtle shadow
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
    zIndex: 21,
  },
  filterMenuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  filterMenuText: { color: '#111827', flex: 1 },
  suggestContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#E5E7EB',
    marginBottom: 8,
    overflow: 'hidden',
    maxHeight: 240,
  },
  suggestScroll: { maxHeight: 240 },
  suggestItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  suggestText: { color: '#111827', flex: 1 },
  skeletonCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 10,
    marginBottom: 12,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#E5E7EB',
  },
  skeletonThumb: { width: 56, height: 84, borderRadius: 6, backgroundColor: '#E5E7EB', marginRight: 12 },
  skeletonLineWide: { height: 14, backgroundColor: '#E5E7EB', borderRadius: 6, marginBottom: 8, width: '80%' },
  skeletonLine: { height: 12, backgroundColor: '#E5E7EB', borderRadius: 6, width: '50%' },
});

export default SearchScreen;
