import React from 'react';
import { Link } from 'react-router-dom';
import type { Anime } from '../types/jikan';
import { Star } from 'lucide-react';

interface AnimeCardProps {
  anime: Anime;
}

const AnimeCard: React.FC<AnimeCardProps> = ({ anime }) => {
  return (
    <Link to={`/anime/${anime.mal_id}`} className="group block h-full">
      <div className="relative aspect-[2/3] overflow-hidden rounded-lg mb-2">
        <img
          src={anime.images.webp.large_image_url}
          alt={anime.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
          <div className="flex items-center gap-1 text-yellow-400 text-sm font-bold">
            <Star className="w-4 h-4 fill-current" />
            <span>{anime.score || 'N/A'}</span>
          </div>
          <span className="text-white text-xs truncate">{anime.year || 'Unknown'} • {anime.type}</span>
        </div>
      </div>
      <h3 className="text-sm font-semibold text-gray-200 line-clamp-2 group-hover:text-primary transition-colors">
        {anime.title_english || anime.title}
      </h3>
    </Link>
  );
};

export default AnimeCard;
