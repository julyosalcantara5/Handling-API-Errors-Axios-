import { useState } from "react";
import axios from "axios";

export default function UsersAxios() {
  const [loading, setLoading] = useState(false);
  const [users, setUsers] = useState(null);
  const [error, setError] = useState(null);

  const fetchUsers = async () => {
    setLoading(true);
    setUsers(null);
    setError(null);

    try {
      const response = await axios.get("http://localhost:4000/users", {
        timeout: 3000, // 3 seconds timeout
      });

      setUsers(response.data);
    } catch (err) {
      if (err.response) {
        // Server responded with error status
        setError(
          `Server Error: ${err.response.status}: ${err.response.data.message}`
        );
      } else if (err.request) {
        // No response received
        setError("Network Error: No response received from server.");
      } else {
        setError("Unexpected Error: " + err.message);
      }

      console.error("Axios Error Details:", err);
    }

    setLoading(false);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>React.js API Error Handling (Axios)</h2>

      <button onClick={fetchUsers}>Load Users</button>

      {loading && <p>Loading users...</p>}

      {error && <p style={{ color: "red" }}>{error}</p>}

      {users &&
        users.map((u) => (
          <p key={u.id}>{u.name}</p>
        ))}
    </div>
  );
}