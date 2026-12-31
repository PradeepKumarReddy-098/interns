import "./TodoItem.css";

function TodoItem({ data, updateTodos, deleteTodo }) {
  const { _id, text, isComplected } = data;
  return (
    <li className="list-item">
      <span className={isComplected ? "todo-item-complected" : ""}>{text}</span>
      <div className="btn-container">
        <button
          className={isComplected ? "undo-btn" : "done-btn"}
          onClick={() => updateTodos(_id)}
        >
          {isComplected ? "Undo" : "Done"}
        </button>
        <button className="delete-btn" onClick={() => deleteTodo(_id)}>
          Delete
        </button>
      </div>
    </li>
  );
}

export default TodoItem;
