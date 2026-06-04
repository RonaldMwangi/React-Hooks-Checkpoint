export function MovieCard({ movie }) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:scale-105 transition duration-300">
      {/* Poster */}
      <img
        src={movie.posterURL}
        alt={movie.title}
        className="w-full h-48 object-cover"
      />

      {/* Content */}
      <div className="p-3 space-y-2">
        <h3 className="font-bold text-lg">{movie.title}</h3>

        <p className="text-sm text-gray-600">{movie.description}</p>

        {/* Rating badge */}
        <span className="inline-block bg-black text-white px-2 py-1 text-sm rounded">
          ⭐ {movie.rating}
        </span>
      </div>
    </div>
  );
}