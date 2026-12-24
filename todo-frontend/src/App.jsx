import Header from "./components/Header/Header";
import TodoItem from "./components/TodoItem/TodoItem";
import "./App.css";

let todos = [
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

function App() {
  return (
    <div className="app">
      <Header />
      <div className="input-row">
        <input
          type="text"
          placeholder="Enter Your task..."
          className="task-field"
        />
        <button className="add-btn">Add</button>
      </div>
      <ul className="todo-items-list">
        {todos.map((todo) => (
          <TodoItem key={todo.id} data={todo} />
        ))}
      </ul>
    </div>
  );
}

export default App;
