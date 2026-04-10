import React, { useState } from "react";
import axios from "axios";
import { FaUser, FaEnvelope, FaLock, FaUserTag } from "react-icons/fa";

function Register() {
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    role: ""
  });

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {

    if (!user.name || !user.email || !user.password || !user.role) {
      alert("⚠️ Please fill all fields");
      return;
    }

    // ✅ FIXED URL
    axios.post("http://localhost:8085/register", user)
      .then(res => {
        alert("✅ Registered Successfully!");

        setUser({
          name: "",
          email: "",
          password: "",
          role: ""
        });

        window.location.href = "/login";
      })
      .catch(err => {
        console.error(err);
        alert("❌ Error while registering");
      });
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.heading}>🚀 Career Guidance</h2>

        <div style={styles.inputBox}>
          <FaUser style={styles.icon}/>
          <input name="name" placeholder="Full Name" value={user.name} onChange={handleChange} style={styles.input}/>
        </div>

        <div style={styles.inputBox}>
          <FaEnvelope style={styles.icon}/>
          <input name="email" placeholder="Email" value={user.email} onChange={handleChange} style={styles.input}/>
        </div>

        <div style={styles.inputBox}>
          <FaLock style={styles.icon}/>
          <input type="password" name="password" placeholder="Password" value={user.password} onChange={handleChange} style={styles.input}/>
        </div>

        <div style={styles.inputBox}>
          <FaUserTag style={styles.icon}/>
          <select name="role" value={user.role} onChange={handleChange} style={styles.input}>
            <option value="">Select Role</option>
            <option value="STUDENT">Student</option>
            <option value="COUNSELLOR">Counsellor</option>
          </select>
        </div>

        <button style={styles.button} onClick={handleSubmit}>
          Register Now
        </button>

        <p style={{marginTop:"10px"}}>
          Already have an account?
          <span style={{color:"#ffd700", cursor:"pointer"}} onClick={() => window.location.href = "/login"}>
            Login
          </span>
        </p>

      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #667eea, #764ba2)"
  },

  card: {
    width: "350px",
    padding: "30px",
    borderRadius: "15px",
    background: "rgba(255,255,255,0.2)",
    backdropFilter: "blur(10px)",
    boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
    textAlign: "center",
    color: "#fff"
  },

  heading: {
    marginBottom: "20px",
    textShadow: "0px 0px 10px #fff"
  },

  inputBox: {
    display: "flex",
    alignItems: "center",
    background: "rgba(255,255,255,0.8)",
    borderRadius: "8px",
    margin: "10px 0",
    padding: "5px 10px",
    transition: "0.3s"
  },

  icon: {
    marginRight: "10px",
    fontSize: "18px",
    color: "#6a5acd",
    transition: "0.3s"
  },

  input: {
    flex: 1,
    border: "none",
    outline: "none",
    background: "transparent",
    padding: "10px",
    fontSize: "14px"
  },

  button: {
    width: "100%",
    padding: "12px",
    marginTop: "15px",
    borderRadius: "8px",
    border: "none",
    background: "#ff7eb3",
    color: "#fff",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "all 0.3s ease"
  }
};

export default Register;