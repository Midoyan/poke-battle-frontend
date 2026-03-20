import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ErrorState from '../components/ErrorState';
import LoadingState from '../components/LoadingState';
import { useRoster } from '../context/RosterContext';
import { fetchPokemonById } from '../services/pokeApi';
import type { PokemonDetails } from '../types/pokemon';
import { capitalize, formatPokemonId } from '../utils/format';

function PokemonDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToRoster, isInRoster, roster } = useRoster();
  const [pokemon, setPokemon] = useState<PokemonDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (!id) return;

    const loadPokemon = async () => {
      try {
        setLoading(true);
        const data = await fetchPokemonById(id);
        setPokemon(data);
      } catch (loadError) {
        setError(loadError instanceof Error ? loadError.message : 'Failed to load Pokémon details.');
      } finally {
        setLoading(false);
      }
    };

    void loadPokemon();
  }, [id]);

  if (loading) {
    return <LoadingState message="Opening Pokémon details..." />;
  }

  if (!pokemon) {
    return <ErrorState message={error || 'Pokémon not found.'} />;
  }

  const rosterFull = roster.length >= 6;
  const alreadyAdded = isInRoster(pokemon.id);

  const handleAddToRoster = () => {
    if (alreadyAdded || rosterFull) return;
    addToRoster(pokemon);
    setSuccess(`${capitalize(pokemon.name)} added to your roster.`);
  };

  return (
    <section>
      <div className="page-header">
        <h1>{capitalize(pokemon.name)}</h1>
        <p>{formatPokemonId(pokemon.id)} • Detailed Pokédex view</p>
      </div>

      {error && <ErrorState message={error} />}
      {success && <div className="success-text">{success}</div>}

      <div className="battle-layout">
        <article className="card">
          <div className="pokemon-image-wrap">
            <img src={pokemon.image} alt={pokemon.name} width="260" height="260" />
          </div>
        </article>

        <article className="card">
          <h2>Core info</h2>
          <div className="pill-row">
            {pokemon.types.map((type) => (
              <span className="pill" key={type}>
                {capitalize(type)}
              </span>
            ))}
          </div>
          <p>
            <strong>Height:</strong> {pokemon.height}
          </p>
          <p>
            <strong>Weight:</strong> {pokemon.weight}
          </p>
          <p>
            <strong>Abilities:</strong> {pokemon.abilities.map(capitalize).join(', ')}
          </p>

          <div className="button-row">
            <button
              className="primary-btn"
              disabled={alreadyAdded || rosterFull}
              onClick={handleAddToRoster}
              type="button"
            >
              {alreadyAdded ? 'Already in roster' : rosterFull ? 'Roster full' : 'Add to roster'}
            </button>
            <button className="secondary-btn" onClick={() => navigate(-1)} type="button">
              Back
            </button>
          </div>
        </article>
      </div>

      <section className="card" style={{ marginTop: '1rem' }}>
        <h2>Base stats</h2>
        <div className="stats-grid">
          {pokemon.stats.map((stat) => (
            <div className="stat-box" key={stat.name}>
              <div className="muted">{capitalize(stat.name)}</div>
              <strong>{stat.value}</strong>
            </div>
          ))}
        </div>
      </section>
    </section>
  );
}

export default PokemonDetailsPage;
