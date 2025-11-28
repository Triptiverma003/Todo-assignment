import { Request, Response } from "express";
import Todo from "../models/Todo";
import Log from "../models/Log";

export const createTodo = async (req: Request, res: Response) => {
  try {
    const user = (req as any).user;
    const { title, description, dueDate } = req.body;

    const todo = await Todo.create({
      user: user.id,
      title,
      description,
      dueDate: dueDate ? new Date(dueDate) : null
    });

    res.status(201).json(todo);
  } catch (err) {
    await Log.create({ message: (err as Error).message, route: "/todos" });
    res.status(500).json({ message: "Failed to create todo" });
  }
};

export const listTodos = async (req: Request, res: Response) => {
  try {
    const user = (req as any).user;

    const todos = await Todo.find({ user: user.id }).sort({ createdAt: -1 });
    res.json(todos);
  } catch (err) {
    await Log.create({ message: (err as Error).message });
    res.status(500).json({ message: "Failed to list todos" });
  }
};

export const updateTodo = async (req: Request, res: Response) => {
  try {
    const user = (req as any).user;
    const { id } = req.params;

    const todo = await Todo.findOne({ _id: id, user: user.id });
    if (!todo) return res.status(404).json({ message: "Todo not found" });

    const { title, description, dueDate, completed } = req.body;

    if (title) todo.title = title;
    if (description) todo.description = description;
    if (dueDate !== undefined) todo.dueDate = dueDate ? new Date(dueDate) : null;
    if (completed !== undefined) todo.completed = completed;

    await todo.save();
    res.json(todo);
  } catch (err) {
    await Log.create({ message: (err as Error).message });
    res.status(500).json({ message: "Failed to update todo" });
  }
};

export const deleteTodo = async (req: Request, res: Response) => {
  try {
    const user = (req as any).user;
    const { id } = req.params;

    const todo = await Todo.findOneAndDelete({ _id: id, user: user.id });
    if (!todo) return res.status(404).json({ message: "Todo not found" });

    res.json({ message: "Todo deleted" });
  } catch (err) {
    await Log.create({ message: (err as Error).message });
    res.status(500).json({ message: "Failed to delete todo" });
  }
};
