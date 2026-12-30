import {randomUUID} from 'node:crypto';

export interface CheckoutData {
    firstName: string;
    lastName: string;
    postalCode: string;
}

export const validCheckoutData: CheckoutData = {
    firstName: 'Anaís',
    lastName: 'Bustamante',
    postalCode: '1425'
};

export function uniqueEmail(): string {
    return `qa-${randomUUID()}@example.com`;
}
