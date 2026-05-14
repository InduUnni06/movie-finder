import { useState } from "react";
import "./App.css";

function App() {
  const [search, setSearch] = useState("");
  const [movies, setMovies] = useState([]);

  // FETCH DATASET FROM API
  const fetchMovies = async () => {
    const response = await fetch(
      `https://api.tvmaze.com/search/shows?q=${search}`
    );

    const data = await response.json();

    console.log(data);

    setMovies(data);
  };

  return (
    <div className="app">
      <h1>Movie Finder</h1>

      {/* SEARCH INPUT */}
      <div className="search-box">
       
    <div className="movie-icon">
    🎬
   </div>
        <input
          type="text"
          placeholder="Search movies..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button onClick={fetchMovies}>Search</button>
      </div>

      {/* MOVIE CARDS */}
      <div className="movie-container">
        {movies.map((movie) => (
          <div className="movie-card" key={movie.show.id}>
            <img
              src={
                movie.show.image
                  ? movie.show.image.medium
                  : "https://via.placeholder.com/210x295"
              }
              alt={movie.show.name}
            />

            <h2>{movie.show.name}</h2>

            <p>{movie.show.premiered}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;