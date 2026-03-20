import type { PokemonDetails, PokemonListItem } from '../types/pokemon';

const POKE_API_URL = 'https://pokeapi.co/api/v2';

export async function fetchPokemonList(limit = 18): Promise<PokemonListItem[]> {
  const response = await fetch(`${POKE_API_URL}/pokemon?limit=${limit}`);

  if (!response.ok) {
    throw new Error('Failed to fetch Pokémon list.');
  }

  const data = await response.json();

  return data.results.map((pokemon: { name: string; url: string }) => {
    const id = Number(pokemon.url.split('/').filter(Boolean).pop());

    return {
      id,
      name: pokemon.name,
      image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`,
    };
  });
}

export async function fetchPokemonById(id: string | number): Promise<PokemonDetails> {
  const response = await fetch(`${POKE_API_URL}/pokemon/${id}`);

  if (!response.ok) {
    throw new Error('Failed to fetch Pokémon details.');
  }

  const data = await response.json();

  return {
    id: data.id,
    name: data.name,
    image:
      data.sprites.other['official-artwork'].front_default ||
      data.sprites.front_default,
    height: data.height,
    weight: data.weight,
    types: data.types.map((item: { type: { name: string } }) => item.type.name),
    abilities: data.abilities.map(
      (item: { ability: { name: string } }) => item.ability.name,
    ),
    stats: data.stats.map(
      (item: { base_stat: number; stat: { name: string } }) => ({
        name: item.stat.name,
        value: item.base_stat,
      }),
    ),
  };
}
