import { Link } from "react-router-dom";
import WatchButton from "./WatchButton.jsx";

export default function MovieCard({ movie }) {
  return (
    <article className="w-40 flex-shrink-0 md:w-48">
      <Link to={`/movie/${movie.id}`} className={`mb-2 flex h-60 items-end rounded-md bg-gradient-to-b p-3 md:h-72 ${movie.art}`}>
        <span className="font-serif text-2xl font-bold leading-tight">{movie.title}</span>
      </Link>
      <p className="mb-2 flex justify-between text-sm text-gray-400">
        <span>{movie.genre}, {movie.year}</span>
        <span className="text-white">★ {movie.rating}</span>
      </p>
      <WatchButton movie={movie} />
    </article>
  );
}
