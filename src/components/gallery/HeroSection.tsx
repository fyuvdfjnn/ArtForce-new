import { ArrowUp } from 'lucide-react';
import heroBackground from '@/assets/hero-background.jpg';

interface HeroSectionProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export const HeroSection = ({ searchQuery, onSearchChange }: HeroSectionProps) => {
  return (
    <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden">
      {/* Fixed Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4 bg-gradient-to-b from-background/80 to-transparent backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
            <span className="text-primary font-bold">AI</span>
          </div>
          <span className="text-lg font-semibold text-foreground">创意工坊</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">创作工具</a>
          <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">开发者平台</a>
          <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">关于我们</a>
        </div>
        <button className="px-4 py-2 rounded-full border border-border text-sm text-foreground hover:bg-muted transition-colors">
          立即体验
        </button>
      </nav>

      {/* Background Image (placeholder for video) */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBackground})` }}
      />
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-background/40" />
      
      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-60 bg-gradient-to-t from-background via-background/80 to-transparent" />
      
      {/* Content */}
      <div className="relative z-10 flex flex-col items-center px-4 w-full max-w-4xl">
        {/* Main Title */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-4 text-center leading-tight">
          全新AI创意平台
        </h1>
        
        {/* Subtitle */}
        <p className="text-lg md:text-2xl text-muted-foreground mb-10 text-center">
          全新引擎、全能指令、全面掌控
        </p>
        
        {/* Search Box */}
        <div className="w-full max-w-2xl relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="输入你的灵感，AI会自动为你策划内容生成视频"
            className="w-full h-14 px-6 pr-14 rounded-full bg-muted/60 backdrop-blur-md text-foreground placeholder:text-muted-foreground border border-border/30 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all"
          />
          <button className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-primary/80 hover:bg-primary flex items-center justify-center transition-colors">
            <ArrowUp className="w-5 h-5 text-primary-foreground" />
          </button>
        </div>
        
        {/* CTA Button */}
        <button className="mt-8 px-8 py-3 rounded-full border border-border/50 text-foreground hover:bg-muted/30 transition-all hover:scale-105">
          开启创作
        </button>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-foreground/30 flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-foreground/50 rounded-full" />
        </div>
      </div>
    </section>
  );
};
