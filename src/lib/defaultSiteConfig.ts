export const MEMBER_JOIN_URL = 'https://lynk.id/levelupmedia';

import { HeroSiteConfig, TrustMarqueeConfig } from '../types/hub';

export const DEFAULT_CATALOG_COVER = '/covers/gaslyskills-catalog-default.jpg';

export const DEFAULT_HERO_CONFIG: HeroSiteConfig = {
  eyebrow: 'Satu rumah untuk karya, panduan & komunitas Gaslyskills',
  headlinePrefix: 'Karya',
  headlineMiddle: 'nyata',
  kineticPhrases: [
    'WebApps & panduan praktis',
    'kasir UMKM & stok harian',
    'dasbor tim siap pakai'
  ],
  description:
    'Jelajahi aplikasi kasir UMKM, inventaris, dan dasbor operasional siap pakai yang dibangun langsung bersama komunitas pembelajar Gaslyskills.'
};

export const DEFAULT_TRUST_MARQUEE_CONFIG: TrustMarqueeConfig = {
  eyebrow: 'Ekosistem & stack aktif',
  headline: 'Dibangun di atas stack modern & karya nyata komunitas'
};
