import { useState, useRef } from 'react';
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
  const [videoThumbnail, setVideoThumbnail] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const thumbnailVideoRef = useRef<HTMLVideoElement>(null);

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

  // Generate thumbnail from video first frame
  const generateThumbnail = () => {
    if (thumbnailVideoRef.current && artwork.type === 'video' && artwork.videoUrl) {
      const video = thumbnailVideoRef.current;
      // Wait for video to be ready
      if (video.readyState >= 2 && video.videoWidth > 0 && video.videoHeight > 0) {
        const canvas = document.createElement('canvas');
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
          const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
          if (dataUrl && dataUrl !== 'data:,') {
            setVideoThumbnail(dataUrl);
            setImageLoaded(true);
          }
        }
      }
    }
  };

  const handleCanPlay = () => {
    // Use requestAnimationFrame to ensure video frame is painted
    requestAnimationFrame(() => {
      generateThumbnail();
    });
  };

  return (
    <div
      className={cn(
        'group relative overflow-hidden rounded-lg glass-card cursor-pointer',
        'transform transition-all duration-300 ease-out',
        'hover:scale-[1.02] hover:glow-purple',
        'opacity-0 animate-fade-in'
      )}
      style={{ animationDelay: `${index * 50}ms` }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Hidden video for thumbnail generation */}
      {artwork.type === 'video' && artwork.videoUrl && !videoThumbnail && (
        <video
          ref={thumbnailVideoRef}
          src={artwork.videoUrl}
          className="hidden"
          muted
          playsInline
          preload="auto"
          onCanPlay={handleCanPlay}
        />
      )}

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
              src={videoThumbnail || artwork.imageUrl}
              alt={artwork.title}
              className={cn(
                'w-full object-cover transition-opacity duration-300',
                isHovered ? 'opacity-0' : 'opacity-100'
              )}
              style={{ aspectRatio: `1/${artwork.aspectRatio}` }}
              onLoad={() => !videoThumbnail && setImageLoaded(true)}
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
            {/* Video Badge */}
            <div className="absolute top-3 left-3 flex items-center gap-1 px-2 py-1 rounded-full bg-background/80 backdrop-blur-sm">
              <Play className="w-3 h-3 fill-primary text-primary" />
              <span className="text-xs font-medium">视频</span>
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
            'absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent',
            'opacity-0 group-hover:opacity-100 transition-opacity duration-300'
          )}
        />
      </div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
        {/* Author Info */}
        <div className={cn(
          'flex items-center gap-2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300'
        )}>
          <img
            src={artwork.avatar}
            alt={artwork.author}
            className="w-6 h-6 rounded-full ring-2 ring-primary/50"
          />
          <span className="text-sm font-medium text-foreground">{artwork.author}</span>
        </div>

        {/* Title */}
        <h3 className="text-sm font-semibold text-foreground mb-2 line-clamp-1">
          {artwork.title}
        </h3>

        {/* Stats */}
        <div className="flex items-center gap-4 text-muted-foreground">
          <div className="flex items-center gap-1">
            <Heart className="w-4 h-4" />
            <span className="text-xs">{formatNumber(artwork.likes)}</span>
          </div>
          <div className="flex items-center gap-1">
            <Eye className="w-4 h-4" />
            <span className="text-xs">{formatNumber(artwork.views)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
