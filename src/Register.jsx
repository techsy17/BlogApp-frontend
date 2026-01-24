import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchData } from "./api";
// import { toast } from "react-toastify";

const Register = () => {
  const [username, setUserName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    const data = { username, email, password };

    try {
      const finalData = await fetchData('/api/register', {
        method: 'POST',
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });

      if (!finalData.success) {
        console.log("Server request failed. Please try again...");
        return navigate(0);
        // toast.error(finalData.message);
        // return
      }

      console.log("Registration Successful");
      // toast.success(finalData.message);
      navigate('/login');

    } catch (error) {
      console.error(error.message);
    }
  };

  return (
    <div className="register">
      <h2>Register</h2>
      <form onSubmit={handleRegister}>
        <label>UserName:</label>
        <input type="text" required value={username} onChange={e => setUserName(e.target.value)} />

        <label>Email:</label>
        <input type="email" required value={email} onChange={e => setEmail(e.target.value)} />

        <label>Password:</label>
        <input type="password" required value={password} onChange={e => setPassword(e.target.value)} />

        <a href="/login">Already have an Account? SignIn</a>
        <button type="submit">Register</button>
      </form>
    </div>
  );
};

export default Register;
