import { useMemo, useEffect } from 'react';
import { FilterState, FilterAction, Club } from '../app/types';

interface FilterPanelProps {
  filters: FilterState;
  dispatch: React.Dispatch<FilterAction>;
  clubs: Club[];
}

export function FilterPanel({ filters, dispatch, clubs }: FilterPanelProps) {
  // Получаем список всех уникальных стран из клубов
  const countries = useMemo(() => {
    const unique = Array.from(new Set(clubs.map(c => c.country))).sort();
    return unique;
  }, [clubs]);

  // Получаем список городов (только из выбранной страны, если выбрана)
  const cities = useMemo(() => {
    const filteredClubs = filters.country 
      ? clubs.filter(c => c.country === filters.country)
      : clubs;
    const unique = Array.from(new Set(filteredClubs.map(c => c.city))).sort();
    return unique;
  }, [clubs, filters.country]);

  // Сбрасываем фильтр страны, если выбранная страна больше не существует
  useEffect(() => {
    if (filters.country && countries.length > 0 && !countries.includes(filters.country)) {
      dispatch({ type: 'SET_COUNTRY', payload: '' });
    }
  }, [filters.country, countries, dispatch]);

  useEffect(() => {
    if (filters.city && cities.length > 0 && !cities.includes(filters.city)) {
      dispatch({ type: 'SET_CITY', payload: '' });
    }
  }, [filters.city, cities, dispatch]);

  return (
    <div className="card">
      <h3>🔍 Фильтры и сортировка</h3>
      <div style={{ 
        display: 'flex', 
        flexDirection: 'row', 
        gap: '12px', 
        flexWrap: 'wrap',
        alignItems: 'flex-end'
      }}>
        <div style={{ flex: '1', minWidth: '150px' }}>
          <label style={{ display: 'block', marginBottom: '4px', fontWeight: '500' }}>
            Страна:
          </label>
          <select
            value={filters.country}
            onChange={e => {
              dispatch({ type: 'SET_COUNTRY', payload: e.target.value });
              // При смене страны сбрасываем фильтр города
              if (e.target.value !== filters.country) {
                dispatch({ type: 'SET_CITY', payload: '' });
              }
            }}
            style={{ width: '100%', padding: '8px' }}
          >
            <option value="">Все страны</option>
            {countries.map(country => (
              <option key={country} value={country}>{country}</option>
            ))}
          </select>
        </div>
        <div style={{ flex: '1', minWidth: '150px' }}>
          <label style={{ display: 'block', marginBottom: '4px', fontWeight: '500' }}>
            Город:
          </label>
          <select
            value={filters.city}
            onChange={e => dispatch({ type: 'SET_CITY', payload: e.target.value })}
            style={{ width: '100%', padding: '8px' }}
            disabled={cities.length === 0}
          >
            <option value="">Все города</option>
            {cities.map(city => (
              <option key={city} value={city}>{city}</option>
            ))}
          </select>
        </div>
        <div style={{ flex: '1', minWidth: '180px' }}>
          <label style={{ display: 'block', marginBottom: '4px', fontWeight: '500' }}>
            Сортировка:
          </label>
          <select
            value={filters.sortBy}
            onChange={e => dispatch({ 
              type: 'SET_SORT', 
              payload: e.target.value as 'none' | 'asc' | 'desc' 
            })}
            style={{ width: '100%', padding: '8px' }}
          >
            <option value="none">Без сортировки</option>
            <option value="asc">По возрастанию</option>
            <option value="desc">По убыванию</option>
          </select>
        </div>
        <div style={{ flex: '0 0 auto' }}>
          <button 
            onClick={() => dispatch({ type: 'RESET_FILTERS' })}
            style={{ 
              background: '#ef4444', 
              padding: '8px 16px',
              height: '36px',
              whiteSpace: 'nowrap'
            }}
          >
            Сбросить
          </button>
        </div>
      </div>
    </div>
  );
}
