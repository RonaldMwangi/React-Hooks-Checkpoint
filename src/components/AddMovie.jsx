import { useState } from "react";

export function AddMovie({ addMovie }) {
  const [movie, setMovie] = useState({
    title: "",
    description: "",
    posterURL: "",
    rating: "",
  });

  // Handle input changes
  const handleChange = (e) => {
    setMovie({ ...movie, [e.target.name]: e.target.value });
  };

  // Submit new movie
  const handleSubmit = (e) => {
    e.preventDefault();
    addMovie(movie);
    setMovie({ title: "", description: "", posterURL: "", rating: "" });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-4 rounded-lg shadow-md grid gap-3"
    >
      <h2 className="font-semibold text-lg">➕ Add New Movie</h2>

      <input
        name="title"
        value={movie.title}
        onChange={handleChange}
        placeholder="Title"
        className="p-2 border rounded-md"
      />

      <input
        name="description"
        value={movie.description}
        onChange={handleChange}
        placeholder="Description"
        className="p-2 border rounded-md"
      />

      <input
        name="posterURL"
        value={movie.posterURL}
        onChange={handleChange}
        placeholder="Poster URL"
        className="p-2 border rounded-md"
      />

      <input
        name="rating"
        type="number"
        value={movie.rating}
        onChange={handleChange}
        placeholder="Rating (0-5)"
        className="p-2 border rounded-md"
      />

      <button className="bg-black text-white p-2 rounded-md hover:bg-gray-800 transition">
        Add Movie
      </button>
    </form>
  );
}