// Schema validation layer (Curriculum Session 19): check the response shape
// against a contract, not only a status code, so a backend field rename is
// caught here instead of three weeks later in production.
const { test, expect } = require('@playwright/test');
const Ajv = require('ajv');
const userSchema = require('../../schemas/user.schema.json');
const { getUser } = require('../../services/userService');

const ajv = new Ajv();
const validate = ajv.compile(userSchema);

test.describe('API contract validation', () => {
  test('the user response matches the agreed schema', async ({ request }) => {
    const response = await getUser(request, 1);
    const body = await response.json();

    const valid = validate(body);
    expect(valid, JSON.stringify(validate.errors)).toBe(true);
  });
});
