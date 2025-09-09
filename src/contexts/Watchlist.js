// src/contexts/Watchlist.js
const KEY = "movielite_watchlist_v1";

export function getWatchlist() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveWatchlist(list) {
  localStorage.setItem(KEY, JSON.stringify(list || []));
}

export function isInWatchlist(item) {
  const list = getWatchlist();
  return list.some((m) => m.id === item.id && m.type === item.type);
}

export function toggleWatchlist(item) {
  const list = getWatchlist();
  const exists = list.findIndex((m) => m.id === item.id && m.type === item.type) !== -1;
  if (exists) {
    const newList = list.filter((m) => !(m.id === item.id && m.type === item.type));
    saveWatchlist(newList);
    return newList;
  } else {
    const newList = [{ ...item }, ...list];
    saveWatchlist(newList);
    return newList;
  }
}

export function clearWatchlist() {
  localStorage.removeItem(KEY);
}
