import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, beforeEach, vi } from 'vitest';
import { transferableAbortController } from 'node:util';

const data = new Map<string, string>();
const storage: Storage = {
  get length() {
    return data.size;
  },
  clear() {
    data.clear();
  },
  getItem(key: string) {
    return data.get(key) ?? null;
  },
  setItem(key: string, value: string) {
    data.set(String(key), String(value));
  },
  removeItem(key: string) {
    data.delete(key);
  },
  key(index: number) {
    return Array.from(data.keys())[index] ?? null;
  },
};
vi.stubGlobal('localStorage', storage);
const controller = transferableAbortController();
vi.stubGlobal('AbortController', controller.constructor);
vi.stubGlobal('AbortSignal', controller.signal.constructor);
beforeEach(() => storage.clear());
afterEach(cleanup);
