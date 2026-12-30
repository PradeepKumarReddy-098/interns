import express, { request } from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import Todo from "./model/todoSchema.js";

const app = express();
dotenv.config();
app.use(express.json());
const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URL)
  .then(() => {
    console.log("Mongodb connected successfully");
    app.listen(PORT, () => {
      console.log(`Server is running at http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.log("mongDB is not conndectd: ", error.message);
  });

app.get("/", async (request, response) => {
  try {
    const todos = await Todo.find();
    response.status(200).json({ todos: todos, success: true });
  } catch (error) {
    response.status(500).json({ message: "Can not get todos", success: false });
  }
});

app.post("/", async (request, response) => {
  try {
    const { text } = request.body;
    if (text === "") {
      return response
        .status(400)
        .json({ message: "Text is required", success: false });
    }
    const createTodo = await Todo.create({ text: text });
    response.status(201).json({
      message: "Todo created successfully",
      todo: createTodo,
      success: true,
    });
  } catch (error) {
    response
      .status(500)
      .json({ message: "Can not Create todos", success: false });
  }
});

app.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { isComplected } = req.body;
    const updatedTodo = await Todo.findByIdAndUpdate(
      id,
      {
        isComplected: isComplected,
      },
      { new: true },
    );
    if (!updatedTodo) {
      return res
        .status(404)
        .json({ message: "Todo not found", success: false });
    }
    res.json({
      updatedTodo: updatedTodo,
      success: true,
      message: "Todo updated successfully",
    });
  } catch (error) {
    res.status(500).json({ message: "Can not Update todos", success: false });
  }
});

app.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const deleteTodo = await Todo.findByIdAndDelete(id);
    if (!deleteTodo) {
      return res
        .status(400)
        .json({ message: "Todo not found", success: false });
    }
    res
      .status(200)
      .json({ message: "Todo deleted successfully", success: true });
  } catch (error) {
    res.status(500).json({ message: "Can not delete toso", success: false });
  }
});
