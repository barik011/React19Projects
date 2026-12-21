import { Link } from "react-router-dom";
import TodoList from "../components/todos/TodoList";
import { useTodos } from "../context/TodoContext";

const Home = () => {

  const { todos } = useTodos();

  const completed = todos.filter(
    todo => todo.complete
  ).length;

  const pending = todos.filter(
    todo => !todo.complete
  ).length;

  return (
    <main className="mx-auto max-w-7xl p-6">

      <div className="mb-8 flex items-center justify-between">

        <div>
          <h1 className="text-3xl font-bold text-slate-800">
            Todo Dashboard
          </h1>

          <p className="mt-1 text-gray-500">
            Manage your daily tasks
          </p>
        </div>

        <Link
          to="/create"
          className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700"
        >
          + Add Todo
        </Link>

      </div>

      <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-3">

        <div className="rounded-xl bg-white p-6 shadow-sm">
          <p className="text-gray-500">Total Todos</p>
          <h2 className="mt-2 text-3xl font-bold">
            {todos.length}
          </h2>
        </div>

        <div className="rounded-xl bg-white p-6 shadow-sm">
          <p className="text-gray-500">Pending</p>
          <h2 className="mt-2 text-3xl font-bold text-orange-500">
            {pending}
          </h2>
        </div>

        <div className="rounded-xl bg-white p-6 shadow-sm">
          <p className="text-gray-500">Completed</p>
          <h2 className="mt-2 text-3xl font-bold text-green-600">
            {completed}
          </h2>
        </div>

      </div>

      <TodoList />

    </main>
  );
};

export default Home;