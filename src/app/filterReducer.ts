import { FilterState, FilterAction } from './types';

export function filterReducer(state: FilterState, action: FilterAction): FilterState {
  switch (action.type) {
    case 'SET_COUNTRY':
      return { ...state, country: action.payload };
    case 'SET_CITY':
      return { ...state, city: action.payload };
    case 'SET_SORT':
      return { ...state, sortBy: action.payload };
    case 'RESET_FILTERS':
      return { country: '', city: '', sortBy: 'none' };
    default:
      return state;
  }
}
