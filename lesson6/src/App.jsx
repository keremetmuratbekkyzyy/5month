import { NavLink, Navigate, Route, Routes } from "react-router-dom";
import TodoList from "./pages/TodoList";
import CreateTodo from "./pages/CreateTodo";
import EditTodo from "./pages/EditTodo";

function App() {
  return (
    <div className="container">
      <header>
        <h1>Мои задачи</h1>
        <nav>
          <NavLink to="/todos" end>Список задач</NavLink>
          <NavLink to="/todos/create">Создать задачу</NavLink>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Navigate to="/todos" replace />} />
          <Route path="/todos" element={<TodoList />} />
          <Route path="/todos/create" element={<CreateTodo />} />
          <Route path="/todos/:id/edit" element={<EditTodo />} />
          <Route path="*" element={<p>Страница не найдена</p>} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
