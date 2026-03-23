import { useEffect, useState } from 'react';
import { fetchLeaderboard } from '../services/backendApi';

const LeaderboardPage = () => {
  const [scores, setScores] = useState<any[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchLeaderboard(null)
      .then(setScores)
      .catch((err) => setError(err.message));
  }, []);

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <section>
      <h1>Leaderboard</h1>
      {scores.map((entry) => (
        <div key={entry._id ?? entry.id}>
          {entry.userId} - {entry.score}
        </div>
      ))}
    </section>
  );
};

export default LeaderboardPage;