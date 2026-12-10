import { test, expect } from '@playwright/test';
import Ajv from 'ajv';

test('API Schema Validation', async ({ request }) => {
    // Step 1: Send GET request
    const response = await request.get(
        'https://jsonplaceholder.typicode.com/users/1'
    );
    // Step 2: Verify status code
    expect(response.status()).toBe(200);

    // Step 3: Convert response into JSON
    const responseBody = await response.json();
    // Step 4: Define JSON Schema
    const schema = {
        type: 'object',
        properties: {
            id: { type: 'number' },
            name: { type: 'string' },
            username: { type: 'string' },
            email: { type: 'string' }
        },
        required: ['id', 'name', 'username', 'email']
    };

    // Step 5: Create AJV object
    const ajv = new Ajv();
// Step 6: Compile the schema
    const validate = ajv.compile(schema);
    // Step 7: Validate API response
    const isValid = validate(responseBody);
    // Step 8: Verify schema validation
    expect(isValid).toBe(true);
    console.log('API Schema Validation Passed!');

});