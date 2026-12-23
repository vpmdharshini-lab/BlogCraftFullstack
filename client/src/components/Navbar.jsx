import { useEffect, useState } from "react";

function Navbar() {
  const [apiConnected, setApiConnected] = useState(false);

  useEffect(() => {
    fetch("/api/health")
      .then((response) => {
        if (!response.ok) {
          throw new Error("API connection failed");
        }
        return response.json();
      })
      .then((data) => {
        setApiConnected(data.ok === true);
      })
      .catch((error) => {
        console.error(error);
        setApiConnected(false);
      });
  }, []);

  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      padding: "20px",
      background: "#222",
      color: "white"
    }}>
      <h2>BlogCraft</h2>
      <span style={{
        background: apiConnected ? "green" : "red",
        padding: "8px 14px",
        borderRadius: "20px"
      }}>
        {apiConnected ? "API Connected" : "API Disconnected"}
      </span>
    </nav>
  );
}

export default Navbar;
