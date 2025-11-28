// src/pages/todos/TodoList.tsx
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import * as todoApi from "../../api/todoApi";
import { Link } from "react-router-dom";
import type { Todo } from "../../types/todo";

export default function TodoListPage() {
  const queryClient = useQueryClient();

  // 1. Fetch Todos
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["todos"],
    queryFn: () => todoApi.getTodos().then((r) => r.data),
  });

  // 2. Delete Mutation
  const deleteMutation = useMutation({
    mutationFn: (id: string) => todoApi.deleteTodo(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["todos"] }),
  });

  // 3. ⭐ TOGGLE MUTATION (New)
  const toggleMutation = useMutation({
    mutationFn: ({ id, completed }: { id: string; completed: boolean }) =>
      todoApi.updateTodo(id, { completed }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["todos"] }),
  });

  const todoList = Array.isArray(data) ? data : (data?.todos || []);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center gap-2">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-500 font-medium">Loading your tasks...</p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
        <div className="bg-white p-6 rounded-xl shadow-lg border border-red-100 text-center max-w-md">
          <p className="text-red-500">{(error as Error).message}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-10 px-4">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">My Tasks</h1>
            <p className="text-gray-500 mt-1">
              {todoList.filter((t: Todo) => !t.completed).length} tasks remaining
            </p>
          </div>
          
          <Link
            to="/add"
            className="group flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-semibold shadow-lg hover:shadow-blue-500/30 transition-all active:scale-95"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 group-hover:rotate-90 transition-transform">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            Add New Task
          </Link>
        </div>

        {/* List */}
        <div className="space-y-4">
          {todoList.length === 0 ? (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center">
              <h3 className="text-xl font-bold text-gray-800">No tasks yet</h3>
              <p className="text-gray-500 mt-2">Time to get productive!</p>
            </div>
          ) : (
            todoList.map((todo: Todo) => (
              <div
                key={todo._id}
                className={`group bg-white rounded-xl p-5 shadow-sm border transition-all duration-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  todo.completed ? "bg-gray-50 border-gray-100 opacity-75" : "border-gray-100 hover:shadow-md hover:border-blue-100"
                }`}
              >
                
                {/* Left Side: Checkbox + Content */}
                <div className="flex items-start gap-4 flex-1">
                  
                  {/* ⭐ TOGGLE BUTTON */}
                  <button
                    onClick={() => toggleMutation.mutate({ id: todo._id, completed: !todo.completed })}
                    className={`mt-1 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                      todo.completed 
                        ? "bg-green-500 border-green-500 text-white" 
                        : "border-gray-300 hover:border-blue-500 text-transparent"
                    }`}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-4 h-4">
                      <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                    </svg>
                  </button>

                  <div className="flex-1">
                    {/* Title with Strikethrough logic */}
                    <h3 className={`text-lg font-bold transition-all ${
                      todo.completed ? "text-gray-400 line-through decoration-2 decoration-gray-300" : "text-gray-800"
                    }`}>
                      {todo.title}
                    </h3>
                    
                    {todo.description && (
                      <p className={`text-sm mt-1 leading-relaxed ${
                        todo.completed ? "text-gray-400" : "text-gray-500"
                      }`}>
                        {todo.description}
                      </p>
                    )}
                    
                    {todo.dueDate && (
                      <div className="flex items-center gap-2 mt-3">
                        <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                          todo.completed ? "bg-gray-100 text-gray-400" : "bg-blue-50 text-blue-600"
                        }`}>
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3.5 h-3.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
                          </svg>
                          {new Date(todo.dueDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Side: Actions */}
                <div className="flex items-center gap-2 pl-10 sm:pl-0">
                  <Link
                    to={`/edit/${todo._id}`}
                    className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
                    </svg>
                  </Link>

                  <button
                    onClick={() => deleteMutation.mutate(todo._id)}
                    className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                    </svg>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}