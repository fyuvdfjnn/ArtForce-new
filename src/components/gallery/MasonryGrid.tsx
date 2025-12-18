import { useMemo } from 'react';
import { ArtworkCard } from './ArtworkCard';
import type { Artwork } from '@/data/artworks';

interface MasonryGridProps {
  artworks: Artwork[];
}

export const MasonryGrid = ({ artworks }: MasonryGridProps) => {
  // Distribute artworks into columns for masonry effect
  const columns = useMemo(() => {
    const columnCount = 4;
    const cols: Artwork[][] = Array.from({ length: columnCount }, () => []);
    const colHeights = new Array(columnCount).fill(0);

    artworks.forEach((artwork) => {
      // Find the shortest column
      const shortestCol = colHeights.indexOf(Math.min(...colHeights));
      cols[shortestCol].push(artwork);
      colHeights[shortestCol] += artwork.aspectRatio;
    });

    return cols;
  }, [artworks]);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {columns.map((column, colIndex) => (
        <div key={colIndex} className="flex flex-col gap-4">
          {column.map((artwork, index) => (
            <ArtworkCard
              key={artwork.id}
              artwork={artwork}
              index={colIndex * 3 + index}
            />
          ))}
        </div>
      ))}
    </div>
  );
};
