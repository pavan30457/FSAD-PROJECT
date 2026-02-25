import { useEffect, useState } from "react";
import { getFeedback } from "../utils/localStorage";

function FeedbackList() {
  const [data, setData] = useState([]);

  useEffect(() => {
    setData(getFeedback());
  }, []);

  return (
    <div>
      <h3>All Feedback</h3>
      {data.map((item) => (
        <div key={item.id} className="card">
          <p><b>Course:</b> {item.course}</p>
          <p><b>Instructor:</b> {item.instructor}</p>
          <p><b>Rating:</b> {item.rating}</p>
          <p><b>Comment:</b> {item.comment}</p>
        </div>
      ))}
    </div>
  );
}

export default FeedbackList;