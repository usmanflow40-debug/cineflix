import { Link } from "react-router-dom";
import { movies, genres } from "../data/movies.js";
import MovieCard from "../components/MovieCard.jsx";
import WatchButton from "../components/WatchButton.jsx";

function Row({ title, list }) {
  return (
    <section className="px-4 py-6 md:px-12">
      <h2 className="mb-4 text-xl font-bold md:text-2xl">{title}</h2>
      <div className="flex gap-4 overflow-x-auto pb-3">
        {list.map((m) => <MovieCard key={m.id} movie={m} />)}
      </div>
    </section>
  );
}

export default function Home() {
  const featured = movies[0];
  return (
    <>
      <div className="bg-gradient-to-l from-red-800 via-red-950 to-black px-4 py-20 md:px-12 md:py-32">
        <h1 className="font-serif text-5xl font-bold md:text-7xl">{featured.title}</h1>
        <p className="my-4 max-w-md text-gray-300">{featured.description}</p>
        <div className="w-40"><WatchButton movie={featured} /></div>
      </div>
      <nav aria-label="Movie categories" className="flex gap-2 overflow-x-auto px-4 pt-6 md:px-12">
        {genres.map((g) => (
          <Link key={g} to={g === "All" ? "/browse" : `/browse?genre=${g}`} className="flex-shrink-0 rounded-full border border-zinc-700 px-4 py-1 hover:border-red-700">
            {g}
          </Link>
        ))}
      </nav>
      <Row title="Trending Movies" list={movies.filter((m) => m.trending)} />
      <Row title="Popular Movies" list={movies.filter((m) => !m.trending)} />
    </>
  );
}
