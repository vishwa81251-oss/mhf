import img2by40 from '../../assets/web/product-2by40-cotton-ikkat.webp';
import img2by60 from '../../assets/web/product-2by60-cotton-ikkat.webp';
import imgDoubleIkkat from '../../assets/web/product-double-ikkat.webp';
import imgTelia from '../../assets/web/product-telia-ikkat.webp';
import imgRawSilk from '../../assets/web/product-raw-silk-ikkat.webp';
import imgSicoFabric from '../../assets/web/product-sico-ikkat-fabric.webp';
import imgMercFabric from '../../assets/web/product-mercerised-ikkat-fabric.webp';
import imgCottonDup1 from '../../assets/web/product-cotton-ikkat-dupatta-1.webp';
import imgCottonDup2 from '../../assets/web/product-cotton-ikkat-dupatta-2.webp';
import imgSilkDup from '../../assets/web/product-silk-ikkat-dupatta.webp';
import imgSicoDup from '../../assets/web/product-sico-ikkat-dupatta.webp';
import imgClassicStole from '../../assets/web/product-ikkat-stole-classic.webp';
import imgSicoStole from '../../assets/web/product-sico-ikkat-stole.webp';
import imgHeritage1 from '../../assets/web/heritage-01-warp-threads.webp';
import imgHeritage4 from '../../assets/web/heritage-04-dyed-yarn-skeins.webp';
import imgHeritage5 from '../../assets/web/heritage-05-artisan-weaving.webp';
import imgHeritage6 from '../../assets/web/heritage-06-double-ikkat-loom.webp';
import imgHeritage7 from '../../assets/web/heritage-07-traditional-workshop.webp';
import imgEditorialBlack from '../../assets/web/editorial-black-ikkat.webp';
import imgHero from '../../assets/web/hero-ikkat-saree.webp';

export type GalleryCategory = 'all' | 'fabrics' | 'dupattas-stoles' | 'weaving';

export interface GalleryItem {
  id: string;
  src: string;
  title: string;
  category: Exclude<GalleryCategory, 'all'>;
  categoryLabel: string;
}

export const GALLERY_FILTERS: { id: GalleryCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'fabrics', label: 'Ikkat Fabrics' },
  { id: 'dupattas-stoles', label: 'Dupattas & Stoles' },
  { id: 'weaving', label: 'Handloom Craft' },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  { id: 'g1', src: imgHero, title: 'Traditional Handloom Ikkat Drape', category: 'fabrics', categoryLabel: 'Ikkat Fabrics' },
  { id: 'g2', src: imgDoubleIkkat, title: 'Double Ikkat Pattern — Crimson', category: 'fabrics', categoryLabel: 'Ikkat Fabrics' },
  { id: 'g3', src: imgHeritage4, title: 'Tie-Dyed Yarn Skeins', category: 'weaving', categoryLabel: 'Handloom Craft' },
  { id: 'g4', src: imgSilkDup, title: 'Silk Ikkat Dupatta', category: 'dupattas-stoles', categoryLabel: 'Dupattas & Stoles' },
  { id: 'g5', src: imgTelia, title: 'Telia Ikkat Design', category: 'fabrics', categoryLabel: 'Ikkat Fabrics' },
  { id: 'g6', src: imgHeritage5, title: 'Traditional Handloom Weaving', category: 'weaving', categoryLabel: 'Handloom Craft' },
  { id: 'g7', src: img2by40, title: '2/40 Cotton Ikkat Weave', category: 'fabrics', categoryLabel: 'Ikkat Fabrics' },
  { id: 'g8', src: imgClassicStole, title: 'Traditional Ikkat Stole', category: 'dupattas-stoles', categoryLabel: 'Dupattas & Stoles' },
  { id: 'g9', src: imgRawSilk, title: 'Raw Silk Ikkat Fabric', category: 'fabrics', categoryLabel: 'Ikkat Fabrics' },
  { id: 'g10', src: imgSicoDup, title: 'SICO Ikkat Dupatta', category: 'dupattas-stoles', categoryLabel: 'Dupattas & Stoles' },
  { id: 'g11', src: imgHeritage1, title: 'Warp Thread Alignment', category: 'weaving', categoryLabel: 'Handloom Craft' },
  { id: 'g12', src: imgCottonDup1, title: 'Cotton Ikkat Dupatta', category: 'dupattas-stoles', categoryLabel: 'Dupattas & Stoles' },
  { id: 'g13', src: imgEditorialBlack, title: 'Geometric Ikkat Motif', category: 'fabrics', categoryLabel: 'Ikkat Fabrics' },
  { id: 'g14', src: imgHeritage7, title: 'Village Handloom Workshop', category: 'weaving', categoryLabel: 'Handloom Craft' },
  { id: 'g15', src: imgSicoStole, title: 'SICO Ikkat Stole', category: 'dupattas-stoles', categoryLabel: 'Dupattas & Stoles' },
  { id: 'g16', src: imgMercFabric, title: 'Mercerised Ikkat Fabric', category: 'fabrics', categoryLabel: 'Ikkat Fabrics' },
  { id: 'g17', src: img2by60, title: '2/60 Cotton Ikkat Fabric', category: 'fabrics', categoryLabel: 'Ikkat Fabrics' },
  { id: 'g18', src: imgCottonDup2, title: 'Cotton Ikkat Dupatta — Crimson Border', category: 'dupattas-stoles', categoryLabel: 'Dupattas & Stoles' },
  { id: 'g19', src: imgSicoFabric, title: 'SICO Ikkat Fabric', category: 'fabrics', categoryLabel: 'Ikkat Fabrics' },
  { id: 'g20', src: imgHeritage6, title: 'Double Ikkat Loom Weaving', category: 'weaving', categoryLabel: 'Handloom Craft' },
];
