import { useEffect, useState } from "react";
import { getFeedback } from "../utils/localStorage";

function Stats() {
  const [data, setData] = useState([]);

  useEffect(() => {
    setData(getFeedback());
  }, []);

  const total = data.length;

  const average =
    total > 0
      ? (data.reduce((sum, item) => sum + item.rating, 0) / total).toFixed(2)
      : 0;

  return (
    <div className="stats">
      <h3>Statistics</h3>
      <p>Total Feedback: {total}</p>
      <p>Average Rating: {average}</p>
    </div>
  );
}

export default Stats;