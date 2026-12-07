import { ServerConfig } from '../types/portal';

/**
 * CONFIGURAÇÃO MODULAR DE SERVIDORES — PORTAL TEMPLÁRIOS
 * ---------------------------------------------------------------------------
 * - Chernarus e Nasdara ativos com links oficiais de convite do Discord.
 * - Sakhal e Livonia preparados estruturalmente com `active: false` (ocultos).
 */
export const SERVERS_CONFIG: ServerConfig[] = [
  {
    id: 'srv-chernarus',
    slug: 'chernarus',
    name: 'Templários Chernarus',
    mapName: 'Chernarus',
    active: true,
    modeLabel: 'PvE / Exploração',
    platformLabel: 'PS4 e PS5',
    bannerImage: '/assets/aistudio/mapa-chernarus_1__af3d3afd.jpg',
    discordInviteUrl: 'https://discord.gg/VmYCguHZ6m',
    discordPlaceholderNote:
      'Convite oficial do Discord de Chernarus ainda não informado pela administração.',
  },
  {
    id: 'srv-nasdara',
    slug: 'nasdara',
    name: 'Templários Nasdara',
    mapName: 'Nasdara',
    active: true,
    modeLabel: 'PvE / Exploração',
    platformLabel: 'PS4 e PS5',
    bannerImage: '/assets/aistudio/mapa-nasdara_1__a3651d8a.jpg',
    discordInviteUrl: 'https://discord.gg/DpUjPbKdHE',
    discordPlaceholderNote:
      'Convite oficial do Discord de Nasdara ainda não informado pela administração.',
  },
  {
    id: 'srv-sakhal',
    slug: 'sakhal',
    name: 'Templários Sakhal',
    mapName: 'Sakhal',
    // DESATIVADO INICIALMENTE — oculto do público, pronto para ativação futura
    active: false,
    modeLabel: '[A definir]',
    platformLabel: 'PS4 e PS5',
    bannerImage: null,
    discordInviteUrl: null,
    discordPlaceholderNote:
      'Convite oficial do Discord de Sakhal ainda não informado pela administração.',
  },
  {
    id: 'srv-livonia',
    slug: 'livonia',
    name: 'Templários Livonia',
    mapName: 'Livonia',
    // DESATIVADO INICIALMENTE — oculto do público, pronto para ativação futura
    active: false,
    modeLabel: '[A definir]',
    platformLabel: 'PS4 e PS5',
    bannerImage: null,
    discordInviteUrl: null,
    discordPlaceholderNote:
      'Convite oficial do Discord de Livonia ainda não informado pela administração.',
  },
];

export function getActiveServers(): ServerConfig[] {
  return SERVERS_CONFIG.filter((server) => server.active);
}
