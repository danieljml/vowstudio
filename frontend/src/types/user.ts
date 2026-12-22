export interface User {
  name: string;
  email: string;
  plan?: 'gratis' | 'pro' | 'premium';
}

export interface StoredUser extends User {
  password: string;
}

export interface AuthResult {
  ok: boolean;
  error?: string;
  user?: User;
}