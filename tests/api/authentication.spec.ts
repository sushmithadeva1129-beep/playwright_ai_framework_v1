import { test, expect } from '@playwright/test';
import { Routes } from '../../api/endpoints/routes';
import { routeUrl } from '../../utils/apiTestUtils';

test('Successful login @master @sanity @api @authentication', async ({ request }) => {
    const response = await request.post(routeUrl(Routes.AUTH_LOGIN), {
        data: {
            username: process.env.USERNAME,
            password: process.env.PASSWORD,
        },
    });

    expect(response.status(), 'login status').toBe(201);
    const body = await response.json();
    expect(typeof body.token, 'token should be non-empty').toBe('string');
    expect(body.token.trim().length).toBeGreaterThan(0);
});

test('Invalid login @master @regression @api @authentication', async ({ request }) => {
    const response = await request.post(routeUrl(Routes.AUTH_LOGIN), {
        data: { username: 'invalid-user', password: 'invalid-password' },
    });

    expect(response.status(), 'invalid login status').toBe(401);
    expect(await response.text(), 'invalid login message').toBe('username or password is incorrect');
});