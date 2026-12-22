import { fetcher } from "../services/fetcher";

const withQuery = (path, params) =>
  `${path}?${new URLSearchParams(params).toString()}`;

class SpotifyRepository {
  fetchAccessToken = (code, state) =>
    fetcher(withQuery("/spotify/callback", { code, state }));

  fetchRefreshToken = () => fetcher("/spotify/refreshToken");

  fetchCurrentTrack = (accessToken) =>
    fetcher(withQuery("/spotify/currentSong", { accessToken }));

  fetchTopTracks = (accessToken) =>
    fetcher(withQuery("/spotify/topTracks", { accessToken }));
}

export { SpotifyRepository };
