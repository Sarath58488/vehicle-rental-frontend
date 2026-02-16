import axios from "axios";

const API_URL = "http://localhost:8080/api/bookings";

export const createBooking = (bookingData) => {
  return axios.post(`${API_URL}/create`, bookingData);
};
