export function Filter({ setSearchTitle, setSearchRating }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md flex flex-col gap-3 sm:flex-row">
      <input
        type="text"
        placeholder="Search by title..."
        className="w-full sm:w-1/2 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-black"
        onChange={(e) => setSearchTitle(e.target.value)}
      />

      <input
        type="number"
        placeholder="Search by rating..."
        min="0"
        max="5"
        className="w-full sm:w-1/2 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-black"
        onChange={(e) => setSearchRating(Number(e.target.value))}
      />
    </div>
  );
}