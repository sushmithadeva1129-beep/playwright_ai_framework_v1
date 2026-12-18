# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api\authentication.spec.ts >> Successful login @master @sanity @api @authentication
- Location: tests\api\authentication.spec.ts:5:1

# Error details

```
Error: login status

expect(received).toBe(expected) // Object.is equality

Expected: 201
Received: 401
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | import { Routes } from '../../api/endpoints/routes';
  3  | import { routeUrl } from '../../utils/apiTestUtils';
  4  | 
  5  | test('Successful login @master @sanity @api @authentication', async ({ request }) => {
  6  |     const response = await request.post(routeUrl(Routes.AUTH_LOGIN), {
  7  |         data: {
  8  |             username: process.env.USERNAME,
  9  |             password: process.env.PASSWORD,
  10 |         },
  11 |     });
  12 | 
> 13 |     expect(response.status(), 'login status').toBe(201);
     |                                               ^ Error: login status
  14 |     const body = await response.json();
  15 |     expect(typeof body.token, 'token should be non-empty').toBe('string');
  16 |     expect(body.token.trim().length).toBeGreaterThan(0);
  17 | });
  18 | 
  19 | test('Invalid login @master @regression @api @authentication', async ({ request }) => {
  20 |     const response = await request.post(routeUrl(Routes.AUTH_LOGIN), {
  21 |         data: { username: 'invalid-user', password: 'invalid-password' },
  22 |     });
  23 | 
  24 |     expect(response.status(), 'invalid login status').toBe(401);
  25 |     const body = await response.json();
  26 |     expect(body.message, 'invalid login message').toBe('username or password is incorrect');
  27 | });
```