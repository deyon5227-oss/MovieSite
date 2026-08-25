import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Home() {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const token = "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI4ZDFjYTUxYTM4MWE3YTAyNjY1MTlhMGM1OGJiMzI3NSIsIm5iZiI6MTc4NzY5NzYzMS42Nywic3ViIjoiNmE4ZTE5ZGY1YWEzNzVhOWQwYzg1NDM3Iiwic2NvcGVzIjpbImFwaV9yZWFkIl0sInZlcnNpb24iOjF9.pMGSVnkgtaUJGSiJ3uiDGdSi7ueSxUvoJPGPUldbBhc";

    useEffect(() => {
        fetch("https://api.themoviedb.org/3/movie/popular", {
            method: "GET",
            headers: {
                accept: "application/json",
                Authorization: `Bearer ${token}`,
            },
        })
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Failed to fetch movies");
                }

                return response.json();
            })
            .then((data) => {
                setMovies(data.results);
                setLoading(false);
            })
            .catch((error) => {
                console.error(error);
                setError("Could not load movies.");
                setLoading(false);
            });
    }, []);

    if (loading) {
        return <h2>Loading movies...</h2>;
    }

    if (error) {
        return <h2>{error}</h2>;
    }

    return (
        <div className="home">
            <h1>Movie Explorer</h1>
            <p className="intro">Discover popular movies and explore their details.</p> 

            <div className="movie-grid">
                {movies.map((movie) => (
                    <div className="movie-card" key={movie.id}>
                        <img
                            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                            alt={movie.title}
                        />

                        <h2>{movie.title}</h2>

                        <p>Rating: {movie.vote_average.toFixed(1)}</p>

                        <p>Release Date: {movie.release_date}</p>

                        <Link to={`/movie/${movie.id}`}>View Details</Link>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Home;