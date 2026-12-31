# Capacitor Data Storage SQLite Plugin

Store key and value strings in SQLite from your Capacitor app, with multiple stores and tables and optional encryption on iOS and Android. A simple, persistent alternative to localStorage.

`@capgo/capacitor-data-storage-sqlite` is a Capacitor plugin for iOS, Android and Web, usable in Ionic and plain Capacitor apps.

<a href="https://capgo.app/?ref=plugin_data_storage_sqlite"><img src="https://capgo.app/readme-banner.svg?repo=Cap-go/capacitor-data-storage-sqlite" alt="Capgo - Build Capacitor apps with AI, ship updates instantly" /></a>

<div align="center">
  <p><b>Capgo</b>: push fixes to your Capacitor users in minutes, build signed iOS and Android apps without a Mac, and roll back in one click.</p>
  <h2><a href="https://capgo.app/register/?ref=plugin_data_storage_sqlite">➡️ Get started for free</a></h2>
  <p>14-day free trial</p>
</div>

> 🤖 **Building with an AI coding agent?** Install [Capgo skills](https://capgo.app/skills/?ref=plugin_data_storage_sqlite) so Claude Code, Codex, Cursor, Copilot, or Gemini CLI know how to install and use `@capgo/capacitor-data-storage-sqlite` in your Capacitor app: `npx skills add Cap-go/capgo-skills`. Then ask your agent: *"Add @capgo/capacitor-data-storage-sqlite to my Capacitor app and wire it up."* [Agent setup guides](https://capgo.app/agents/?ref=plugin_data_storage_sqlite) · [Hosted MCP](https://capgo.app/docs/ai/mcp/?ref=plugin_data_storage_sqlite)

<p align="center">
  <img src="https://raw.githubusercontent.com/Cap-go/capacitor-data-storage-sqlite/main/assets/github-social-preview.png" alt="@capgo/capacitor-data-storage-sqlite for Capacitor apps" width="300" />
</p>

## Built and maintained with AI

We build, improve and fix our plugins with heavy use of AI, so issues usually get fixed in under a day and pull requests get feedback the same day. A human still reviews, tests and merges 50+ pull requests daily.

- Most plugin issues get a fix pull request the same day, often within a couple of hours, and are usually resolved in one to two days.
- Every pull request goes through our AI review system, usually within minutes.
- Our AI pre-checks tests, code review, conventions and security, then a human reviews, tests and merges.
- A human, Martin, reviews, tests and merges 50+ pull requests every day.
- In the last 90 days, 95% of plugin issues were resolved.

[Learn more about how we build with AI](https://capgo.app/docs/plugins/ai-engineering/)

## Key features

- **Key value API**: `set()`, `get()`, `remove()`, `clear()`, `iskey()`, `keys()`, `values()` and `keysvalues()`.
- **Stores and tables**: `openStore()`, `setTable()`, `tables()`, `deleteTable()` and `deleteStore()`.
- **Encryption**: optional encrypted stores on iOS and Android via SQLCipher.
- **JSON import and export**: `importFromJson()`, `isJsonValid()` and `exportToJson()`.
- **Filtering**: `filtervalues()` returns values for keys that match a filter.
- **Platforms**: iOS, Android and Web. Web stores data in the browser with the same key value API. Electron source is in the repo, but the published npm package does not ship a built Electron implementation yet.

<p align="center"><br><img src="https://user-images.githubusercontent.com/236501/85893648-1c92e880-b7a8-11ea-926d-95355b8175c7.png" alt="Capacitor Data Storage SQLite plugin logo" width="128" height="128" /></p>
<h3 align="center">DATA STORAGE SQLITE</h3>
<p align="center"><strong><code>@capgo/capacitor-data-storage-sqlite</code></strong></p>
<br>
<!-- Note from the Owner - Start -->
<p align="center" style="font-size:50px;color:red"><strong>Note from the Owner</strong></p>
<!-- Note from the Owner - End -->
<br>
<!-- Message below Note from the Owner - Start -->
<p align="left" style="font-size:47px">This Plugin has been transferred to Capgo org after his original creator <a href="https://github.com/jepiqueau">@jepiqueau</a> decide to retire. 
<br>We will forever be thankful for the work he did.</p>
<br>
<p align="center">
  Capacitor Data Storage SQlite Plugin is a custom Native Capacitor plugin providing a key-value permanent store for simple data of <strong>type string only</strong> to SQLite on IOS, Android and Electron platforms and to IndexDB for the Web platform.</p>

<a id="why-data-storage-sqlite"></a>

## Why use the Capacitor Data Storage SQLite plugin?

A maintained, community-driven plugin providing simple key-value storage backed by SQLite. Originally created by @jepiqueau and now maintained by Capgo:

- **Simple API** - Easy key-value storage interface for string data
- **Cross-platform** - Works on iOS, Android, Electron, and Web (IndexedDB)
- **SQLite backing** - Reliable, encrypted storage on native platforms
- **Import/Export** - JSON import/export for data migration
- **Multi-table support** - Organize data across multiple tables

Perfect for apps needing simple, reliable local storage without complex SQL queries.

<p align="center">
  <img src="https://img.shields.io/maintenance/yes/2024?style=flat-square" alt="Maintenance status badge" />
  <a href="https://github.com/Cap-go/capacitor-data-storage-sqlite/actions?query=workflow%3A%22CI%22"><img src="https://img.shields.io/github/workflow/status/Cap-go/capacitor-data-storage-sqlite/CI?style=flat-square" alt="CI status badge" /></a>
  <a href="https://www.npmjs.com/package/Cap-go/capacitor-data-storage-sqlite"><img src="https://img.shields.io/npm/l/capacitor-data-storage-sqlite.svg?style=flat-square" alt="NPM license badge" /></a>
<br>
  <a href="https://www.npmjs.com/package/Cap-go/capacitor-data-storage-sqlite"><img src="https://img.shields.io/npm/dw/capacitor-data-storage-sqlite?style=flat-square" alt="NPM weekly downloads badge" /></a>
  <a href="https://www.npmjs.com/package/Cap-go/capacitor-data-storage-sqlite"><img src="https://img.shields.io/npm/v/capacitor-data-storage-sqlite?style=flat-square" alt="NPM version badge" /></a>
<!-- ALL-CONTRIBUTORS-BADGE:START - Do not remove or modify this section -->
<a href="#contributors-"><img src="https://img.shields.io/badge/all%20contributors-4-orange?style=flat-square" alt="All contributors badge" /></a>
<!-- ALL-CONTRIBUTORS-BADGE:END -->
</p>

## Maintainers

| Maintainer        | GitHub                                    | Social |
| ----------------- | ----------------------------------------- | ------ |
| Martin Donadieu   | [riderx](https://github.com/riderx)       |        |
| Quéau Jean Pierre | [jepiqueau](https://github.com/jepiqueau) |        |

## Browser Support

The plugin follows the guidelines from the `Capacitor Team`,

- [Capacitor Browser Support](https://capacitorjs.com/docs/v3/web#browser-support)

meaning that it will not work in IE11 without additional JavaScript transformations, e.g. with [Babel](https://babeljs.io/).

## Documentation

Read the full [Capacitor Data Storage SQLite plugin documentation](https://capgo.app/docs/plugins/data-storage-sqlite/) on the Capgo docs.

<a id="compatibility"></a>

## Capacitor version compatibility

| Plugin version | Capacitor compatibility | Maintained |
| -------------- | ----------------------- | ---------- |
| v9.\*.\* | v9.\*.\* | ✅ |
| v8.\*.\* | v8.\*.\* | On demand |
| v7.\*.\*       | v7.\*.\*                | On demand   |
| v6.\*.\*       | v6.\*.\*                | ❌          |
| v5.\*.\*       | v5.\*.\*                | ❌          |

> **Note:** The major version of this plugin follows the major version of Capacitor. Use the version that matches your Capacitor installation (e.g., plugin v9 for Capacitor 9). Only the latest major version is actively maintained.

<a id="installation"></a>

## Install the Capacitor Data Storage SQLite plugin

You can use our AI-Assisted Setup to install the plugin. Add the Capgo skills to your AI tool using the following command:

```bash
npx skills add https://github.com/cap-go/capacitor-skills --skill capacitor-plugins
```

Then use the following prompt:

```text
Use the `capacitor-plugins` skill from `cap-go/capacitor-skills` to install the `@capgo/capacitor-data-storage-sqlite` plugin in my project.
```

If you prefer Manual Setup, install the plugin by running the following commands and follow the platform-specific instructions below:

```bash
npm install --save @capgo/capacitor-data-storage-sqlite
npx cap sync
```

- On iOS, no further steps are needed.

- On Android, no further steps are needed.

- On Web, 
```bash
npm install --save localforage
```

- On Electron
```bash
npm install --save @capacitor-community/electron
npx cap add @capacitor-community/electron
```
Go to the Electron folder of your application

```bash
cd electron
npm install --save sqlite3
npm install --save-dev @types/sqlite3
npm run build
cd ..
npx cap sync @capacitor-community/electron
```

Then build YOUR_APPLICATION

```
npm run build
npx cap copy
npx cap copy @capacitor-community/electron
npx cap open ios
npx cap open android
npx cap open @capacitor-community/electron
ionic serve
```

## Configuration

No configuration required for this plugin

## Supported methods

| Name                         | Android | iOS | Electron | Web |
| :--------------------------- | :------ | :-- | :------- | :-- |
| openStore (non-encrypted DB) | ✅      | ✅  | ✅       | ✅  |
| openStore (encrypted DB)     | ✅      | ✅  | ❌       | ❌  |
| closeStore                   | ✅      | ✅  | ✅       | ❌  |
| isStoreOpen                  | ✅      | ✅  | ✅       | ❌  |
| isStoreExists                | ✅      | ✅  | ✅       | ❌  |
| deleteStore                  | ✅      | ✅  | ✅       | ❌  |
| setTable                     | ✅      | ✅  | ✅       | ✅  |
| set                          | ✅      | ✅  | ✅       | ✅  |
| get                          | ✅      | ✅  | ✅       | ✅  |
| iskey                        | ✅      | ✅  | ✅       | ✅  |
| keys                         | ✅      | ✅  | ✅       | ✅  |
| values                       | ✅      | ✅  | ✅       | ✅  |
| filtervalues                 | ✅      | ✅  | ✅       | ✅  |
| keysvalues                   | ✅      | ✅  | ✅       | ✅  |
| remove                       | ✅      | ✅  | ✅       | ✅  |
| clear                        | ✅      | ✅  | ✅       | ✅  |
| isTable                      | ✅      | ✅  | ✅       | ✅  |
| tables                       | ✅      | ✅  | ✅       | ✅  |
| deleteTable                  | ✅      | ✅  | ✅       | ❌  |
| isJsonValid                  | ✅      | ✅  | ✅       | ✅  |
| importFromJson               | ✅      | ✅  | ✅       | ✅  |
| exportToJson                 | ✅      | ✅  | ✅       | ✅  |

<a id="documentation-1"></a>

## API and usage guides

- [API_Documentation](docs/API.md)

- [USAGE_Documentation](docs/USAGE.md)

## Applications demonstrating the use of the plugin

### Ionic/Angular

- [angular-data-storage-sqlite-app-starter](https://github.com/Cap-go/angular-data-storage-sqlite-app-starter)

### Ionic/React

- [react-data-storage-sqlite-app-starter](https://github.com/Cap-go/react-data-storage-sqlite-app-starter)

### React

- [react-datastoragesqlite-app](https://github.com/Cap-go/react-datastoragesqlite-app)

### Ionic/Vue

- [vue-data-storage-sqlite-app-starter](https://github.com/Cap-go/vue-data-storage-sqlite-app-starter)

### Vue

- [vue-datastoragesqlite-app](https://github.com/Cap-go/vue-datastoragesqlite-app)

## Usage

- [see capacitor documentation](https://capacitor.ionicframework.com/docs/getting-started/with-ionic)

- [see USAGE_Documentation](https://github.com/Cap-go/capacitor-data-storage-sqlite/blob/master/docs/USAGE.md)

## Dependencies

The IOS & Android code use SQLCipher allowing for database encryption. 
The Android code is now based on `androidx.sqlite`. The database is not closed anymore after each transaction for performance improvement.
You must manage the `close` of the database before opening a new database.
The Web code use `localforage` package to store the datastore in the Browser.
The Electron code use `sqlite3`package


## Database encryption passphrases

On **iOS** and **Android**, encrypted stores use SQLCipher passphrases from the plugin `Global` defaults (`test secret` / `test new secret`) unless you configure your own.

**Recommended (Capacitor CLI apps):** set passphrases in `capacitor.config.ts` so they are not patched inside `node_modules`:

```ts
import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  plugins: {
    CapgoCapacitorDataStorageSqlite: {
      encryptionSecret: 'my-production-passphrase',
      encryptionNewSecret: 'my-next-passphrase',
    },
  },
};

export default config;
```

Then use `openStore` with `encrypted: true` and `mode` set to `secret`, `encryption`, or `newsecret` as described in the API docs.

**Advanced:** the built-in defaults live in the plugin package (not in your `android/` app tree):

- Android: `node_modules/@capgo/capacitor-data-storage-sqlite/android/src/main/java/com/jeep/plugin/capacitor/capgocapacitordatastoragesqlite/cdssUtils/Global.java`
- iOS: `node_modules/@capgo/capacitor-data-storage-sqlite/ios/Sources/CapgoCapacitorDataStorageSqlitePlugin/Global.swift`

Avoid editing those files directly; they are overwritten on install. Prefer `capacitor.config` or a fork of the plugin.

To open an encrypted `.db` in a desktop SQLCipher tool, use the same passphrase you configured as `encryptionSecret` (or the current secret after a `newsecret` rekey).


## Migrating from v8 to v9

v9 of `@capgo/capacitor-data-storage-sqlite` targets Capacitor 9. Update Capacitor and this plugin together, then sync the native projects:

```bash
npm install @capacitor/core@^9.0.0 @capacitor/cli@^9.0.0 @capacitor/ios@^9.0.0 @capacitor/android@^9.0.0 @capgo/capacitor-data-storage-sqlite@^9.0.0
npx cap sync
```

Capacitor 9 needs Node.js 24+, iOS 16+ (Xcode 27) and Android minSdk 26 / compileSdk 37. Follow the official [Capacitor 9 update guide](https://capacitorjs.com/docs/updating/9-0) for the app side changes.

No plugin API was removed: the JavaScript API of v9 is the same as v8.

## Contributors ✨

Thanks goes to these wonderful people ([emoji key](https://allcontributors.org/docs/en/emoji-key)):

<!-- ALL-CONTRIBUTORS-LIST:START - Do not remove or modify this section -->
<!-- prettier-ignore-start -->
<!-- markdownlint-disable -->
<table>
  <tr>
    <td align="center"><a href="https://github.com/jepiqueau"><img src="https://avatars3.githubusercontent.com/u/16580653?v=4" width="100px;" alt="Contributor avatar"/><br /><sub><b>Jean Pierre Quéau</b></sub></a><br /><a href="https://github.com/capacitor-data-storage-sqlite/commits?author=jepiqueau" title="Code">💻</a></td>
    <td align="center"><a href="https://github.com/mwpb"><img src="https://avatars.githubusercontent.com/u/12957941?v=4" width="100px;" alt="Contributor avatar"/><br /><sub><b>Matthew Burke</b></sub></a><br /><a href="https://github.com/capacitor-data-storage-sqlite/commits?author=jepiqueau" title="Documentation">📖</a></td>    
    <td align="center"><a href="https://github.com/mwpb"><img src="https://avatars.githubusercontent.com/u/1745820?v=4" width="100px;" alt="Contributor avatar"/><br /><sub><b>Kevin van Schaijk</b></sub></a><br /><a href="https://github.com/capacitor-data-storage-sqlite/commits?author=jepiqueau" title="Code">💻</a></td>  
    <td align="center"><a href="https://github.com/garbit"><img src="https://avatars.githubusercontent.com/u/555396?v=4" width="100px;" alt="Contributor avatar"/><br /><sub><b>Andy Garbett</b></sub></a><br /><a href="https://github.com/capacitor-data-storage-sqlite/commits?author=jepiqueau" title="Documentation">📖</a></td>    
     
  </tr>
</table>

<!-- markdownlint-enable -->
<!-- prettier-ignore-end -->

<!-- capgo-related-plugins:start -->
## Related Capgo Plugins

### Need more features? Full-suite Capgo plugins

This plugin is a focused, lightweight package. If you need a broader native feature set in one plugin:

- [`@capgo/capacitor-fast-sql`](https://github.com/Cap-go/capacitor-fast-sql) ([docs](https://capgo.app/docs/plugins/fast-sql/)) — Need more than Persistent native SQLite-backed storage on iOS, Android, and Web? `@capgo/capacitor-fast-sql` includes this plus Arbitrary relational SQL queries, indexes, joins, transactions with isolation levels, BLOBs, and high-throughput local HTTP transport for large/sync datasets.

<!-- capgo-related-plugins:end -->

## Capacitor Data Storage SQLite plugin API

<docgen-index>

* [`openStore(...)`](#openstore)
* [`closeStore(...)`](#closestore)
* [`isStoreOpen(...)`](#isstoreopen)
* [`isStoreExists(...)`](#isstoreexists)
* [`deleteStore(...)`](#deletestore)
* [`setTable(...)`](#settable)
* [`set(...)`](#set)
* [`get(...)`](#get)
* [`remove(...)`](#remove)
* [`clear()`](#clear)
* [`iskey(...)`](#iskey)
* [`keys()`](#keys)
* [`values()`](#values)
* [`filtervalues(...)`](#filtervalues)
* [`keysvalues()`](#keysvalues)
* [`isTable(...)`](#istable)
* [`tables()`](#tables)
* [`deleteTable(...)`](#deletetable)
* [`importFromJson(...)`](#importfromjson)
* [`isJsonValid(...)`](#isjsonvalid)
* [`exportToJson()`](#exporttojson)
* [`vacuum()`](#vacuum)
* [`getPluginVersion()`](#getpluginversion)
* [Interfaces](#interfaces)
* [Type Aliases](#type-aliases)

</docgen-index>

<docgen-api>
<!--Update the source file JSDoc comments and rerun docgen to update the docs below-->

### openStore(...)

```typescript
openStore(options: capOpenStorageOptions) => Promise<void>
```

Open a store

| Param         | Type                                                                    | Description                                                  |
| ------------- | ----------------------------------------------------------------------- | ------------------------------------------------------------ |
| **`options`** | <code><a href="#capopenstorageoptions">capOpenStorageOptions</a></code> | : <a href="#capopenstorageoptions">capOpenStorageOptions</a> |

**Since:** 0.0.1

--------------------


### closeStore(...)

```typescript
closeStore(options: capStorageOptions) => Promise<void>
```

Close the Store

| Param         | Type                                                            | Description                                          |
| ------------- | --------------------------------------------------------------- | ---------------------------------------------------- |
| **`options`** | <code><a href="#capstorageoptions">capStorageOptions</a></code> | : <a href="#capstorageoptions">capStorageOptions</a> |

**Since:** 3.0.0

--------------------


### isStoreOpen(...)

```typescript
isStoreOpen(options: capStorageOptions) => Promise<capDataStorageResult>
```

Check if the Store is opened

| Param         | Type                                                            | Description                                          |
| ------------- | --------------------------------------------------------------- | ---------------------------------------------------- |
| **`options`** | <code><a href="#capstorageoptions">capStorageOptions</a></code> | : <a href="#capstorageoptions">capStorageOptions</a> |

**Returns:** <code>Promise&lt;<a href="#capdatastorageresult">capDataStorageResult</a>&gt;</code>

**Since:** 3.0.0

--------------------


### isStoreExists(...)

```typescript
isStoreExists(options: capStorageOptions) => Promise<capDataStorageResult>
```

Check if the Store exists

| Param         | Type                                                            | Description                                          |
| ------------- | --------------------------------------------------------------- | ---------------------------------------------------- |
| **`options`** | <code><a href="#capstorageoptions">capStorageOptions</a></code> | : <a href="#capstorageoptions">capStorageOptions</a> |

**Returns:** <code>Promise&lt;<a href="#capdatastorageresult">capDataStorageResult</a>&gt;</code>

**Since:** 3.0.0

--------------------


### deleteStore(...)

```typescript
deleteStore(options: capOpenStorageOptions) => Promise<void>
```

Delete a store

| Param         | Type                                                                    | Description                                                  |
| ------------- | ----------------------------------------------------------------------- | ------------------------------------------------------------ |
| **`options`** | <code><a href="#capopenstorageoptions">capOpenStorageOptions</a></code> | : <a href="#capopenstorageoptions">capOpenStorageOptions</a> |

**Since:** 0.0.1

--------------------


### setTable(...)

```typescript
setTable(options: capTableStorageOptions) => Promise<void>
```

Set or Add a table to an existing store

| Param         | Type                                                                      | Description                                                    |
| ------------- | ------------------------------------------------------------------------- | -------------------------------------------------------------- |
| **`options`** | <code><a href="#captablestorageoptions">capTableStorageOptions</a></code> | : <a href="#captablestorageoptions">capTableStorageOptions</a> |

**Since:** 0.0.1

--------------------


### set(...)

```typescript
set(options: capDataStorageOptions) => Promise<void>
```

Store a data with given key and value

| Param         | Type                                                                    | Description                                                  |
| ------------- | ----------------------------------------------------------------------- | ------------------------------------------------------------ |
| **`options`** | <code><a href="#capdatastorageoptions">capDataStorageOptions</a></code> | : <a href="#capdatastorageoptions">capDataStorageOptions</a> |

**Since:** 0.0.1

--------------------


### get(...)

```typescript
get(options: capDataStorageOptions) => Promise<capValueResult>
```

Retrieve a data value for a given data key

| Param         | Type                                                                    | Description                                                  |
| ------------- | ----------------------------------------------------------------------- | ------------------------------------------------------------ |
| **`options`** | <code><a href="#capdatastorageoptions">capDataStorageOptions</a></code> | : <a href="#capdatastorageoptions">capDataStorageOptions</a> |

**Returns:** <code>Promise&lt;<a href="#capvalueresult">capValueResult</a>&gt;</code>

**Since:** 0.0.1

--------------------


### remove(...)

```typescript
remove(options: capDataStorageOptions) => Promise<void>
```

Remove a data with given key

| Param         | Type                                                                    | Description                                                  |
| ------------- | ----------------------------------------------------------------------- | ------------------------------------------------------------ |
| **`options`** | <code><a href="#capdatastorageoptions">capDataStorageOptions</a></code> | : <a href="#capdatastorageoptions">capDataStorageOptions</a> |

**Since:** 0.0.1

--------------------


### clear()

```typescript
clear() => Promise<void>
```

Clear the Data Store (delete all keys)

**Since:** 0.0.1

--------------------


### iskey(...)

```typescript
iskey(options: capDataStorageOptions) => Promise<capDataStorageResult>
```

Check if a data key exists

| Param         | Type                                                                    | Description                                                  |
| ------------- | ----------------------------------------------------------------------- | ------------------------------------------------------------ |
| **`options`** | <code><a href="#capdatastorageoptions">capDataStorageOptions</a></code> | : <a href="#capdatastorageoptions">capDataStorageOptions</a> |

**Returns:** <code>Promise&lt;<a href="#capdatastorageresult">capDataStorageResult</a>&gt;</code>

**Since:** 0.0.1

--------------------


### keys()

```typescript
keys() => Promise<capKeysResult>
```

Get the data key list

**Returns:** <code>Promise&lt;<a href="#capkeysresult">capKeysResult</a>&gt;</code>

**Since:** 0.0.1

--------------------


### values()

```typescript
values() => Promise<capValuesResult>
```

Get the data value list

**Returns:** <code>Promise&lt;<a href="#capvaluesresult">capValuesResult</a>&gt;</code>

**Since:** 0.0.1

--------------------


### filtervalues(...)

```typescript
filtervalues(options: capFilterStorageOptions) => Promise<capValuesResult>
```

Get the data value list for filter keys

| Param         | Type                                                                        | Description                                                      |
| ------------- | --------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| **`options`** | <code><a href="#capfilterstorageoptions">capFilterStorageOptions</a></code> | : <a href="#capfilterstorageoptions">capFilterStorageOptions</a> |

**Returns:** <code>Promise&lt;<a href="#capvaluesresult">capValuesResult</a>&gt;</code>

**Since:** 2.4.2

--------------------


### keysvalues()

```typescript
keysvalues() => Promise<capKeysValuesResult>
```

Get the data key/value pair list

**Returns:** <code>Promise&lt;<a href="#capkeysvaluesresult">capKeysValuesResult</a>&gt;</code>

**Since:** 0.0.1

--------------------


### isTable(...)

```typescript
isTable(options: capTableStorageOptions) => Promise<capDataStorageResult>
```

Check if a table exists

| Param         | Type                                                                      | Description                                                    |
| ------------- | ------------------------------------------------------------------------- | -------------------------------------------------------------- |
| **`options`** | <code><a href="#captablestorageoptions">capTableStorageOptions</a></code> | : <a href="#captablestorageoptions">capTableStorageOptions</a> |

**Returns:** <code>Promise&lt;<a href="#capdatastorageresult">capDataStorageResult</a>&gt;</code>

**Since:** 3.0.0

--------------------


### tables()

```typescript
tables() => Promise<capTablesResult>
```

Get the table list for the current store

**Returns:** <code>Promise&lt;<a href="#captablesresult">capTablesResult</a>&gt;</code>

**Since:** 3.0.0

--------------------


### deleteTable(...)

```typescript
deleteTable(options: capTableStorageOptions) => Promise<void>
```

Delete a table

| Param         | Type                                                                      | Description                                                    |
| ------------- | ------------------------------------------------------------------------- | -------------------------------------------------------------- |
| **`options`** | <code><a href="#captablestorageoptions">capTableStorageOptions</a></code> | : <a href="#captablestorageoptions">capTableStorageOptions</a> |

**Since:** 3.0.0

--------------------


### importFromJson(...)

```typescript
importFromJson(options: capStoreImportOptions) => Promise<capDataStorageChanges>
```

Import a database From a JSON

| Param         | Type                                                                    |
| ------------- | ----------------------------------------------------------------------- |
| **`options`** | <code><a href="#capstoreimportoptions">capStoreImportOptions</a></code> |

**Returns:** <code>Promise&lt;<a href="#capdatastoragechanges">capDataStorageChanges</a>&gt;</code>

**Since:** 3.2.0

--------------------


### isJsonValid(...)

```typescript
isJsonValid(options: capStoreImportOptions) => Promise<capDataStorageResult>
```

Check the validity of a JSON Object

| Param         | Type                                                                    |
| ------------- | ----------------------------------------------------------------------- |
| **`options`** | <code><a href="#capstoreimportoptions">capStoreImportOptions</a></code> |

**Returns:** <code>Promise&lt;<a href="#capdatastorageresult">capDataStorageResult</a>&gt;</code>

**Since:** 3.2.0

--------------------


### exportToJson()

```typescript
exportToJson() => Promise<capStoreJson>
```

Export the given database to a JSON Object

**Returns:** <code>Promise&lt;<a href="#capstorejson">capStoreJson</a>&gt;</code>

**Since:** 3.2.0

--------------------


### vacuum()

```typescript
vacuum() => Promise<void>
```

Rebuild the current SQLite store to reclaim unused disk space.

**Since:** 8.0.32

--------------------


### getPluginVersion()

```typescript
getPluginVersion() => Promise<{ version: string; }>
```

Get the native Capacitor plugin version

**Returns:** <code>Promise&lt;{ version: string; }&gt;</code>

--------------------


### Interfaces


#### capOpenStorageOptions

| Prop             | Type                                                                | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| ---------------- | ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **`database`**   | <code>string</code>                                                 | The storage database name                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| **`table`**      | <code>string</code>                                                 | The storage table name                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| **`encrypted`**  | <code>boolean</code>                                                | Set to true for database encryption                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| **`mode`**       | <code>string</code>                                                 | Set the mode for database encryption on iOS and Android. - `encryption`: encrypt an existing plaintext database with the configured passphrase - `secret`: open or create an encrypted database with the configured passphrase - `newsecret`: rekey an encrypted database from `encryptionSecret` to `encryptionNewSecret` Passphrases are set in `capacitor.config` under `plugins.CapgoCapacitorDataStorageSqlite` (see {@link CapgoCapacitorDataStorageSqliteConfig}). Defaults are defined in the plugin's `Global` sources if you do not configure them. |
| **`autoVacuum`** | <code><a href="#capsqliteautovacuum">capSQLiteAutoVacuum</a></code> | Set the SQLite auto_vacuum mode for the store. Use `none`/`0`, `full`/`1`, or `incremental`/`2`. iOS, Android, and Electron only. Web ignores this option.                                                                                                                                                                                                                                                                                                                                                                                                    |


#### capStorageOptions

| Prop           | Type                | Description      |
| -------------- | ------------------- | ---------------- |
| **`database`** | <code>string</code> | The storage name |


#### capDataStorageResult

| Prop          | Type                 | Description                                   |
| ------------- | -------------------- | --------------------------------------------- |
| **`result`**  | <code>boolean</code> | result set to true when successful else false |
| **`message`** | <code>string</code>  | a returned message                            |


#### capTableStorageOptions

| Prop        | Type                | Description            |
| ----------- | ------------------- | ---------------------- |
| **`table`** | <code>string</code> | The storage table name |


#### capDataStorageOptions

| Prop        | Type                | Description                  |
| ----------- | ------------------- | ---------------------------- |
| **`key`**   | <code>string</code> | The data name                |
| **`value`** | <code>string</code> | The data value when required |


#### capValueResult

| Prop        | Type                | Description                         |
| ----------- | ------------------- | ----------------------------------- |
| **`value`** | <code>string</code> | the data value for a given data key |


#### capKeysResult

| Prop       | Type                  | Description                   |
| ---------- | --------------------- | ----------------------------- |
| **`keys`** | <code>string[]</code> | the data key list as an Array |


#### capValuesResult

| Prop         | Type                  | Description                      |
| ------------ | --------------------- | -------------------------------- |
| **`values`** | <code>string[]</code> | the data values list as an Array |


#### capFilterStorageOptions

| Prop         | Type                | Description                                                                                                                     |
| ------------ | ------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| **`filter`** | <code>string</code> | The filter data for filtering keys ['%filter', 'filter', 'filter%'] for [starts with filter, contains filter, ends with filter] |


#### capKeysValuesResult

| Prop             | Type               | Description                                                        |
| ---------------- | ------------------ | ------------------------------------------------------------------ |
| **`keysvalues`** | <code>any[]</code> | the data keys/values list as an Array of {key:string,value:string} |


#### capTablesResult

| Prop         | Type                  | Description                 |
| ------------ | --------------------- | --------------------------- |
| **`tables`** | <code>string[]</code> | the tables list as an Array |


#### capDataStorageChanges

| Prop          | Type                | Description                                          |
| ------------- | ------------------- | ---------------------------------------------------- |
| **`changes`** | <code>number</code> | the number of changes from an importFromJson command |


#### capStoreImportOptions

| Prop             | Type                | Description                   |
| ---------------- | ------------------- | ----------------------------- |
| **`jsonstring`** | <code>string</code> | Set the JSON object to import |


#### capStoreJson

| Prop         | Type                                            | Description           |
| ------------ | ----------------------------------------------- | --------------------- |
| **`export`** | <code><a href="#jsonstore">JsonStore</a></code> | an export JSON object |


#### JsonStore

| Prop            | Type                     | Description                                                  |
| --------------- | ------------------------ | ------------------------------------------------------------ |
| **`database`**  | <code>string</code>      | The database name                                            |
| **`encrypted`** | <code>boolean</code>     | Set to true (database encryption) / false iOS & Android only |
| **`tables`**    | <code>JsonTable[]</code> | * Array of Table (<a href="#jsontable">JsonTable</a>)        |


#### JsonTable

| Prop         | Type                                 | Description                                                                    |
| ------------ | ------------------------------------ | ------------------------------------------------------------------------------ |
| **`name`**   | <code>string</code>                  | The database name                                                              |
| **`values`** | <code>capDataStorageOptions[]</code> | * Array of Values (<a href="#capdatastorageoptions">capDataStorageOptions</a>) |


### Type Aliases


#### capSQLiteAutoVacuum

<code>'none' | 'full' | 'incremental' | 0 | 1 | 2</code>

</docgen-api>

<!-- ALL-CONTRIBUTORS-LIST:END -->

This project follows the [all-contributors](https://github.com/all-contributors/all-contributors) specification. Contributions of any kind welcome!

<p align="left" style="font-size:47px">Retirement message of @jepiqueau --></p>
<br>
<p align="left">
I have been dedicated to developing and maintaining this plugin for many years since the inception of Ionic Capacitor. Now, at 73+ years old, and with my MacBook Pro becoming obsolete for running Capacitor 6 for iOS, I have made the decision to cease maintenance of the plugin. If anyone wishes to take ownership of this plugin, they are welcome to do so.  
</p>
<br>
<p align="left">
It has been a great honor to be part of this development journey alongside the developer community. I am grateful to see many of you following me on this path and incorporating the plugin into your applications. Your comments and suggestions have motivated me to continuously improve it.  
</p>
<br>
<p align="left">
I have made this decision due to several family-related troubles that require my full attention and time. Therefore, I will not be stepping back. Thank you to all of you for your support.
</p>
<br>
<p align="left" style="font-size:47px">End <--</p>
<!-- Message below Note from the Owner - End -->
<br>

