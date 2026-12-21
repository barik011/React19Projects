import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import { useTodos } from "../context/TodoContext";
import TodoForm from "../components/todos/TodoForms";

const EditTodo = () => {

  const { id } = useParams();
  const navigate = useNavigate();

  const {
    fetchTodoById,
    updateTodo,
    submitting,
    error
  } = useTodos();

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

  const handleUpdate = async (data) => {

    const success = await updateTodo(id, data);

    if (success) {
      navigate("/");
    }
  };

  if (loading) {
    return <p className="p-8 text-center">Loading...</p>;
  }

  if (!todo) {
    return <p className="p-8 text-center">Todo not found.</p>;
  }

  return (
    <div className="mx-auto max-w-2xl p-6">

      <h1 className="mb-6 text-2xl font-bold">
        Update Todo
      </h1>

      {error && (
        <p className="mb-4 rounded-lg bg-red-50 p-3 text-red-600">
          {error}
        </p>
      )}

      <TodoForm
        initialValues={todo}
        onSubmit={handleUpdate}
        buttonText="Update Todo"
        submitting={submitting}
      />

    </div>
  );
};

export default EditTodo;