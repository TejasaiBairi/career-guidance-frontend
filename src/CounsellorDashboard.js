import React, { useState } from "react";
import Appointments from "./Appointments";
import Profile from "./Profile";
import Chat from "./Chat";

function CounsellorDashboard() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [active, setActive] = useState("Home");

  const renderContent = () => {
    switch (active) {

      case "Students":
        return <h2>👨‍🎓 Student Requests (Coming Soon)</h2>;

      case "Appointments":
        return <Appointments />;
        

      case "Chat":
        return <Chat />;

      case "Profile":
        return (
          <div>
            <h2>👤 Profile</h2>
            <Profile />
            <p>Name: {user?.fullName}</p>
            <p>Email: {user?.email}</p>
          </div>
        );

      default:
        return (
          <div style={styles.cards}>
            <div style={styles.card}>📋 Student Requests</div>
            <div style={styles.card}>📅 Appointments</div>
            <div style={styles.card}>💬 Chat</div>
          </div>
        );
    }
  };

  const menu = ["Home", "Students", "Appointments", "Chat", "Profile"];

  return (
    <div style={styles.container}>

      {/* SIDEBAR */}
      <div style={styles.sidebar}>
        <h2>🧑‍🏫 Counsellor</h2>

        {menu.map(item => (
          <div
            key={item}
            style={{
              ...styles.menuItem,
              background: active === item ? "#ff7eb3" : "transparent"
            }}
            onClick={() => setActive(item)}
          >
            {item}
          </div>
        ))}

        <div style={styles.logout} onClick={() => {
          localStorage.removeItem("user");
          window.location.href="/login";
        }}>
          Logout
        </div>
      </div>

      {/* MAIN */}
      <div style={styles.main}>
        <div style={styles.topbar}>
          <h2>{active}</h2>
          <span>👤 {user?.fullName}</span>
        </div>

        {renderContent()}
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    height: "100vh",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    color: "#fff"
  },

  sidebar: {
    width: "230px",
    padding: "20px",
    background: "rgba(0,0,0,0.3)",
    backdropFilter: "blur(15px)"
  },

  logo: { marginBottom: "20px" },

  menuItem: {
    padding: "12px",
    margin: "8px 0",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "0.3s"
  },

  logout: {
    marginTop: "20px",
    padding: "10px",
    background: "red",
    borderRadius: "8px",
    cursor: "pointer",
    textAlign: "center"
  },

  main: {
    flex: 1,
    padding: "20px"
  },

  topbar: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "20px"
  },

  cards: {
    display: "flex"
  },

  card: {
    margin: "10px",
    padding: "20px",
    borderRadius: "15px",
    background: "rgba(255,255,255,0.2)",
    backdropFilter: "blur(10px)",
    transition: "0.3s"
  }
};

export default CounsellorDashboard;
