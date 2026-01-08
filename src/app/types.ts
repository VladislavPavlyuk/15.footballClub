export interface Club {
  id: string,
  name: string,
  city: string,
  country: string,
  founded: number
}

export interface FilterState {
  country: string;
  city: string;
  sortBy: 'none' | 'asc' | 'desc';
}

// Тип действия для изменения списка клубов
// type - тип действия (добавить, обновить, удалить)
// payload - данные для выполнения действия
export type Action =
  | { type: 'ADD_CLUB'; payload: Club }
  | { type: 'UPDATE_CLUB'; payload: Club }
  | { type: 'DELETE_CLUB'; payload: string }
  | { type: 'LOAD_CLUBS'; payload: Club[] }

export type FilterAction =
  | { type: 'SET_COUNTRY'; payload: string }
  | { type: 'SET_CITY'; payload: string }
  | { type: 'SET_SORT'; payload: 'none' | 'asc' | 'desc' }
  | { type: 'RESET_FILTERS' }