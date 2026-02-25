import { useEffect, useState } from "react";
import { getFeedback, saveFeedback } from "../utils/localStorage";
import "./Dashboard.css";   // 👈 ADD THIS LINE HERE

function Dashboard() {
  const [data, setData] = useState([]);

  useEffect(() => {
    setData(getFeedback());
  }, []);

  const deleteFeedback = (id) => {
    const updated = data.filter((item) => item.id !== id);
    setData(updated);
    saveFeedback(updated);
  };

  return (
    <div className="dashboard-container">
      <h3>Manage Feedback</h3>
      {data.map((item) => (
        <div key={item.id} className="card">
          <p>{item.course} - {item.instructor}</p>
          <p>Rating: {item.rating}</p>
          <button onClick={() => deleteFeedback(item.id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default Dashboard;
