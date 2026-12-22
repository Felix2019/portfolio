import { SpotifyRepository } from "../repositories/spotify_repository";

const spotifyRepository = new SpotifyRepository();

// access tokens are managed by the server
class SpotifyController {
  getCurrentTrack = () => spotifyRepository.fetchCurrentTrack();

  getTopTracks = () => spotifyRepository.fetchTopTracks();
}

export { SpotifyController };
