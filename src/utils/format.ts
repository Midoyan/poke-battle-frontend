export const capitalize = (value: string) =>
  value.charAt(0).toUpperCase() + value.slice(1);

export const formatPokemonId = (id: number) => `#${String(id).padStart(3, '0')}`;
