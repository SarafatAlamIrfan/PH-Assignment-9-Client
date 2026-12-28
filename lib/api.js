// all private API calls go through /server (see next.config.mjs)
// the JWT token is in an httpOnly cookie, so we only send credentials

// ask the server to create a JWT token for the logged in user
export async function getToken() {
  await fetch("/server/jwt", { method: "POST", credentials: "include" });
}

// remove the JWT token cookie
export async function removeToken() {
  await fetch("/server/logout", { method: "POST", credentials: "include" });
}

// fetch a private API
// if the token is missing or expired, get a new one and try again
export async function secureFetch(url, options = {}) {
  const fetchOptions = {
    ...options,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  };

  let res = await fetch(`/server${url}`, fetchOptions);

  if (res.status === 401) {
    await getToken();
    res = await fetch(`/server${url}`, fetchOptions);
  }

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Something went wrong");
  }
  return data;
}
