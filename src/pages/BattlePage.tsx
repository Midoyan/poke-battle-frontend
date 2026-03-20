import { useMemo, useState } from 'react';
import ErrorState from '../components/ErrorState';
import { useAuth } from '../context/AuthContext';
import { useRoster } from '../context/RosterContext';
import { submitBattleScore } from '../services/backendApi';
import type { PokemonDetails } from '../types/pokemon';
import { capitalize } from '../utils/format';

const randomInt = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const getTotalStats = (pokemon: PokemonDetails) =>
  pokemon.stats.reduce((sum, stat) => sum + stat.value, 0);

function BattlePage() {
  const { roster } = useRoster();
  const { token } = useAuth();
  const [selectedId, setSelectedId] = useState<number | null>(roster[0]?.id ?? null);
  const [battleResult, setBattleResult] = useState('Choose your fighter and start the battle.');
  const [score, setScore] = useState(0);
  const [wins, setWins] = useState(0);
  const [losses, setLosses] = useState(0);
  const [enemyPower, setEnemyPower] = useState<number | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submittedMessage, setSubmittedMessage] = useState('');

  const selectedPokemon = useMemo(
    () => roster.find((pokemon) => pokemon.id === selectedId) ?? null,
    [roster, selectedId],
  );

  const handleBattle = () => {
    setError('');
    setSubmittedMessage('');

    if (!selectedPokemon) {
      setBattleResult('Add Pokémon to your roster first.');
      return;
    }

    const playerPower = getTotalStats(selectedPokemon);
    const randomEnemyStrength = randomInt(180, 720);
    setEnemyPower(randomEnemyStrength);

    if (playerPower >= randomEnemyStrength) {
      setWins((current) => current + 1);
      setScore((current) => current + 10);
      setBattleResult(
        `${capitalize(selectedPokemon.name)} won the battle. +10 points awarded!`,
      );
      return;
    }

    setLosses((current) => current + 1);
    setScore((current) => Math.max(0, current - 3));
    setBattleResult(
      `${capitalize(selectedPokemon.name)} lost this round. 3 points deducted.`,
    );
  };

  const handleSubmitScore = async () => {
    try {
      setSubmitting(true);
      setError('');
      const response = await submitBattleScore(score, token);
      setSubmittedMessage(response.message);
    } catch (submissionError) {
      setError(
        submissionError instanceof Error
          ? submissionError.message
          : 'Could not submit score.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section>
      <div className="page-header">
        <h1>Battle Arena</h1>
        <p>
          Simple frontend battle logic is already implemented. The final score submission is
          mocked until backend POST /leaderboard is ready.
        </p>
      </div>

      {error && <ErrorState message={error} />}
      {submittedMessage && <div className="success-text">{submittedMessage}</div>}

      {roster.length === 0 ? (
        <div className="card">
          <p>No Pokémon in roster yet. Go to Home, open a Pokémon, and add it to your roster.</p>
        </div>
      ) : (
        <>
          <div className="card" style={{ marginBottom: '1rem' }}>
            <div className="field">
              <label htmlFor="fighter-select">Choose your fighter</label>
              <select
                id="fighter-select"
                value={selectedId ?? ''}
                onChange={(event) => setSelectedId(Number(event.target.value))}
              >
                {roster.map((pokemon) => (
                  <option key={pokemon.id} value={pokemon.id}>
                    {capitalize(pokemon.name)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="battle-layout">
            <article className="card">
              <h2>Your Pokémon</h2>
              {selectedPokemon && (
                <>
                  <div className="pokemon-image-wrap">
                    <img src={selectedPokemon.image} alt={selectedPokemon.name} width="220" />
                  </div>
                  <h3>{capitalize(selectedPokemon.name)}</h3>
                  <p>Total stat power: {getTotalStats(selectedPokemon)}</p>
                </>
              )}
            </article>

            <div className="vs-box">VS</div>

            <article className="card">
              <h2>Random Opponent</h2>
              <p className="muted">Generated strength changes every battle.</p>
              <div className="pokemon-image-wrap">
                <div style={{ textAlign: 'center' }}>
                  <strong>{enemyPower ?? '???'}</strong>
                  <p className="muted">Enemy Power</p>
                </div>
              </div>
            </article>
          </div>

          <div className="card" style={{ marginTop: '1rem' }}>
            <div className="button-row">
              <button className="primary-btn" onClick={handleBattle} type="button">
                Start Battle
              </button>
              <button
                className="secondary-btn"
                disabled={submitting}
                onClick={handleSubmitScore}
                type="button"
              >
                {submitting ? 'Submitting...' : 'Submit score'}
              </button>
            </div>

            <p style={{ marginTop: '1rem' }}>{battleResult}</p>

            <div className="stats-grid">
              <div className="stat-box">
                <div className="muted">Wins</div>
                <strong>{wins}</strong>
              </div>
              <div className="stat-box">
                <div className="muted">Losses</div>
                <strong>{losses}</strong>
              </div>
              <div className="stat-box">
                <div className="muted">Score</div>
                <strong>{score}</strong>
              </div>
            </div>
          </div>
        </>
      )}
    </section>
  );
}

export default BattlePage;
