// DB assertions after API calls (Curriculum Session 18):
// "200/201 proves the controller ran, not that anything actually landed."
const { test, expect } = require('@playwright/test');
const { createOrderViaApi } = require('../../services/orderService');
const { getOrderById, getOrdersByCustomer } = require('../../Queries/orderQueries');
const { resetDb } = require('../../db/database');

test.beforeEach(async () => {
  await resetDb();
});

test.describe('Database assertions after API calls', () => {
  test('a paid order is correctly recorded in the database, not just 201 Created', async () => {
    const orderPayload = { customerId: 'cust_1042', amount: 49.0 };

    const response = await createOrderViaApi(orderPayload);
    expect(response.status).toBe(201);

    const row = await getOrderById(response.id);
    expect(row).not.toBeNull();
    expect(row.status).toBe('PAID');
    expect(row.amount).toBe(orderPayload.amount);
    expect(row.customer_id).toBe(orderPayload.customerId);
  });

  test('every order for a customer is queryable, not just the most recent one', async () => {
    await createOrderViaApi({ customerId: 'cust_2000', amount: 10 });
    await createOrderViaApi({ customerId: 'cust_2000', amount: 20 });
    await createOrderViaApi({ customerId: 'cust_9999', amount: 999 });

    const rows = await getOrdersByCustomer('cust_2000');
    expect(rows).toHaveLength(2);
    expect(rows.every((r) => r.customer_id === 'cust_2000')).toBe(true);
  });
});
