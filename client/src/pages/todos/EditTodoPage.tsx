import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { todoSchema } from "../../schemas/todoSchema";
import type { z } from "zod";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import * as todoApi from "../../api/todoApi";
import type { Todo } from "../../types/todo";

type TodoFormData = z.infer<typeof todoSchema>;

export default function EditTodoPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  // Fetch the existing todo by ID
  const { data, isLoading, isError } = useQuery({
    queryKey: ["todo", id],
    queryFn: async () => {
      const res = await todoApi.getTodos();
      
      // ⭐ FIX: Handle if response is an Array OR an Object
      const allTodos = Array.isArray(res.data) ? res.data : res.data.todos;
      
      // Find the specific todo
      const todo = allTodos.find((t: Todo) => t._id === id || t._id === id);
      
      if (!todo) throw new Error("Todo not found");
      return todo;
    }
  });

  // Setup form
  const { register, handleSubmit, reset, formState: { errors } } = useForm<TodoFormData>({
    resolver: zodResolver(todoSchema),
  });

  // Auto-fill existing todo data
  useEffect(() => {
    if (data) {
      reset({
        title: data.title,
        description: data.description || "", // Handle optional description
        dueDate: data.dueDate ? data.dueDate.split("T")[0] : "", // Handle optional date
      });
    }
  }, [data, reset]);

  // Mutation to update todo
  const mutation = useMutation({
    mutationFn: (input: TodoFormData) => todoApi.updateTodo(id!, input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
      navigate("/");
    }
  });

  if (isLoading) return <div className="text-center mt-10">Loading...</div>;
  if (isError || !data) return <div className="text-center mt-10 text-red-500">Todo not found!</div>;

  return (
    <div className="max-w-md mx-auto bg-white p-6 shadow-md rounded-lg mt-10">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Edit Todo</h2>

      <form onSubmit={handleSubmit((formData) => mutation.mutate(formData))}>
        
        {/* Title */}
        <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
            <input
              placeholder="Todo title"
              {...register("title")}
              className="border p-2 w-full rounded focus:ring-2 focus:ring-blue-500 outline-none"
            />
            {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>}
        </div>

        {/* Description */}
        <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea
              placeholder="Description"
              {...register("description")}
              className="border p-2 w-full rounded focus:ring-2 focus:ring-blue-500 outline-none"
            />
            {errors.description && (
              <p className="text-red-500 text-sm mt-1">{errors.description.message}</p>
            )}
        </div>

        {/* Due Date */}
        <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">Due Date</label>
            <input
              type="date"
              {...register("dueDate")}
              className="border p-2 w-full rounded focus:ring-2 focus:ring-blue-500 outline-none"
            />
        </div>

        <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold p-2 w-full rounded transition mt-2">
          Update Todo
        </button>
      </form>
    </div>
  );
}