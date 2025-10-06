import React, { useState, useEffect } from "react";
import './ToDoAplikacija.css';

function ToDoAplikacija() {
  const [todo, settodo] = useState(() => {
  const saved = localStorage.getItem("todo");
  return saved ? JSON.parse(saved) : [];
  });

  const [input, setInput] = useState("");
  const [filter, setFilter] = useState("svi");
  const [editId, seteditId] = useState(null);
  const [editText, seteditText] = useState("");

  useEffect(() => {
    localStorage.setItem("todo", JSON.stringify(todo));
  }, [todo]);

  const dodaj = () => {
    if (input.trim() === "") return;
    settodo([...todo, { id: Date.now(), text: input, done: false }]);
    setInput("");
  };

  const zavrseno = (id) => {
    settodo(
      todo.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    );
  };

  const izbrisi = (id) => {
    settodo(todo.filter((todo) => todo.id !== id));
  };

  const zapocniEdit = (id, text) => {
    seteditId(id);
    seteditText(text);
  };

  const potvrdiEdit = (id) => {
    if (editText.trim() === "") {
      seteditId(null);
      seteditText("");
      return;
    }

    settodo(
      todo.map((todo) =>
        todo.id === id ? { ...todo, text: editText } : todo
      )
    );
    seteditId(null);
    seteditText("");
  };

  const filtriraniTodo = todo.filter((task) => {
    if (filter === "zavrseni") return task.done;
    if (filter === "nezavrseni") return !task.done;
    return true;
  });

  return (
    <div className={`container ${filter}`}>
      <h2>ToDo task-ovi</h2>

      <div className="filter-dugmad">
        <button
          onClick={() => setFilter("svi")}
          className={`svi ${filter === "svi" ? "active" : ""}`}
        >
          Svi
        </button>
        <button
          onClick={() => setFilter("zavrseni")}
          className={`zavrseni ${filter === "zavrseni" ? "active" : ""}`}
        >
          Završeni
        </button>
        <button
          onClick={() => setFilter("nezavrseni")}
          className={`nezavrseni ${filter === "nezavrseni" ? "active" : ""}`}
        >
          Nezavršeni
        </button>
      </div>

      <div className="input-section">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Task"
          onKeyDown={(e) => e.key === "Enter" && dodaj()}
        />
        <button onClick={dodaj}>Dodaj</button>
      </div>

      <ul>
        {filtriraniTodo.map((todo) => (
          <li key={todo.id}>
            {editId === todo.id ? (
              <>
                <input
                  type="text"
                  value={editText}
                  onChange={(e) => seteditText(e.target.value)}
                />
                <button onClick={() => potvrdiEdit(todo.id)}>Snimi</button>
              </>
            ) : (
              <>
                <span
                  onClick={() => zavrseno(todo.id)}
                  className={todo.done ? "done" : ""}
                >
                  {todo.text}
                </span>
                <div style={{ display: "flex", gap: "6px" }}>
                  <button onClick={() => zapocniEdit(todo.id, todo.text)}>Uredi</button>
                  <button onClick={() => izbrisi(todo.id)}>Izbriši</button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ToDoAplikacija;
