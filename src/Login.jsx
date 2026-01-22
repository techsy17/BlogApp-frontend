import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { fetchData } from "./api"; // api helper

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    const data = { email, password };

    try {
      const finalData = await fetchData('/api/login', {
        method: 'POST',
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });

      if (!finalData.success || !finalData.token) {
        console.log("Login Failed / Token not found");
        return navigate('/login');
      }

      console.log("Login Successfully!");
      localStorage.setItem('token', finalData.token);
      localStorage.setItem('loggedInUserName', finalData.user.username);
      navigate('/');

    } catch (error) {
      console.error(error.message);
    }
  };

  return (
    <div className="login">
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <label>Email:</label>
        <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />

        <label>Password:</label>
        <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />

       <Link to="/register">Create a New Account? SignUp</Link>
        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default Login;
