import { Router } from "express";
import { protect } from "../middleware/authMiddleware";
import { createTodo, listTodos, updateTodo, deleteTodo } from "../controllers/todoController";
import { validate } from "../middleware/zodMiddleware";
import { z } from "zod";

const router = Router();

router.use(protect);

router.post(
  "/",
  validate(
    z.object({
      title: z.string().min(1),
      description: z.string().optional(),
      dueDate: z.string().optional()
    })
  ),
  createTodo
);

router.get("/", listTodos);

router.put(
  "/:id",
  validate(
    z.object({
      title: z.string().optional(),
      description: z.string().optional(),
      dueDate: z.string().optional().nullable(),
      completed: z.boolean().optional()
    })
  ),
  updateTodo
);

router.delete("/:id", deleteTodo);

export default router;
