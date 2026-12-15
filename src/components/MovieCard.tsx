import type { MovieSession } from "../types/movie";
import styles from './MovieCard.module.css';

// пропсы (свойста) !обязательно типизируем
interface MovieCardProps{
    movie: MovieSession;
    onSelectMovie: (title: string)=>void;
}

const MAX_HALL_SEATS = 30;

// компонент карточки
function MovieCard({movie, onSelectMovie}: MovieCardProps){

    const ratio = Math.max(0, Math.min(1, movie.seatsLeft / MAX_HALL_SEATS));
    const fillPercent = Math.round(ratio * 100);

    // инлайновый стиль (вычисляется динамически)
    const fillBarStyle = {
        width: `${fillPercent}`,
        height: '100%',
        backgroundColor: movie.seatsLeft === 0 ? '#dc2626' : movie.seatsLeft <= 8 ? '#d97706' : '#15803d' 
    };

    return (
        <article className={styles.card}>
            <h3 className={styles.title}>{movie.title}</h3>
            <p className={styles.meta}>Режиссер: {movie.director}</p>
            <p className={styles.meta}>Сеанс: {movie.time}</p>
            <p className={styles.meta}>{movie.hall}</p>
            <p className={styles.meta}>Свободных мест: 
                {movie.seatsLeft > 0 ? movie.seatsLeft : 'Мест нет'}
            </p>
            <div className={styles.barTrack}>
                <div style={fillBarStyle} />
            </div>
            <button
                onClick={()=>onSelectMovie(movie.title)}
                disabled={movie.seatsLeft === 0}
            >Выбрать Сеанс</button>
        </article>
    );
}

export default MovieCard;