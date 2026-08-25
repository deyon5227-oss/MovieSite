import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function Details() {
    const { id } = useParams();

    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const token = "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI4ZDFjYTUxYTM4MWE3YTAyNjY1MTlhMGM1OGJiMzI3NSIsIm5iZiI6MTc4NzY5NzYzMS42Nywic3ViIjoiNmE4ZTE5ZGY1YWEzNzVhOWQwYzg1NDM3Iiwic2NvcGVzIjpbImFwaV9yZWFkIl0sInZlcnNpb24iOjF9.pMGSVnkgtaUJGSiJ3uiDGdSi7ueSxUvoJPGPUldbBhc";

    useEffect(() => {
        fetch(`https://api.themoviedb.org/3/movie/${id}`, {
            method: "GET",
            headers: {
                accept: "application/json",
                Authorization: `Bearer ${token}`,
            },
        })
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Failed to fetch movie details");
                }

                return response.json();
            })
            .then((data) => {
                setMovie(data);
                setLoading(false);
            })
            .catch((error) => {
                console.error(error);
                setError("Could not load movie details.");
                setLoading(false);
            });
    }, [id]);

    if (loading) {
        return <h2>Loading...</h2>;
    }

    if (error) {
        return <h2>{error}</h2>;
    }

    return (
        <div className="movie-details">
            <h1>{movie.title}</h1>

            <img
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title}
            />

            <p><strong>Rating:</strong> {movie.vote_average.toFixed(1)}</p>

            <p><strong>Release Date:</strong> {movie.release_date}</p>

            <p>
                <strong>Genres:</strong>{" "}
                {movie.genres.map((genre) => genre.name).join(", ")}
            </p>

            <p><strong>Runtime:</strong> {movie.runtime} minutes</p>

            <p><strong>Overview:</strong> {movie.overview}</p>
        </div>
    );
}

export default Details;