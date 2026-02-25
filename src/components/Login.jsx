function Login({ setRole }) {
  return (
    <div>
      <h2>Login Page</h2>

      <button onClick={() => setRole("student")}>
        Login as Student
      </button>

      <button onClick={() => setRole("admin")}>
        Login as Admin
      </button>
    </div>
  );
}

export default Login;