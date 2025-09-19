// src/components/TaskForm.js
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { createTask, updateTask, getTasks } from "../services/api";

export default function TaskForm() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "", // ✅ Start with empty status
    dueDate: ""
  });
  const { id } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  // ✅ If editing, preload task
  useEffect(() => {
    if (id) {
      getTasks(token).then((res) => {
        const taskToEdit = res.data.find((t) => t.id === parseInt(id));
        if (taskToEdit) setForm(taskToEdit);
      });
    }
  }, [id, token]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (id) {
      await updateTask(id, form, token);
    } else {
      await createTask(form, token);
    }
    navigate("/taskpage");
  };

  return (
    <form className="form-container" onSubmit={handleSubmit}>
      <h2>{id ? "Edit Task" : "Create Task"}</h2>

      <input
        type="text"
        placeholder="Title"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
        required
        style={{color:"black"}}
      />

      <textarea
        placeholder="Description"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
        style={{color:"black"}}
      />

      <select
        value={form.status}
        onChange={(e) => setForm({ ...form, status: e.target.value })}
        required
        style={{
          width: "100%",
          padding: "10px",
          marginBottom: "12px",
          borderRadius: "6px",
          border: "1px solid #87CEFA",
          backgroundColor: "rgba(255, 255, 255, 0.1)", // ✅ Transparent background
          color: "black",
          cursor: "pointer"
        }}
      >
        <option value="" disabled>Select Status</option> {/* ✅ Initial disabled option */}
        <option value="Pending">Pending</option>
        <option value="In Progress">In Progress</option>
        <option value="Done">Done</option>
      </select>

      <input
        type="date"
        value={form.dueDate}
        onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
        style={{color:"black"}}
      />

      <button type="submit">{id ? "Update Task" : "Add Task"}</button>
    </form>
  );
}
