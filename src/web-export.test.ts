import { afterEach, expect, it, mock, spyOn } from 'bun:test';
import localForage from 'localforage';

import { CapgoCapacitorDataStorageSqliteWeb } from './web';
import { StorageDatabaseHelper } from './web-utils/StorageDatabaseHelper';

afterEach(() => {
  mock.restore();
});

for (const fail of [false, true]) {
  it(`keeps writes on the selected table after export ${fail ? 'fails' : 'succeeds'}`, async () => {
    const writes: string[] = [];
    spyOn(StorageDatabaseHelper.prototype, 'tables').mockResolvedValue(['first', 'second']);
    spyOn(localForage, 'createInstance').mockImplementation(({ storeName = '' } = {}) => {
      return {
        async iterate(visit: (value: string, key: string) => void) {
          if (fail && storeName === 'first') throw new Error('read failed');
          visit(storeName, 'key');
        },
        async setItem() {
          writes.push(storeName);
        },
      } as unknown as LocalForage;
    });

    const plugin = new CapgoCapacitorDataStorageSqliteWeb();
    await plugin.openStore({ database: 'example', table: 'first' });
    await plugin.setTable({ table: 'second' });
    if (fail) {
      await expect(plugin.exportToJson()).rejects.toContain('read failed');
    } else {
      const result = await plugin.exportToJson();
      expect(result.export?.database).toBe('example');
      expect(result.export?.encrypted).toBe(false);
      expect(result.export?.tables).toEqual([
        { name: 'first', values: [{ key: 'key', value: 'first' }] },
        { name: 'second', values: [{ key: 'key', value: 'second' }] },
      ]);
    }

    await plugin.set({ key: 'key', value: 'updated' });
    expect(writes).toEqual(['second']);
  });
}

it('releases the discovery connection before writing to a new table after export', async () => {
  const close = mock(() => undefined);
  const open = () => {
    const request = { result: { objectStoreNames: ['first'], close }, onsuccess: () => undefined };
    queueMicrotask(() => request.onsuccess());
    return request;
  };
  const previous = Object.getOwnPropertyDescriptor(globalThis, 'window');
  Object.defineProperty(globalThis, 'window', { configurable: true, value: { indexedDB: { open } } });
  try {
    const writes: string[] = [];
    spyOn(localForage, 'createInstance').mockImplementation(({ storeName = '' } = {}) => {
      return {
        async iterate(visit: (value: string, key: string) => void) {
          visit('original', 'key');
        },
        async setItem() {
          if (storeName === 'second') expect(close).toHaveBeenCalledTimes(1);
          writes.push(storeName);
        },
      } as unknown as LocalForage;
    });

    const plugin = new CapgoCapacitorDataStorageSqliteWeb();
    await plugin.openStore({ database: 'example', table: 'first' });
    await plugin.set({ key: 'key', value: 'original' });
    await plugin.setTable({ table: 'second' });
    const result = await plugin.exportToJson();
    expect(result.export?.tables).toEqual([{ name: 'first', values: [{ key: 'key', value: 'original' }] }]);
    await plugin.set({ key: 'key', value: 'updated' });
    expect(writes).toEqual(['first', 'second']);
  } finally {
    if (previous) Object.defineProperty(globalThis, 'window', previous);
    else Reflect.deleteProperty(globalThis, 'window');
  }
});
