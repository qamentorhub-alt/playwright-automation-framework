// API services layer, order flow.
//
// In a real project, createOrderViaApi would call request.post('/api/orders', ...)
// against your backend, and the row would land in a real Postgres/MySQL database.
// This repo simulates that same contract locally with sql.js so the DB assertion
// pattern in tests/db/order-db-assertions.spec.js runs with zero external services.
const { getDb } = require('../db/database');

async function createOrderViaApi(payload) {
  const db = await getDb();
  const createdAt = new Date().toISOString();

  db.run(
    'INSERT INTO orders (customer_id, amount, status, created_at) VALUES (?, ?, ?, ?)',
    [payload.customerId, payload.amount, 'PAID', createdAt]
  );
  const { id } = db.get('SELECT last_insert_rowid() AS id');

  // Shape mirrors what a real API response would look like.
  return {
    status: 201,
    id,
    customerId: payload.customerId,
    amount: payload.amount,
    dbStatus: 'PAID',
    createdAt,
  };
}

module.exports = { createOrderViaApi };
