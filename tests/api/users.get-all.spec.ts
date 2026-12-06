import { test, expect } from '@playwright/test';

const usersUrl = 'https://jsonplaceholder.typicode.com/users';

test.describe('User GET endpoints', () => {
  test('Get all users', async ({ request }) => {
    // 1. Send a GET request to the users collection.
    const response = await request.get(usersUrl);

    // 2. Verify the endpoint responds successfully with JSON.
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');

    // 3. Verify the response contains ten users with unique numeric IDs.
    const users: unknown = await response.json();
    expect(Array.isArray(users)).toBe(true);
    if (!Array.isArray(users)) {
      throw new Error('Expected the users response to be an array.');
    }

    expect(users).toHaveLength(10);
    const userIds = users.map((user: { id: number }) => user.id);
    expect(new Set(userIds).size).toBe(userIds.length);

    // 4. Verify each user includes required fields with the expected types.
    for (const user of users) {
      expect(user).toEqual(expect.objectContaining({
        id: expect.any(Number),
        name: expect.any(String),
        username: expect.any(String),
        email: expect.any(String),
        address: expect.any(Object),
        phone: expect.any(String),
        website: expect.any(String),
        company: expect.any(Object),
      }));
    }
  });
});
