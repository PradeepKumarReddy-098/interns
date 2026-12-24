import "./TodoItem.css";

function TodoItem({ data }) {
  const { text, isComplected } = data;
  console.log(isComplected);
  return (
    <li className="list-item">
      <span className={isComplected ? "todo-item-complected" : ""}>{text}</span>
      <div className="btn-container">
        <button className="done-btn">Done</button>
        <button className="delete-btn">Delete</button>
      </div>
    </li>
  );
}

export default TodoItem;
