import { Suspense } from "react";
import MovieInfo from "../../../components/movie-info";
import MovieVideos from "../../../components/movie-videos";

export interface IMovieParams {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function MovieDetail(props: IMovieParams) {
  const { id } = await props.params;
  return (
    <div>
      <Suspense fallback={<h1>Loading Movie Info ...</h1>}>
        <MovieInfo id={id} />
      </Suspense>
      <p />
      <Suspense fallback={<h1>Loading Movie Videos ...</h1>}>
        <MovieVideos id={id} />
      </Suspense>
    </div>
  );
}
