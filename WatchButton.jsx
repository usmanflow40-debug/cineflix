import { Link } from "react-router-dom";

const style = "block rounded bg-red-800 px-6 py-2 text-center text-sm font-semibold text-white hover:bg-red-700";

export default function WatchButton({ movie }) {
  if (movie.affiliateUrl) {
    return (
      <a href={movie.affiliateUrl} target="_blank" rel="sponsored noopener noreferrer" className={style}>
        Watch Now
      </a>
    );
  }
  return <Link to={`/movie/${movie.id}`} state={{ watch: true }} className={style}>Watch Now</Link>;
}
