import React, { useEffect, useState } from "react";
import { FaUser, FaEnvelope, FaUserTag } from "react-icons/fa";

function Profile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const id = localStorage.getItem("userId");

    console.log("UserId from localStorage:", id);

    if (!id) {
      alert("User not logged in");
      return;
    }

    fetch(`http://localhost:8085/user/${id}`)
      .then(res => {
        console.log("API Status:", res.status);
        return res.json();
      })
      .then(data => {
        console.log("API Data:", data);
        setUser(data);
      })
      .catch(err => {
        console.error("Error fetching profile:", err);
      });

  }, []);

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.heading}>👤 Profile</h2>

        {user ? (
          <>
            <div style={styles.inputBox}>
              <FaUser style={styles.icon}/>
              <span style={styles.text}>{user.name}</span>
            </div>

            <div style={styles.inputBox}>
              <FaEnvelope style={styles.icon}/>
              <span style={styles.text}>{user.email}</span>
            </div>

            <div style={styles.inputBox}>
              <FaUserTag style={styles.icon}/>
              <span style={styles.text}>{user.role}</span>
            </div>
          </>
        ) : (
          <p style={{color:"#fff"}}>Loading profile...</p>
        )}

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
    padding: "10px"
  },
  icon: {
    marginRight: "10px",
    fontSize: "18px",
    color: "#6a5acd"
  },
  text: {
    color: "#333",
    fontSize: "14px",
    fontWeight: "bold"
  }
};

export default Profile;