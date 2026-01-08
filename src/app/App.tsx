import { useEffect, useReducer } from 'react';
import Swal from 'sweetalert2';
import { clubsReducer } from './reducer';
import { filterReducer } from './filterReducer';
import { loadClubs, saveClubs, loadFilters, saveFilters } from './storage';
import { ClubForm } from '../components/ClubForm';
import { ClubList } from '../components/ClubList';
import { FilterPanel } from '../components/FilterPanel';

export default function App() {
  // Загружаем клубы из LocalStorage при запуске приложения
  const [clubs, dispatch] = useReducer( 
    clubsReducer,
    [],
    () => loadClubs() 
  );

  // Загружаем фильтры из LocalStorage
  const [filters, filterDispatch] = useReducer(
    filterReducer,
    { country: '', city: '', sortBy: 'none' },
    () => {
      const loadedClubs = loadClubs();
      return loadFilters(loadedClubs);
    }
  );

  // Сохраняем клубы в LocalStorage при каждом изменении
  useEffect(() => {
    saveClubs(clubs);
  }, [clubs]);

  // Сохраняем фильтры в LocalStorage при каждом изменении
  useEffect(() => {
    saveFilters(filters);
  }, [filters]);

  return (
    <div className="app">
      <h1>⚽ Футбольные клубы</h1>
      <ClubForm onAdd={club => {
        dispatch({ type: 'ADD_CLUB', payload: club });
        Swal.fire('Добавлено', 'Клуб добавлен', 'success');
      }} />
      <FilterPanel filters={filters} dispatch={filterDispatch} clubs={clubs} />
      <ClubList
        clubs={clubs}
        filters={filters}
        onUpdate={club => {
          dispatch({ type: 'UPDATE_CLUB', payload: club });
          Swal.fire('Обновлено', 'Клуб обновлён', 'success');
        }}
        onDelete={id => {
          Swal.fire({
            title: 'Удалить клуб?',
            showCancelButton: true,
            confirmButtonText: 'Да',
            cancelButtonText: 'Отмена'
          }).then(r => {
            if (r.isConfirmed) {
              dispatch({ type: 'DELETE_CLUB', payload: id });
              Swal.fire('Удалено', 'Клуб удалён', 'success');
            }
          });
        }}
      />
    </div>
  );
}