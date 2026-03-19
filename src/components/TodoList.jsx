import React from "react";
import TodoItem from "./TodoItem";

const TodoList = ({ todos, setTodos }) => {
  return (
    <ul>
      {todos.map(function (t) {
        return <TodoItem key={t.id} t={t} setTodos={setTodos} />;
      })}
    </ul>
  );
};

export default TodoList;
