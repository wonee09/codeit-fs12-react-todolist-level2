import React, { useState } from "react";

const TodoForm = ({ setTodos }) => {
  const [title, setTitle] = useState("");

  const handleAdd = async function (e) {
    e.preventDefault();

    await fetch("http://localhost:4000/todos", {
      method: "POST",
      body: JSON.stringify({
        title: title,
      }),
    });

    setTodos(function (prev) {
      return [...prev, { id: new Date(), title: title, completed: false }];
    });

    setTitle("");
  };

  return (
    <form onSubmit={handleAdd}>
      <input
        type="text"
        value={title}
        onChange={function (e) {
          setTitle(e.target.value);
        }}
      />
      <button type="submit">입력</button>
    </form>
  );
};

export default TodoForm;
