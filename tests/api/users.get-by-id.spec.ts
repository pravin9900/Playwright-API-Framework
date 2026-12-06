import { test, expect } from '@playwright/test';

test.describe('User GET endpoints', () => {
  test('Get user by ID', async ({ request }) => {
    // 1. Send a GET request for user ID 1.
    const response = await request.get('https://jsonplaceholder.typicode.com/users/1');

    // 2. Verify the endpoint responds successfully with JSON.
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');

    // 3. Verify the response is the expected user object.
    const user: unknown = await response.json();
    expect(user).toMatchObject({
      id: 1,
      name: 'Leanne Graham',
      username: 'Bret',
      email: 'Sincere@april.biz',
      address: expect.objectContaining({ city: 'Gwenborough' }),
      company: expect.objectContaining({ name: 'Romaguera-Crona' }),
    });
  });
});
