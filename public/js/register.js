import { registerEventController } from "./controllers/eventControllers.js";
import { getEvents } from "./services/eventService.js";

const form = document.getElementById("registrationForm");
const eventDropdown = document.getElementById("eventId");

// Load events into dropdown
const loadEvents = async () => {

    const events = await getEvents();

    events.forEach(event => {

        const option = document.createElement("option");

        option.value = event.id;
        option.textContent = `${event.title} (Seats: ${event.availableSeats})`;

        eventDropdown.appendChild(option);

    });

};

loadEvents();


if(form){

form.addEventListener("submit", async function(e){

    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;

    // get selected event id
    const eventId = eventDropdown.value;

    const userData = { name, email, phone };

    await registerEventController(eventId, userData);

    alert("Registration Successful!");

    form.reset();

});

}