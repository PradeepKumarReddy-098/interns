import { useState } from "react";
import Navbar from "../../components/Navbar/Navbar";
import Header from "../../components/Header/Header";
import TodoItem from "../../components/TodoItem/TodoItem";

let todoList = [
  {
    id: 1,
    text: "buy laptop",
    isComplected: false,
  },
  {
    id: 2,
    text: "buy macbook",
    isComplected: true,
  },
  {
    id: 3,
    text: "learn Html",
    isComplected: false,
  },
  {
    id: 4,
    text: "Learn Css",
    isComplected: true,
  },
];

function Home() {
  const [todos, setTodos] = useState(todoList);
  const [newTodoValue, setNewTodoValue] = useState("");

  const updateTodos = (id) => {
    const updatedTodoValue = todos.map((todo) =>
      todo.id === id ? { ...todo, isComplected: !todo.isComplected } : todo,
    );
    setTodos(updatedTodoValue);
  };

  const deleteTodo = (id) => {
    const deleteTodo = todos.filter((todo) => todo.id !== id);
    setTodos(deleteTodo);
  };

  const handelAddTodo = () => {
    if (newTodoValue === "") {
      alert("You need to add some text in todo value");
      return;
    }
    const newTodo = {
      id: Date.now(),
      text: newTodoValue,
      isComplected: false,
    };
    setTodos([...todos, newTodo]);
  };

  const handleInputChange = (event) => {
    setNewTodoValue(event.target.value);
  };

  return (
    <>
      <Navbar />
      <div className="main">
        <div className="app">
          <Header />
          <div className="input-row">
            <input
              type="text"
              placeholder="Enter Your task..."
              className="task-field"
              value={newTodoValue}
              onChange={(event) => handleInputChange(event)}
            />
            <button className="add-btn" onClick={handelAddTodo}>
              Add
            </button>
          </div>
          <ul className="todo-items-list">
            {todos.map((todo) => (
              <TodoItem
                key={todo.id}
                data={todo}
                updateTodos={updateTodos}
                deleteTodo={deleteTodo}
              />
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}

export default Home;
