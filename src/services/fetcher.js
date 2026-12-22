const serverUrl = import.meta.env.VITE_PROD_SERVER_URL;

const fetcher = async (endpoint) => {
  const response = await fetch(serverUrl + endpoint, {
    credentials: "include",
  });

  if (!response.ok) throw await response.json();

  return response.json();
};

export { fetcher };
