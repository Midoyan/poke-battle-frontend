import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { PokemonDetails } from '../types/pokemon';

const ROSTER_KEY = 'poke-battle-roster';
const MAX_ROSTER_SIZE = 6;

type RosterContextType = {
  roster: PokemonDetails[];
  addToRoster: (pokemon: PokemonDetails) => void;
  removeFromRoster: (pokemonId: number) => void;
  isInRoster: (pokemonId: number) => boolean;
};

const RosterContext = createContext<RosterContextType | undefined>(undefined);

export function RosterProvider({ children }: { children: React.ReactNode }) {
  const [roster, setRoster] = useState<PokemonDetails[]>([]);

  useEffect(() => {
    const savedRoster = localStorage.getItem(ROSTER_KEY);

    if (savedRoster) {
      setRoster(JSON.parse(savedRoster));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(ROSTER_KEY, JSON.stringify(roster));
  }, [roster]);

  const addToRoster = (pokemon: PokemonDetails) => {
    setRoster((currentRoster) => {
      const alreadyExists = currentRoster.some((item) => item.id === pokemon.id);

      if (alreadyExists || currentRoster.length >= MAX_ROSTER_SIZE) {
        return currentRoster;
      }

      return [...currentRoster, pokemon];
    });
  };

  const removeFromRoster = (pokemonId: number) => {
    setRoster((currentRoster) => currentRoster.filter((item) => item.id !== pokemonId));
  };

  const isInRoster = (pokemonId: number) =>
    roster.some((item) => item.id === pokemonId);

  const value = useMemo(
    () => ({ roster, addToRoster, removeFromRoster, isInRoster }),
    [roster],
  );

  return <RosterContext.Provider value={value}>{children}</RosterContext.Provider>;
}

export function useRoster() {
  const context = useContext(RosterContext);

  if (!context) {
    throw new Error('useRoster must be used inside RosterProvider');
  }

  return context;
}
