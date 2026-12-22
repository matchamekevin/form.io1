import { Injectable } from '@angular/core';

export interface Account {
  firstName: string;
  lastName: string;
  email: string;
  passwordHash: string;
  acceptTerms: boolean;
  createdAt: string;
}

export interface RegistrationData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  acceptTerms: boolean;
}

export interface LoginData {
  email: string;
  password: string;
}

const STORAGE_KEY = 'novi.accounts';
const SESSION_KEY = 'novi.session';

/**
 * Service d'authentification local (démonstration sans back-end).
 * Remplacer les appels à `localStorage` par une API HTTP en production.
 */
@Injectable({ providedIn: 'root' })
export class AuthService {
  private readAccounts(): Account[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  private writeAccounts(accounts: Account[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(accounts));
  }

  private normalizeEmail(email: string): string {
    return (email || '').trim().toLowerCase();
  }

  private async hashPassword(email: string, password: string): Promise<string> {
    const input = `${this.normalizeEmail(email)}:${password}`;
    if (globalThis.crypto?.subtle) {
      const bytes = new TextEncoder().encode(input);
      const digest = await globalThis.crypto.subtle.digest('SHA-256', bytes);
      return [...new Uint8Array(digest)].map(b => b.toString(16).padStart(2, '0')).join('');
    }
    // Repli pour les contextes non sécurisés (crypto.subtle indisponible)
    let hash = 0;
    for (let i = 0; i < input.length; i++) {
      hash = ((hash << 5) - hash + input.charCodeAt(i)) | 0;
    }
    return `fallback-${(hash >>> 0).toString(16)}`;
  }

  emailExists(email: string): boolean {
    const normalized = this.normalizeEmail(email);
    return this.readAccounts().some(a => a.email === normalized);
  }

  async register(data: RegistrationData): Promise<Account> {
    const email = this.normalizeEmail(data.email);
    const accounts = this.readAccounts();
    if (accounts.some(a => a.email === email)) {
      throw new Error('Un compte existe déjà avec cette adresse e-mail. Connectez-vous à la place.');
    }

    const account: Account = {
      firstName: (data.firstName || '').trim(),
      lastName: (data.lastName || '').trim(),
      email,
      passwordHash: await this.hashPassword(email, data.password),
      acceptTerms: Boolean(data.acceptTerms),
      createdAt: new Date().toISOString()
    };
    this.writeAccounts([...accounts, account]);
    localStorage.setItem(SESSION_KEY, JSON.stringify({ email }));
    return account;
  }

  async login(data: LoginData): Promise<Account> {
    const email = this.normalizeEmail(data.email);
    const account = this.readAccounts().find(a => a.email === email);
    if (!account) {
      throw new Error('Aucun compte trouvé pour cette adresse e-mail. Créez un compte d’abord.');
    }
    const hash = await this.hashPassword(email, data.password);
    if (hash !== account.passwordHash) {
      throw new Error('Mot de passe incorrect. Veuillez réessayer.');
    }
    localStorage.setItem(SESSION_KEY, JSON.stringify({ email }));
    return account;
  }

  getSession(): { email: string } | null {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }
}
