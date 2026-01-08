import { Club, FilterState } from '../app/types';
import { ClubItem } from './ClubItem';

interface ClubListProps {
  clubs: Club[];
  filters: FilterState;
  onUpdate: (c: Club) => void;
  onDelete: (id: string) => void;
}

export function ClubList({ clubs, filters, onUpdate, onDelete }: ClubListProps) {
  if (clubs.length === 0) {
    return (
      <div className="grid">
        <div className="card" style={{ gridColumn: '1 / -1', textAlign: 'center', color: '#666' }}>
          Список клубов пуст
        </div>
      </div>
    );
  }

  // Фильтруем клубы по стране и городу
  let filtered = clubs.filter(club => {
    const matchesCountry = !filters.country || club.country === filters.country;
    const matchesCity = !filters.city || club.city === filters.city;
    return matchesCountry && matchesCity;
  });

  // Сортируем по году основания, если выбрана сортировка
  if (filters.sortBy !== 'none') {
    filtered = [...filtered].sort((a, b) => {
      if (filters.sortBy === 'asc') {
        return a.founded - b.founded;
      } else {
        return b.founded - a.founded;
      }
    });
  }

  return (
    <div className="grid">
      {filtered.length === 0 ? (
        <div className="card" style={{ gridColumn: '1 / -1', textAlign: 'center', color: '#666' }}>
          Клубы не найдены по выбранным фильтрам
        </div>
      ) : (
        filtered.map(c =>
          <ClubItem key={c.id} club={c} onUpdate={onUpdate} onDelete={onDelete} />
        )
      )}
    </div>
  );
}