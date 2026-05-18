import React, { useEffect, useState } from "react";

function Clock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f4f4f4",
        fontFamily: "Arial",
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          padding: "30px",
          borderRadius: "10px",
          boxShadow: "0 0 10px rgba(0,0,0,0.2)",
          textAlign: "center",
          width: "300px",
        }}
      >
        <h2 style={{ marginBottom: "15px", color: "#333" }}>
          Digital Clock
        </h2>

        <h1
          style={{
            fontSize: "40px",
            color: "#007bff",
            margin: "10px 0",
          }}
        >
          {time.toLocaleTimeString()}
        </h1>

        <p style={{ color: "gray" }}>
          {time.toLocaleDateString()}
        </p>

        <footer
          style={{
            marginTop: "20px",
            fontSize: "14px",
            color: "#555",
          }}
        >
          Created by Rajnish Singh Chouhan
        </footer>
      </div>
    </div>
  );
}

export default Clock;