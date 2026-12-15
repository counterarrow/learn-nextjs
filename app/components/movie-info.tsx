export interface IMovie {
  adult: boolean;
  backdrop_path: string;
  genre_ids: number[];
  id: number;
  title: string;
  original_language: string;
  original_title: string;
  overview: string;
  popularity: number;
  poster_path: string;
  release_date: string;
  softcore: boolean;
  video: boolean;
  vote_average: number;
  vote_count: number;
}

function isMovie(value: unknown): value is IMovie {
  return (
    typeof value === "object" &&
    value !== null &&
    "id" in value &&
    typeof value.id === "number" &&
    "title" in value &&
    typeof value.title === "string"
  );
}

const getMovie = async (id: string): Promise<IMovie> => {
  const URL = `https://nomad-movies-2.nomadcoders.workers.dev/movies/${id}`;
  const response = await fetch(URL);
  if (!response.ok) {
    throw new Error(`${response.status}`);
  }
  const data: unknown = await response.json();
  if (!isMovie(data)) {
    throw new Error(`Wrong Movie Data Format`);
  }
  return data;
};

export default async function MovieInfo({ id }: { id: string }) {
  const movie = await getMovie(id);
  return <h6>{JSON.stringify(movie)}</h6>;
}
