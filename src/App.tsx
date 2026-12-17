import MovieCard from './components/MovieCard';
import type { MovieSession } from './types/movie';
import ProgramHeader from './components/ProgramHeader';
import SessionToolBar from './components/SessionToolBar';
import { useState } from 'react';
import TicketCounter from './components/TicketCounter';


const SESSIONS: MovieSession[] = [
  {
    id: 'm1', title:'Амели', 
    director: 'Ж-П. Жёне', time: '18:30', 
    hall:'Большой зал', seatsLeft: 14
  },
  {
    id: 'm2', title:'Зеркало', 
    director: 'А. Тарковский', time: '20:15',  
    hall:'Малый зал', seatsLeft: 0
  },
  {
    id: 'm3', title:'Персона', 
    director: 'И. Бергман', time: '21:45', 
    hall:'Большой зал', seatsLeft: 7
  },
]

function App(){
  const festivalTitle = 'Зимний смотр независимого кино';
  const hallNumber = 2;
  const isPremiere = true;

  // состояния, управляемые событиями пользователя
  const [searchQuery, setSearchQuery] = useState('');
  const [hoveredMovie, setHoveredMovie] = useState<MovieSession | null>(null);

  // выбранный фильм для бронирования
  const [selectedSessionId, SetSelectedSessionId] = useState<string>('m1');

  // состояние списка сеансов
  const [sessions, setSessions] = useState<MovieSession[]>(SESSIONS);


  // находим выбранный объект сеанса
  const activeSession = sessions.find((item) => item.id === selectedSessionId);

  const handleSelectMovie = (title: string) => {
    alert(`Выбран фильм:  ${title}`);
  }

  // обработчик ввода в строку поиска
  const handleSearchQuery = (value: string) => {
    setSearchQuery(value);
  }

  // обработчик сброса поиска по кнопке 
  const handleResetSearch = () => {
    setSearchQuery('');
  }

  //  наведение на плашку статуса
  const handleQuickHover = () => {
    if (!hoveredMovie) {
      console.log('наведите курсор на карточку  фильма')
    }
  }

  // фильтрация списка сеансов по тексту
  const visibleSessions = SESSIONS.filter((s)=>{
    if (!searchQuery.trim().toLowerCase()){
      return true;
    }
    return (
      s.title.toLowerCase().includes(searchQuery.trim().toLowerCase()) ||
      s.director.toLowerCase().includes(searchQuery.trim().toLowerCase())
    );
  });

  return (
    <>
    <ProgramHeader 
      festivalName={festivalTitle}
      totalSessions={visibleSessions.length}
    />
    <main>
      <h2>Расписание показов:</h2>
      <SessionToolBar 
          searchQuery={searchQuery}
          hoveredTitle={hoveredMovie ? hoveredMovie.title : null}
          onSearchChange={handleSearchQuery}
          onResetSearch={handleResetSearch}
          onQuickHover={handleQuickHover}
      />
      <section>
        {visibleSessions.map((item)=>(
          <MovieCard 
            key={item.id}
            movie={item}
            onSelectMovie={handleSelectMovie}
            onHoverMovie={setHoveredMovie}
          />
        ))}
      </section>
    </main>
    </>
  );
}

export default App;