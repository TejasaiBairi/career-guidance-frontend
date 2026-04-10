import React, { useEffect, useState } from "react";
import axios from "axios";

function Appointments() {

  const [appointments, setAppointments] = useState([]);

  const counsellorId = localStorage.getItem("userId");

  // 🔥 LOAD APPOINTMENTS
  useEffect(() => {
    axios.get(`http://localhost:8085/appointments/counsellor/${counsellorId}`)
      .then(res => {
        console.log("Appointments:", res.data);
        setAppointments(res.data);
      })
      .catch(err => console.error(err));
  }, [counsellorId]);

  // ✅ APPROVE
  const handleApprove = (id) => {
    axios.put(`http://localhost:8085/appointments/approve/${id}`)
      .then(() => {
        alert("Approved");
        window.location.reload();
      })
      .catch(err => console.error(err));
  };

  // ❌ REJECT
  const handleReject = (id) => {
    axios.put(`http://localhost:8085/appointments/reject/${id}`)
      .then(() => {
        alert("Rejected");
        window.location.reload();
      })
      .catch(err => console.error(err));
  };

  return (
    <div style={styles.container}>
      <h2>📅 Appointments</h2>

      {appointments.length === 0 ? (
        <p>No appointments found</p>
      ) : (
        appointments.map(a => (
          <div key={a.id} style={styles.card}>
            <p><b>Student:</b> {a.studentName || a.studentId}</p>

            {/* ✅ FIXED DATE & TIME */}
            <p><b>Date:</b> {a.date}</p>
            <p><b>Time:</b> {a.time}</p>

            <p><b>Status:</b> {a.status}</p>

            {/* 🔥 BUTTONS */}
            <div>
              <button onClick={() => handleApprove(a.id)} style={styles.approve}>
                ✅ Approve
              </button>

              <button onClick={() => handleReject(a.id)} style={styles.reject}>
                ❌ Reject
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

const styles = {
  container: {
    color: "#fff"
  },

  card: {
    background: "rgba(255,255,255,0.2)",
    padding: "15px",
    margin: "10px",
    borderRadius: "10px"
  },

  approve: {
    marginRight: "10px",
    padding: "6px 12px",
    background: "green",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer"
  },

  reject: {
    padding: "6px 12px",
    background: "red",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer"
  }
};

export default Appointments;