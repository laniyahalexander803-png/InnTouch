import { describe, it, expect } from 'vitest';
import validateSearch from '../searchValidator.js';

describe('Search Validation', () => {

    const currentDate = new Date(2026, 10, 25);

    it('accepts valid search information', () => {
        expect(validateSearch({
            checkin: '2026-11-27',
            checkout: '2026-11-30',
            guests: '2'
        }, currentDate)).toBeNull();
    });

    it('rejects checkout before checkin', () => {
        expect(validateSearch({
            checkin: '2026-11-30',
            checkout: '2026-11-27',
            guests: '2'
        }, currentDate)).toBe(
            'Error: Check-out date must be after check-in date.'
        );
    });

    it('rejects matching checkin and checkout dates', () => {
        expect(validateSearch({
            checkin: '2026-11-27',
            checkout: '2026-11-27',
            guests: '2'
        }, currentDate)).toBe(
            'Error: Check-out date must be after check-in date.'
        );
    });

    it('rejects missing dates', () => {
        expect(validateSearch({
            checkin: '',
            checkout: '',
            guests: '2'
        }, currentDate)).toBe(
            'Error: Please enter valid dates.'
        );
    });

    it('rejects zero guests', () => {
        expect(validateSearch({
            checkin: '2026-11-27',
            checkout: '2026-11-30',
            guests: '0'
        }, currentDate)).toBe(
            'Error: Please enter between 1 and 10 guests.'
        );
    });

    it('rejects more than 10 guests', () => {
        expect(validateSearch({
            checkin: '2026-11-27',
            checkout: '2026-11-30',
            guests: '11'
        }, currentDate)).toBe(
            'Error: Please enter between 1 and 10 guests.'
        );
    });

    it('rejects checkin dates in the past', () => {
        expect(validateSearch({
            checkin: '2026-11-20',
            checkout: '2026-11-23',
            guests: '2'
        }, currentDate)).toBe(
            'Error: Check-in date cannot be in the past.'
        );
    });

    it('accepts checkin on the current date', () => {
        expect(validateSearch({
            checkin: '2026-11-25',
            checkout: '2026-11-28',
            guests: '2'
        }, currentDate)).toBeNull();
    });

});
