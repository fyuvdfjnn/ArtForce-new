import { Search, ArrowUp } from 'lucide-react';
import heroBackground from '@/assets/hero-background.jpg';

interface HeroSectionProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export const HeroSection = ({ searchQuery, onSearchChange }: HeroSectionProps) => {
  return (
    <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBackground})` }}
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-background/30" />
      
      {/* Content */}
      <div className="relative z-10 flex flex-col items-center px-4 w-full max-w-3xl">
        {/* Title */}
        <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-8 text-center">
          有什么新的故事灵感?
        </h1>
        
        {/* Search Box */}
        <div className="w-full relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="输入你的灵感，AI会自动为你策划内容生成视频"
            className="w-full h-14 px-6 pr-14 rounded-full bg-muted/80 backdrop-blur-md text-foreground placeholder:text-muted-foreground border border-border/50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
          />
          <button className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-muted-foreground/20 hover:bg-muted-foreground/30 flex items-center justify-center transition-colors">
            <ArrowUp className="w-5 h-5 text-foreground" />
          </button>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-foreground/50 flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-foreground/50 rounded-full" />
        </div>
      </div>
    </section>
  );
};
