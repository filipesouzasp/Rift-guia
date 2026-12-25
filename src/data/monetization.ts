export interface AffiliateProduct {
  id: string;
  name: string;
  category: string;
  benefit: string;
  storeLabel: 'Amazon' | 'Shopee' | 'Mercado Livre';
  /** Cole aqui o seu link de afiliado real (ex: "https://amzn.to/..." ou "https://s.shopee.com.br/...") */
  affiliateUrl: string;
  icon: 'fan' | 'hand' | 'headphones' | 'cable';
}

/**
 * Configuração central de monetização do RiftGuia.
 * Quando você tiver seus links de afiliado ou conta do Google AdSense aprovada,
 * basta preencher os campos abaixo e enviar a atualização para o GitHub.
 */
export const ADSENSE_CONFIG = {
  /** Mude para true quando sua conta do Google AdSense for aprovada */
  enabled: false,
  /** Seu ID de editor (ex: "ca-pub-1234567890123456") */
  clientId: '',
  /** ID do bloco de anúncios horizontal */
  slots: {
    homeHorizontal: '',
    championBottom: '',
  },
};

export const AFFILIATE_ACCESSORIES: AffiliateProduct[] = [
  {
    id: 'cooler_magnetico',
    name: 'Cooler magnético para celular',
    category: 'Temperatura',
    benefit: 'Ajuda a evitar aquecimento e quedas de FPS em partidas longas de Wild Rift.',
    storeLabel: 'Amazon',
    affiliateUrl: '',
    icon: 'fan',
  },
  {
    id: 'luvinha_gamer',
    name: 'Dedais gamer anti-suor',
    category: 'Controle',
    benefit: 'Deixa o toque mais preciso na tela e melhora a resposta dos combos e dashes.',
    storeLabel: 'Shopee',
    affiliateUrl: '',
    icon: 'hand',
  },
  {
    id: 'fone_baixa_latencia',
    name: 'Fone de baixa latência',
    category: 'Áudio',
    benefit: 'Ouça habilidades, ultimates e alertas do time sem atraso no som.',
    storeLabel: 'Amazon',
    affiliateUrl: '',
    icon: 'headphones',
  },
  {
    id: 'cabo_l_turbo',
    name: 'Cabo USB-C em L (90°)',
    category: 'Conforto',
    benefit: 'Permite carregar o celular enquanto segura na horizontal sem atrapalhar a mão.',
    storeLabel: 'Shopee',
    affiliateUrl: '',
    icon: 'cable',
  },
];

export const SITE_CONTACT = {
  /** E-mail de contato, suporte, bugs e privacidade */
  email: 'filipe.souza.sp1991@gmail.com',
  lastUpdated: 'Dezembro de 2026',
};
