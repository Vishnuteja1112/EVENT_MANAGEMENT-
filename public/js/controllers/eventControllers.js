import { getEvents, updateEvent, addRegistration } from "../services/eventService.js";

export const registerEventController = async (id, userData) => {

    const events = await getEvents();

    // find event using string comparison
    const event = events.find(e => String(e.id) === String(id));

    if (!event) {
        alert("Event not found");
        return;
    }

    if (Number(event.availableSeats) <= 0) {
        alert("No seats available!");
        return;
    }

    // decrease seat
    event.availableSeats = Number(event.availableSeats) - 1;

    // update event
    await updateEvent(event.id, event);

    // add registration
    await addRegistration({
        eventId: event.id,
        participantName: userData.name,
        email: userData.email,
        phone: userData.phone
    });

};