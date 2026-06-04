import {MovieCard} from "./MovieCard";

export function MovieList({ movies, searchTitle, searchRating }) {
  const filtered = movies.filter((movie) => {
    return (
      movie.title.toLowerCase().includes(searchTitle.toLowerCase()) &&
      (searchRating === 0 || movie.rating >= searchRating)
    );
  });

  return (
    <div
      className="
        grid 
        grid-cols-1 
        sm:grid-cols-2 
        lg:grid-cols-3 
        gap-4
      "
    >
      {filtered.map((movie, index) => (
        <MovieCard key={index} movie={movie} />
      ))}
    </div>
  );
}