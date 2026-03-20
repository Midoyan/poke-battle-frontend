export type PokemonListItem = {
  id: number;
  name: string;
  image: string;
};

export type PokemonStat = {
  name: string;
  value: number;
};

export type PokemonDetails = {
  id: number;
  name: string;
  image: string;
  height: number;
  weight: number;
  types: string[];
  abilities: string[];
  stats: PokemonStat[];
};

export type RosterPokemon = PokemonDetails;
