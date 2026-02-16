import axios from "axios";

const API_URL = "http://localhost:8080/api/vehicles";

export const getAllVehicles = () => {
  return axios.get(`${API_URL}/all`);
};

export const lockVehicle = (vehicleId, userId) => {
  return axios.post(`${API_URL}/lock/${vehicleId}/user/${userId}`);
};
