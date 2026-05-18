import axios from "axios";

const API_URL = "http://localhost:8080/clients";

export const getClients = () => axios.get(API_URL);
export const createClient = (data) => axios.post(API_URL, data);
export const deleteClient = (id) => axios.delete(`${API_URL}/${id}`);