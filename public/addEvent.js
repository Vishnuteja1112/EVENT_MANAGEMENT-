const form = document.getElementById("eventForm");

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const capacityValue = parseInt(document.getElementById("capacity").value);

    const newEvent = {
        title: document.getElementById("title").value,
        description: document.getElementById("description").value,
        date: document.getElementById("date").value,
        location: document.getElementById("location").value,
        capacity: capacityValue,
        availableSeats: capacityValue
    };

    await fetch("http://localhost:3000/events", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(newEvent)
    });

    alert("Event Added Successfully!");

    window.location.href = "index.html";
});