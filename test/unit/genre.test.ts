import { describe, it, expect } from 'vitest';

describe('Testing the genre gettings capabilities', async () => {
    it('Working api: ', async () => {
        const response = await fetch('/api/preview/genre');
        //const {body, headers } = await fetch('/api/preview/genre');
		console.log('body: ', response)
        // expect(Array.isArray(body)).toBe(true);
        // expect(body[0]).toBe('Lofi');
    });
});
