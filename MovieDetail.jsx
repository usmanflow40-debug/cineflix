import { Link, useParams, useLocation } from "react-router-dom";
import { movies } from "../data/movies.js";
import WatchButton from "../components/WatchButton.jsx";

export default function MovieDetail() {
  const { id } = useParams();
  const { state } = useLocation();
  const movie = movies.find((m) => m.id === Number(id));
  if (!movie) return <p className="p-12">Movie not found. <Link to="/" className="underline">Go home</Link></p>;

  return (
    <article className={`bg-gradient-to-b px-4 py-16 md:px-12 ${movie.art}`}>
      <h1 className="font-serif text-5xl font-bold md:text-7xl">{movie.title}</h1>
      <p className="mt-3 text-gray-300">{movie.genre}, {movie.year}. Rated {movie.rating} out of 10.</p>
      <p className="my-6 max-w-xl text-lg">{movie.description}</p>
      <div className="w-40"><WatchButton movie={movie} /></div>
      {state?.watch && !movie.affiliateUrl && (
        <p role="status" className="mt-4">No watch link has been added for this movie yet.</p>
      )}
    </article>
  );
}
