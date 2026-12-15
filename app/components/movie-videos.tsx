const getVideos = async (id: string) => {
  const URL = `https://nomad-movies-2.nomadcoders.workers.dev/movies/${id}/videos`;
  const response = await fetch(URL);
  if (!response.ok) {
    throw new Error(`${response.status}`);
  }
  const data = await response.json();
  return data;
};

export default async function MovieVideos({ id }: { id: string }) {
  const videos = await getVideos(id);
  return <h6>{JSON.stringify(videos)}</h6>;
}
