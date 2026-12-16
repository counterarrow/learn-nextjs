import styles from "../styles/home.module.css";
import Link from "next/link";
import Movie from "../components/movie";

export const metadata = {
  title: "Home",
};

const getMovies = async () => {
  //await new Promise((resolve) => setTimeout(resolve, 1000));
  console.log("I'm fetching!");
  const URL = `https://nomad-movies-2.nomadcoders.workers.dev/movies`;
  const response = await fetch(URL);
  const json = await response.json();
  return json;
};

export default async function HomePage() {
  const movies = await getMovies();
  return (
    <div>
      <div className={styles.container}>
        {movies.map((movie) => (
          <Movie
            key={movie.id}
            id={movie.id}
            title={movie.title}
            poster_path={movie.poster_path}
          />
        ))}
      </div>
    </div>
  );
}
