🎬 React Hooks Movie App

A responsive movie showcase application built with React Hooks and Tailwind CSS.
Users can add movies, search by title, and filter by rating in a clean mobile-first UI.

🚀 Features
🎞 Add new movies dynamically
🔍 Search movies by title
⭐ Filter movies by minimum rating
📱 Fully responsive (mobile-first design)
🎨 Modern UI using Tailwind CSS
⚛️ Built using React Hooks (useState)
🧠 Tech Stack
React (Vite)
Tailwind CSS
JavaScript (ES6+)
📁 Project Structure
src/
 ├── components/
 │    ├── MovieCard.jsx
 │    ├── MovieList.jsx
 │    ├── Filter.jsx
 │    ├── AddMovie.jsx
 ├── App.jsx
 ├── main.jsx
 ├── index.css
⚙️ Installation & Setup
1. Clone the repository
git clone <your-repo-url>
2. Navigate to project folder
cd movie-app
3. Install dependencies
npm install
4. Run development server
npm run dev
🎨 Tailwind Setup

Tailwind is used for styling. Make sure it is installed and configured:

npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
tailwind.config.js
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {},
  },
  plugins: [],
};
index.css
@tailwind base;
@tailwind components;
@tailwind utilities;
🧩 Core Components
🎞 MovieCard

Displays individual movie details:

Poster
Title
Description
Rating
📋 MovieList
Renders all movies
Handles filtering logic (title + rating)
Responsive grid layout
🔍 Filter
Searches movies by title
Filters by minimum rating
➕ AddMovie
Form to add new movies
Controlled inputs using useState
🧠 React Hooks Used
useState → Manage movies, filters, and form data
📱 Responsive Design
📱 Mobile: 1 column layout
📲 Tablet: 2 columns
💻 Desktop: 3 columns

Built using Tailwind grid system:

grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3
✨ UI Highlights
Hover animations on cards
Clean spacing and shadows
Modern form design
Accessible inputs with focus states
📌 Future Improvements
🌙 Dark mode toggle
⭐ Star rating selector UI
💾 Local storage persistence
🎬 Movie detail modal
🔍 Debounced search optimization
👨‍💻 Author

Built as a React Hooks checkpoint project to demonstrate:

Component design
State management
Filtering logic
Responsive UI with Tailwind CSS
📄 License

This project is for educational purposes.