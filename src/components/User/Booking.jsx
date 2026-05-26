import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const Booking = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [date, setDate] = useState("");
  const [address, setAddress] = useState("");

  const handleBooking = () => {
    alert("Booking Confirmed!");
    navigate("/user/bookings");
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Book Worker</h2>

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <br /><br />

      <textarea
        placeholder="Enter Address"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
      />

      <br /><br />

      <button onClick={handleBooking}>Confirm Booking</button>
    </div>
  );
};

export default Booking;