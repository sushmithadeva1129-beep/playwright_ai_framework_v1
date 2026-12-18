import { test, expect } from '@playwright/test';
import Ajv from 'ajv';
import { Routes } from '../../api/endpoints/routes';
import { routeUrl } from '../../utils/apiTestUtils';
import userSchema from '../../api/schemas/user_api_schema.json';

const userData = {
    email: 'playwright@example.com',
    username: 'playwright_user',
    password: 'test-password',
    name: { firstname: 'Playwright', lastname: 'Tester' },
    address: { city: 'Test City', street: 'Test Street', number: 1, zipcode: '12345', geolocation: { lat: '0', long: '0' } },
    phone: '1234567890',
};

test('Get all users @master @sanity @api @users', async ({ request }) => {
    const response = await request.get(routeUrl(Routes.GET_ALL_USERS));
    expect(response.status()).toBe(200);
    const users = await response.json();
    expect(Array.isArray(users)).toBeTruthy();
    expect(users.length).toBeGreaterThan(0);
});

test('Get user by ID @master @sanity @api @users', async ({ request }) => {
    const id = Number(process.env.USER_ID || 1);
    const response = await request.get(routeUrl(Routes.GET_USER_BY_ID, { id }));
    expect(response.status()).toBe(200);
    const user = await response.json();
    expect(user.id).toBe(id);
});

test('Get users with limit @master @regression @api @users', async ({ request }) => {
    const limit = Number(process.env.LIMIT || 3);
    const response = await request.get(routeUrl(Routes.GET_USERS_WITH_LIMIT, { limit }));
    expect(response.status()).toBe(200);
    const users = await response.json();
    expect(Array.isArray(users)).toBeTruthy();
    expect(users).toHaveLength(limit);
});

for (const order of ['asc', 'desc'] as const) {
    test(`Sort users ${order} @master @regression @api @users`, async ({ request }) => {
        const response = await request.get(routeUrl(Routes.GET_USERS_SORTED, { order }));
        expect(response.status()).toBe(200);
        const users = await response.json();
        const ids = users.map((user: { id: number }) => user.id);
        const sorted = [...ids].sort((a, b) => order === 'asc' ? a - b : b - a);
        expect(ids).toEqual(sorted);
    });
}

test('Create user @master @regression @api @users', async ({ request }) => {
    const response = await request.post(routeUrl(Routes.CREATE_USER), { data: userData });
    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body.id).toEqual(expect.any(Number));
});

test('Update user @master @regression @api @users', async ({ request }) => {
    const id = Number(process.env.USER_ID || 1);
    const update = { ...userData, email: 'updated-playwright@example.com' };
    const response = await request.put(routeUrl(Routes.UPDATE_USER, { id }), { data: update });
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.email).toBe(update.email);
});

test('Delete user @master @regression @api @users', async ({ request }) => {
    const id = Number(process.env.USER_ID || 1);
    const response = await request.delete(routeUrl(Routes.DELETE_USER, { id }));
    expect(response.status()).toBe(200);
    expect(await response.json()).toBeDefined();
});

test('User response schema @master @schema @api @users', async ({ request }) => {
    const id = Number(process.env.USER_ID || 1);
    const response = await request.get(routeUrl(Routes.GET_USER_BY_ID, { id }));
    expect(response.status()).toBe(200);
    const validate = new Ajv({ allErrors: true }).compile(userSchema);
    const user = await response.json();
    expect(validate(user), JSON.stringify(validate.errors)).toBeTruthy();
});

test('User CRUD workflow @master @workflow @api @users', async ({ request }) => {
    const createResponse = await request.post(routeUrl(Routes.CREATE_USER), { data: userData });
    expect(createResponse.status()).toBe(201);
    const created = await createResponse.json();
    expect(created.id).toEqual(expect.any(Number));

    const updated = { ...userData, email: 'workflow-updated@example.com' };
    const updateResponse = await request.put(routeUrl(Routes.UPDATE_USER, { id: created.id }), { data: updated });
    expect(updateResponse.status()).toBe(200);
    expect((await updateResponse.json()).email).toBe(updated.email);

    const deleteResponse = await request.delete(routeUrl(Routes.DELETE_USER, { id: created.id }));
    expect(deleteResponse.status()).toBe(200);
});