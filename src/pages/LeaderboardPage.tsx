import { useEffect, useState } from 'react';
import ErrorState from '../components/ErrorState';
import LoadingState from '../components/LoadingState';
import { useAuth } from '../context/AuthContext';
import { fetchLeaderboard } from '../services/backendApi';
import type { LeaderboardEntry } from '../types/leaderboard';

function LeaderboardPage() {
  const { token } = useAuth();
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadLeaderboard = async () => {
      try {
        setLoading(true);
        const data = await fetchLeaderboard(token);
        setEntries(data.sort((a, b) => b.score - a.score));
      } catch (loadError) {
        setError(
          loadError instanceof Error ? loadError.message : 'Failed to load leaderboard.',
        );
      } finally {
        setLoading(false);
      }
    };

    void loadLeaderboard();
  }, [token]);

  if (loading) {
    return <LoadingState message="Loading leaderboard..." />;
  }

  return (
    <section>
      <div className="page-header">
        <h1>Leaderboard</h1>
        <p>
          The table is ready. It currently reads mock data from the placeholder backend
          service until the real endpoint is connected.
        </p>
      </div>

      {error && <ErrorState message={error} />}

      <div className="card">
        <table className="leaderboard-table">
          <thead>
            <tr>
              <th>Rank</th>
              <th>Trainer</th>
              <th>Score</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {entries.map((entry, index) => (
              <tr key={entry.id}>
                <td>{index + 1}</td>
                <td>{entry.username}</td>
                <td>{entry.score}</td>
                <td>{new Date(entry.createdAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default LeaderboardPage;
