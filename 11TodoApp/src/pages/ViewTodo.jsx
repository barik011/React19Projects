import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useTodos } from "../context/TodoContext";

const ViewTodo = () => {

  const { id } = useParams();

  const { fetchTodoById } = useTodos();

  const [todo, setTodo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const loadTodo = async () => {
      const result = await fetchTodoById(id);

      setTodo(result);
      setLoading(false);
    };

    loadTodo();

  }, [id]);

  if (loading) {
    return <p className="p-8 text-center">Loading...</p>;
  }

  if (!todo) {
    return <p className="p-8 text-center">Todo not found.</p>;
  }

  return (
    <div className="mx-auto max-w-2xl p-6">

      <div className="rounded-xl bg-white p-6 shadow">

        <h1 className="mb-4 text-2xl font-bold">
          {todo.title}
        </h1>

        <p className="mb-6 text-gray-600">
          {todo.description}
        </p>

        <span className={`rounded-full px-3 py-2 text-sm ${
          todo.complete
            ? "bg-green-100 text-green-700"
            : "bg-yellow-100 text-yellow-700"
        }`}>
          {todo.complete ? "Completed" : "Pending"}
        </span>

        <div className="mt-8 flex gap-3">

          <Link
            to={`/edit/${id}`}
            className="rounded-lg bg-blue-600 px-5 py-2 text-white"
          >
            Edit
          </Link>

          <Link
            to="/"
            className="rounded-lg border px-5 py-2"
          >
            Back
          </Link>

        </div>

      </div>

    </div>
  );
};

export default ViewTodo;