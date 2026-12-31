import { useState, useEffect } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import Header from "../../components/Header/Header";
import TodoItem from "../../components/TodoItem/TodoItem";

function Home() {
  const [todos, setTodos] = useState([]);
  const [newTodoValue, setNewTodoValue] = useState("");
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) {
      navigate("/login");
    }
    const getTodos = async () => {
      try {
        const response = await fetch("http://localhost:5000/todos", {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });
        const data = await response.json();
        if (!data.success) {
          alert("Login is not valid. Plase login again");
          navigate("/login");
          return;
        }
        setTodos(data.todos);
      } catch (error) {
        alert(
          error.message || "Unable to fetch todo. Plese check your backend",
        );
      } finally {
        setLoading(false);
      }
    };

    getTodos();
  }, []);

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

  const handelAddTodo = async () => {
    if (newTodoValue === "") {
      alert("You need to add some text in todo value");
      return;
    }
    setLoading(true);
    try {
      const response = await fetch("http://localhost:5000/todos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ text: newTodoValue }),
      });

      const newTodo = await response.json();
      setTodos([...todos, newTodo.todo]);
      setNewTodoValue("");
    } catch (error) {
      alert(error.message || "Could not add the todo");
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (event) => {
    setNewTodoValue(event.target.value);
  };

  if (loading) {
    return (
      <div className="app">
        <h3>Loading....</h3>
      </div>
    );
  }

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
            {todos.length == 0 ? (
              <p>No Todo avaliable. Please create one</p>
            ) : (
              todos.map((todo) => (
                <TodoItem
                  key={todo._id}
                  data={todo}
                  updateTodos={updateTodos}
                  deleteTodo={deleteTodo}
                />
              ))
            )}
          </ul>
        </div>
      </div>
    </>
  );
}

export default Home;
