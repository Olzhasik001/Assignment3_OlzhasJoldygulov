const ExternalApiError = require('../utils/ExternalApiError');

const SEARCH_URL = 'https://www.themealdb.com/api/json/v1/1/search.php';

async function requestMeals(name) {
  try {
    const url = `${SEARCH_URL}?${new URLSearchParams({ s: name })}`;
    const response = await fetch(url, { signal: AbortSignal.timeout(5000) });
    if (!response.ok) throw new Error(`TheMealDB answered ${response.status}`);
    const { meals } = await response.json();
    return meals ?? [];
  } catch (err) {
    if (err.name === 'TimeoutError') {
      throw new ExternalApiError(504, 'Recipe service did not answer in time', err);
    }
    throw new ExternalApiError(502, 'Recipe service is unavailable', err);
  }
}

// prefers the exact name, otherwise takes the first search result; null if nothing matches
async function findSimilarMeal(name) {
  const meals = await requestMeals(name);
  const wanted = name.trim().toLowerCase();
  const meal = meals.find((m) => m.strMeal.toLowerCase() === wanted) ?? meals[0];
  if (!meal) return null;
  return { category: meal.strCategory, area: meal.strArea, imageUrl: meal.strMealThumb };
}

module.exports = { findSimilarMeal };
