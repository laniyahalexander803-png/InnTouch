import { describe, it, expect, beforeEach } from 'vitest';
import storageModule from '../reservationStorage.js';

const { ReservationStorage } = storageModule;

describe('Reservation Storage', () => {

    let reservationStorage;
    let fakeStorage;

    const booking = {
        reservationId: 'INN-123',
        room: 'Deluxe Ocean View',
        checkin: '2026-12-10',
        checkout: '2026-12-13',
        guests: '2',
        nights: 3,
        totalCost: 450,
        status: 'Confirmed'
    };

    beforeEach(() => {
        fakeStorage = {
            data: {},

            getItem(key) {
                return this.data[key] ?? null;
            },

            setItem(key, value) {
                this.data[key] = value;
            }
        };

        reservationStorage = new ReservationStorage(fakeStorage);
    });

    it('returns an empty list when no reservations exist', () => {
        expect(reservationStorage.getReservations()).toEqual([]);
    });

    it('saves a confirmed reservation', () => {
        reservationStorage.saveReservation(booking);

        expect(reservationStorage.getReservations()).toContainEqual(booking);
    });

    it('saves multiple reservations', () => {
        reservationStorage.saveReservation(booking);

        reservationStorage.saveReservation({
            ...booking,
            reservationId: 'INN-456'
        });

        expect(reservationStorage.getReservations()).toHaveLength(2);
    });

    it('retrieves reservations after storage is reinitialized', () => {
        reservationStorage.saveReservation(booking);

        const newStorage = new ReservationStorage(fakeStorage);

        expect(newStorage.getReservations()).toContainEqual(booking);
    });

    it('successfully cancels a reservation', () => {
        reservationStorage.saveReservation(booking);

        expect(reservationStorage.cancelReservation('INN-123')).toBe(true);

        expect(reservationStorage.getReservations()[0].status)
            .toBe('Cancelled');
    });

    it('rejects cancellation of a nonexistent reservation', () => {
        expect(reservationStorage.cancelReservation('INN-999')).toBe(false);
    });

    it('prevents cancelling an already cancelled reservation', () => {
        reservationStorage.saveReservation(booking);

        reservationStorage.cancelReservation('INN-123');

        expect(reservationStorage.cancelReservation('INN-123')).toBe(false);
    });
});