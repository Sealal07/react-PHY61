import type { MovieSession } from "../types/movie";
import styles from './MovieCard.module.css';
import { useState } from "react"; 

// пропсы (свойста) !обязательно типизируем
interface MovieCardProps{
    movie: MovieSession;
    onSelectMovie: (title: string)=>void;
    onHoverMovie?: (movie: MovieSession | null)=>void;
}

const MAX_HALL_SEATS = 30;

// компонент карточки
function MovieCard({movie, onSelectMovie, onHoverMovie}: MovieCardProps){
    // локальная отметка наведения на карточку
    const [isHovered, setIsHovered] = useState(false);

    // обработчик наведения на карточку
    const handleMouseOver = (event: React.MouseEvent<HTMLElement>) => {
        // предотвращаем лишнее срабатывание
        if (event.currentTarget.contains(event.relatedTarget as Node)){
            return;
        }
        setIsHovered(true);
        onHoverMovie?.(movie);
    }

    //  возвращаем состояние при уходе курсора
    const handleMouseLeave = () => {
        setIsHovered(false);
        onHoverMovie?.(null);
    }

    const ratio = Math.max(0, Math.min(1, movie.seatsLeft / MAX_HALL_SEATS));
    const fillPercent = Math.round(ratio * 100);

    // инлайновый стиль (вычисляется динамически)
    const fillBarStyle = {
        width: `${fillPercent}`,
        height: '100%',
        backgroundColor: movie.seatsLeft === 0 ? '#dc2626' : movie.seatsLeft <= 8 ? '#d97706' : '#15803d' 
    };

    return (
        <article className={`${styles.card} ${isHovered ? styles.cardHovered : ''}`} onMouseOver={handleMouseOver} onMouseLeave={handleMouseLeave} >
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