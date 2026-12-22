import type { AuthResult, StoredUser, User } from '../types/user';

const AUTH_SESSION_KEY = 'vowstudio_auth_session_v1';
const AUTH_USERS_KEY = 'vowstudio_auth_users_v1';

export const DEMO_USER: StoredUser = {
  name: 'Sofía Demo',
  email: 'demo@vowstudio.app',
  password: '123456',
  plan: 'pro'
};

function readUsers(): StoredUser[] {
  try {
    const raw = window.localStorage.getItem(AUTH_USERS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    const list: StoredUser[] = Array.isArray(parsed) ? parsed : [];
    const hasDemo = list.some((u) => u && u.email?.toLowerCase() === DEMO_USER.email);
    return hasDemo ? list : [DEMO_USER, ...list];
  } catch {
    return [DEMO_USER];
  }
}

export const authService = {
  getSession(): User | null {
    try {
      const raw = window.localStorage.getItem(AUTH_SESSION_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' && parsed.email ? (parsed as User) : null;
    } catch {
      return null;
    }
  },

  login(email: string, password: string): AuthResult {
    const cleanEmail = email.trim().toLowerCase();
    const cleanPassword = password.trim();
    const matched = readUsers().find(
      (u) => u.email.toLowerCase() === cleanEmail && u.password === cleanPassword
    );
    if (!matched) {
      return { ok: false, error: 'Correo o contraseña incorrectos. Prueba la cuenta demo o regístrate.' };
    }
    const user: User = { name: matched.name, email: matched.email, plan: matched.plan || 'gratis' };
    window.localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(user));
    return { ok: true, user };
  },

  register(name: string, email: string, password: string): AuthResult {
    const cleanEmail = email.trim().toLowerCase();
    const cleanPassword = password.trim();
    const cleanName = name.trim() || cleanEmail.split('@')[0];

    if (!cleanEmail || cleanPassword.length < 4) {
      return { ok: false, error: 'Introduce un correo válido y una contraseña de al menos 4 caracteres.' };
    }
    const users = readUsers();
    if (users.some((u) => u.email.toLowerCase() === cleanEmail)) {
      return { ok: false, error: 'Ya existe una cuenta con ese correo. Cambia a "Iniciar sesión".' };
    }

    const nextUser: StoredUser = { name: cleanName, email: cleanEmail, password: cleanPassword, plan: 'gratis' };
    window.localStorage.setItem(AUTH_USERS_KEY, JSON.stringify([...users, nextUser]));
    const session: User = { name: cleanName, email: cleanEmail, plan: 'gratis' };
    window.localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(session));
    return { ok: true, user: session };
  },

  logout(): void {
    window.localStorage.removeItem(AUTH_SESSION_KEY);
  }
};