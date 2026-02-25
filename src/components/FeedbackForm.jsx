import { useState } from "react";
import "./FeedbackForm.css";

function FeedbackForm() {

  const courses = {
    "1st Year": {
      "Odd Semester": [
        "Discrete Mathematics",
        "Computational Thinking and Structure Design",
        "Human Values",
        "Design Thinking and Innovation"
      ],
      "Even Semester": [
        "LACE",
        "Data Structures",
        "Design Tool Workshop",
        "Communication Skills for Engineers"
      ]
    },
    "2nd Year": {
      "Odd Semester": [
        "Frontend Development",
        "Artificial Intelligence and Machine Learning",
        "Objective Oriented Language"
      ],
      "Even Semester": [
        "Full Stack Development",
        "Deep Neural Networks",
        "Design and Analysis of Algorithms",
        "Cloud Infrastructure and Services"
      ]
    },
    "3rd Year": {
      "Odd Semester": [
        "Computer Networks",
        "Operating Systems",
        "Japanese Language",
        "Global Logic Building"
      ],
      "Even Semester": [
        "Fundamentals of Robotics",
        "Basic Electronics for Engineers",
        "DDCA",
        "Database Management Systems"
      ]
    },
    "4th Year": {
      "All Subjects": [
        "Chemistry",
        "Engineering Physics",
        "Quantum Computing",
        "Data Analytics and Visualization"
      ]
    }
  };

  const [year, setYear] = useState("");
  const [semester, setSemester] = useState("");
  const [subject, setSubject] = useState("");
  const [rating, setRating] = useState(0);
  const [experience, setExperience] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newFeedback = {
      id: Date.now(),
      year,
      semester,
      subject,
      rating,
      experience
    };

    const existing = JSON.parse(localStorage.getItem("feedback")) || [];
    existing.push(newFeedback);
    localStorage.setItem("feedback", JSON.stringify(existing));

    alert("Feedback Submitted Successfully!");
    setYear("");
    setSemester("");
    setSubject("");
    setRating(0);
    setExperience("");
  };

  const getSubjects = () => {
    if (!year) return [];
    if (year === "4th Year") {
      return courses[year]["All Subjects"];
    }
    if (!semester) return [];
    return courses[year][semester] || [];
  };

  return (
    <div className="form">
      <h3>Course Feedback</h3>

      <form onSubmit={handleSubmit}>

        {/* Year Selection */}
        <select value={year} onChange={(e) => {
          setYear(e.target.value);
          setSemester("");
          setSubject("");
        }} required>
          <option value="">Select Year</option>
          <option>1st Year</option>
          <option>2nd Year</option>
          <option>3rd Year</option>
          <option>4th Year</option>
        </select>

        {/* Semester Selection */}
        {year && year !== "4th Year" && (
          <select value={semester} onChange={(e) => {
            setSemester(e.target.value);
            setSubject("");
          }} required>
            <option value="">Select Semester</option>
            <option>Odd Semester</option>
            <option>Even Semester</option>
          </select>
        )}

        {/* Subject Selection */}
        {getSubjects().length > 0 && (
          <select value={subject} onChange={(e) => setSubject(e.target.value)} required>
            <option value="">Select Subject</option>
            {getSubjects().map((sub, index) => (
              <option key={index}>{sub}</option>
            ))}
          </select>
        )}

        {/* 5 Star Rating */}
        {subject && (
          <>
            <div>
              <p>Rate this Course:</p>
              {[1,2,3,4,5].map((star) => (
                <span
                  key={star}
                  style={{
                    fontSize: "30px",
                    cursor: "pointer",
                    color: star <= rating ? "gold" : "gray"
                  }}
                  onClick={() => setRating(star)}
                >
                  ★
                </span>
              ))}
            </div>

            <textarea
              placeholder="Share your experience..."
              value={experience}
              onChange={(e) => setExperience(e.target.value)}
              required
            />

            <button type="submit">Submit Feedback</button>
          </>
        )}
      </form>
    </div>
  );
}

export default FeedbackForm;