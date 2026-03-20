import { useEffect, useState } from 'react';
import ErrorState from '../components/ErrorState';
import LoadingState from '../components/LoadingState';
import PokemonCard from '../components/PokemonCard';
import { fetchPokemonList } from '../services/pokeApi';
import type { PokemonListItem } from '../types/pokemon';

function HomePage() {
  const [pokemon, setPokemon] = useState<PokemonListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadPokemon = async () => {
      try {
        setLoading(true);
        const data = await fetchPokemonList(24);
        setPokemon(data);
      } catch (loadError) {
        setError(loadError instanceof Error ? loadError.message : 'Failed to load Pokémon.');
      } finally {
        setLoading(false);
      }
    };

    void loadPokemon();
  }, []);

  if (loading) {
    return <LoadingState message="Fetching Pokédex..." />;
  }

  return (
    <section>
      <div className="page-header">
        <h1>Choose your Pokémon</h1>
        <p>
          Browse Pokémon from the public PokeAPI, open details, and build your roster for
          battle.
        </p>
      </div>

      {error && <ErrorState message={error} />}

      <div className="card-grid">
        {pokemon.map((item) => (
          <PokemonCard key={item.id} pokemon={item} />
        ))}
      </div>
    </section>
  );
}

export default HomePage;
