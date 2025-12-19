import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Heart, Eye, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { artworks } from '@/data/artworks';

const VideoPlayer = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const artwork = artworks.find(a => a.id === id);
  
  if (!artwork) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">视频不存在</h1>
          <Button onClick={() => navigate('/#gallery')}>返回首页</Button>
        </div>
      </div>
    );
  }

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
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 h-14 flex items-center">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => navigate('/#gallery')}
            className="mr-4"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-lg font-semibold text-foreground truncate">{artwork.title}</h1>
        </div>
      </header>

      {/* Video Container */}
      <main className="pt-14">
        <div className="w-full bg-black aspect-video">
          <video
            src={artwork.videoUrl || artwork.imageUrl}
            className="w-full h-full object-contain"
            controls
            autoPlay
            playsInline
          />
        </div>

        {/* Video Info */}
        <div className="container mx-auto px-4 py-6">
          <h2 className="text-xl font-bold text-foreground mb-4">{artwork.title}</h2>
          
          {/* Author */}
          <div className="flex items-center gap-3 mb-6">
            <img
              src={artwork.avatar}
              alt={artwork.author}
              className="w-10 h-10 rounded-full ring-2 ring-primary/50"
            />
            <div>
              <p className="font-medium text-foreground">{artwork.author}</p>
              <p className="text-sm text-muted-foreground">创作者</p>
            </div>
          </div>

          {/* Stats & Actions */}
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Heart className="w-5 h-5" />
              <span>{formatNumber(artwork.likes)}</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Eye className="w-5 h-5" />
              <span>{formatNumber(artwork.views)}</span>
            </div>
            <Button variant="outline" size="sm" className="ml-auto">
              <Share2 className="w-4 h-4 mr-2" />
              分享
            </Button>
          </div>

          {/* Tags */}
          {artwork.tags && artwork.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-6">
              {artwork.tags.map((tag, index) => (
                <span 
                  key={index}
                  className="px-3 py-1 bg-muted rounded-full text-sm text-muted-foreground"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default VideoPlayer;
