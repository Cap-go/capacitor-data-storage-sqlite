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
      expect(result.export?.tables).toEqual([
        { name: 'first', values: [{ key: 'key', value: 'first' }] },
        { name: 'second', values: [{ key: 'key', value: 'second' }] },
      ]);
    }

    await plugin.set({ key: 'key', value: 'updated' });
    expect(writes).toEqual(['second']);
  });
}
