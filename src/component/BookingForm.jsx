import React, { useState } from "react";
import { createBooking } from "../services/bookingService";

function BookingForm() {
  const [userId, setUserId] = useState("");
  const [vehicleId, setVehicleId] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const bookingData = {
      user: { id: userId },
      vehicle: { id: vehicleId },
      startDate,
      endDate
    };

    createBooking(bookingData)
  .then(() => {
    alert("Booking successful ✅");

    // 🔄 refresh vehicle list
    getAllVehicles().then((res) => {
      setVehicles(res.data);
    });
  })
  .catch((err) => {
    console.error(err);
    alert("Booking failed ❌");
  });

  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Create Booking</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="number"
          placeholder="User ID"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          required
        /><br /><br />

        <input
          type="number"
          placeholder="Vehicle ID"
          value={vehicleId}
          onChange={(e) => setVehicleId(e.target.value)}
          required
        /><br /><br />

        <input
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          required
        /><br /><br />

        <input
          type="date"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
          required
        /><br /><br />

        <button type="submit">Book Vehicle</button>
      </form>

      <p>{message}</p>
    </div>
  );
}

export default BookingForm;
