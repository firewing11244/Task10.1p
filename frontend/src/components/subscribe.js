import React, { useState } from "react";
import "./subscribe.css";

function Subscribe() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubscribe = async () => {
    if (!email) {
      setMessage("Please enter a valid email.");
      return;
    }

    try {
      const res = await fetch("http://localhost:3000/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();
      if (data.ok) {
        setMessage(data.message);
        setEmail("");
      } else {
        setMessage(data.error);
      }
    } catch (error) {
      setMessage("Error connecting to server.");
    }
  };

  return (
    <div className="subscribe">
      <h3>Subscribe</h3>
      <p className="sub-text">
        Get the latest hikes, treks and tutorials straight to your inbox.
      </p>
      <input
        type="email"
        value={email}
        placeholder="Your email"
        onChange={(e) => setEmail(e.target.value)}
      />
      <button onClick={handleSubscribe}>Subscribe</button>
      {message && <p className="message">{message}</p>}
    </div>
  );
}

export default Subscribe;
