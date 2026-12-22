import { fetcher } from "../services/fetcher";

class SpotifyRepository {
  fetchCurrentTrack = () => fetcher("/spotify/currentSong");

  fetchTopTracks = () => fetcher("/spotify/topTracks");
}

export { SpotifyRepository };
