import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, Eye, Play } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Artwork } from '@/data/artworks';

interface ArtworkCardProps {
  artwork: Artwork;
  index: number;
}

export const ArtworkCard = ({ artwork, index }: ArtworkCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const navigate = useNavigate();

  const handleClick = () => {
    if (artwork.type === 'video') {
      navigate(`/video/${artwork.id}`);
    }
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (artwork.type === 'video' && videoRef.current) {
      videoRef.current.play();
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (artwork.type === 'video' && videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  const formatNumber = (num: number) => {
    if (num >= 10000) {
      return (num / 10000).toFixed(1) + 'w';
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'k';
    }
    return num.toString();
  };

  return (
    <div
      className={cn(
        'group relative overflow-hidden cursor-pointer rounded-sm',
        'transform transition-all duration-500 ease-out',
        'hover:scale-[1.03] hover:shadow-2xl hover:shadow-primary/20',
        'opacity-0 animate-fade-in'
      )}
      style={{ 
        animationDelay: `${index * 100}ms`,
        animationFillMode: 'forwards'
      }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
    >
      {/* Image/Video Container */}
      <div className="relative overflow-hidden">
        {!imageLoaded && (
          <div 
            className="absolute inset-0 bg-muted animate-pulse"
            style={{ aspectRatio: `1/${artwork.aspectRatio}` }}
          />
        )}
        
        {artwork.type === 'video' ? (
          <>
            <img
              src={artwork.imageUrl}
              alt={artwork.title}
              className={cn(
                'w-full object-cover transition-opacity duration-300',
                isHovered ? 'opacity-0' : 'opacity-100'
              )}
              style={{ aspectRatio: `1/${artwork.aspectRatio}` }}
              onLoad={() => setImageLoaded(true)}
            />
            <video
              ref={videoRef}
              src={artwork.videoUrl}
              className={cn(
                'absolute inset-0 w-full h-full object-cover transition-opacity duration-300',
                isHovered ? 'opacity-100' : 'opacity-0'
              )}
              muted
              loop
              playsInline
            />
            {/* Play Icon Overlay */}
            <div className={cn(
              'absolute inset-0 flex items-center justify-center transition-opacity duration-300',
              isHovered ? 'opacity-0' : 'opacity-100'
            )}>
              <div className="w-16 h-16 rounded-full bg-background/30 backdrop-blur-sm flex items-center justify-center border border-foreground/10">
                <Play className="w-8 h-8 fill-foreground text-foreground ml-1" />
              </div>
            </div>
          </>
        ) : (
          <img
            src={artwork.imageUrl}
            alt={artwork.title}
            className={cn(
              'w-full object-cover transition-transform duration-500',
              isHovered && 'scale-110'
            )}
            style={{ aspectRatio: `1/${artwork.aspectRatio}` }}
            onLoad={() => setImageLoaded(true)}
          />
        )}

        {/* Hover Overlay */}
        <div
          className={cn(
            'absolute inset-0 bg-gradient-to-t from-background/90 via-background/30 to-transparent',
            'opacity-0 group-hover:opacity-100 transition-opacity duration-500'
          )}
        />
      </div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-5 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
        {/* Author Info */}
        <div className={cn(
          'flex items-center gap-3 mb-3 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100'
        )}>
          <img
            src={artwork.avatar}
            alt={artwork.author}
            className="w-8 h-8 rounded-full ring-2 ring-primary/50 object-cover"
          />
          <span className="text-sm font-medium text-foreground drop-shadow-lg">{artwork.author}</span>
        </div>

        {/* Title */}
        <h3 className="text-base font-bold text-foreground mb-3 line-clamp-1 drop-shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-500 delay-150">
          {artwork.title}
        </h3>

        {/* Stats */}
        <div className="flex items-center gap-5 text-foreground/80 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-200">
          <div className="flex items-center gap-1.5">
            <Heart className="w-4 h-4" />
            <span className="text-sm font-medium">{formatNumber(artwork.likes)}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Eye className="w-4 h-4" />
            <span className="text-sm font-medium">{formatNumber(artwork.views)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
