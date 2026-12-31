import express, { request } from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Todo from "./model/todoSchema.js";
import User from "./model/userSchema.js";

const app = express();
dotenv.config();
app.use(express.json());
app.use(cors());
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

const auth = (req, res, next) => {
  const authHeder = req.headers.authorization;
  if (!authHeder) {
    return res
      .status(401)
      .json({ message: "Token is missing. Please Login", success: false });
  }
  const token = authHeder.split(" ")[1];
  try {
    const decode = jwt.verify(token, "jwt_token-passkey");
    req.userId = decode.userId;
    next();
  } catch (error) {
    return res.status(401).json({
      message: "You loggin is not valid. Please login again",
      success: false,
    });
  }
};

app.get("/todos", auth, async (request, response) => {
  try {
    const { userId } = request;
    const todos = await Todo.find({ user: userId });
    response.status(200).json({
      todos: todos,
      success: true,
      message: "todo fetch successfully",
    });
  } catch (error) {
    response.status(500).json({ message: "Can not get todos", success: false });
  }
});

app.post("/todos", auth, async (request, response) => {
  try {
    const { userId } = request;
    const { text } = request.body;
    if (text === "") {
      return response
        .status(400)
        .json({ message: "Text is required", success: false });
    }
    const createTodo = await Todo.create({ text: text, user: userId });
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

app.put("/todos/:id", async (req, res) => {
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

app.delete("todos/:id", async (req, res) => {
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
    res.status(500).json({ message: "Can not delete todo", success: false });
  }
});

app.post("/auth/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (name === "" || email === "" || password === "") {
      return res
        .status(400)
        .json({ message: "All fields are required", success: false });
    }
    const isUserExist = await User.find({ email: email.toLowerCase() });
    if (isUserExist.length > 0) {
      return res.status(400).json({
        message: "User with this email already exist",
        success: false,
      });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    await User.create({
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
    });
    res.status(201).json({
      message: "User registed successfull. Please login to access the account",
      success: true,
    });
  } catch (error) {
    res.status(500).json({ message: "Can not registe User", success: false });
  }
});

app.post("/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Missing required fields", success: false });
    }

    const isUserExist = await User.findOne({ email: email.toLowerCase() });
    if (!isUserExist) {
      return res.status(400).json({
        message: "User with this email not exit please register",
        success: false,
      });
    }

    const isMatch = await bcrypt.compare(password, isUserExist.password);
    if (!isMatch) {
      return res
        .status(400)
        .json({ message: "Password is wrong", success: false });
    }
    const token = jwt.sign({ userId: isUserExist._id }, "jwt_token-passkey", {
      expiresIn: "1d",
    });
    res
      .status(200)
      .json({ message: "login successful", token: token, success: true });
  } catch (error) {
    res.status(500).json({ message: "Can not Loggin User", success: false });
  }
});
