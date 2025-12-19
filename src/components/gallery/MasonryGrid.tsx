import { ArtworkCard } from './ArtworkCard';
import type { Artwork } from '@/data/artworks';

interface MasonryGridProps {
  artworks: Artwork[];
}

export const MasonryGrid = ({ artworks }: MasonryGridProps) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
      {artworks.map((artwork, index) => (
        <ArtworkCard key={artwork.id} artwork={artwork} index={index} />
      ))}
    </div>
  );
};
