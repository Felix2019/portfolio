// can be overridden with VITE_SERVER_URL (e.g. http://localhost:4000 for a local server)
const serverUrl =
  import.meta.env.VITE_SERVER_URL || "https://portfolio-server-livid-three.vercel.app";

const fetcher = async (endpoint) => {
  const response = await fetch(serverUrl + endpoint, {
    credentials: "include",
  });

  const body = await response.json().catch(() => null);

  if (!response.ok || body === null) {
    const message = typeof body?.error === "string" ? body.error : null;
    throw new Error(message || `Request failed with status ${response.status}`);
  }

  return body;
};

export { fetcher };
