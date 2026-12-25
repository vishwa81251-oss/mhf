import { useState } from 'react';
import type { Product, ProductCategoryId } from './data/products';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutFounderBand } from './components/AboutFounderBand';
import { HeritageSection } from './components/HeritageSection';
import { ShowcaseStrip } from './components/ShowcaseStrip';
import { ProductsSection } from './components/ProductsSection';
import { ManufacturingSection } from './components/ManufacturingSection';
import { GallerySection } from './components/GallerySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProductModal } from './components/ProductModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export function App() {
  const [activeCategory, setActiveCategory] = useState<ProductCategoryId>('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  return (
    <div className="min-h-screen bg-ivory text-charcoal">
      <Navbar onSelectCategory={setActiveCategory} />
      <main>
        {/* Top iconic layout directly inspired by interface.jpeg */}
        <Hero />
        <AboutFounderBand />
        <HeritageSection />
        <ShowcaseStrip onExploreCategory={setActiveCategory} />

        {/* Full effortless interactive catalogue, manufacturing, gallery & contact */}
        <ProductsSection
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onSelectProduct={setSelectedProduct}
        />
        <ManufacturingSection />
        <GallerySection />
        <ContactSection />
      </main>
      <Footer />
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
