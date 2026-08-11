// Local, dependency free "database" for the API + DB layer demo.
//
// Real projects point this at Postgres/MySQL/Mongo. This repo uses sql.js
// (SQLite compiled to WebAssembly, pure JavaScript, no native build step)
// so the DB assertion pattern in tests/db runs on any machine or CI runner
// with zero external services, credentials, or compilers required.
const initSqlJs = require('sql.js');

let dbPromise = null;

async function getDb() {
  if (dbPromise) return dbPromise;

  dbPromise = initSqlJs().then((SQL) => {
    const raw = new SQL.Database();
    raw.run(`
      CREATE TABLE IF NOT EXISTS orders (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        customer_id TEXT NOT NULL,
        amount REAL NOT NULL,
        status TEXT NOT NULL,
        created_at TEXT NOT NULL
      );
    `);
    return wrap(raw);
  });

  return dbPromise;
}

function wrap(raw) {
  return {
    run(sql, params = []) {
      raw.run(sql, params);
    },
    get(sql, params = []) {
      const stmt = raw.prepare(sql);
      stmt.bind(params);
      const row = stmt.step() ? stmt.getAsObject() : null;
      stmt.free();
      return row;
    },
    all(sql, params = []) {
      const stmt = raw.prepare(sql);
      stmt.bind(params);
      const rows = [];
      while (stmt.step()) rows.push(stmt.getAsObject());
      stmt.free();
      return rows;
    },
  };
}

// Test isolation helper: wipe every table between test files that need a clean slate.
async function resetDb() {
  const db = await getDb();
  db.run('DELETE FROM orders;');
}

module.exports = { getDb, resetDb };
