import { SpotifyRepository } from "../repositories/spotify_repository";

const spotifyRepository = new SpotifyRepository();

const STORAGE_KEY = "spotify";

class SpotifyController {
  // called by the Spotify OAuth redirect (/callback)
  getAccessToken = async (code, state) => {
    const { expireTime } = await spotifyRepository.fetchAccessToken(code, state);

    localStorage.setItem("expireTime", expireTime);
  };

  refreshToken = async () => {
    const result = await spotifyRepository.fetchRefreshToken();

    localStorage.setItem(STORAGE_KEY, JSON.stringify(result));

    return result;
  };

  // returns a valid access token, refreshing it if missing or expired
  getValidAccessToken = async () => {
    let spotify = JSON.parse(localStorage.getItem(STORAGE_KEY));

    if (spotify === null || Date.now() >= parseInt(spotify.expireTime)) {
      spotify = await this.refreshToken();
    }

    return spotify.accessToken;
  };

  getCurrentTrack = async () =>
    spotifyRepository.fetchCurrentTrack(await this.getValidAccessToken());

  getTopTracks = async () =>
    spotifyRepository.fetchTopTracks(await this.getValidAccessToken());
}

export { SpotifyController };
