const API_KEY = "JphtodocIWqBP4AAlnE4AjvWwrWLZBli0mVdYeSyGBCSiVQG1523XEF2IR5B4Uda"
const BASE_URL = 'https://developer.nytimes.com/';

export async function getTopStories(section = 'home') {
  const res = await fetch(
    `${BASE_URL}/topstories/v2/${section}.json?api-key=${API_KEY}`
  );

  if (!res.ok) throw new Error('Failed to fetch top stories');

  const data = await res.json();
  return data.results || [];
}

export async function searchArticles(query) {
  const res = await fetch(
    `${BASE_URL}/search/v2/articlesearch.json?q=${encodeURIComponent(query)}&api-key=${API_KEY}`
  );

  if (!res.ok) throw new Error('Search failed');

  const data = await res.json();
  return data.response?.docs || [];
}