import axios from 'axios';

const BASE_URL = 'https://www.googleapis.com/books/v1';

// Opcional: coloca aquí tu API key si la tienes. Mantener vacío funciona, pero con cuotas limitadas.
const API_KEY: string | undefined = undefined; // e.g., 'YOUR_API_KEY_HERE'

export interface SearchBooksParams {
  query: string;
  startIndex?: number;
  maxResults?: number; // 10-40 recomendado por Google
}

export async function searchBooks({ query, startIndex = 0, maxResults = 20 }: SearchBooksParams) {
  const params: Record<string, any> = {
    q: query,
    startIndex,
    maxResults,
  };
  if (API_KEY) params.key = API_KEY;

  const res = await axios.get(`${BASE_URL}/volumes`, { params });
  const { items = [], totalItems = 0 } = res.data || {};
  return { items, totalItems };
}
