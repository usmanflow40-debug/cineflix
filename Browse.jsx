import { useSearchParams } from "react-router-dom";
import { movies, genres } from "../data/movies.js";
import MovieCard from "../components/MovieCard.jsx";

export default function Browse({ title = "All Movies", only = () => true }) {
  const [params, setParams] = useSearchParams();
  const query = (params.get("q") || "").toLowerCase();
  const genre = params.get("genre") || "All";
  const found = movies.filter(
    (m) => only(m) && m.title.toLowerCase().includes(query) && (genre === "All" || m.genre === genre)
  );

  function pick(g) {
    const next = new URLSearchParams(params);
    if (g === "All") next.delete("genre");
    else next.set("genre", g);
    setParams(next);
  }

  return (
    <section className="px-4 py-6 md:px-12">
      <h1 className="mb-4 text-3xl font-bold">{title}</h1>
      <div className="mb-6 flex flex-wrap gap-2">
        {genres.map((g) => (
          <button key={g} onClick={() => pick(g)} aria-pressed={g === genre} className={`rounded-full border px-4 py-1 ${g === genre ? "border-red-700 bg-red-800" : "border-zinc-700"}`}>
            {g}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-4">
        {found.map((m) => <MovieCard key={m.id} movie={m} />)}
      </div>
      {found.length === 0 && <p className="text-gray-400">No movies match. Try another title or choose All.</p>}
    </section>
  );
}
