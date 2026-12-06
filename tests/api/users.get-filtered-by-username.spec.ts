import { test, expect } from '@playwright/test';

const usersUrl = 'https://jsonplaceholder.typicode.com/users';

test.describe('User GET endpoints', () => {
  test('Filter users by username', async ({ request }) => {
    // 1. Send a GET request filtered by username.
    const response = await request.get(usersUrl, { params: { username: 'Bret' } });

    // 2. Verify the endpoint responds successfully with JSON.
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');

    // 3. Verify only the matching user is returned.
    const users: unknown = await response.json();
    expect(Array.isArray(users)).toBe(true);
    if (!Array.isArray(users)) {
      throw new Error('Expected the filtered users response to be an array.');
    }

    expect(users).toHaveLength(1);
    expect(users[0]).toMatchObject({
      id: 1,
      name: 'Leanne Graham',
      username: 'Bret',
    });
  });
});
