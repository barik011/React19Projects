import { useState } from "react";
import { Link } from "react-router-dom";
import { useTodos } from "../../context/TodoContext";

const TodoList = () => {

  const {
    todos,
    loading,
    error,
    deleteTodo
  } = useTodos();

  const [search, setSearch] = useState("");

  const filteredTodos = todos.filter(todo =>
    todo.title?.toLowerCase().includes(
      search.toLowerCase()
    )
  );

  const handleDelete = async (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this todo?"
    );

    if (!confirmDelete) return;

    await deleteTodo(id);
  };

  if (loading) {
    return (
      <div className="p-10 text-center">
        Loading todos...
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-lg bg-red-50 p-5 text-red-600">
        {error}
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl bg-white shadow">

      <div className="border-b p-4">

        <input
          type="search"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search todos..."
          className="w-full rounded-lg border px-4 py-3 outline-none focus:border-blue-500"
        />

      </div>

      <div className="overflow-x-auto">

        <table className="w-full text-left">

          <thead className="bg-gray-50 text-sm text-gray-600">
            <tr>
              <th className="p-4">Title</th>
              <th className="p-4">Description</th>
              <th className="p-4">Status</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y">

            {filteredTodos.map(todo => {

              const id = todo._id || todo.id;

              return (
                <tr key={id} className="hover:bg-gray-50">

                  <td className="p-4 font-medium">
                    {todo.title}
                  </td>

                  <td className="max-w-xs truncate p-4">
                    {todo.description}
                  </td>

                  <td className="p-4">
                    <span className={`rounded-full px-3 py-1 text-xs ${
                      todo.complete
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}>
                      {todo.complete ? "Completed" : "Pending"}
                    </span>
                  </td>

                  <td className="p-4">
                    <div className="flex gap-3">

                      <Link
                        to={`/view/${id}`}
                        className="text-green-600 hover:underline"
                      >
                        View
                      </Link>

                      <Link
                        to={`/edit/${id}`}
                        className="text-blue-600 hover:underline"
                      >
                        Edit
                      </Link>

                      <button
                        onClick={() => handleDelete(id)}
                        className="text-red-600 hover:underline"
                      >
                        Delete
                      </button>

                    </div>
                  </td>

                </tr>
              );
            })}

            {filteredTodos.length === 0 && (
              <tr>
                <td
                  colSpan="4"
                  className="p-10 text-center text-gray-500"
                >
                  No todos found.
                </td>
              </tr>
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default TodoList;