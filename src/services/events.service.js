import axios from "axios";

const url = `http://localhost:5000/events`;

export const getAllEvents = async () => {
    const res = await axios.get(url);
    return res.data;
};