import { useNavigate } from "react-router-dom";

const services = [
  {
    name: "Electrician",
    image: "https://images.unsplash.com/photo-1600880292089-90a7e086ee0c",
    rating: 4.5,
    workers: 120,
  },
  {
    name: "Plumber",
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952",
    rating: 4.3,
    workers: 98,
  },
  {
    name: "Painter",
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e",
    rating: 4.6,
    workers: 75,
  },
  {
    name: "Driver",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70",
    rating: 4.4,
    workers: 60,
  },
  {
    name: "Cleaning",
    image: "https://images.unsplash.com/photo-1581579185169-8b2f6d3c8c6b",
    rating: 4.2,
    workers: 140,
  },
];

const Home = () => {
  const navigate = useNavigate();

  return (
    <div style={{ padding: 20 }}>
      <h2 style={{ marginBottom: 20 }}>Select a Service</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: 15,
        }}
      >
        {services.map((s, index) => (
          <div
            key={index}
            onClick={() => navigate(`/user/workers/${s.name}`)}
            style={{
              background: "#fff",
              borderRadius: 12,
              overflow: "hidden",
              cursor: "pointer",
              boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
              transition: "0.3s",
            }}
            onMouseOver={(e) =>
              (e.currentTarget.style.transform = "scale(1.03)")
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.transform = "scale(1)")
            }
          >

            <img
              src={s.image}
              alt={s.name}
              style={{
                width: "100%",
                height: "120px",
                objectFit: "cover",
              }}
            />

            <div style={{ padding: 10 }}>
              <h3 style={{ margin: 0 }}>{s.name}</h3>

              <p style={{ margin: "5px 0", fontSize: 14 }}>
                ⭐ {s.rating} Rating
              </p>

              <p style={{ margin: 0, fontSize: 13, color: "gray" }}>
                {s.workers} Workers available
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;