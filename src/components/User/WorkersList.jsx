import { useParams, useNavigate } from "react-router-dom";

const workers = [
  { id: 1, name: "Ravi", rating: 4.5, exp: 5 },
  { id: 2, name: "Kumar", rating: 4.2, exp: 3 },
];

const WorkersList = () => {
  const { service } = useParams();
  const navigate = useNavigate();

  return (
    <div style={{ padding: 20 }}>
      <h2>{service} Workers</h2>

      {workers.map((w) => (
        <div
          key={w.id}
          style={{
            border: "1px solid #ddd",
            padding: 15,
            marginBottom: 10,
            borderRadius: 10,
          }}
        >
          <h3>{w.name}</h3>
          <p>⭐ {w.rating}</p>
          <p>{w.exp} years experience</p>

          <button onClick={() => navigate(`/user/worker/${w.id}`)}>
            View Profile
          </button>
        </div>
      ))}
    </div>
  );
};

export default WorkersList;