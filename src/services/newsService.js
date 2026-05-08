import axios from 'axios';

const NEWS_API_KEY = import.meta.env.VITE_NEWS_API_KEY;
const BASE_URL = 'https://gnews.io/api/v4/search';
const PROXY = 'https://api.allorigins.win/raw?url=';

export const fetchNewsByCategory = async (category) => {
  try {
    const url = `${BASE_URL}?q=${encodeURIComponent(category)}&lang=en&max=10&apikey=${NEWS_API_KEY}`;
    
    // Attempt direct fetch first
    let response;
    try {
      response = await axios.get(url, { timeout: 5000 });
    } catch (e) {
      // Fallback to proxy if direct fetch fails (CORS/Network)
      response = await axios.get(`${PROXY}${encodeURIComponent(url)}`);
    }

    if (response.data && response.data.articles) {
      return response.data.articles.map(article => ({
        ...article,
        urlToImage: article.image,
        author: article.source.name
      }));
    }
    
    throw new Error('No articles found');

  } catch (error) {
    console.error('GNews Intelligence Failure:', error);
    return getMockNews(category);
  }
};

const getMockNews = (category) => {
  return [
    {
      title: `${category} Mission: Intelligence Link Lost`,
      author: 'Mission Control',
      source: { name: 'SpacePulse' },
      publishedAt: new Date().toISOString(),
      urlToImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800',
      description: 'The live news signal is currently interrupted. We are attempting to reconnect to GNews intelligence nodes.',
      url: '#'
    }
  ];
};
