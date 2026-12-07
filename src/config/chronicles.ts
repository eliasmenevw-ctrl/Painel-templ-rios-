import { BookChronicle } from '../types/portal';

/**
 * CRÔNICAS TEMPLÁRIAS — CONFIGURAÇÃO MODULAR DE LIVROS POR MAPA
 * ---------------------------------------------------------------------------
 * - Estrutura preparada para adicionar futuramente os livros de Nasdara,
 *   Sakhal e Livonia sem modificar o leitor digital.
 */
export const CHRONICLES_CONFIG: BookChronicle[] = [
  {
    id: 'book-chernarus',
    serverSlug: 'chernarus',
    mapName: 'Chernarus',
    active: true,
    title: 'A Lei das Cinzas',
    author: 'Elias Menezes',
    quoteLines: ['Duas causas. Uma ferida.', 'Nenhum lado inocente.'],
    coverImage: '/assets/aistudio/capa-lei-das-cinzas_1__f83e1d25.jpg',
    jsonPath: '/assets/aistudio/lei-das-cinzas_d921e89f.json',
  },
  {
    id: 'book-nasdara',
    serverSlug: 'nasdara',
    mapName: 'Nasdara',
    active: false,
    title: null,
    author: null,
    quoteLines: [],
    coverImage: null,
    jsonPath: null,
  },
  {
    id: 'book-sakhal',
    serverSlug: 'sakhal',
    mapName: 'Sakhal',
    active: false,
    title: null,
    author: null,
    quoteLines: [],
    coverImage: null,
    jsonPath: null,
  },
  {
    id: 'book-livonia',
    serverSlug: 'livonia',
    mapName: 'Livonia',
    active: false,
    title: null,
    author: null,
    quoteLines: [],
    coverImage: null,
    jsonPath: null,
  },
];

export function getActiveChronicles(): BookChronicle[] {
  return CHRONICLES_CONFIG.filter((book) => book.active);
}
