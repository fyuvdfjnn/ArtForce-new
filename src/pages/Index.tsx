import { useState, useMemo } from 'react';
import { HeroSection } from '@/components/gallery/HeroSection';
import { CategoryTabs } from '@/components/gallery/CategoryTabs';
import { MasonryGrid } from '@/components/gallery/MasonryGrid';
import { ScrollReveal } from '@/components/gallery/ScrollReveal';
import { artworks } from '@/data/artworks';

const Index = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredArtworks = useMemo(() => {
    return artworks.filter((artwork) => {
      const matchesCategory = activeCategory === 'all' || artwork.category === activeCategory;
      const matchesSearch = searchQuery === '' || 
        artwork.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        artwork.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
        artwork.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, activeCategory]);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section - Full Screen */}
      <HeroSection searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      
      {/* Main Content */}
      <main className="relative z-10 container mx-auto px-4 py-16">
        {/* Category Tabs */}
        <ScrollReveal delay={0}>
          <div className="mb-8">
            <CategoryTabs 
              activeCategory={activeCategory} 
              onCategoryChange={setActiveCategory} 
            />
          </div>
        </ScrollReveal>

        {/* Results Count */}
        <ScrollReveal delay={100}>
          <div className="mb-8">
            <p className="text-sm text-muted-foreground">
              共 <span className="text-foreground font-medium">{filteredArtworks.length}</span> 个作品
            </p>
          </div>
        </ScrollReveal>

        {/* Masonry Grid */}
        <ScrollReveal delay={200}>
          {filteredArtworks.length > 0 ? (
            <MasonryGrid artworks={filteredArtworks} />
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center mb-4">
                <span className="text-4xl">🎨</span>
              </div>
              <h3 className="text-lg font-medium mb-2">暂无作品</h3>
              <p className="text-muted-foreground">尝试更换分类或搜索关键词</p>
            </div>
          )}
        </ScrollReveal>
      </main>
    </div>
  );
};

export default Index;
