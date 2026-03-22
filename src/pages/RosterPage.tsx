import PokemonCard from '../components/PokemonCard';
import { useRoster } from '../context/RosterContext';

function RosterPage() {
  const { roster, removeFromRoster } = useRoster();

  return (
    <section>
      <div className="page-header">
        <h1>My Roster</h1>
        <p>
          Currently selected Pokémon are stored in localStorage for now. The backend part can
          later move this to the database if needed.
        </p>
      </div>

      <div className="helper-text">Roster size: {roster.length} / 6</div>

      {roster.length === 0 ? (
        <div className="card" style={{ marginTop: '1rem' }}>
          <p>You have not added any Pokémon yet. Start from Home and build your team.</p>
        </div>
      ) : (
        <div className="card-grid" style={{ marginTop: '1rem' }}>
          {roster.map((pokemon) => (
            <PokemonCard
              key={pokemon.id}
              pokemon={pokemon}
              action={
                <button
                  className="danger-btn"
                  onClick={() => removeFromRoster(pokemon.id)}
                  type="button"
                >
                  Remove
                </button>
              }
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default RosterPage;
