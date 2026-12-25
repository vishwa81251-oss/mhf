import imgHeritage1 from '../../assets/web/heritage-01-warp-threads.webp';
import imgHeritage2 from '../../assets/web/heritage-02-tying-process.webp';
import imgHeritage3 from '../../assets/web/heritage-03-loom-preparation.webp';
import imgHeritage4 from '../../assets/web/heritage-04-dyed-yarn-skeins.webp';
import imgHeritage5 from '../../assets/web/heritage-05-artisan-weaving.webp';
import imgHeritage6 from '../../assets/web/heritage-06-double-ikkat-loom.webp';
import imgHeritage7 from '../../assets/web/heritage-07-traditional-workshop.webp';
import imgHeritage8 from '../../assets/web/heritage-08-master-weaver.webp';
import imgHeritage9 from '../../assets/web/heritage-09-spinning-bobbin.webp';
import imgHeritage10 from '../../assets/web/heritage-10-warp-winding.webp';
import imgLoomHands from '../../assets/web/heritage-loom-hands.webp';
import imgCottonRoll from '../../assets/web/product-cotton-ikkat-roll.webp';

export interface TimelineItem {
  label: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

export const HERITAGE_TIMELINE: TimelineItem[] = [
  {
    label: 'Generational Roots',
    title: 'Traditional Koyalagudem Craftsmanship',
    description:
      'Preserved on film in 1980, the handloom methods practiced by the founder’s father form the enduring foundation of our craft.',
    image: imgHeritage7,
    alt: 'Traditional wooden handloom inside a quiet village workshop',
  },
  {
    label: 'The Craft Learned',
    title: 'Mastering Tie, Dye & Alignment',
    description:
      'Every traditional Ikkat motif begins long before the shuttle moves — through careful yarn preparation, tying, and rhythmic handloom setting.',
    image: imgHeritage2,
    alt: 'Artisan hands carefully tying yarn bundles for resist dyeing',
  },
  {
    label: '40 Years of Experience',
    title: 'Dedicated Own Manufacturing',
    description:
      'Under Mr. Kondal Gurram’s leadership, four decades of industry experience guide our own manufacturing across diverse Ikkat varieties.',
    image: imgHeritage8,
    alt: 'Master weaver inspecting threads across a traditional handloom',
  },
  {
    label: 'Today',
    title: 'One Stop for All Varieties of Ikkat',
    description:
      'Bringing together traditional Indian craftsmanship and reliable supply of cotton, silk, SICO, mercerised, and Double Ikkat fabrics, dupattas, and stoles.',
    image: imgLoomHands,
    alt: 'Close-up of weaver hands working on fine patterned Ikkat cloth',
  },
];

export const HERITAGE_PHOTOS = [
  { src: imgHeritage7, caption: 'Traditional handloom workshop setting', alt: 'Traditional handloom workshop' },
  { src: imgHeritage8, caption: 'Master weaver at the loom', alt: 'Master weaver aligning threads' },
  { src: imgHeritage5, caption: 'Handloom weaving of patterned Ikkat cloth', alt: 'Artisan weaving on handloom' },
  { src: imgHeritage10, caption: 'Long warp yarn winding preparation', alt: 'Warp yarn winding process' },
];

export interface ManufacturingStage {
  step: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

export const MANUFACTURING_STAGES: ManufacturingStage[] = [
  {
    step: '01',
    title: 'Yarn Preparation',
    description: 'Selecting and winding yarn skeins onto spools and reels for clean, balanced loom setup.',
    image: imgHeritage9,
    alt: 'Artisan preparing and spinning yarn bobbins',
  },
  {
    step: '02',
    title: 'Tie and Dye Process',
    description: 'Carefully binding sections of yarn to create resist patterns before dyeing into rich traditional tones.',
    image: imgHeritage4,
    alt: 'Resist-dyed yarn skeins resting beside finished Ikkat cloth',
  },
  {
    step: '03',
    title: 'Warp and Weft Preparation',
    description: 'Arranging and aligning dyed warp and weft threads so motifs emerge clearly during weaving.',
    image: imgHeritage1,
    alt: 'Hands aligning multi-colored warp threads on the loom',
  },
  {
    step: '04',
    title: 'Traditional Handloom Weaving',
    description: 'Passing the shuttle across the warp on handlooms to bring each traditional Ikkat design to life.',
    image: imgHeritage5,
    alt: 'Handloom weaver working on vibrant patterned fabric',
  },
  {
    step: '05',
    title: 'Fabric Development',
    description: 'Refining diverse pattern combinations across cotton, mercerised, SICO, raw silk, and special weaves.',
    image: imgHeritage3,
    alt: 'Detailed view of patterned Ikkat fabric forming on the loom',
  },
  {
    step: '06',
    title: 'Finished Ikkat Products',
    description: 'Inspecting and folding completed fabrics, dupattas, and stoles ready for enquiry and business partners.',
    image: imgCottonRoll,
    alt: 'Finished handloom cotton Ikkat fabric neatly rolled',
  },
];

export const HERITAGE_HIGHLIGHT_IMAGE = imgHeritage6;
