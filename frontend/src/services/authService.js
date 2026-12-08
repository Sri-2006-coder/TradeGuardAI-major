const USERS_KEY = 'tradeguard_users_v1';
const SESSION_KEY = 'tradeguard_session_v1';

const DEMO_USER = {
  id: 'usr_demo_01',
  name: 'Harshini K.',
  email: 'investor@tradeguard.ai',
  password: 'Demo@1234',
  role: 'Investor',
  createdAt: '2026-09-01T10:00:00.000Z',
};

function readUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    const hasDemo = parsed.some((u) => u.email === DEMO_USER.email);
    if (!hasDemo) {
      const seeded = [DEMO_USER, ...parsed];
      localStorage.setItem(USERS_KEY, JSON.stringify(seeded));
      return seeded;
    }
    return parsed;
  } catch {
    return [DEMO_USER];
  }
}

function createSessionToken(user) {
  const payload = {
    sub: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    iat: Date.now(),
  };
  return `tg_preview.${btoa(JSON.stringify(payload))}`;
}

export const authService = {
  getSession() {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed?.user && parsed?.token ? parsed : null;
    } catch {
      return null;
    }
  },

  async login({ email, password }) {
    await new Promise((r) => setTimeout(r, 350));
    const normalizedEmail = email.trim().toLowerCase();
    const users = readUsers();
    const match = users.find(
      (u) => u.email.toLowerCase() === normalizedEmail && u.password === password
    );

    if (!match) {
      throw new Error('Invalid email or password. Please check your details and try again.');
    }

    const safeUser = {
      id: match.id,
      name: match.name,
      email: match.email,
      role: match.role,
      createdAt: match.createdAt,
    };

    const session = {
      token: createSessionToken(safeUser),
      user: safeUser,
    };
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    return session;
  },

  async loginDemo() {
    return this.login({
      email: DEMO_USER.email,
      password: DEMO_USER.password,
    });
  },

  async register({ name, email, password }) {
    await new Promise((r) => setTimeout(r, 400));
    const normalizedEmail = email.trim().toLowerCase();
    const users = readUsers();

    if (users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
      throw new Error('An account with this email already exists. Please sign in instead.');
    }

    const newUser = {
      id: `usr_${Date.now()}`,
      name: name.trim(),
      email: normalizedEmail,
      password,
      role: 'Investor',
      createdAt: new Date().toISOString(),
    };

    localStorage.setItem(USERS_KEY, JSON.stringify([...users, newUser]));

    const safeUser = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
      createdAt: newUser.createdAt,
    };

    const session = {
      token: createSessionToken(safeUser),
      user: safeUser,
    };
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    return session;
  },

  logout() {
    localStorage.removeItem(SESSION_KEY);
  },
};
