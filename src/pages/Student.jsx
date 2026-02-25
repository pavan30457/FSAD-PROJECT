import FeedbackForm from "../components/FeedbackForm";
import FeedbackList from "../components/FeedbackList";
import Stats from "../components/Stats";

function Student() {
  return (
    <div className="container">
      <h2>Student Dashboard</h2>
      <FeedbackForm />
      <Stats />
      <FeedbackList />
    </div>
  );
}

export default Student;