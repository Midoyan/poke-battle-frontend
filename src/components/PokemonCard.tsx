import { Link } from 'react-router-dom';
import type { PokemonDetails, PokemonListItem } from '../types/pokemon';
import { capitalize, formatPokemonId } from '../utils/format';

type PokemonCardProps = {
  pokemon: PokemonListItem | PokemonDetails;
  action?: React.ReactNode;
};

function PokemonCard({ pokemon, action }: PokemonCardProps) {
  return (
    <article className="card pokemon-card">
      <div className="pokemon-image-wrap">
        <img src={pokemon.image} alt={pokemon.name} width="180" height="180" />
      </div>

      <div className="pokemon-meta">
        <div>
          <div className="muted">{formatPokemonId(pokemon.id)}</div>
          <h3>{capitalize(pokemon.name)}</h3>
        </div>
      </div>

      {'types' in pokemon && (
        <div className="pill-row">
          {pokemon.types.map((type) => (
            <span className="pill" key={type}>
              {capitalize(type)}
            </span>
          ))}
        </div>
      )}

      <div className="button-row">
        <Link className="secondary-btn" to={`/pokemon/${pokemon.id}`}>
          View details
        </Link>
        {action}
      </div>
    </article>
  );
}

export default PokemonCard;
