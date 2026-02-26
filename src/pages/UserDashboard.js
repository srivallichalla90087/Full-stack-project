import React, { useState, useEffect } from "react";

function UserDashboard() {
  const [certs, setCerts] = useState([]);
  const [name, setName] = useState("");
  const [expiry, setExpiry] = useState("");

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("certs")) || [];
    setCerts(data);
  }, []);

  const addCert = () => {
    const newCert = {
      id: Date.now(),
      name,
      expiry,
      alert: false
    };

    const updated = [...certs, newCert];
    setCerts(updated);
    localStorage.setItem("certs", JSON.stringify(updated));
  };

  const acknowledgeAlert = (id) => {
    const updated = certs.map(cert =>
      cert.id === id ? { ...cert, alert: false } : cert
    );

    setCerts(updated);
    localStorage.setItem("certs", JSON.stringify(updated));
  };

  return (
    <div className="dashboard">
      <h2>👩‍💻 User Dashboard</h2>

      <div className="form-box">
        <input
          type="text"
          placeholder="Certificate Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="date"
          value={expiry}
          onChange={(e) => setExpiry(e.target.value)}
        />

        <button onClick={addCert}>➕ Add Certificate</button>
      </div>

      {certs.map(cert => (
        <div className="card" key={cert.id}>
          <h3>{cert.name}</h3>
          <p>Expiry: {cert.expiry}</p>

          {cert.alert && (
            <div className="alert-box">
              <p>⚠ Admin Notification: Certificate Expiring!</p>
              <button onClick={() => acknowledgeAlert(cert.id)}>
                OK
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default UserDashboard;