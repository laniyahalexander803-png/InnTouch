class ReservationStorage {
    constructor(storage) {
        this.storage = storage;
        this.key = "hotelReservations";
    }

    getReservations() {
        const saved = this.storage.getItem(this.key);
        return saved ? JSON.parse(saved) : [];
    }

    saveReservation(reservation) {
        const reservations = this.getReservations();
        reservations.push(reservation);

        this.storage.setItem(
            this.key,
            JSON.stringify(reservations)
        );

        return reservation;
    }

    cancelReservation(reservationId) {
        const reservations = this.getReservations();

        const reservation = reservations.find(
            item => item.reservationId === reservationId
        );

        if (!reservation || reservation.status === "Cancelled") {
            return false;
        }

        reservation.status = "Cancelled";

        this.storage.setItem(
            this.key,
            JSON.stringify(reservations)
        );

        return true;
    }
}

if (typeof module !== "undefined") {
    module.exports = { ReservationStorage };
}