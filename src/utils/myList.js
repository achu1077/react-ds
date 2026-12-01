const MY_LIST_STORAGE_KEY = 'netflix_my_list';
export const MY_LIST_EVENT = 'netflix-my-list-updated';

export function getMovieKey(movie) {
  if (!movie) return '';
  return String(movie._id || movie.id || movie.name || movie.title || '');
}

export function getMyList() {
  try {
    const raw = localStorage.getItem(MY_LIST_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function isInMyList(movie) {
  const targetKey = getMovieKey(movie);
  if (!targetKey) return false;
  return getMyList().some((item) => getMovieKey(item) === targetKey);
}

export function toggleMyList(movie) {
  const targetKey = getMovieKey(movie);
  if (!targetKey) return getMyList();

  const current = getMyList();
  const exists = current.some((item) => getMovieKey(item) === targetKey);
  const updated = exists
    ? current.filter((item) => getMovieKey(item) !== targetKey)
    : [movie, ...current];

  try {
    localStorage.setItem(MY_LIST_STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event(MY_LIST_EVENT));
  } catch {
    // Ignore storage quota errors
  }

  return updated;
}

export function clearMyList() {
  try {
    localStorage.removeItem(MY_LIST_STORAGE_KEY);
    window.dispatchEvent(new Event(MY_LIST_EVENT));
  } catch {
    // Ignore storage errors
  }
  return [];
}
