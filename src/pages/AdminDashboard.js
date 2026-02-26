import React, { useEffect, useState } from "react";

function AdminDashboard() {
  const [certs, setCerts] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("certs")) || [];
    setCerts(data);
  }, []);

  const sendNotification = (id) => {
    const updated = certs.map(cert =>
      cert.id === id ? { ...cert, alert: true } : cert
    );

    setCerts(updated);
    localStorage.setItem("certs", JSON.stringify(updated));
  };

  return (
    <div className="dashboard">
      <h2>👨‍💼 Admin Dashboard</h2>

      {certs.map(cert => (
        <div className="card" key={cert.id}>
          <h3>{cert.name}</h3>
          <p>Expiry: {cert.expiry}</p>

          <button onClick={() => sendNotification(cert.id)}>
            📢 Send Alert
          </button>
        </div>
      ))}
    </div>
  );
}

export default AdminDashboard;