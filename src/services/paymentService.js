import axios from "axios";

const API_URL = "http://localhost:8080/api/payments";

export const makePayment = (bookingId, method) => {
  return axios.post(
    `${API_URL}/pay/${bookingId}?method=${method}`
  );
};
