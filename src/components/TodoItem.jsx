import React from "react";

const TodoItem = ({ t, setTodos }) => {
  const handleDelete = async function (t) {
    await fetch(`http://localhost:4000/todos/${t.id}`, {
      method: "DELETE",
    });

    // const filteredTodos = todos.filter((t1) => (t.id === t1.id ? false : true));
    // setTodos(filteredTodos);

    setTodos(function (prev) {
      return prev.filter((t1) => (t.id === t1.id ? false : true));
    });
  };

  const handleToggle = async function (t) {
    // DB변경
    await fetch(`http://localhost:4000/todos/${t.id}`, {
      method: "PATCH",
      body: JSON.stringify({
        completed: !t.completed,
      }),
    });

    // UI동기화(setTodos)
    // const mappedTodos = todos.map(function (t2) {
    //   if (t.id === t2.id) {
    //     return {
    //       ...t,
    //       completed: !t.completed,
    //     };
    //   } else {
    //     return t2;
    //   }
    // });
    // setTodos(mappedTodos);

    setTodos(function (prev) {
      return prev.map(function (t2) {
        if (t.id === t2.id) {
          return {
            ...t,
            completed: !t.completed,
          };
        } else {
          return t2;
        }
      });
    });
  };

  return (
    <li
      style={{
        border: "1px solid black",
        padding: "4px",
        margin: "2px",
        borderRadius: "10px",
      }}
    >
      <p>{t.title}</p>
      <div
        style={{
          display: "flex",
          gap: "4px",
        }}
      >
        <button
          onClick={function () {
            handleToggle(t);
          }}
        >
          {t.completed === true ? "취소" : "완료"}
        </button>
        <button
          onClick={function () {
            handleDelete(t);
          }}
        >
          삭제
        </button>
      </div>
    </li>
  );
};

export default TodoItem;
