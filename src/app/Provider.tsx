import { useState, useRef, type ReactNode } from 'react';
import { Context } from './context';
import { load, save } from '../services/storage';
import type { Data } from '../services/progress';
export default function Provider({ children }: { children: ReactNode }) {
  const [initial] = useState(load);
  const [data, setData] = useState(initial.data);
  const ref = useRef(data);
  const [warning, setWarning] = useState(initial.warning);
  function change(fn: (d: Data) => Data) {
    const previous = ref.current;
    const next = fn(previous);
    if (next === previous) return;
    ref.current = next;
    setData(next);
    setWarning(save(next, previous));
  }
  return (
    <Context.Provider value={{ data, change, warning }}>
      {children}
    </Context.Provider>
  );
}
