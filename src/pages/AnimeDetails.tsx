import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getAnimeDetails, getAnimeEpisodes } from '../api/jikan';
import type { Anime } from '../types/jikan';
import Loader from '../components/Loader';
import { Play, Calendar, Star, Info } from 'lucide-react';
import { generateSlug } from '../utils/slug';

const AnimeDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [anime, setAnime] = useState<Anime | null>(null);
  const [episodes, setEpisodes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentEp, setCurrentEp] = useState(1);
  const [viewMode, setViewMode] = useState<'info' | 'watch'>('info');

  useEffect(() => {
    if (id) {
      const fetchData = async () => {
        try {
          const details = await getAnimeDetails(id);
          setAnime(details.data);

          // Fetch episodes (limit to first 100 for now)
          const eps = await getAnimeEpisodes(id);
          setEpisodes(eps.data);
        } catch (error) {
          console.error(error);
        } finally {
          setLoading(false);
        }
      };
      fetchData();
    }
  }, [id]);

  if (loading) return <Loader />;
  if (!anime) return <div className="text-center py-10">Anime not found</div>;

  const slug = generateSlug(anime.title);
  const gogoUrl = `https://anitaku.to/${slug}-episode-${currentEp}`;

  // Try vidsrc with MAL ID. Note: This is experimental support.
  // Using an embed placeholder or a known wrapper is better.
  // I'll use a generic "Embed" approach using vidsrc.cc if available or just gogoanime if possible.
  // Since I can't guarantee vidsrc uses MAL ID, I'll provide a button to external site as fallback.

  // Fallback embed using a 3rd party wrapper if possible, otherwise just use the slug for display.
  // Actually, let's try to use `https://vidsrc.cc/v2/embed/anime/{id}/{ep}` if it exists?
  // Or `https://vidsrc.xyz/embed/anime/{id}/{ep}`.

  const embedUrl = `https://vidsrc.xyz/embed/anime/${anime.mal_id}/${currentEp}`;

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="relative h-[40vh] w-full overflow-hidden rounded-2xl">
        <div className="absolute inset-0">
            <img
                src={anime.images.webp.large_image_url}
                alt={anime.title}
                className="w-full h-full object-cover blur-sm opacity-50"
            />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />

        <div className="absolute bottom-0 left-0 p-6 md:p-10 flex flex-col md:flex-row gap-6 items-end">
            <img
                src={anime.images.webp.large_image_url}
                alt={anime.title}
                className="w-32 md:w-48 rounded-lg shadow-2xl border-2 border-white/10"
            />
            <div className="space-y-2 mb-2">
                <h1 className="text-3xl md:text-5xl font-bold text-white">{anime.title}</h1>
                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-300">
                    <span className="flex items-center gap-1"><Star className="w-4 h-4 text-yellow-500 fill-current" /> {anime.score}</span>
                    <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {anime.year}</span>
                    <span className="px-2 py-0.5 bg-primary/20 text-primary rounded border border-primary/30">{anime.type}</span>
                    <span>{anime.episodes} Episodes</span>
                </div>
            </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex gap-4 border-b border-white/10 pb-4">
        <button
            onClick={() => setViewMode('info')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${viewMode === 'info' ? 'bg-white text-black' : 'hover:bg-white/10'}`}
        >
            Overview
        </button>
        <button
            onClick={() => setViewMode('watch')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 ${viewMode === 'watch' ? 'bg-primary text-white' : 'hover:bg-white/10'}`}
        >
            <Play className="w-4 h-4" /> Watch
        </button>
      </div>

      {/* Content */}
      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
            {viewMode === 'info' ? (
                <div className="bg-surface p-6 rounded-xl border border-white/5">
                    <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><Info className="w-5 h-5 text-primary" /> Synopsis</h2>
                    <p className="text-gray-300 leading-relaxed">{anime.synopsis}</p>

                    <div className="mt-6 flex flex-wrap gap-2">
                        {anime.genres.map(g => (
                            <span key={g.mal_id} className="px-3 py-1 bg-surface border border-white/10 rounded-full text-xs text-muted hover:text-white transition-colors">
                                {g.name}
                            </span>
                        ))}
                    </div>
                </div>
            ) : (
                <div className="space-y-4">
                    <div className="aspect-video bg-black rounded-xl overflow-hidden border border-white/10 relative">
                         <iframe
                            src={embedUrl}
                            className="w-full h-full"
                            allowFullScreen
                            title="Player"
                        />
                    </div>
                    <div className="bg-surface p-4 rounded-xl border border-white/5 text-sm text-center">
                        <p className="mb-2 text-muted">If the player doesn't work, try this external link:</p>
                        <a href={gogoUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                            Watch Episode {currentEp} on GogoAnime
                        </a>
                    </div>
                </div>
            )}
        </div>

        {/* Sidebar / Episodes */}
        <div className="space-y-6">
            <div className="bg-surface p-6 rounded-xl border border-white/5">
                <h3 className="text-lg font-bold mb-4">Episodes</h3>
                <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-4 gap-2 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                    {episodes.length > 0 ? (
                        episodes.map((ep) => (
                            <button
                                key={ep.mal_id}
                                onClick={() => {
                                    setCurrentEp(ep.mal_id);
                                    setViewMode('watch');
                                }}
                                className={`aspect-square rounded flex items-center justify-center text-sm font-medium transition-all ${
                                    currentEp === ep.mal_id
                                        ? 'bg-primary text-white scale-105 shadow-lg shadow-primary/20'
                                        : 'bg-background hover:bg-white/10 text-gray-400'
                                }`}
                            >
                                {ep.mal_id}
                            </button>
                        ))
                    ) : (
                        // Fallback generator if no episodes data
                        Array.from({ length: anime.episodes || 12 }).map((_, i) => (
                            <button
                                key={i + 1}
                                onClick={() => {
                                    setCurrentEp(i + 1);
                                    setViewMode('watch');
                                }}
                                className={`aspect-square rounded flex items-center justify-center text-sm font-medium transition-all ${
                                    currentEp === i + 1
                                        ? 'bg-primary text-white scale-105 shadow-lg shadow-primary/20'
                                        : 'bg-background hover:bg-white/10 text-gray-400'
                                }`}
                            >
                                {i + 1}
                            </button>
                        ))
                    )}
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default AnimeDetails;
