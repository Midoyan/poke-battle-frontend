import type { LeaderboardEntry } from '../types/leaderboard';

const BACKEND_BASE_URL = 'http://localhost:5000';

export async function registerUser(email: string, password: string) {
  // BACKEND / AUTH TEAM: replace this temporary mock when /auth/register is ready.
  // Example real implementation:
  // const response = await fetch(`${BACKEND_BASE_URL}/auth/register`, {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify({ email, password }),
  // });
  // if (!response.ok) throw new Error('Registration failed');
  // return response.json();

  await new Promise((resolve) => setTimeout(resolve, 500));
  return { message: `Mock register success for ${email}`, passwordLength: password.length };
}

export async function loginUser(email: string, password: string) {
  // BACKEND / AUTH TEAM: replace this temporary mock when /auth/login is ready.
  // Example real implementation should return a JWT.
  // const response = await fetch(`${BACKEND_BASE_URL}/auth/login`, {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify({ email, password }),
  // });
  // if (!response.ok) throw new Error('Login failed');
  // return response.json();

  await new Promise((resolve) => setTimeout(resolve, 500));
  return {
    token: 'mock-jwt-token-replace-this',
    user: { email },
    passwordLength: password.length,
  };
}

export async function fetchLeaderboard(token: string | null): Promise<LeaderboardEntry[]> {
  // BACKEND TEAM: replace with GET /leaderboard.
  // Example real implementation:
  // const response = await fetch(`${BACKEND_BASE_URL}/leaderboard`, {
  //   headers: {
  //     'Content-Type': 'application/json',
  //     Authorization: `Bearer ${token}`,
  //   },
  // });
  // if (!response.ok) throw new Error('Failed to fetch leaderboard');
  // return response.json();

  await new Promise((resolve) => setTimeout(resolve, 400));

  return [
    { id: '1', username: 'Ash', score: 120, createdAt: new Date().toISOString() },
    { id: '2', username: 'Misty', score: 98, createdAt: new Date().toISOString() },
    { id: '3', username: 'Brock', score: 85, createdAt: new Date().toISOString() },
  ];
}

export async function submitBattleScore(score: number, token: string | null) {
  // BACKEND TEAM: replace with POST /leaderboard.
  // Example real implementation:
  // const response = await fetch(`${BACKEND_BASE_URL}/leaderboard`, {
  //   method: 'POST',
  //   headers: {
  //     'Content-Type': 'application/json',
  //     Authorization: `Bearer ${token}`,
  //   },
  //   body: JSON.stringify({ score }),
  // });
  // if (!response.ok) throw new Error('Failed to submit score');
  // return response.json();

  await new Promise((resolve) => setTimeout(resolve, 400));
  return { message: `Mock score submitted: ${score}`, backendBaseUrl: BACKEND_BASE_URL, hasToken: Boolean(token) };
}
