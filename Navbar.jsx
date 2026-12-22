import { Link, NavLink, useNavigate, useSearchParams, useLocation } from "react-router-dom";

const links = [["/", "Home"], ["/browse", "All Movies"], ["/trending", "Trending"], ["/popular", "Popular"]];

export default function Navbar() {
  const [params] = useSearchParams();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const query = params.get("q") || "";

  function search(value) {
    navigate(value ? `/browse?q=${encodeURIComponent(value)}` : "/browse", { replace: pathname === "/browse" });
  }

  return (
    <header className="sticky top-0 z-10 flex flex-wrap items-center gap-4 border-b border-red-950 bg-black px-4 py-3 md:px-12">
      <Link to="/" className="text-3xl font-black tracking-tighter">
        <span className="rounded-sm bg-red-800 px-2">C</span>ineFlix
      </Link>
      <nav className="flex gap-4 text-sm">
        {links.map(([to, label]) => (
          <NavLink key={to} to={to} end className={({ isActive }) => (isActive ? "font-bold text-red-500" : "text-gray-300")}>
            {label}
          </NavLink>
        ))}
      </nav>
      <input
        type="search"
        value={query}
        onChange={(e) => search(e.target.value)}
        placeholder="Search movies"
        aria-label="Search movies"
        className="w-full rounded border border-zinc-700 bg-zinc-900 px-4 py-2 focus:border-red-600 focus:outline-none sm:ml-auto sm:w-64"
      />
    </header>
  );
}
