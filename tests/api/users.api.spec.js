// Runs in the "api" project: pure API tests, no browser page needed
// (Curriculum Session 17).
const { test, expect } = require('@playwright/test');
const { getUser, listUsers, createPost } = require('../../services/userService');

test.describe('Users API', () => {
  test('fetching a single user returns the expected id', async ({ request }) => {
    const response = await getUser(request, 1);
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.id).toBe(1);
    expect(body.email).toContain('@');
  });

  test('listing users returns a non empty array', async ({ request }) => {
    const response = await listUsers(request);
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(Array.isArray(body)).toBe(true);
    expect(body.length).toBeGreaterThan(0);
  });

  test('creating a post echoes back the submitted title', async ({ request }) => {
    const response = await createPost(request, { title: 'Playwright Automation', userId: 1 });
    expect(response.status()).toBe(201);

    const body = await response.json();
    expect(body.title).toBe('Playwright Automation');
  });
});
