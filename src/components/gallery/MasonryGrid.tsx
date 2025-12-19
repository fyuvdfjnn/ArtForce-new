import { ArtworkCard } from './ArtworkCard';
import type { Artwork } from '@/data/artworks';

interface MasonryGridProps {
  artworks: Artwork[];
}

export const MasonryGrid = ({ artworks }: MasonryGridProps) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-4">
      {artworks.map((artwork, index) => (
        <div 
          key={artwork.id} 
          className={`
            ${index % 3 === 1 ? 'lg:mt-6' : ''}
            ${index % 3 === 2 ? 'lg:mt-3' : ''}
          `}
        >
          <ArtworkCard artwork={artwork} index={index} />
        </div>
      ))}
    </div>
  );
};
