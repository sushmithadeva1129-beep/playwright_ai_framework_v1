# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api\users.spec.ts >> Create user @master @regression @api @users
- Location: tests\api\users.spec.ts:52:1

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "playwright@example.com"
Received: undefined
```

# Test source

```ts
  1   | import { test, expect } from '@playwright/test';
  2   | import Ajv from 'ajv';
  3   | import { Routes } from '../../api/endpoints/routes';
  4   | import { routeUrl } from '../../utils/apiTestUtils';
  5   | import userSchema from '../../api/schemas/user_api_schema.json';
  6   | 
  7   | const userData = {
  8   |     email: 'playwright@example.com',
  9   |     username: 'playwright_user',
  10  |     password: 'test-password',
  11  |     name: { firstname: 'Playwright', lastname: 'Tester' },
  12  |     address: { city: 'Test City', street: 'Test Street', number: 1, zipcode: '12345', geolocation: { lat: '0', long: '0' } },
  13  |     phone: '1234567890',
  14  | };
  15  | 
  16  | test('Get all users @master @sanity @api @users', async ({ request }) => {
  17  |     const response = await request.get(routeUrl(Routes.GET_ALL_USERS));
  18  |     expect(response.status()).toBe(200);
  19  |     const users = await response.json();
  20  |     expect(Array.isArray(users)).toBeTruthy();
  21  |     expect(users.length).toBeGreaterThan(0);
  22  | });
  23  | 
  24  | test('Get user by ID @master @sanity @api @users', async ({ request }) => {
  25  |     const id = Number(process.env.USER_ID || 1);
  26  |     const response = await request.get(routeUrl(Routes.GET_USER_BY_ID, { id }));
  27  |     expect(response.status()).toBe(200);
  28  |     const user = await response.json();
  29  |     expect(user.id).toBe(id);
  30  | });
  31  | 
  32  | test('Get users with limit @master @regression @api @users', async ({ request }) => {
  33  |     const limit = Number(process.env.LIMIT || 3);
  34  |     const response = await request.get(routeUrl(Routes.GET_USERS_WITH_LIMIT, { limit }));
  35  |     expect(response.status()).toBe(200);
  36  |     const users = await response.json();
  37  |     expect(Array.isArray(users)).toBeTruthy();
  38  |     expect(users).toHaveLength(limit);
  39  | });
  40  | 
  41  | for (const order of ['asc', 'desc'] as const) {
  42  |     test(`Sort users ${order} @master @regression @api @users`, async ({ request }) => {
  43  |         const response = await request.get(routeUrl(Routes.GET_USERS_SORTED, { order }));
  44  |         expect(response.status()).toBe(200);
  45  |         const users = await response.json();
  46  |         const ids = users.map((user: { id: number }) => user.id);
  47  |         const sorted = [...ids].sort((a, b) => order === 'asc' ? a - b : b - a);
  48  |         expect(ids).toEqual(sorted);
  49  |     });
  50  | }
  51  | 
  52  | test('Create user @master @regression @api @users', async ({ request }) => {
  53  |     const response = await request.post(routeUrl(Routes.CREATE_USER), { data: userData });
  54  |     expect(response.status()).toBe(201);
  55  |     const body = await response.json();
  56  |     expect(body.id).toEqual(expect.any(Number));
> 57  |     expect(body.email).toBe(userData.email);
      |                        ^ Error: expect(received).toBe(expected) // Object.is equality
  58  |     expect(body.username).toBe(userData.username);
  59  | });
  60  | 
  61  | test('Update user @master @regression @api @users', async ({ request }) => {
  62  |     const id = Number(process.env.USER_ID || 1);
  63  |     const update = { ...userData, email: 'updated-playwright@example.com' };
  64  |     const response = await request.put(routeUrl(Routes.UPDATE_USER, { id }), { data: update });
  65  |     expect(response.status()).toBe(200);
  66  |     const body = await response.json();
  67  |     expect(body.id).toBe(id);
  68  |     expect(body.email).toBe(update.email);
  69  | });
  70  | 
  71  | test('Delete user @master @regression @api @users', async ({ request }) => {
  72  |     const id = Number(process.env.USER_ID || 1);
  73  |     const response = await request.delete(routeUrl(Routes.DELETE_USER, { id }));
  74  |     expect(response.status()).toBe(200);
  75  |     expect(await response.json()).toBeDefined();
  76  | });
  77  | 
  78  | test('User response schema @master @schema @api @users', async ({ request }) => {
  79  |     const id = Number(process.env.USER_ID || 1);
  80  |     const response = await request.get(routeUrl(Routes.GET_USER_BY_ID, { id }));
  81  |     expect(response.status()).toBe(200);
  82  |     const validate = new Ajv({ allErrors: true }).compile(userSchema);
  83  |     const user = await response.json();
  84  |     expect(validate(user), JSON.stringify(validate.errors)).toBeTruthy();
  85  | });
  86  | 
  87  | test('User CRUD workflow @master @workflow @api @users', async ({ request }) => {
  88  |     const createResponse = await request.post(routeUrl(Routes.CREATE_USER), { data: userData });
  89  |     expect(createResponse.status()).toBe(201);
  90  |     const created = await createResponse.json();
  91  |     expect(created.id).toEqual(expect.any(Number));
  92  | 
  93  |     const updated = { ...userData, email: 'workflow-updated@example.com' };
  94  |     const updateResponse = await request.put(routeUrl(Routes.UPDATE_USER, { id: created.id }), { data: updated });
  95  |     expect(updateResponse.status()).toBe(200);
  96  |     expect((await updateResponse.json()).email).toBe(updated.email);
  97  | 
  98  |     const deleteResponse = await request.delete(routeUrl(Routes.DELETE_USER, { id: created.id }));
  99  |     expect(deleteResponse.status()).toBe(200);
  100 | });
```