import { BookChronicle } from '../types/portal';

/**
 * CRÔNICAS TEMPLÁRIAS — CONFIGURAÇÃO MODULAR DE LIVROS POR MAPA
 * ---------------------------------------------------------------------------
 * - Estrutura preparada para adicionar futuramente os livros de Sakhal e
 *   Livonia sem modificar o leitor digital.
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
    synopsisParagraphs: [
      'Após o colapso da civilização, Chernarus encontra-se dividida entre a Ordem dos Templários e a Resistência. Enquanto uma luta para preservar a ordem, a outra reivindica a liberdade.',
      'Quando os segredos do projeto Pandora começam a emergir, antigas certezas são abaladas, e aqueles que juraram proteger a humanidade precisam questionar suas próprias escolhas.',
      'Um romance distópico sobre poder, sobrevivência, lealdade, liberdade e os limites da justiça.',
    ],
    coverImage: '/assets/aistudio/file_0000000080bc820ea90380cd131ff2a7_f28006f4.png',
    jsonPath: '/assets/aistudio/lei-das-cinzas_d921e89f.json',
    pdfPath: '/assets/aistudio/A_Lei_das_Cinzas_2d335e00.pdf',
    pdfDownloadName: 'A-Lei-das-Cinzas.pdf',
  },
  {
    id: 'book-nasdara',
    serverSlug: 'nasdara',
    mapName: 'Nasdara',
    active: true,
    title: 'O Peso da Fé',
    author: 'Elias Menezes',
    year: '2026',
    subtitle: 'Continuação de A Lei das Cinzas.',
    quoteLines: [],
    synopsisParagraphs: [
      'Em um mundo devastado, Nasdara renasce como uma sociedade organizada e próspera. Entretanto, quando a fé se transforma em instrumento de poder, os Templários encontram uma realidade que desafia suas próprias convicções.',
      'Uma história sobre liberdade, justiça, intolerância, honra e o verdadeiro significado da fé.',
    ],
    coverImage: '/assets/aistudio/capa-o-peso-da-fe_b6ad97c6.jpg',
    jsonPath: '/assets/aistudio/o-peso-da-fe.json',
    pdfPath: '/assets/aistudio/O-Peso-da-Fe_bb553142.pdf',
    pdfDownloadName: 'O-Peso-da-Fe.pdf',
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
