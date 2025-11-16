import type { User, AuthState } from '../types';

export interface AuthContextType extends AuthState {
  login: (user: User, token: string) => void;
  logout: () => void;
}
