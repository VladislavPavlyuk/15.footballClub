import { Club, FilterState } from './types';
import { v4 as uuid } from 'uuid';

const KEY = 'football-clubs';
const FILTER_KEY = 'football-clubs-filters';

// Начальные данные: 10 футбольних клуб  
const getInitialClubs = (): Club[] => [
  { id: uuid(), name: 'Динамо', city: 'Київ', country: 'Україна', founded: 1927 },
  { id: uuid(), name: 'Шахтар', city: 'Донецьк', country: 'Україна', founded: 1936 },
  { id: uuid(), name: 'Дніпро-1', city: 'Дніпро', country: 'Україна', founded: 2017 },
  { id: uuid(), name: 'Зоря', city: 'Луганськ', country: 'Україна', founded: 1923 },
  { id: uuid(), name: 'Ворскла', city: 'Полтава', country: 'Україна', founded: 1955 },
  { id: uuid(), name: 'Карпати', city: 'Львів', country: 'Україна', founded: 1963 },
  { id: uuid(), name: 'Металіст 1925', city: 'Харків', country: 'Україна', founded: 2016 },
  { id: uuid(), name: 'Чорноморець', city: 'Одеса', country: 'Україна', founded: 1936 },
  { id: uuid(), name: 'Волинь', city: 'Луцьк', country: 'Україна', founded: 1960 },
  { id: uuid(), name: 'Колос', city: 'Ковалівка', country: 'Україна', founded: 2012 }
];

export const saveClubs = (clubs: Club[]) =>
  localStorage.setItem(KEY, JSON.stringify(clubs));

export const loadClubs = (): Club[] => {
  const data = localStorage.getItem(KEY);
  if (data) {
    try {
      const parsed = JSON.parse(data);
      // Если список пуст, загружаем начальные данные
      if (Array.isArray(parsed) && parsed.length === 0) {
        const initialClubs = getInitialClubs();
        saveClubs(initialClubs);
        return initialClubs;
      }
      return parsed;
    } catch (e) {
      // При ошибке загружаем начальные данные
      const initialClubs = getInitialClubs();
      saveClubs(initialClubs);
      return initialClubs;
    }
  }
  // Если LocalStorage пуст, загружаем начальные данные
  const initialClubs = getInitialClubs();
  saveClubs(initialClubs);
  return initialClubs;
}

export const saveFilters = (filters: FilterState) =>
  localStorage.setItem(FILTER_KEY, JSON.stringify(filters));

export const loadFilters = (clubs: Club[] = []): FilterState => {
  const data = localStorage.getItem(FILTER_KEY);
  if (!data) {
    return { country: '', city: '', sortBy: 'none' };
  }
  
  const savedFilters = JSON.parse(data);
  
  // Проверяем, что сохраненные фильтры соответствуют существующим клубам
  const countries = Array.from(new Set(clubs.map(c => c.country)));
  const cities = Array.from(new Set(clubs.map(c => c.city)));
  
  // Если выбранная страна больше не существует, сбрасываем фильтр
  if (savedFilters.country && !countries.includes(savedFilters.country)) {
    savedFilters.country = '';
  }
  
  // Если выбранный город больше не существует, сбрасываем фильтр
  if (savedFilters.city && !cities.includes(savedFilters.city)) {
    savedFilters.city = '';
  }
  
  // Проверяем, что выбранный город принадлежит выбранной стране
  if (savedFilters.country && savedFilters.city) {
    const citiesInCountry = Array.from(new Set(
      clubs.filter(c => c.country === savedFilters.country).map(c => c.city)
    ));
    if (!citiesInCountry.includes(savedFilters.city)) {
      savedFilters.city = '';
    }
  }
  
  return {
    country: savedFilters.country || '',
    city: savedFilters.city || '',
    sortBy: savedFilters.sortBy || 'none'
  };
}