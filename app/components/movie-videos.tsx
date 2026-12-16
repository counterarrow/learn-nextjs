import styles from "../styles/movie-videos.module.css";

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
  return (
    <div className={styles.container}>
      {videos.map((video) => (
        <iframe key={video.id} src={`https://youtube.com/embed/${video.key}`} />
      ))}
    </div>
  );
}
