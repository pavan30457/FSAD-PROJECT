import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./StudentLogin.css";

function StudentLogin() {
  const navigate = useNavigate();

  const [isRegister, setIsRegister] = useState(false);

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [captchaInput, setCaptchaInput] = useState("");
  const [captchaCode, setCaptchaCode] = useState("");

  // Generate Random Captcha
  const generateCaptcha = () => {
    const chars =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let captcha = "";
    for (let i = 0; i < 6; i++) {
      captcha += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return captcha;
  };

  useEffect(() => {
    setCaptchaCode(generateCaptcha());
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    // 🔐 Validate Email or 10-digit Phone
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9]{10}$/;

    if (!emailRegex.test(identifier) && !phoneRegex.test(identifier)) {
      alert("Enter valid Email OR 10-digit Mobile Number");
      return;
    }

    // 🔐 Strong Password Validation
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

    if (!passwordRegex.test(password)) {
      alert(
        "Password must contain:\n" +
          "- Minimum 8 characters\n" +
          "- At least 1 Capital letter\n" +
          "- At least 1 Small letter\n" +
          "- At least 1 Number\n" +
          "- At least 1 Special character"
      );
      return;
    }

    // 🔐 Captcha Validation
    if (captchaInput !== captchaCode) {
      alert("Invalid Captcha!");
      setCaptchaCode(generateCaptcha());
      setCaptchaInput("");
      return;
    }

    let students = JSON.parse(localStorage.getItem("students")) || [];

    if (isRegister) {
      // REGISTER MODE
      const userExists = students.find(
        (user) => user.identifier === identifier
      );

      if (userExists) {
        alert("User already registered! Please Login.");
        return;
      }

      const newStudent = {
        id: Date.now(),
        identifier,
        password,
      };

      students.push(newStudent);
      localStorage.setItem("students", JSON.stringify(students));

      alert("Registration Successful! Please Login.");
      setIsRegister(false);
      setIdentifier("");
      setPassword("");
      setCaptchaInput("");
    } else {
      // LOGIN MODE
      const existingUser = students.find(
        (user) =>
          user.identifier === identifier &&
          user.password === password
      );

      if (existingUser) {
        alert("Login Successful!");
        navigate("/student");
      } else {
        alert("Invalid Credentials! Please Register First.");
      }
    }
  };

  return (
    <div className="container">
      <h2>{isRegister ? "Student Register" : "Student Login"}</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Email or 10-digit Phone"
          value={identifier}
          onChange={(e) => setIdentifier(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <p>
          Captcha: <strong>{captchaCode}</strong>
        </p>

        <input
          type="text"
          placeholder="Enter Captcha"
          value={captchaInput}
          onChange={(e) => setCaptchaInput(e.target.value)}
          required
        />

        <button type="submit">
          {isRegister ? "Register" : "Login"}
        </button>
      </form>

      <p
        style={{ marginTop: "15px", cursor: "pointer", color: "blue" }}
        onClick={() => setIsRegister(!isRegister)}
      >
        {isRegister
          ? "Already have an account? Login"
          : "Don't have an account? Register"}
      </p>
    </div>
  );
}
export default StudentLogin;