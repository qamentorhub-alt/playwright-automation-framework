// Standalone seed script: `npm run db:seed`.
// Demonstrates seeding test data outside of a test run, so a suite never
// depends on leftover state from a previous run (Curriculum Session 15).
const { getDb, resetDb } = require('./database');

async function seed() {
  await resetDb();
  const db = await getDb();

  const sampleOrders = [
    { customerId: 'cust_1001', amount: 49.0, status: 'PAID' },
    { customerId: 'cust_1002', amount: 129.5, status: 'PAID' },
    { customerId: 'cust_1003', amount: 19.99, status: 'REFUNDED' },
  ];

  for (const order of sampleOrders) {
    db.run(
      'INSERT INTO orders (customer_id, amount, status, created_at) VALUES (?, ?, ?, ?)',
      [order.customerId, order.amount, order.status, new Date().toISOString()]
    );
  }

  const rows = db.all('SELECT * FROM orders');
  console.log(`Seeded ${rows.length} orders:`);
  console.table(rows);
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
