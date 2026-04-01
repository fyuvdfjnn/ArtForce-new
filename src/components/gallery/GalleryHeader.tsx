import { Search, Sparkles } from 'lucide-react';
import { Input } from '@/components/ui/input';
interface GalleryHeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}
export const GalleryHeader = ({
  searchQuery,
  onSearchChange
}: GalleryHeaderProps) => {
  return <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-xl">
      
    </header>;
};