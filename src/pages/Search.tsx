import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { searchAnime } from '../api/jikan';
import type { Anime } from '../types/jikan';
import AnimeCard from '../components/AnimeCard';
import Loader from '../components/Loader';

const SearchPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q');
  const [results, setResults] = useState<Anime[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (query) {
      setLoading(true);
      searchAnime(query)
        .then((data) => setResults(data.data))
        .catch((err) => console.error(err))
        .finally(() => setLoading(false));
    }
  }, [query]);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Search Results for "{query}"</h2>
      {loading ? (
        <Loader />
      ) : results.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
          {results.map((anime) => (
            <AnimeCard key={anime.mal_id} anime={anime} />
          ))}
        </div>
      ) : (
        <p className="text-muted text-center py-10">No results found.</p>
      )}
    </div>
  );
};

export default SearchPage;
