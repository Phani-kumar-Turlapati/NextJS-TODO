"use client";
import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addTodo, toggleTodo, deleteTodo, setTodos, setCurrentUser } from "../redux/features/todoSlice";
import { useAuth } from "../context/AuthContext";
import { useRouter } from "next/navigation";
import {
  getUserTodos,
  addTodoToFirestore,
  deleteTodoFromFirestore,
} from "../firebase/firestore";

export default function Home() {
  const dispatch = useDispatch();
  const todos = useSelector((state) => state.todos.items);
  const [input, setInput] = useState("");
  const { user, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user === null) {
      router.push("/login");
    } else {
      // Set current user in Redux when logged in
      dispatch(setCurrentUser(user.uid));
      // Fetch todos for current user
      fetchTodos();
    }
  }, [user, router]);

  const fetchTodos = async () => {
    if (!user) return;
    const userTodos = await getUserTodos(user.uid);
    dispatch(setTodos(userTodos));
  };

  const handleAddTodo = async () => {
    if (input.trim() === "" || !user) return;

    const newTodo = {
      id: Date.now(),
      text: input,
      completed: false,
    };

    await addTodoToFirestore(user.uid, newTodo);
    dispatch(addTodo(newTodo));
    setInput("");
  };

  const handleDeleteTodo = async (id) => {
    dispatch(deleteTodo(id));
    if (user) await deleteTodoFromFirestore(user.uid, id);
  };

  return (
    <div className="flex flex-col items-center mt-12">
      <h1 className="text-2xl font-bold mb-4">Welcome {user?.email || ""}</h1>

      {/* Input field */}
      <div className="flex gap-2 mb-6">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter a todo"
          className="border p-2 rounded w-64"
        />
        <button
          onClick={handleAddTodo}
          className="bg-blue-500 text-white px-4 py-2 rounded cursor-pointer"
        >
          Add
        </button>
      </div>

      {/* Todo list */}
      <ul className="w-72">
        {todos.length === 0 ? (
          <p className="text-gray-500 text-center">No todos yet.</p>
        ) : (
          todos.map((todo) => (
            <li
              key={todo.id}
              className="flex justify-between items-center bg-gray-100 p-2 mb-2 rounded"
            >
              <span
                onClick={() => dispatch(toggleTodo(todo.id))}
                className={`cursor-pointer ${todo.completed ? "line-through text-gray-500" : ""}`}
              >
                {todo.text}
              </span>
              <button
                onClick={() => handleDeleteTodo(todo.id)}
                className="text-red-500 hover:text-red-700 cursor-pointer"
              >
                Delete
              </button>
            </li>
          ))
        )}
      </ul>

      {/* Top Logout button (keep only one) */}
      <button
        onClick={logout}
        className="fixed top-4 right-4 bg-red-500 text-white px-4 py-2 rounded cursor-pointer"
      >
        Logout
      </button>
    </div>
  );
}
