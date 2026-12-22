import knex from 'knex';
import config from './knexfile.js';

const db = knex(config);
await db.migrate.latest();
await db.destroy();

await import('./build/index.js');
