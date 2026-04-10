import React, { useState } from "react";
import CounsellorList from "./CounsellorList";
import Profile from "./Profile";
import Chat from "./Chat";
import StudentAppointments from "./StudentAppointments";

function StudentDashboard() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [active, setActive] = useState("Home");

  const renderContent = () => {
    switch (active) {

      case "Courses":
        return <h2>📚 Available Courses (Coming Soon)</h2>;

      case "Counsellors":
  return <CounsellorList user={user} />;
        

     case "Appointments":
  return <StudentAppointments />;

      case "Chat":
        return <Chat />;

      case "Saved":
        return <h2>⭐ Saved Items</h2>;

      case "Notifications":
        return <h2>🔔 Notifications</h2>;

      case "Profile":
        return (
          <div>
            <h2>👤 Profile</h2>
            <Profile />
            <button onClick={() => window.location.href="/book"}>
            📅 Book Appointment
            </button>
            <p>Name: {user?.name}</p>
            <p>Email: {user?.email}</p>
          </div>
        );

      default:
        return (
          <div style={styles.cards}>
            <div style={styles.card}>🎯 Career Guidance</div>
            <div style={styles.card}>📅 Book Session</div>
            <div style={styles.card}>💬 Chat Support</div>
          </div>
        );
    }
  };

  const menu = [
  "Home", "Courses", "Counsellors", "Appointments",
  "Chat", "Saved", "Notifications", "Profile"
];

  return (
    <div style={styles.container}>

      {/* SIDEBAR */}
      <div style={styles.sidebar}>
        <h2 style={styles.logo}>🎓 Student</h2>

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

export default StudentDashboard;