import Link from "next/link";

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
      <ul>
        {movies.map((movie) => (
          <li key={movie.id}>
            <Link href={`/movies/${movie.id}`}>{movie.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
