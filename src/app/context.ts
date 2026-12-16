import { createContext, useContext } from 'react';
import type { Data } from '../services/progress';
export const Context = createContext<{
  data: Data;
  change: (fn: (d: Data) => Data) => void;
  warning: string;
} | null>(null);
export function useApp() {
  const c = useContext(Context);
  if (!c) throw new Error('Missing provider');
  return c;
}
