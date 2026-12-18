/* Client-side auth: talks to /api/auth/*, keeps the JWT in localStorage */
const Auth = (() => {
  const TOKEN_KEY = "bloody_token";
  const USER_KEY = "bloody_user";

  const read = key => { try { return localStorage.getItem(key); } catch (e) { return null; } };
  const write = (key, value) => { try { localStorage.setItem(key, value); } catch (e) { /* ignore */ } };
  const erase = key => { try { localStorage.removeItem(key); } catch (e) { /* ignore */ } };

  async function post(path, body) {
    let res;
    try {
      res = await fetch(path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
    } catch (err) {
      throw new Error("Could not reach the server. Is it running?");
    }
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const error = new Error(data.error || "Request failed");
      error.status = res.status;
      throw error;
    }
    return data;
  }

  function save(data) {
    write(TOKEN_KEY, data.token);
    write(USER_KEY, JSON.stringify(data.user));
  }

  return {
    async login(email, password) { save(await post("/api/auth/login", { email, password })); },
    async register(name, email, password) { save(await post("/api/auth/register", { name, email, password })); },
    logout() { erase(TOKEN_KEY); erase(USER_KEY); },
    getToken: () => read(TOKEN_KEY),
    isLoggedIn: () => !!read(TOKEN_KEY),
    getUser() { try { return JSON.parse(read(USER_KEY)); } catch (e) { return null; } },
    authHeader() { const t = read(TOKEN_KEY); return t ? { Authorization: "Bearer " + t } : {}; },
  };
})();
