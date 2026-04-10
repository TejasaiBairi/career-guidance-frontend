import React, { useState, useEffect } from "react";

function BookAppointment() {

  const [form, setForm] = useState({
    counsellorId: "",
    appointmentTime: "",
    message: ""
  });

  const [counsellors, setCounsellors] = useState([]);

  // 🔥 LOAD COUNSELLORS
  useEffect(() => {
    fetch("http://localhost:8085/counsellors")
      .then(res => res.json())
      .then(data => setCounsellors(data))
      .catch(err => console.error(err));
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

const handleSubmit = () => {

  const studentId = localStorage.getItem("userId");

  // ✅ FIX 1: check login
  if (!studentId) {
    alert("User not logged in");
    return;
  }

  // ✅ FIX 2: validate fields
  if (!form.counsellorId || !form.appointmentTime) {
    alert("⚠️ Fill all fields");
    return;
  }

  // ✅ FIX 3: convert to number
  const payload = {
    studentId: parseInt(studentId),
    counsellorId: parseInt(form.counsellorId),
    appointmentTime: form.appointmentTime,
    message: form.message
  };

  console.log("Sending data:", payload); // DEBUG

  fetch("http://localhost:8085/appointments/book", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  })
    .then(res => {
      if (!res.ok) {
        throw new Error("Booking failed");
      }
      return res.json();
    })
    .then(data => {
      console.log("Response:", data);
      alert("✅ Appointment Booked!");
    })
    .catch(err => {
      console.error(err);
      alert("❌ Booking failed");
    });
};

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>📅 Book Appointment</h2>

        {/* 🔥 COUNSELLOR DROPDOWN */}
        <select name="counsellorId" onChange={handleChange} style={styles.input}>
          <option value="">Select Counsellor</option>
          {counsellors.map(c => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>

        <input 
          type="datetime-local"
          name="appointmentTime"
          onChange={handleChange}
          style={styles.input}
        />

        <input 
          name="message"
          placeholder="Message"
          onChange={handleChange}
          style={styles.input}
        />

        <button onClick={handleSubmit} style={styles.button}>
          Book Now
        </button>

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
    textAlign: "center",
    color: "#fff"
  },
  input: {
    width: "100%",
    padding: "10px",
    margin: "10px 0",
    borderRadius: "8px",
    border: "none"
  },
  button: {
    width: "100%",
    padding: "12px",
    borderRadius: "8px",
    background: "#ff7eb3",
    color: "#fff",
    border: "none"
  }
};

export default BookAppointment;