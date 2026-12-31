export type ProjectCategory =
  | 'Cinema & Streaming'
  | 'Propagandas'
  | 'Clipes & Eventos'
  | 'TV e Podcasts';

export type ProjectFormat = '16:9' | '9:16';

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  client: string;
  videoId: string;
  duration: string;
  format: ProjectFormat;
  description: string;
  credits: string;
  thumbnail: string;
  fallbackThumbnail: string;
  embedUrl: string;
  featured?: boolean;
}

export interface MusicChannel {
  name: string;
  description: string;
  credits: string;
  url: string;
}

export const projectCategories: Array<'Todos' | ProjectCategory> = [
  'Todos',
  'Cinema & Streaming',
  'Propagandas',
  'Clipes & Eventos',
  'TV e Podcasts',
];

export const projects: Project[] = [
  {
    id: 'yu-yu-hakusho',
    title: 'Yu Yu Hakusho',
    category: 'Cinema & Streaming',
    client: 'MGE Studios / Netflix',
    videoId: 'B1g6kxGE748',
    duration: 'Série',
    format: '16:9',
    description: 'Série live-action de fantasia e aventura da Netflix, adaptação do clássico mangá e anime de 1992 criado por Yoshihiro Togashi.',
    credits: 'VBeats Produções atuou como técnico de gravação no estúdio de dublagem.',
    thumbnail: 'https://img.youtube.com/vi/B1g6kxGE748/maxresdefault.jpg',
    fallbackThumbnail: 'https://img.youtube.com/vi/B1g6kxGE748/hqdefault.jpg',
    embedUrl: 'https://www.youtube.com/embed/B1g6kxGE748?autoplay=1',
    featured: true,
  },
  {
    id: 'rosa-narradora',
    title: 'Rosa: A Narradora de Outros Brasis',
    category: 'Cinema & Streaming',
    client: 'Libas Criações',
    videoId: 'IJPK013DsmM',
    duration: 'Documentário',
    format: '16:9',
    description: 'Documentário premiado e último registro documental captado com a lendária carnavalesca Rosa Magalhães ainda viva.',
    credits: 'Captação, edição e finalização.',
    thumbnail: 'https://img.youtube.com/vi/IJPK013DsmM/maxresdefault.jpg',
    fallbackThumbnail: 'https://img.youtube.com/vi/IJPK013DsmM/hqdefault.jpg',
    embedUrl: 'https://www.youtube.com/embed/IJPK013DsmM?autoplay=1',
    featured: true,
  },
  {
    id: 'a-fe-que-vence-o-tempo',
    title: 'A Fé que Vence o Tempo',
    category: 'Cinema & Streaming',
    client: 'G Pixels Audiovisual',
    videoId: 'VyoFPIWKTdA',
    duration: 'Documentário',
    format: '16:9',
    description: 'Documentário comemorativo dos 48 anos da Igreja Universal do Reino de Deus.',
    credits: 'Pós-produção de áudio e masterização final do material.',
    thumbnail: 'https://img.youtube.com/vi/VyoFPIWKTdA/maxresdefault.jpg',
    fallbackThumbnail: 'https://img.youtube.com/vi/VyoFPIWKTdA/hqdefault.jpg',
    embedUrl: 'https://www.youtube.com/embed/VyoFPIWKTdA?autoplay=1',
    featured: true,
  },
  {
    id: 'radio-catedral',
    title: 'Rádio Catedral',
    category: 'Propagandas',
    client: 'Rádio Catedral',
    videoId: 'k3UG_gUIjL4',
    duration: 'Campanha',
    format: '16:9',
    description: 'Produção audiovisual promocional para a Rádio Catedral.',
    credits: 'Captação de vídeo e imagens aéreas de drone.',
    thumbnail: 'https://img.youtube.com/vi/k3UG_gUIjL4/maxresdefault.jpg',
    fallbackThumbnail: 'https://img.youtube.com/vi/k3UG_gUIjL4/hqdefault.jpg',
    embedUrl: 'https://www.youtube.com/embed/k3UG_gUIjL4?autoplay=1',
  },
  {
    id: 'bc3-bank',
    title: 'BC3 Bank',
    category: 'Propagandas',
    client: 'BC3 Bank',
    videoId: 'WGpGX_TCHGs',
    duration: 'Campanha',
    format: '16:9',
    description: 'Propaganda para a fintech BC3 Bank estrelada por Antonia Fontenelle.',
    credits: 'Produção e pós-produção audiovisual.',
    thumbnail: 'https://img.youtube.com/vi/WGpGX_TCHGs/maxresdefault.jpg',
    fallbackThumbnail: 'https://img.youtube.com/vi/WGpGX_TCHGs/hqdefault.jpg',
    embedUrl: 'https://www.youtube.com/embed/WGpGX_TCHGs?autoplay=1',
  },
  {
    id: 'campanha-deputado-federal',
    title: 'Campanha Deputado Federal',
    category: 'Propagandas',
    client: 'Marcelo Crivella',
    videoId: 'xea9LEhzk4w',
    duration: 'Campanha',
    format: '16:9',
    description: 'Campanha publicitária para deputado federal veiculada em redes sociais, rádio e TV.',
    credits: 'Captação de vídeo, áudio, edição e finalização de todo o material.',
    thumbnail: 'https://img.youtube.com/vi/xea9LEhzk4w/maxresdefault.jpg',
    fallbackThumbnail: 'https://img.youtube.com/vi/xea9LEhzk4w/hqdefault.jpg',
    embedUrl: 'https://www.youtube.com/embed/xea9LEhzk4w?autoplay=1',
  },
  {
    id: 'inexplicavelmente',
    title: 'Inexplicavelmente',
    category: 'Clipes & Eventos',
    client: 'Marcelo Crivella',
    videoId: 'hdus1T9PBos',
    duration: 'Videoclipe',
    format: '16:9',
    description: 'Videoclipe gravado durante culto na Igreja Universal de Vila Cosmos.',
    credits: 'Captação e edição de vídeo.',
    thumbnail: 'https://img.youtube.com/vi/hdus1T9PBos/maxresdefault.jpg',
    fallbackThumbnail: 'https://img.youtube.com/vi/hdus1T9PBos/hqdefault.jpg',
    embedUrl: 'https://www.youtube.com/embed/hdus1T9PBos?autoplay=1',
  },
  {
    id: 'samba-concorrente-01',
    title: 'Samba Concorrente 01',
    category: 'Clipes & Eventos',
    client: 'Arranco do Engenho de Dentro',
    videoId: '2D_e9qJ1IgA',
    duration: 'Clipe de estúdio',
    format: '16:9',
    description: 'Clipe em estúdio para samba concorrente da escola de samba Arranco do Engenho de Dentro, com enredo sobre Nise da Silveira.',
    credits: 'Captação de vídeo.',
    thumbnail: 'https://img.youtube.com/vi/2D_e9qJ1IgA/maxresdefault.jpg',
    fallbackThumbnail: 'https://img.youtube.com/vi/2D_e9qJ1IgA/hqdefault.jpg',
    embedUrl: 'https://www.youtube.com/embed/2D_e9qJ1IgA?autoplay=1',
  },
  {
    id: 'show-da-solidariedade',
    title: 'Show da Solidariedade',
    category: 'Clipes & Eventos',
    client: 'Marcelo Crivella',
    videoId: 'hQskjGvbbCU',
    duration: 'Show',
    format: '16:9',
    description: 'Registro audiovisual do show realizado pelo cantor e bispo Marcelo Crivella no espaço Ribalta.',
    credits: 'Captação de vídeo.',
    thumbnail: 'https://img.youtube.com/vi/hQskjGvbbCU/maxresdefault.jpg',
    fallbackThumbnail: 'https://img.youtube.com/vi/hQskjGvbbCU/hqdefault.jpg',
    embedUrl: 'https://www.youtube.com/embed/hQskjGvbbCU?autoplay=1',
  },
  {
    id: 'clipes-coreografados',
    title: 'Clipes Coreografados',
    category: 'Clipes & Eventos',
    client: 'Julia Ramos (Coreógrafa)',
    videoId: '-7nurSSCjJw',
    duration: '4 peças',
    format: '16:9',
    description: 'Parceria com a coreógrafa Julia Ramos com entrega de 4 peças de clipes coreografados.',
    credits: 'Captação de vídeo, colorização e edição.',
    thumbnail: 'https://img.youtube.com/vi/-7nurSSCjJw/maxresdefault.jpg',
    fallbackThumbnail: 'https://img.youtube.com/vi/-7nurSSCjJw/hqdefault.jpg',
    embedUrl: 'https://www.youtube.com/embed/-7nurSSCjJw?autoplay=1',
  },
  {
    id: 'salva-o-brasil-senhor',
    title: 'Salva o Brasil Senhor',
    category: 'Clipes & Eventos',
    client: 'Marcelo Crivella',
    videoId: 'OPsRx6kqA2s',
    duration: 'Mini edit',
    format: '16:9',
    description: 'Mini edit com trecho de música cantada por Marcelo Crivella pensado para redes sociais.',
    credits: 'Remasterização do áudio, edição e finalização do clipe.',
    thumbnail: 'https://img.youtube.com/vi/OPsRx6kqA2s/maxresdefault.jpg',
    fallbackThumbnail: 'https://img.youtube.com/vi/OPsRx6kqA2s/hqdefault.jpg',
    embedUrl: 'https://www.youtube.com/embed/OPsRx6kqA2s?autoplay=1',
  },
  {
    id: 'link-podcast-luciana-gimenez',
    title: 'Link Podcast',
    category: 'TV e Podcasts',
    client: 'Link Podcast / Fabíola Gadelha (com G Pixels Audiovisual)',
    videoId: '3-3j1-MWg7E',
    duration: '1h39',
    format: '16:9',
    description: 'Atuamos na produção audiovisual do Link Podcast, produto da Record Entretenimento, em parceria com a G Pixels Audiovisual',
    credits: 'Captação, operação técnica e pós-produção audiovisual.',
    thumbnail: 'https://img.youtube.com/vi/3-3j1-MWg7E/maxresdefault.jpg',
    fallbackThumbnail: 'https://img.youtube.com/vi/3-3j1-MWg7E/hqdefault.jpg',
    embedUrl: 'https://www.youtube.com/embed/3-3j1-MWg7E?autoplay=1',
  },
];

export const musicChannels: MusicChannel[] = [
  {
    name: 'LouvAI',
    description: 'Selo de música gospel com IA.',
    credits: 'Produção musical, edição de vídeo e gerenciamento do canal.',
    url: 'https://www.youtube.com/@LouvAIOfficial',
  },
  {
    name: 'Time do Alto',
    description: 'Selo de música independente.',
    credits: 'Produção musical e gerenciamento do canal.',
    url: 'https://www.youtube.com/@TimedoAlto',
  },
  {
    name: 'VBeats Remixes',
    description: 'Canal de remixes de músicas gospel.',
    credits: 'Produção musical, edição de vídeo e gerenciamento do canal.',
    url: 'https://www.youtube.com/@VBeatsOficial',
  },
];

export const partners = [
  'Prefeitura da Cidade do Rio de Janeiro',
  'Centro de Operações e Resiliência Rio',
  'Estúdios Globo - Rio de Janeiro',
  'BM Films',
  'CazeTV',
  'Marcelo Crivella',
  'Seriella (Record TV)',
  'Record Entretenimento',
  'G Pixels Audiovisual',
  'Zarpow Mídia',
  'Capobianco Cirurgias Plásticas',
  'MGE Studios',
];
