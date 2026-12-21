import { Link } from "react-router-dom";

const Navbar = () => {

  return (
    <nav className="bg-slate-900 px-6 py-4 text-white shadow">

      <div className="mx-auto flex max-w-7xl items-center justify-between">

        <Link to="/" className="text-xl font-bold">
          Todo Manager
        </Link>

        <Link
          to="/create"
          className="rounded-lg bg-blue-600 px-4 py-2 hover:bg-blue-700"
        >
          Create Todo
        </Link>

      </div>

    </nav>
  );
};

export default Navbar;