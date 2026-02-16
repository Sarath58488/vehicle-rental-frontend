import React, { useEffect, useState } from "react";
import { getAllVehicles, lockVehicle } from "./services/vehicleService";
import { createBooking } from "./services/bookingService";
import { makePayment } from "./services/paymentService";

function App() {
  const [vehicles, setVehicles] = useState([]);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [bookingId, setBookingId] = useState(null);

  // 🔄 LOAD VEHICLES
  const loadVehicles = () => {
    getAllVehicles()
      .then((res) => setVehicles(res.data))
      .catch((err) => console.error("Vehicle load error:", err));
  };

  useEffect(() => {
    loadVehicles();
  }, []);

  // 🔐 LOCK → 📘 BOOK
  const handleBooking = (vehicleId) => {
    if (!startDate || !endDate) {
      alert("Please select start and end dates");
      return;
    }

    // 1️⃣ LOCK VEHICLE
    lockVehicle(vehicleId, 1)
      .then(() => {
        const bookingData = {
          user: { id: 1 },        // test user
          vehicle: { id: vehicleId },
          startDate,
          endDate,
        };

        // 2️⃣ CREATE BOOKING
        return createBooking(bookingData);
      })
      .then((res) => {
  alert("Booking successful ✅");
  console.log("BOOKING RESPONSE 👉", res.data);

  const id =
    res.data.id ||
    res.data.booking?.id ||
    res.data.data?.id;

  console.log("FINAL BOOKING ID 👉", id);

  setBookingId(id);
  loadVehicles();
})

      .catch((err) => {
        console.error(err);
        alert("Booking failed ❌");
      });
  };

  // 💳 PAYMENT
  const handlePayment = () => {
  if (!bookingId) {
    alert("No booking selected");
    return;
  }

  makePayment(bookingId, "UPI")
    .then(() => {
      alert("Payment successful 💰");
      setBookingId(null);
      loadVehicles();
    })
    .catch((err) => {
      console.error("Payment error:", err);
      alert("Payment failed ❌");
    });
};


  return (
    <div style={{ padding: "20px" }}>
      <h1>Vehicle Rental System</h1>

      <label>Start Date: </label>
      <input type="date" onChange={(e) => setStartDate(e.target.value)} />

      <label style={{ marginLeft: "10px" }}>End Date: </label>
      <input type="date" onChange={(e) => setEndDate(e.target.value)} />

      <br /><br />

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Brand</th>
            <th>Model</th>
            <th>Price / Day</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {vehicles.map((v) => (
            <tr key={v.id}>
              <td>{v.brand}</td>
              <td>{v.model}</td>
              <td>₹{v.pricePerDay}</td>
              <td>
                <button
                  disabled={v.status !== "AVAILABLE"}
                  onClick={() => handleBooking(v.id)}
                  style={{
                    backgroundColor:
                      v.status === "AVAILABLE" ? "#4CAF50" : "#ccc",
                    color: "white",
                    padding: "6px 12px",
                    border: "none",
                    borderRadius: "4px",
                    cursor:
                      v.status === "AVAILABLE" ? "pointer" : "not-allowed",
                  }}
                >
                  {v.status === "AVAILABLE" ? "Book" : "Booked"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* 💳 PAYMENT BUTTON */}
      {bookingId && (
        <div style={{ marginTop: "20px" }}>
          <button
            onClick={handlePayment}
            style={{
              backgroundColor: "#2196F3",
              color: "white",
              padding: "10px 16px",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            Pay Now
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
