import { Club, Action } from './types';

// Функция, которая изменяет список клубов в зависимости от действия
export function clubsReducer(state: Club[], action: Action): Club[] {
  switch (action.type) {
    case 'ADD_CLUB':
      return [...state, action.payload];
    case 'UPDATE_CLUB':
      return state.map(c => c.id === action.payload.id ? action.payload : c);
    case 'DELETE_CLUB':
      return state.filter(c => c.id !== action.payload);
    case 'LOAD_CLUBS':
      return action.payload;
    default:
      return state;
  }
}