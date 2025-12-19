import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { HeroSection } from '@/components/gallery/HeroSection';
import { MasonryGrid } from '@/components/gallery/MasonryGrid';
import { ScrollReveal } from '@/components/gallery/ScrollReveal';
import { artworks } from '@/data/artworks';

const Index = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash === '#gallery') {
      const galleryElement = document.getElementById('gallery');
      if (galleryElement) {
        galleryElement.scrollIntoView({ behavior: 'instant' });
      }
    }
  }, [location]);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section - Full Screen */}
      <HeroSection />

      {/* Main Content */}
      <main id="gallery" className="relative z-10 container mx-auto px-6 lg:px-12 py-12">
        {/* Masonry Grid */}
        <ScrollReveal delay={200}>
          {artworks.length > 0 ? (
            <MasonryGrid artworks={artworks} />
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center mb-4">
                <span className="text-4xl">🎨</span>
              </div>
              <h3 className="text-lg font-medium mb-2">暂无作品</h3>
              <p className="text-muted-foreground">暂时没有作品展示</p>
            </div>
          )}
        </ScrollReveal>
      </main>
    </div>
  );
};

export default Index;

