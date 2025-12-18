import { Search, Sparkles } from 'lucide-react';
import { Input } from '@/components/ui/input';

interface GalleryHeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export const GalleryHeader = ({ searchQuery, onSearchChange }: GalleryHeaderProps) => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-purple to-neon-blue flex items-center justify-center glow-purple">
              <Sparkles className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold gradient-text">AI Gallery</h1>
              <p className="text-xs text-muted-foreground">探索无限创意</p>
            </div>
          </div>

          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="搜索作品、创作者、标签..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-10 bg-secondary border-border/50 focus:border-primary focus:ring-primary/20"
            />
          </div>

          {/* Stats */}
          <div className="hidden md:flex items-center gap-6 text-sm">
            <div className="text-center">
              <p className="font-bold text-foreground">12K+</p>
              <p className="text-xs text-muted-foreground">作品</p>
            </div>
            <div className="text-center">
              <p className="font-bold text-foreground">5K+</p>
              <p className="text-xs text-muted-foreground">创作者</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
