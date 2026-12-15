import MovieCard from './components/MovieCard';
import type { MovieSession } from './types/movie';
import ProgramHeader from './components/ProgramHeader';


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

  const handleSelectMovie = (title: string) => {
    alert(`Выбран фильм:  ${title}`);
  }

  return (
    <>
    <ProgramHeader 
      festivalName={festivalTitle}
      totalSessions={SESSIONS.length}
    />
    <main>
      <h2>Расписание показов:</h2>
      <section>
        {SESSIONS.map((item)=>(
          <MovieCard 
            key={item.id}
            movie={item}
            onSelectMovie={handleSelectMovie}
          />
        ))}
      </section>
    </main>
    </>
  );
}

export default App;