import { useEffect, useState } from 'react';
import logo from '@/assets/logo.png';

export const HeroSection = () => {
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
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 md:px-24 lg:px-32 py-5 transition-all duration-300 ${scrolled
            ? 'bg-background/80 backdrop-blur-md border-b border-border/20'
            : 'bg-transparent'
          }`}
      >
        <div className="flex items-center gap-2">
          <img
            src={logo}
            alt="ArtForce Logo"
            className="w-8 h-8 object-contain mix-blend-screen"
          />
          <span className="text-lg font-semibold text-white">ArtForce</span>
        </div>

        <button
          onClick={() => window.location.href = 'https://art2.easystarcloud.com.cn'}
          className="px-6 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/30 text-sm font-medium text-white hover:bg-white/20 transition-all duration-200"
        >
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

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-60 bg-gradient-to-t from-background via-background/80 to-transparent" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center px-4 w-full max-w-4xl">
        {/* Main Title */}
        <h1 className="font-bold text-foreground mb-10 text-center leading-tight">
          <span className="block text-4xl md:text-6xl lg:text-8xl tracking-tight drop-shadow-2xl">
            一个人+
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent animate-pulse">
              ArtForce
            </span>
          </span>
          <span className="block text-xl md:text-2xl lg:text-3xl mt-6 font-medium text-white tracking-widest uppercase">
            =一个专业漫剧/短剧团队
          </span>
        </h1>

        {/* CTA Button */}
        <button
          onClick={() => window.location.href = 'https://art2.easystarcloud.com.cn'}
          className="mt-2 px-12 py-4 rounded-full border-2 border-white text-white text-lg font-semibold hover:bg-white/10 transition-all hover:scale-105"
        >
          开启创作
        </button>
      </div>
    </section>
  );
};

