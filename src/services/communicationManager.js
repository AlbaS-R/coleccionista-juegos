import axios from 'axios';

const API_KEY = import.meta.env.VITE_RAWG_API_KEY;

const rawgApi = axios.create({
  baseURL: 'https://api.rawg.io/api/', 
  params: { 
    key: API_KEY
  }
});

export async function searchGames(query) {
  const response = await rawgApi.get('games', {
    params: {
      search: query 
    }
  });

  return response.data.results; 
}

export async function getGameById(id) {
  const response = await rawgApi.get(`games/${id}`);
  return response.data;
}