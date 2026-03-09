import { getEvents, updateEvent, addRegistration } from "./services/eventService.js";

const eventList = document.getElementById("eventList");
const searchInput = document.getElementById("searchInput");
function showToast(message){

    const toast = document.getElementById("toast");

    toast.innerText = message;
    toast.style.display = "block";

    setTimeout(()=>{
        toast.style.display = "none";
    },3000);

}

/* DASHBOARD UPDATE */

const updateDashboard = async () => {
    try {

        const events = await getEvents();

        const registrations = await fetch("http://localhost:3000/registrations")
            .then(res => res.json());

        const totalEvents = events.length;
        const totalRegistrations = registrations.length;

        const totalSeats = events.reduce((sum, event) => {
            return sum + Number(event.availableSeats);
        }, 0);

        document.getElementById("totalEvents").innerText = totalEvents;
        document.getElementById("totalRegistrations").innerText = totalRegistrations;
        document.getElementById("totalSeats").innerText = totalSeats;

    } catch (error) {

        console.error("Dashboard Error:", error);

    }
};


/* LOAD EVENTS */

const loadEvents = async () => {

    try {

        let events = await getEvents();

        const searchText = searchInput ? searchInput.value.toLowerCase() : "";

        if (searchText) {
            events = events.filter(event =>
                event.title.toLowerCase().includes(searchText)
            );
        }

        if (!events || events.length === 0) {
            eventList.innerHTML = "<p>No events available</p>";
            updateDashboard();
            return;
        }

        eventList.innerHTML = events.map(event => `

        <div style="
            border:1px solid #ddd;
            border-radius:10px;
            padding:20px;
            margin:15px 0;
            box-shadow:0 4px 10px rgba(0,0,0,0.1);
            background:#ffffff;
        ">

            <h2 style="color:#2c3e50">${event.title}</h2>

            <p style="color:#555">${event.description}</p>

            <p><b>Date:</b> ${event.date}</p>

            <p><b>Location:</b> ${event.location}</p>

            <p><b>Seats Available:</b> ${event.availableSeats}</p>

            ${event.availableSeats > 0 ? `
<button 
style="background:#28a745;color:white;border:none;padding:8px 15px;border-radius:5px;cursor:pointer;margin-right:8px;" 
onclick="goToRegister('${event.id}')">
Register
</button>
` : `
<button 
style="background:#6c757d;color:white;border:none;padding:8px 15px;border-radius:5px;cursor:not-allowed;margin-right:8px;" 
disabled>
Event Full
</button>
`}

            <button 
            style="background:#3498db;color:white;border:none;padding:8px 15px;border-radius:5px;cursor:pointer;margin-right:8px;" 
            onclick="editEvent('${event.id}')">
            Edit
            </button>

            <button 
            style="background:#e74c3c;color:white;border:none;padding:8px 15px;border-radius:5px;cursor:pointer;" 
            onclick="deleteEvent('${event.id}')">
            Delete
            </button>

        </div>

        `).join("");

        updateDashboard();

    } catch (error) {

        console.error("Load Events Error:", error);

    }

};

loadEvents();


/* SEARCH */

if (searchInput) {

    searchInput.addEventListener("keyup", () => {
        loadEvents();
    });

}


/* DELETE EVENT */

window.deleteEvent = async (id) => {

    const confirmDelete = confirm("Are you sure you want to delete this event?");
    if (!confirmDelete) return;

    await fetch(`http://localhost:3000/events/${id}`, {
        method: "DELETE"
    });

    alert("Event deleted successfully!");

    loadEvents();

};


/* REGISTER EVENT */

window.registerEvent = async (id) => {

    const events = await getEvents();
    const event = events.find(e => e.id == id);

    if (!event) {
        alert("Event not found");
        return;
    }

    if (event.availableSeats <= 0) {
        alert("No seats available!");
        return;
    }

    event.availableSeats -= 1;

    await updateEvent(id, event);

    await addRegistration({
        eventId: id,
        registeredAt: new Date().toISOString()
    });

    showToast("Registration Successful!");

    loadEvents();

};


/* EDIT EVENT */

window.editEvent = async (id) => {

    const events = await getEvents();
    const event = events.find(e => e.id == id);

    const newTitle = prompt("Enter new title", event.title);
    const newDescription = prompt("Enter new description", event.description);
    const newDate = prompt("Enter new date", event.date);
    const newLocation = prompt("Enter new location", event.location);

    if (!newTitle || !newDescription || !newDate || !newLocation) return;

    const updatedEvent = {
        ...event,
        title: newTitle,
        description: newDescription,
        date: newDate,
        location: newLocation
    };

    await updateEvent(id, updatedEvent);

    showToast("Event Updated Successfully!");

    loadEvents();

};


/* REGISTER PAGE REDIRECT */

window.goToRegister = (id) => {

    window.location.href = `register.html?eventId=${id}`;

};