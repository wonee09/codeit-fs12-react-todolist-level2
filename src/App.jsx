import React, { useEffect, useState } from "react";
import Title from "./components/Title";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

const App = () => {
  const [todos, setTodos] = useState([]);

  useEffect(function () {
    const fetchData = async () => {
      const res = await fetch("http://localhost:4000/todos");
      const data = await res.json();

      setTodos(data);
    };

    fetchData();
  }, []);

  return (
    <div>
      <Title />
      <TodoForm setTodos={setTodos} />
      <TodoList todos={todos} setTodos={setTodos} />
    </div>
  );
};

export default App;
