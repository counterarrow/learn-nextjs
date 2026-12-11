interface IMovieDetail {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function MovieDetail({
  params,
  searchParams,
}: IMovieDetail) {
  const { id } = await params;
  return <h1>Movie {id}</h1>;
}
