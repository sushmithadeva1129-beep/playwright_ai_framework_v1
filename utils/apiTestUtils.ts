import Ajv, { ValidateFunction } from 'ajv';
import dotenv from 'dotenv';
import { Routes } from '../api/endpoints/routes';

dotenv.config({ override: true });

export function apiBaseUrl(): string {
    return (process.env.API_BASE_URL || Routes.BASE_URL).replace(/\/$/, '');
}

export function routeUrl(route: string, params: Record<string, string | number> = {}): string {
    let url = route;
    for (const [key, value] of Object.entries(params)) {
        url = url.replace(`{${key}}`, encodeURIComponent(String(value)));
    }
    return `${apiBaseUrl()}${url}`;
}

export function compileSchema(schema: object): ValidateFunction {
    const ajv = new Ajv({ allErrors: true });
    return ajv.compile(schema);
}

export function schemaErrors(validate: ValidateFunction, data: unknown): string {
    return validate(data) ? '' : (validate.errors || [])
        .map(error => `${error.instancePath || '/'} ${error.message}`)
        .join('; ');
}
