const BASE_URL = "http://localhost:3000/events";

export const getEvents = async () => {

    const response = await fetch(BASE_URL);
    return response.json();

};

export const updateEvent = async (id, updatedData) => {

    const response = await fetch(`${BASE_URL}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(updatedData)
    });

    return response.json();

};

export const addRegistration = async (registrationData) => {

    const response = await fetch("http://localhost:3000/registrations", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(registrationData)
    });

    return response.json();

};