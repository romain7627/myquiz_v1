// src/lib/api.ts
import { storage } from "./storage";
import type { Quiz, Result, User } from "../types";
import axios from 'axios';


const QUIZZES_KEY = "myquiz.quizzes";
const RESULTS_KEY = "myquiz.results";
const USER_KEY = "myquiz.user";
const TOKEN_KEY = "myquiz.token";

const baseURL = 'http://localhost:4000/api';
const api = axios.create({
  baseURL,
  headers: { 'Content-Type': 'application/json' },
});
  
export async function request<T>(path: string, opts: { method?: 'GET'|'POST'|'PUT'|'DELETE'; body?: any } = {}): Promise<T> {
  const token = storage.get<string | null>(TOKEN_KEY, null);
  const res = await api.request<T>({
    url: path,
    method: opts.method || 'GET',
    data: opts.body,
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    withCredentials: false,
  });
  return res.data as T;
}

/** ---------- QUIZZES (backend MySQL) ---------- **/
export async function fetchQuizzes(): Promise<Array<{ id: string; title: string; description: string }>> {
  const { quizzes } = await request<{ quizzes: Array<{ id: string; title: string; description: string }> }>(
    'quizzes'
  );
  return quizzes;
}

export async function fetchQuizById(id: string): Promise<Quiz> {
  const { quiz } = await request<{ quiz: Quiz }>(`quizzes/${id}`);
  return quiz;
}

// Fonctions locales conservées pour compat rétro si besoin
export function addQuiz(quiz: Quiz) {
  const custom = storage.get<Quiz[]>(QUIZZES_KEY, []);
  const filtered = custom.filter((q) => q.id !== quiz.id);
  storage.set(QUIZZES_KEY, [quiz, ...filtered]);
}

/** ---------- RESULTS (localStorage) ---------- **/
export function saveResult(result: Result) {
  const token = storage.get<string | null>(TOKEN_KEY, null);
  if (token) {
    // Essayez d'enregistrer côté backend; en cas d'erreur, fallback local
    createResult({ quizId: result.quizId, score: result.score, total: result.total }).catch(() => {
      const results = storage.get<Result[]>(RESULTS_KEY, []);
      storage.set(RESULTS_KEY, [result, ...results]);
    });
    return;
  }
  const results = storage.get<Result[]>(RESULTS_KEY, []);
  storage.set(RESULTS_KEY, [result, ...results]);
}

export function getResults(): Result[] {
  return storage.get<Result[]>(RESULTS_KEY, []);
}

/** ---------- AUTH (backend Express + JWT) ---------- **/
export function getCurrentUser(): User | null {
  return storage.get<User | null>(USER_KEY, null);
}

export async function register(
  name: string,
  email: string,
  password: string,
  captcha: string
): Promise<User> {
  const { user, token } = await request<{ user: User; token: string }>("auth/register", {
    method: "POST",
    body: { name, email, password, captcha },
  });
  storage.set(USER_KEY, user);
  storage.set(TOKEN_KEY, token);
  return user;
}

export async function login(email: string, password: string, captcha: string): Promise<User> {
  const { user, token } = await request<{ user: User; token: string }>("auth/login", {
    method: "POST",
    body: { email, password, captcha },
  });
  storage.set(USER_KEY, user);
  storage.set(TOKEN_KEY, token);
  return user;
}

export function logout() {
  storage.remove(USER_KEY);
  storage.remove(TOKEN_KEY);
}

export async function loginWithSocial(socialUser: {
  id: string;
  name: string;
  email: string;
  avatar_url: string;
  provider: 'google' | 'facebook';
}): Promise<User> {
  const { user, token } = await request<{ user: User; token: string }>("auth/social", {
    method: "POST",
    body: socialUser,
  });
  storage.set(USER_KEY, user);
  storage.set(TOKEN_KEY, token);
  return user;
}

// ===== Profile & Results (backend) =====
export async function fetchMe(): Promise<User> {
  const { user } = await request<{ user: User }>('me');
  storage.set(USER_KEY, user);
  return user;
}

export async function updateMe(data: { name?: string; email?: string }): Promise<void> {
  await request('me', { method: 'PUT', body: data });
}

export async function changePassword(currentPassword: string, newPassword: string): Promise<void> {
  await request('me/password', { method: 'PUT', body: { currentPassword, newPassword } });
}

export async function deleteMe(): Promise<void> {
  await request('me', { method: 'DELETE' });
  logout();
}

export async function createResult(payload: { quizId: string; score: number; total: number }): Promise<string> {
  const { id } = await request<{ id: string }>('results', { method: 'POST', body: payload });
  return id;
}

export async function fetchMyResults(): Promise<Array<{ id: string; quizId: string; score: number; total: number; date: string; quizTitle?: string }>> {
  const { results } = await request<{ results: Array<{ id: string; quizId: string; score: number; total: number; date: string; quizTitle?: string }> }>('me/results');
  return results;
}

export async function fetchBadges(): Promise<Array<{ id: string; label: string; icon?: string }>> {
  const { badges } = await request<{ badges: Array<{ id: string; label: string; icon?: string }> }>('me/badges');
  return badges;
}

// Friends API
export async function fetchFriends() {
  const { friends } = await request<{ friends: Array<any> }>('friends');
  return friends;
}

export async function fetchPendingFriends() {
  const { pending } = await request<{ pending: Array<any> }>('friends/pending');
  return pending;
}

export async function addFriend(email: string) {
  return await request('friends/add', { method: 'POST', body: { email } });
}

export async function acceptFriend(id: string) {
  return await request(`friends/${id}/accept`, { method: 'PUT' });
}

export async function searchUsers(query: string) {
  const { users } = await request<{ users: Array<any> }>(`users/search?q=${encodeURIComponent(query)}`);
  return users;
}

export async function searchQuizzes(params: { q?: string; difficulty?: string; category?: string }) {
  const query = new URLSearchParams();
  if (params.q) query.set('q', params.q);
  if (params.difficulty) query.set('difficulty', params.difficulty);
  if (params.category) query.set('category', params.category);
  const { quizzes } = await request<{ quizzes: any[] }>(`quizzes?${query.toString()}`);
  return quizzes;
}

// Badges API
export async function fetchAllBadges() {
  const { badges } = await request<{ badges: any[] }>('badges');
  return badges;
}

export async function fetchEarnedBadges() {
  const { badges } = await request<{ badges: any[] }>('badges/earned');
  return badges;
}

// Result Details API
export async function fetchResultDetails(resultId: string) {
  const data = await request<any>(`results/${resultId}/details`);
  return data;
}
