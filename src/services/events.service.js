import axios from "axios";

const url = `http://localhost:5000/events`;

export const getAllEvents = async () => {
    const res = await axios.get(url);
    return res.data;
};

export const addEvent = async (event) => {
    const res = await axios.post(url, event);
    return res.data;
};

export const deleteEvent = async (eventId) => {
    const res = await axios.delete(`${url}/${eventId}`);
    return res.data;
};