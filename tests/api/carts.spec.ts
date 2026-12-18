import { test, expect } from '@playwright/test';
import Ajv from 'ajv';
import { Routes } from '../../api/endpoints/routes';
import { routeUrl } from '../../utils/apiTestUtils';
import cartSchema from '../../api/schemas/cart_api_schema.json';

type Cart = { id: number; userId: number; date: string; products: Array<{ productId: number; quantity: number }> };

test('Get all carts @master @sanity @api @carts', async ({ request }) => {
    const response = await request.get(routeUrl(Routes.GET_ALL_CARTS));
    expect(response.status()).toBe(200);
    const carts = await response.json();
    expect(Array.isArray(carts)).toBeTruthy();
    expect(carts.length).toBeGreaterThan(0);
});

test('Get cart by ID @master @sanity @api @carts', async ({ request }) => {
    const id = Number(process.env.CART_ID || 1);
    const response = await request.get(routeUrl(Routes.GET_CART_BY_ID, { id }));
    expect(response.status()).toBe(200);
    expect((await response.json()).id).toBe(id);
});

test('Get carts by date range @master @regression @api @carts', async ({ request }) => {
    const startdate = process.env.START_DATE || '2019-12-10';
    const enddate = process.env.END_DATE || '2020-10-10';
    const response = await request.get(routeUrl(Routes.GET_CARTS_BY_DATE_RANGE, { startdate, enddate }));
    expect(response.status()).toBe(200);
    const carts = await response.json();
    expect(Array.isArray(carts)).toBeTruthy();
    for (const cart of carts) {
        const date = cart.date.slice(0, 10);
        expect(date >= startdate).toBeTruthy();
        expect(date <= enddate).toBeTruthy();
    }
});

test('Get user cart @master @sanity @api @carts', async ({ request }) => {
    const userId = Number(process.env.USER_ID || 1);
    const response = await request.get(routeUrl(Routes.GET_USER_CART, { userId }));
    expect(response.status()).toBe(200);
    const carts = await response.json();
    expect(Array.isArray(carts)).toBeTruthy();
    for (const cart of carts) expect(cart.userId).toBe(userId);
});

test('Get carts with limit @master @regression @api @carts', async ({ request }) => {
    const limit = Number(process.env.LIMIT || 3);
    const response = await request.get(routeUrl(Routes.GET_CARTS_WITH_LIMIT, { limit }));
    expect(response.status()).toBe(200);
    const carts = await response.json();
    expect(Array.isArray(carts)).toBeTruthy();
    expect(carts).toHaveLength(limit);
});

for (const order of ['asc', 'desc'] as const) {
    test(`Sort carts ${order} @master @regression @api @carts`, async ({ request }) => {
        const response = await request.get(routeUrl(Routes.GET_CARTS_SORTED, { order }));
        expect(response.status()).toBe(200);
        const carts = await response.json();
        const ids = carts.map((cart: Cart) => cart.id);
        const sorted = [...ids].sort((a, b) => order === 'asc' ? a - b : b - a);
        expect(ids).toEqual(sorted);
    });
}

test('Create cart @master @regression @api @carts', async ({ request }) => {
    const cart = { userId: Number(process.env.USER_ID || 1), date: '2020-10-10', products: [{ productId: 1, quantity: 2 }] };
    const response = await request.post(routeUrl(Routes.CREATE_CART), { data: cart });
    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body.id).toEqual(expect.any(Number));
    expect(body.userId).toBe(cart.userId);
    expect(body.products).toEqual(cart.products);
});

test('Update cart @master @regression @api @carts', async ({ request }) => {
    const id = Number(process.env.CART_ID || 1);
    const cart = { userId: Number(process.env.USER_ID || 1), date: '2020-10-10', products: [{ productId: 1, quantity: 5 }] };
    const response = await request.put(routeUrl(Routes.UPDATE_CART, { id }), { data: cart });
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.id).toBe(id);
    expect(body.products).toEqual(cart.products);
});

test('Delete cart @master @regression @api @carts', async ({ request }) => {
    const id = Number(process.env.CART_ID || 1);
    const response = await request.delete(routeUrl(Routes.DELETE_CART, { id }));
    expect(response.status()).toBe(200);
    expect(await response.json()).toBeDefined();
});

test('Cart response schema @master @schema @api @carts', async ({ request }) => {
    const id = Number(process.env.CART_ID || 1);
    const response = await request.get(routeUrl(Routes.GET_CART_BY_ID, { id }));
    expect(response.status()).toBe(200);
    const validate = new Ajv({ allErrors: true }).compile(cartSchema);
    const cart = await response.json();
    expect(validate(cart), JSON.stringify(validate.errors)).toBeTruthy();
});

test('Cart CRUD workflow @master @workflow @api @carts', async ({ request }) => {
    const createData = { userId: Number(process.env.USER_ID || 1), date: '2020-10-10', products: [{ productId: 1, quantity: 2 }] };
    const createResponse = await request.post(routeUrl(Routes.CREATE_CART), { data: createData });
    expect(createResponse.status()).toBe(201);
    const created = await createResponse.json();
    expect(created.id).toEqual(expect.any(Number));
    expect(created.userId).toBe(createData.userId);
    expect(created.products).toEqual(createData.products);

    const updatedData = { ...createData, products: [{ productId: 1, quantity: 4 }] };
    const updateResponse = await request.put(routeUrl(Routes.UPDATE_CART, { id: created.id }), { data: updatedData });
    expect(updateResponse.status()).toBe(200);
    expect((await updateResponse.json()).products).toEqual(updatedData.products);

    const deleteResponse = await request.delete(routeUrl(Routes.DELETE_CART, { id: created.id }));
    expect(deleteResponse.status()).toBe(200);
});