import { useNavigate } from "react-router-dom";
import { useTodos } from "../context/TodoContext";
import TodoForm from "../components/todos/TodoForms";

const CreateTodo = () => {

  const navigate = useNavigate();

  const { addTodo, submitting, error } = useTodos();

  const handleCreate = async (data) => {

    const success = await addTodo({
      title: data.title,
      description: data.description
    });

    if (success) {
      navigate("/");
    }
  };

  return (
    <div className="mx-auto max-w-2xl p-6">

      <h1 className="mb-6 text-2xl font-bold">
        Create New Todo
      </h1>

      {error && (
        <p className="mb-4 rounded-lg bg-red-50 p-3 text-red-600">
          {error}
        </p>
      )}

      <TodoForm
        onSubmit={handleCreate}
        buttonText="Create Todo"
        submitting={submitting}
      />

    </div>
  );
};

export default CreateTodo;