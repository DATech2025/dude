import { useParams, useNavigate } from "react-router-dom";

const WorkerProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div style={{ padding: 20 }}>
      <h2>Worker Profile</h2>

      <p><b>Name:</b> Ravi</p>
      <p><b>Rating:</b> ⭐4.5</p>
      <p><b>Experience:</b> 5 years</p>
      <p><b>Services:</b> Wiring, Fan Repair</p>

      <button onClick={() => navigate(`/user/booking/${id}`)}>
        Book Now
      </button>
    </div>
  );
};

export default WorkerProfile;