import "./TodoItem.css";

function TodoItem({ data, updateTodos, deleteTodo }) {
  const { id, text, isComplected } = data;
  return (
    <li className="list-item">
      <span className={isComplected ? "todo-item-complected" : ""}>{text}</span>
      <div className="btn-container">
        <button
          className={isComplected ? "undo-btn" : "done-btn"}
          onClick={() => updateTodos(id)}
        >
          {isComplected ? "Undo" : "Done"}
        </button>
        <button className="delete-btn" onClick={() => deleteTodo(id)}>
          Delete
        </button>
      </div>
    </li>
  );
}

export default TodoItem;
