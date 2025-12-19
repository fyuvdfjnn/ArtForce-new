import { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import logo from '@/assets/logo.png';

interface HeroSectionProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export const HeroSection = ({ searchQuery, onSearchChange }: HeroSectionProps) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // 当滚动超过视口高度的50%时才变色
      setScrolled(window.scrollY > window.innerHeight * 0.5);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative h-[115vh] min-h-[800px] w-full flex flex-col items-center justify-center overflow-hidden">
      {/* Fixed Navigation */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-12 md:px-16 lg:px-20 py-4 transition-all duration-300 ${
          scrolled 
            ? 'bg-background/80 backdrop-blur-md border-b border-border/20' 
            : 'bg-transparent'
        }`}
      >
        <div className="flex items-center gap-2">
          <img src={logo} alt="ArtForce Logo" className="w-8 h-8 object-contain mix-blend-screen" />
          <span className="text-lg font-semibold text-white">ArtForce</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <a href="#" className="text-sm text-white/70 hover:text-white transition-colors">创作工具</a>
          <a href="#" className="text-sm text-white/70 hover:text-white transition-colors">开发者平台</a>
          <a href="#" className="text-sm text-white/70 hover:text-white transition-colors">关于我们</a>
        </div>
        <button className="px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/30 text-xs text-white hover:bg-white/20 transition-all duration-200">
          立即体验
        </button>
      </nav>

      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/videos/hero-background.mp4" type="video/mp4" />
      </video>
      
      {/* No Overlay - Clear Video */}
      
      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-60 bg-gradient-to-t from-background via-background/80 to-transparent" />
      
      {/* Content */}
      <div className="relative z-10 flex flex-col items-center px-4 w-full max-w-4xl">
        {/* Main Title */}
        <h1 className="font-bold text-foreground mb-10 text-center leading-tight">
          <span className="block text-4xl md:text-6xl lg:text-7xl tracking-tight">
            一个人+<span className="bg-gradient-to-r from-blue-400 via-blue-500 to-cyan-400 bg-clip-text text-transparent">ArtForce</span>
          </span>
          <span className="block text-xl md:text-2xl lg:text-3xl mt-4 font-light text-white/50 tracking-wide">=一个专业漫剧/短剧团队</span>
        </h1>
        
        {/* Search Box */}
        <div className="w-full max-w-2xl relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="输入你的灵感，AI会自动为你策划内容生成视频"
            className="w-full h-14 px-6 pr-14 rounded-full bg-muted/60 backdrop-blur-md text-foreground placeholder:text-muted-foreground border border-border/30 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all"
          />
          <button className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/30 hover:bg-white/20 flex items-center justify-center transition-colors">
            <ArrowUp className="w-5 h-5 text-white" />
          </button>
        </div>
        
        {/* CTA Button */}
        <button className="mt-8 px-8 py-3 rounded-full border-2 border-white text-white font-semibold hover:bg-white/10 transition-all hover:scale-105">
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
