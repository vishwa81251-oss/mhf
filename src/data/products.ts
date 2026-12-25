import img2by40 from '../../assets/web/product-2by40-cotton-ikkat.webp';
import img2by60 from '../../assets/web/product-2by60-cotton-ikkat.webp';
import imgCottonRoll from '../../assets/web/product-cotton-ikkat-roll.webp';
import imgDoubleIkkat from '../../assets/web/product-double-ikkat.webp';
import imgTelia from '../../assets/web/product-telia-ikkat.webp';
import imgRawSilk from '../../assets/web/product-raw-silk-ikkat.webp';
import imgSicoFabric from '../../assets/web/product-sico-ikkat-fabric.webp';
import imgMercFabric from '../../assets/web/product-mercerised-ikkat-fabric.webp';
import imgSpecialIkkat from '../../assets/web/product-special-ikkat.webp';
import imgCottonDup1 from '../../assets/web/product-cotton-ikkat-dupatta-1.webp';
import imgCottonDup2 from '../../assets/web/product-cotton-ikkat-dupatta-2.webp';
import imgMercDup from '../../assets/web/product-mercerised-ikkat-dupatta.webp';
import imgSilkDup from '../../assets/web/product-silk-ikkat-dupatta.webp';
import imgSicoDup from '../../assets/web/product-sico-ikkat-dupatta.webp';
import imgSicoStole from '../../assets/web/product-sico-ikkat-stole.webp';
import imgMercStole from '../../assets/web/product-mercerised-ikkat-stole.webp';
import imgClassicStole from '../../assets/web/product-ikkat-stole-classic.webp';
import imgEditorialBlack from '../../assets/web/editorial-black-ikkat.webp';

export type ProductCategoryId =
  | 'all'
  | 'cotton-fabrics'
  | 'special-fabrics'
  | 'dupattas'
  | 'stoles';

export interface ProductCategory {
  id: ProductCategoryId;
  label: string;
}

export interface Product {
  id: string;
  name: string;
  category: Exclude<ProductCategoryId, 'all'>;
  categoryLabel: string;
  shortDescription: string;
  overview: string;
  manufacturingNote: string;
  images: { src: string; alt: string }[];
  imagePosition?: string;
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  { id: 'all', label: 'All Collections' },
  { id: 'cotton-fabrics', label: 'Cotton Ikkat Fabrics' },
  { id: 'special-fabrics', label: 'Special & Silk Fabrics' },
  { id: 'dupattas', label: 'Ikkat Dupattas' },
  { id: 'stoles', label: 'Ikkat Stoles' },
];

export const PRODUCTS: Product[] = [
  // Category: Cotton Ikkat Fabrics
  {
    id: '2-40-cotton-ikkat-fabrics',
    name: '2/40 Cotton Ikkat Fabrics',
    category: 'cotton-fabrics',
    categoryLabel: 'Cotton Ikkat Fabrics',
    shortDescription: 'Traditional woven cotton Ikkat fabrics crafted for comfort and durability.',
    overview:
      'Our 2/40 Cotton Ikkat Fabrics showcase crisp, rhythmic resist-dyed motifs woven on traditional handlooms. Designed for everyday elegance and structured tailoring, they represent a core offering from our own manufacturing unit.',
    manufacturingNote:
      'Woven through our handloom process using resist-dyed yarns tailored to this cotton variety. Contact us directly for current pattern availability and colorways.',
    images: [
      { src: img2by40, alt: '2/40 Cotton Ikkat Fabrics in royal blue and terracotta pattern' },
      { src: imgCottonRoll, alt: 'Folded cotton Ikkat fabric roll showing handloom weave detail' },
    ],
  },
  {
    id: '2-60-cotton-ikkat-fabrics',
    name: '2/60 Cotton Ikkat Fabrics',
    category: 'cotton-fabrics',
    categoryLabel: 'Cotton Ikkat Fabrics',
    shortDescription: 'Fine-textured cotton Ikkat fabrics with refined handloom geometry.',
    overview:
      'The 2/60 Cotton Ikkat Fabrics offer a lighter, smoother hand feel with intricate geometric Ikkat patterning. Well suited for apparel makers, boutiques, and designers seeking breathable traditional textiles.',
    manufacturingNote:
      'Produced under our own handloom manufacturing supervision with careful yarn preparation and pattern alignment. Reach out to discuss custom enquiries.',
    images: [
      { src: img2by60, alt: '2/60 Cotton Ikkat Fabrics draped in deep indigo geometric weave' },
      { src: imgEditorialBlack, alt: 'Dark diamond motif Ikkat fabric texture detail' },
    ],
    imagePosition: 'object-top',
  },

  // Category: Special & Silk Fabrics
  {
    id: 'double-ikkat-fabrics',
    name: 'Double Ikkat Fabrics',
    category: 'special-fabrics',
    categoryLabel: 'Special & Silk Fabrics',
    shortDescription: 'Precision-aligned warp and weft resist-dyed handloom fabrics.',
    overview:
      'Double Ikkat Fabrics stand among the most celebrated expressions of traditional Indian handloom skill. Both warp and weft yarns are tie-dyed before weaving so each motif emerges sharply across the cloth.',
    manufacturingNote:
      'Requires patient, skilled alignment during warp and weft preparation and handloom weaving. Please contact us for available designs and trade enquiries.',
    images: [
      { src: imgDoubleIkkat, alt: 'Crimson red Double Ikkat Fabric with white resist-dyed motifs' },
    ],
  },
  {
    id: 'telia-ikkat-fabric',
    name: 'Telia Ikkat Fabric',
    category: 'special-fabrics',
    categoryLabel: 'Special & Silk Fabrics',
    shortDescription: 'Iconic traditional Telia-inspired Ikkat fabrics with deep contrasting tones.',
    overview:
      'Our Telia Ikkat Fabric celebrates rich earthy contrasts and crisp star-and-diamond motifs rooted in classic handloom heritage. Its striking borders and balanced rhythm make it ideal for distinctive collections.',
    manufacturingNote:
      'Crafted using dedicated traditional weaving methods suited to Telia-style patterns. Enquire directly for current weaving runs and shades.',
    images: [
      { src: imgTelia, alt: 'Telia Ikkat Fabric in black, ivory, and deep maroon border' },
      { src: imgSpecialIkkat, alt: 'Star motif special Ikkat fabric variation in navy and ivory' },
    ],
    imagePosition: 'object-top',
  },
  {
    id: 'raw-silk-ikkat-fabric',
    name: 'Raw Silk Ikkat Fabric',
    category: 'special-fabrics',
    categoryLabel: 'Special & Silk Fabrics',
    shortDescription: 'Textured raw silk handloom fabric with vibrant traditional motifs.',
    overview:
      'Raw Silk Ikkat Fabric pairs the organic surface richness of raw silk with vivid, jewel-toned Ikkat designs. Ideal for ceremonial attire, statement garments, and boutique collections.',
    manufacturingNote:
      'Developed with care to highlight the natural texture alongside traditional resist-dyed artistry. Contact us for availability and shade options.',
    images: [
      { src: imgRawSilk, alt: 'Folded maroon and pink Raw Silk Ikkat Fabric with geometric diamonds' },
    ],
  },
  {
    id: 'sico-ikkat-fabric',
    name: 'SICO Ikkat Fabric',
    category: 'special-fabrics',
    categoryLabel: 'Special & Silk Fabrics',
    shortDescription: 'Harmonious silk-and-cotton blend Ikkat fabrics with graceful drape.',
    overview:
      'Our SICO Ikkat Fabric brings together graceful lustre and everyday wearability in richly patterned weaves. Contrasting borders and intricate body motifs give it timeless festive appeal.',
    manufacturingNote:
      'Each SICO variety is woven with attention to pattern continuity and border finishing. Get in touch to explore current stock and enquiries.',
    images: [
      { src: imgSicoFabric, alt: 'Forest green and coral SICO Ikkat Fabric with woven border' },
    ],
    imagePosition: 'object-top',
  },
  {
    id: 'mercerised-ikkat-fabric',
    name: 'Mercerised Ikkat Fabric',
    category: 'special-fabrics',
    categoryLabel: 'Special & Silk Fabrics',
    shortDescription: 'Lustrous, smooth-finished Ikkat fabrics with crisp color clarity.',
    overview:
      'Mercerised Ikkat Fabric offers enhanced sheen and clear pattern definition, presenting classic diamond and geometric weaves with a polished contemporary finish.',
    manufacturingNote:
      'Manufactured to deliver vibrant dyed expression and smooth draping quality. Reach out for full design sheets and enquiries.',
    images: [
      { src: imgMercFabric, alt: 'Indigo blue and cream Mercerised Ikkat Fabric diamond weave' },
    ],
  },

  // Category: Ikkat Dupattas (Cotton Ikkat Dupattas appears once, with both photos!)
  {
    id: 'cotton-ikkat-dupattas',
    name: 'Cotton Ikkat Dupattas',
    category: 'dupattas',
    categoryLabel: 'Ikkat Dupattas',
    shortDescription: 'Breathable handloom cotton dupattas with contrasting Ikkat borders.',
    overview:
      'Our Cotton Ikkat Dupattas blend effortless comfort with expressive traditional borders and tassel finishes. Available across multiple color harmonies to complement ethnic and contemporary silhouettes.',
    manufacturingNote:
      'Woven through our own handloom manufacturing setup with varied border designs and color palettes. Message us on WhatsApp to see available sets.',
    images: [
      { src: imgCottonDup1, alt: 'Charcoal and mustard Cotton Ikkat Dupatta draped on model' },
      { src: imgCottonDup2, alt: 'Dark green and crimson Cotton Ikkat Dupatta draped on model' },
    ],
    imagePosition: 'object-top',
  },
  {
    id: 'mercerised-ikkat-dupattas',
    name: 'Mercerised Ikkat Dupattas',
    category: 'dupattas',
    categoryLabel: 'Ikkat Dupattas',
    shortDescription: 'Refined mercerised dupattas with crisp borders and luminous tones.',
    overview:
      'Mercerised Ikkat Dupattas bring a subtle sheen and bold graphic contrast to traditional draping. Crafted for customers and boutiques seeking vibrant, versatile handloom dupattas.',
    manufacturingNote:
      'Individually finished with clean border framing and traditional tassel edges. Contact us for current pattern selections.',
    images: [
      { src: imgMercDup, alt: 'Black and yellow Mercerised Ikkat Dupatta with woven stripes' },
    ],
    imagePosition: 'object-top',
  },
  {
    id: 'silk-ikkat-dupattas',
    name: 'Silk Ikkat Dupattas',
    category: 'dupattas',
    categoryLabel: 'Ikkat Dupattas',
    shortDescription: 'Festive silk Ikkat dupattas featuring ornate traditional pallu borders.',
    overview:
      'Our Silk Ikkat Dupattas celebrate festive brilliance through saturated jewel tones, luminous drape, and finely woven Ikkat borders crafted for special occasions.',
    manufacturingNote:
      'Produced with traditional handloom artistry emphasizing border detail and color harmony. Enquire directly for shade availability.',
    images: [
      { src: imgSilkDup, alt: 'Emerald green and magenta Silk Ikkat Dupatta draped on model' },
    ],
    imagePosition: 'object-top',
  },
  {
    id: 'sico-ikkat-dupattas',
    name: 'SICO Ikkat Dupattas',
    category: 'dupattas',
    categoryLabel: 'Ikkat Dupattas',
    shortDescription: 'Graceful SICO dupattas balancing soft lustre and rich border artistry.',
    overview:
      'SICO Ikkat Dupattas pair intricate small-scale motifs across the body with bold contrasting striped borders, creating an elegant, adaptable piece for both festive and formal dressing.',
    manufacturingNote:
      'Woven and finished as part of our own handloom product range. Please contact us for trade enquiries and current designs.',
    images: [
      { src: imgSicoDup, alt: 'Teal and maroon SICO Ikkat Dupatta displayed on dress form' },
    ],
    imagePosition: 'object-top',
  },

  // Category: Ikkat Stoles
  {
    id: 'sico-ikkat-stoles',
    name: 'SICO Ikkat Stoles',
    category: 'stoles',
    categoryLabel: 'Ikkat Stoles',
    shortDescription: 'Lightweight, softly shimmering stoles with warm geometric Ikkat blends.',
    overview:
      'Our SICO Ikkat Stoles bring effortless warmth and visual depth through layered resist-dyed motifs and soft draping. Suitable for boutique retail, gifting, and everyday styling.',
    manufacturingNote:
      'Crafted in varied color blends across our handloom collection. Reach out on WhatsApp for enquiries and color options.',
    images: [
      { src: imgSicoStole, alt: 'Warm plum and gold SICO Ikkat Stole laid flat' },
    ],
  },
  {
    id: 'mercerised-ikkat-stoles',
    name: 'Mercerised Ikkat Stoles',
    category: 'stoles',
    categoryLabel: 'Ikkat Stoles',
    shortDescription: 'Smooth, luminous stoles patterned with signature Ikkat feather motifs.',
    overview:
      'Mercerised Ikkat Stoles offer crisp color clarity, smooth finish, and hand-twisted fringe ends, translating classic Ikkat geometry into an easy modern accessory.',
    manufacturingNote:
      'Finished with traditional fringe detailing and quality checked within our manufacturing workflow. Contact us for available designs.',
    images: [
      { src: imgMercStole, alt: 'Charcoal grey Mercerised Ikkat Stole with multi-tone motifs' },
    ],
    imagePosition: 'object-top',
  },
  {
    id: 'classic-ikkat-stoles',
    name: 'Traditional Ikkat Stoles',
    category: 'stoles',
    categoryLabel: 'Ikkat Stoles',
    shortDescription: 'Timeless indigo and crimson Ikkat stoles with classic fringe finish.',
    overview:
      'A classic staple from our stole collection, featuring bold crimson Ikkat motifs framed against deep indigo ground for versatile seasonal and cultural wear.',
    manufacturingNote:
      'Part of our broad stole range manufactured directly under Mallikarjuna Handloom Fabrics. Contact us to enquire about available styles.',
    images: [
      { src: imgClassicStole, alt: 'Deep indigo and red Traditional Ikkat Stole on mannequin' },
    ],
    imagePosition: 'object-top',
  },
];
