import { useEffect, useReducer } from 'react';
import Swal from 'sweetalert2';
import { clubsReducer } from './reducer';
import { loadClubs, saveClubs } from './storage';
import { ClubForm } from '../components/ClubForm';
import { ClubList } from '../components/ClubList';

export default function App() {

  // useReducer — это React-хук для управления сложным состоянием 
  // через reducer, альтернатива useState.
  // dispatch — это функция, которая отправляет действие (action) 
  // в reducer, чтобы изменить состояние.
  // useReducer срабатывает один раз до первого рендеринга!
  const [clubs, dispatch] = useReducer( 
    clubsReducer,
    [],
    () => loadClubs() 
);
 // В данном случае useEffect вызывается при каждом изменении хранилища
  useEffect(() => {
    saveClubs(clubs);
  }, [clubs]);


  return (
    <div className="app">
      <h1>⚽ Футбольные клубы</h1>
      <ClubForm onAdd={club => {
        dispatch({ type: 'ADD_CLUB', payload: club });
        Swal.fire('Добавлено', 'Клуб добавлен', 'success');
      }} />
      <ClubList
        clubs={clubs}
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