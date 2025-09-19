import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getTasks } from "../services/api";

export default function ViewTask() {
  const { id } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const [task, setTask] = useState(null);

  useEffect(() => {
    getTasks(token).then((res) => {
      const found = res.data.find((t) => t.id === parseInt(id));
      setTask(found);
    });
  }, [id, token]);

  if (!task) return <p style={{ color: "black" }}>Loading...</p>;

  return (
    <div className="form-container" style={{ color: "black" }}> {/* ✅ sets all text to black */}
      <h2>Task Details</h2>
      <p><strong>Title:</strong> {task.title}</p>
      <p><strong>Status:</strong> {task.status}</p>
      <p><strong>Description:</strong> {task.description || "No description"}</p>
      <p><strong>Due Date:</strong> {task.dueDate || "Not set"}</p>

      <button
        onClick={() => navigate("/taskpage")}
        style={{
          backgroundColor: "#87CEFA",
          color: "black",
          padding: "10px 20px",
          border: "none",
          borderRadius: "4px",
          fontWeight: "bold",
          cursor: "pointer",
          marginTop: "20px",
        }}
        onMouseOver={(e) => (e.target.style.backgroundColor = "#5FBEEB")}
        onMouseOut={(e) => (e.target.style.backgroundColor = "#87CEFA")}
      >
        Close
      </button>
    </div>
  );
}
