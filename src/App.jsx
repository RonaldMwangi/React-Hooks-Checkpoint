import { useState } from "react";
import { Filter } from "./components/Filter";
import { MovieCard } from "./components/MovieCard"
import { AddMovie } from "./components/AddMovie";
import { MovieList } from "./components/MovieList";


export default function App() {
  // 🎬 State holding all movies
  const [movies, setMovies] = useState([
    {
      title: "Inception",
      description: "Dream manipulation story",
      posterURL: "https://posters.movieposterdb.com/10_06/2010/1375666/s_1375666_07030c72.jpg",
      rating: 5,
    },
    {
      title: "Interstellar",
      description: "Space exploration",
      posterURL: "https://posters.movieposterdb.com/14_09/2014/816692/s_816692_593eaeff.jpg",
      rating: 4,
    },

  ]);

  // 🔍 State for filtering by title
  const [searchTitle, setSearchTitle] = useState("");

  // ⭐ State for filtering by rating
  const [searchRating, setSearchRating] = useState(0);

  // ➕ Function to add a new movie to the list
  const addMovie = (newMovie) => {
    setMovies([...movies, newMovie]);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="bg-black text-white p-4 text-center text-xl font-bold">
        🎬 Movie App
      </h1>

      {/* Filter component handles search inputs */}
      <Filter
        setSearchTitle={setSearchTitle}
        setSearchRating={setSearchRating}
      />

      {/* Form to add new movies */}
      <main className="max-w-6xl mx-auto p-4 space-y-6">
        <AddMovie addMovie={addMovie} />

        {/* Movie list displays filtered results */}
        <MovieList
          movies={movies}
          searchTitle={searchTitle}
          searchRating={searchRating}
        />
      </main>

    </div>
  );
}