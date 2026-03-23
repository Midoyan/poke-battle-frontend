import type { LeaderboardEntry } from '../types/leaderboard';

const BACKEND_BASE_URL = 'http://localhost:5000';

export async function fetchLeaderboard(): Promise<LeaderboardEntry[]> {
  const response = await fetch(`${BACKEND_BASE_URL}/leaderboard`, {
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json'
    }
  });

  if (!response.ok) {
    throw new Error('Failed to fetch leaderboard');
  }

  return response.json();
}

export async function submitBattleScore(score: number) {
  const response = await fetch(`${BACKEND_BASE_URL}/leaderboard`, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ score })
  });

  if (!response.ok) {
    let message = 'Failed to submit score';
    try {
      const errorData = await response.json();
      message = errorData.message || message;
    } catch {
      // ignore
    }
    throw new Error(message);
  }

  return response.json();
}