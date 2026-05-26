const bookings = [
  { id: 1, worker: "Ravi", status: "Pending" },
  { id: 2, worker: "Kumar", status: "Completed" },
];

const MyBookings = () => {
  return (
    <div style={{ padding: 20 }}>
      <h2>My Bookings</h2>

      {bookings.map((b) => (
        <div
          key={b.id}
          style={{
            border: "1px solid #ddd",
            padding: 15,
            marginBottom: 10,
            borderRadius: 10,
          }}
        >
          <p><b>Worker:</b> {b.worker}</p>
          <p><b>Status:</b> {b.status}</p>
        </div>
      ))}
    </div>
  );
};

export default MyBookings;