import React, { useEffect, useState } from "react";
import axios from "axios";

function StudentAppointments() {

  const [appointments, setAppointments] = useState([]);

  const userId = localStorage.getItem("userId");

  useEffect(() => {
    axios.get(`http://localhost:8085/appointments/student/${userId}`)
      .then(res => {
        console.log(res.data);
        setAppointments(res.data);
      })
      .catch(err => console.error(err));
  }, [userId]);

  const getColor = (status) => {
    if (status === "APPROVED") return "green";
    if (status === "REJECTED") return "red";
    return "orange";
  };
  const handleDelete = (id) => {
  fetch(`http://localhost:8085/appointments/delete/${id}`, {
    method: "DELETE"
  })
  .then(() => {
    alert("Appointment Cancelled");
    window.location.reload();
  })
  .catch(err => console.error(err));
};

  return (
    <div style={{ color: "#fff" }}>
      <h2>📅 My Appointments</h2>

      {appointments.length === 0 ? (
        <p>No appointments found</p>
      ) : (
        appointments.map(a => (
          <div key={a.id} style={styles.card}>
            
            <p><b>Counsellor ID:</b> {a.counsellorId}</p>
            <p><b>Counsellor:</b> {a.counsellorName}</p>

            <p><b>Date:</b> {a.date}</p>
            <p><b>Time:</b> {a.time}</p>

            <p>
              <b>Status:</b> 
              <span style={{ color: getColor(a.status) }}>
                {a.status}
              </span>
            </p>
            <button onClick={() => handleDelete(a.id)} style={styles.btn}>
            ❌ Cancel
            </button>


          </div>
        ))
      )}
    </div>
  );
}

const styles = {
  card: {
    background: "rgba(255,255,255,0.2)",
    padding: "15px",
    margin: "10px",
    borderRadius: "10px"
  },

  btn: {   // ✅ ADD THIS
    marginTop: "10px",
    padding: "6px 10px",
    background: "red",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer"
  }
};

export default StudentAppointments;