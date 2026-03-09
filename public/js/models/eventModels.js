export const createEvent = (title, description, date, location, capacity) => {
    return {
        id: Date.now().toString(),
        title,
        description,
        date,
        location,
        capacity,
        availableSeats: capacity
    };
};