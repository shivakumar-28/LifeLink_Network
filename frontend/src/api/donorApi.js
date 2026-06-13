import axios from "axios";

const API = "http://127.0.0.1:8000/api/donors/";


// GET ALL DONORS
export const fetchDonors = async () => {

    const response = await axios.get(API);

    return response.data;
};


// CREATE DONOR
export const createDonor = async (donorData) => {

    const response = await axios.post(API, donorData);

    return response.data;
};