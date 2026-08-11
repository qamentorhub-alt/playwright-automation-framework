// DB verification layer: query the table an API call is supposed to write to,
// and assert on real field values, not only row existence
// ("200/201 proves the controller ran, not that anything actually landed" -
// Curriculum Session 18).
const { getDb } = require('../db/database');

async function getOrderById(id) {
  const db = await getDb();
  return db.get('SELECT * FROM orders WHERE id = ?', [id]);
}

async function getOrdersByCustomer(customerId) {
  const db = await getDb();
  return db.all('SELECT * FROM orders WHERE customer_id = ?', [customerId]);
}

module.exports = { getOrderById, getOrdersByCustomer };
