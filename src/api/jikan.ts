import axios from 'axios';
import type { Anime, JikanResponse } from '../types/jikan';

const BASE_URL = 'https://api.jikan.moe/v4';

// Jikan allows ~3 requests/second. We should be careful.
const api = axios.create({
  baseURL: BASE_URL,
});

export const getTopAnime = async (page = 1) => {
  const response = await api.get<JikanResponse<Anime[]>>('/top/anime', {
    params: { page, filter: 'bypopularity' },
  });
  return response.data;
};

export const getTrendingAnime = async (page = 1) => {
  const response = await api.get<JikanResponse<Anime[]>>('/top/anime', {
    params: { page, filter: 'airing' },
  });
  return response.data;
};

export const searchAnime = async (query: string, page = 1) => {
  const response = await api.get<JikanResponse<Anime[]>>('/anime', {
    params: { q: query, page },
  });
  return response.data;
};

export const getAnimeDetails = async (id: string | number) => {
  const response = await api.get<{ data: Anime }>(`/anime/${id}`);
  return response.data;
};

export const getAnimeEpisodes = async (id: string | number, page = 1) => {
  const response = await api.get<{ data: any[], pagination: any }>(`/anime/${id}/episodes`, {
      params: { page }
  });
  return response.data;
}
