import React, { useEffect, useState } from "react";
import axios from "axios";

function CounsellorList({ user }) {

  const [counsellors, setCounsellors] = useState([]);
  const [selected, setSelected] = useState(null);

  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [message, setMessage] = useState("");

  // 🔥 Load counsellors
  useEffect(() => {
    axios.get("http://localhost:8085/counsellors")
      .then(res => setCounsellors(res.data))
      .catch(err => console.error(err));
  }, []);

  // 🔥 Book appointment
const handleBook = () => {

  const studentId = localStorage.getItem("userId");

  if (!studentId) {
    alert("User not logged in");
    return;
  }

  if (!selected) {
    alert("Select counsellor");
    return;
  }

  if (!date || !time) {
    alert("Fill date and time");
    return;
  }

axios.post("http://localhost:8085/appointments/book", {
  studentId: parseInt(studentId),
  counsellorId: selected.id,
  date: date,
  time: time,
  message: message
})
  .then(() => {
    alert("✅ Appointment booked!");
    setDate("");
    setTime("");
    setMessage("");
    setSelected(null);
  })
  .catch(err => {
    console.error(err);
    alert("❌ Error booking appointment");
  });
};

  return (
    <div>

      <h2>🧑‍🏫 Counsellors</h2>

      {/* 🔥 LIST */}
      {counsellors.map(c => (
        <div key={c.id} style={styles.card}>
          <h3>{c.name}</h3>
          <p>{c.email}</p>

          <button style={styles.btn} onClick={() => setSelected(c)}>
            Book Appointment
          </button>
        </div>
      ))}

      {/* 🔥 BOOKING FORM */}
      {selected && (
        <div style={styles.form}>
          <h3>Book with {selected.name}</h3>

          <input type="date" onChange={(e) => setDate(e.target.value)} />
          <br /><br />

          <input
            type="time"
            placeholder="Time"
            onChange={(e) => setTime(e.target.value)}
          />
          <br /><br />

          <textarea
            placeholder="Message"
            onChange={(e) => setMessage(e.target.value)}
          />
          <br /><br />

          <button style={styles.btn} onClick={handleBook}>
            Confirm Booking
          </button>
        </div>
      )}

    </div>
  );
}

const styles = {
  card: {
    margin: "10px",
    padding: "15px",
    background: "rgba(255,255,255,0.2)",
    borderRadius: "10px"
  },
  btn: {
    padding: "8px 12px",
    cursor: "pointer"
  },
  form: {
    marginTop: "20px",
    padding: "15px",
    background: "rgba(0,0,0,0.3)",
    borderRadius: "10px"
  }
};

export default CounsellorList;