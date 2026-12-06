import type { Movie } from '../../types/movie';
import {
  POSTER_BASE_URL,
  getImageUrl,
  handleImageError,
} from '../../constants/images';
import css from './MovieGrid.module.css';

interface MovieGridProps {
  movies: Movie[];
  onSelect: (movie: Movie) => void;
}

export default function MovieGrid({ movies, onSelect }: MovieGridProps) {
  return (
    <ul className={css.grid}>
      {movies.map(movie => (
        <li key={movie.id}>
          <div className={css.card} onClick={() => onSelect(movie)}>
            <img
              className={css.image}
              src={getImageUrl(POSTER_BASE_URL, movie.poster_path)}
              alt={movie.title}
              loading="lazy"
              onError={handleImageError}
            />
            <h2 className={css.title}>{movie.title}</h2>
          </div>
        </li>
      ))}
    </ul>
  );
}
