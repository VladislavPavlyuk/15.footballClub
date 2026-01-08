import { Club } from './types';
const KEY = 'football-clubs';

export const saveClubs = (clubs: Club[]) =>
  localStorage.setItem(KEY, JSON.stringify(clubs));

export const loadClubs = (): Club[] => {
  const data = localStorage.getItem(KEY);
  return data ? JSON.parse(data) : [];
}