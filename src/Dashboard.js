import React from "react";

function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div style={styles.container}>
      <h1>🎯 Welcome {user?.fullName || "User"}</h1>

      <button style={styles.btn} onClick={() => window.location.href="/careers"}>
        Explore Careers
      </button>

      <button style={styles.btn} onClick={() => window.location.href="/appointments"}>
        Book Appointment
      </button>

      <button 
        style={{...styles.btn, background:"red"}} 
        onClick={() => {
          localStorage.removeItem("user");
          window.location.href="/login";
        }}
      >
        Logout
      </button>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "100px"
  },
  btn: {
    display: "block",
    margin: "15px auto",
    padding: "12px 20px",
    borderRadius: "8px",
    border: "none",
    background: "#667eea",
    color: "#fff",
    cursor: "pointer"
  }
};

export default Dashboard;