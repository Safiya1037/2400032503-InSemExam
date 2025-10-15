import React, { useState } from "react";

function TodoList() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task.trim() !== "") {
      setTasks([...tasks, task]);
      setTask("");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h2>📝 To-Do List</h2>

        <div style={styles.inputContainer}>
          <input
            type="text"
            placeholder="Enter a task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
            style={styles.input}
          />
          <button onClick={addTask} style={styles.button}>
            Add
          </button>
        </div>

        <ul style={styles.list}>
          {tasks.map((item, index) => (
            <li key={index} style={styles.listItem}>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// ✅ Styles
const styles = {
  // full page flex wrapper
  page: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",          // full viewport height
    backgroundColor: "#fafafa",
  },

  // actual to-do box
  container: {
    textAlign: "center",
    fontFamily: "Arial, sans-serif",
    padding: "30px 40px",
    backgroundColor: "white",
    borderRadius: "10px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  },

  inputContainer: { marginBottom: "20px" },

  input: {
    padding: "10px",
    width: "250px",
    borderRadius: "5px",
    border: "1px solid gray",
  },

  button: {
    padding: "10px 15px",
    marginLeft: "10px",
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },

  list: { listStyle: "none", padding: 0, marginTop: "10px" },

  listItem: {
    backgroundColor: "#f1f1f1",
    margin: "5px auto",
    padding: "10px",
    width: "300px",
    borderRadius: "5px",
  },
};

export default TodoList;
