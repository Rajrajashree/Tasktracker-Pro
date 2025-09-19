import { useEffect, useState } from "react";
import { getTasks, deleteTask } from "../services/api";
import { useNavigate } from "react-router-dom";

export default function TaskPage() {
  const [tasks, setTasks] = useState([]);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }

    getTasks(token)
      .then((res) => setTasks(res.data))
      .catch((err) => {
        console.warn("Token invalid or expired:", err);
        navigate("/login");
      });
  }, [navigate, token]);

  const handleDelete = async (id) => {
    await deleteTask(id, token);
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div
      style={{
        display: "flex",
        width: "100vw",
        height: "100vh",
        position: "relative",
        padding: "20px",
        boxSizing: "border-box",
        overflow: "hidden", // ✅ Removes scrollbar
      }}
    >
      {/* ✅ Logout button top-right */}
      <div style={{ position: "absolute", top: "20px", right: "20px" }}>
        <button
          onClick={handleLogout}
          style={{
            backgroundColor: "#87CEFA",
            color: "black",
            padding: "8px 16px",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
          onMouseOver={(e) => (e.target.style.backgroundColor = "#5FBEEB")}
          onMouseOut={(e) => (e.target.style.backgroundColor = "#87CEFA")}
        >
          Logout
        </button>
      </div>

      {/* ✅ Left side: Tasks */}
      <div
        style={{
          width: "300px",
          height: "100%",
          paddingRight: "20px",
        }}
      >
        {tasks.map((task) => (
          <div
            key={task.id}
            style={{
              backgroundColor: "#87CEFA",
              padding: "12px",
              marginBottom: "12px",
              borderRadius: "8px",
              width: "100%",
            }}
          >
            <strong>{task.title}</strong> - {task.status}
            <br />
            <button
              onClick={() => navigate(`/edit/${task.id}`)}
              style={{
                marginTop: "6px",
                marginRight: "10px",
                backgroundColor: "#87CEFA",
                border: "none",
                padding: "6px 12px",
                borderRadius: "4px",
                cursor: "pointer",
              }}
              onMouseOver={(e) => (e.target.style.backgroundColor = "#5FBEEB")}
              onMouseOut={(e) => (e.target.style.backgroundColor = "#87CEFA")}
            >
              Edit
            </button>
            <button
              onClick={() => handleDelete(task.id)}
              style={{
                marginTop: "6px",
                backgroundColor: "#87CEFA",
                border: "none",
                padding: "6px 12px",
                borderRadius: "4px",
                cursor: "pointer",
              }}
              onMouseOver={(e) => (e.target.style.backgroundColor = "#5FBEEB")}
              onMouseOut={(e) => (e.target.style.backgroundColor = "#87CEFA")}
            >
              Delete
            </button>
          </div>
        ))}
      </div>

      {/* ✅ Centered title & Add Task button */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center", // ✅ Fully center horizontally
        }}
      >
        <h2>Welcome to Your Task Dashboard</h2>
        <button
          onClick={() => navigate("/create")}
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
          + Add Task
        </button>
      </div>
    </div>
  );
}
