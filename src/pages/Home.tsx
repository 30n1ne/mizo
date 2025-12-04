import React, { useEffect, useState } from 'react';
import { getTrendingAnime, getTopAnime } from '../api/jikan';
import type { Anime } from '../types/jikan';
import AnimeCard from '../components/AnimeCard';
import Loader from '../components/Loader';
import { TrendingUp, Trophy } from 'lucide-react';

const Home: React.FC = () => {
  const [trending, setTrending] = useState<Anime[]>([]);
  const [top, setTop] = useState<Anime[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [trendingData, topData] = await Promise.all([
          getTrendingAnime(),
          getTopAnime(),
        ]);
        setTrending(trendingData.data.slice(0, 10)); // Limit to 10 for home
        setTop(topData.data.slice(0, 10));
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="space-y-10">
      <section>
        <div className="flex items-center gap-2 mb-6">
          <TrendingUp className="w-6 h-6 text-primary" />
          <h2 className="text-2xl font-bold">Trending Now</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
          {trending.map((anime) => (
            <AnimeCard key={anime.mal_id} anime={anime} />
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-center gap-2 mb-6">
          <Trophy className="w-6 h-6 text-yellow-500" />
          <h2 className="text-2xl font-bold">All Time Popular</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
          {top.map((anime) => (
            <AnimeCard key={anime.mal_id} anime={anime} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
