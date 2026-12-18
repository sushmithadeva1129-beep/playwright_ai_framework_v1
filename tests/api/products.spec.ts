import { test, expect } from '@playwright/test';
import Ajv from 'ajv';
import { Routes } from '../../api/endpoints/routes';
import { routeUrl } from '../../utils/apiTestUtils';
import productSchema from '../../api/schemas/product_api_schema.json';

type Product = { id: number; title: string; price: number; category: string; image: string };

function expectProductStructure(product: Product) {
    expect(product.id).toEqual(expect.any(Number));
    expect(product.title).toEqual(expect.any(String));
    expect(product.price).toEqual(expect.any(Number));
    expect(product.category).toEqual(expect.any(String));
    expect(product.image).toEqual(expect.any(String));
}

test('Get all products @master @sanity @api @products', async ({ request }) => {
    const response = await request.get(routeUrl(Routes.GET_ALL_PRODUCTS));
    expect(response.status()).toBe(200);
    const products = await response.json();
    expect(Array.isArray(products)).toBeTruthy();
    expect(products.length).toBeGreaterThan(0);
    expectProductStructure(products[0]);
});

test('Get product by ID @master @sanity @api @products', async ({ request }) => {
    const id = Number(process.env.PRODUCT_ID || 1);
    const response = await request.get(routeUrl(Routes.GET_PRODUCT_BY_ID, { id }));
    expect(response.status()).toBe(200);
    const product = await response.json();
    expect(product.id).toBe(id);
    expectProductStructure(product);
});

test('Get products with limit @master @regression @api @products', async ({ request }) => {
    const limit = Number(process.env.LIMIT || 3);
    const response = await request.get(routeUrl(Routes.GET_PRODUCTS_WITH_LIMIT, { limit }));
    expect(response.status()).toBe(200);
    const products = await response.json();
    expect(Array.isArray(products)).toBeTruthy();
    expect(products).toHaveLength(limit);
});

for (const order of ['asc', 'desc'] as const) {
    test(`Sort products ${order} @master @regression @api @products`, async ({ request }) => {
        const response = await request.get(routeUrl(Routes.GET_PRODUCTS_SORTED, { order }));
        expect(response.status()).toBe(200);
        const products = await response.json();
        const ids = products.map((product: Product) => product.id);
        const sorted = [...ids].sort((a, b) => order === 'asc' ? a - b : b - a);
        expect(ids).toEqual(sorted);
    });
}

test('Get all product categories @master @sanity @api @products', async ({ request }) => {
    const response = await request.get(routeUrl(Routes.GET_ALL_CATEGORIES));
    expect(response.status()).toBe(200);
    const categories = await response.json();
    expect(Array.isArray(categories)).toBeTruthy();
    expect(categories.length).toBeGreaterThan(0);
});

test('Get products by category @master @sanity @api @products', async ({ request }) => {
    const category = 'electronics';
    const response = await request.get(routeUrl(Routes.GET_PRODUCTS_BY_CATEGORY, { category }));
    expect(response.status()).toBe(200);
    const products = await response.json();
    expect(Array.isArray(products)).toBeTruthy();
    for (const product of products) expect(product.category).toBe(category);
});

test('Create product @master @regression @api @products', async ({ request }) => {
    const product = { title: 'Deterministic Test Product', price: 49.99, description: 'Created by Playwright API test', image: 'https://i.pravatar.cc', category: 'electronics' };
    const response = await request.post(routeUrl(Routes.CREATE_PRODUCT), { data: product });
    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body.id).toEqual(expect.any(Number));
    expect(body).toMatchObject(product);
});

test('Update product @master @regression @api @products', async ({ request }) => {
    const id = Number(process.env.PRODUCT_ID || 1);
    const product = { title: 'Updated Test Product', price: 59.99, description: 'Updated by Playwright API test', image: 'https://i.pravatar.cc', category: 'electronics' };
    const response = await request.put(routeUrl(Routes.UPDATE_PRODUCT, { id }), { data: product });
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.id).toBe(id);
    expect(body).toMatchObject(product);
});

test('Delete product @master @regression @api @products', async ({ request }) => {
    const id = Number(process.env.PRODUCT_ID || 1);
    const response = await request.delete(routeUrl(Routes.DELETE_PRODUCT, { id }));
    expect(response.status()).toBe(200);
    expect(await response.json()).toBeDefined();
});

test('Product response schema @master @schema @api @products', async ({ request }) => {
    const id = Number(process.env.PRODUCT_ID || 1);
    const response = await request.get(routeUrl(Routes.GET_PRODUCT_BY_ID, { id }));
    expect(response.status()).toBe(200);
    const product = await response.json();
    const validate = new Ajv({ allErrors: true }).compile(productSchema);
    expect(validate(product), JSON.stringify(validate.errors)).toBeTruthy();
});

test('Product CRUD workflow @master @workflow @api @products', async ({ request }) => {
    const createData = { title: 'Workflow Product', price: 25, description: 'workflow create', image: 'https://i.pravatar.cc', category: 'electronics' };
    const createResponse = await request.post(routeUrl(Routes.CREATE_PRODUCT), { data: createData });
    expect(createResponse.status()).toBe(201);
    const created = await createResponse.json();
    expect(created.id).toEqual(expect.any(Number));

    const updatedData = { ...createData, title: 'Workflow Product Updated', price: 30 };
    const updateResponse = await request.put(routeUrl(Routes.UPDATE_PRODUCT, { id: created.id }), { data: updatedData });
    expect(updateResponse.status()).toBe(200);
    expect(await updateResponse.json()).toMatchObject(updatedData);

    const deleteResponse = await request.delete(routeUrl(Routes.DELETE_PRODUCT, { id: created.id }));
    expect(deleteResponse.status()).toBe(200);
});