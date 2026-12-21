import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

// Context
import { TodoProvider } from "./context/TodoContext";

// Common Components
import Navbar from "./components/common/Navbar";

// Pages
import Home from "./pages/Home";
import CreateTodo from "./pages/CreateTodo";
import EditTodo from "./pages/EditTodo";
import ViewTodo from "./pages/ViewTodo";

function App() {

  return (

    <TodoProvider>

      <BrowserRouter>

        <div className="min-h-screen bg-gray-100">

          {/* Navbar */}
          <Navbar />

          {/* Application Routes */}
          <Routes>

            <Route
              path="/"
              element={<Home />}
            />

            <Route
              path="/create"
              element={<CreateTodo />}
            />

            <Route
              path="/edit/:id"
              element={<EditTodo />}
            />

            <Route
              path="/view/:id"
              element={<ViewTodo />}
            />

            <Route
              path="*"
              element={
                <div className="p-10 text-center">
                  <h1 className="text-3xl font-bold">
                    404 - Page Not Found
                  </h1>
                </div>
              }
            />

          </Routes>

        </div>

      </BrowserRouter>

    </TodoProvider>

  );
}

export default App;