// src/App.jsx
import { Routes, Route } from "react-router-dom";
import TodoList from "../pages/Todolist";
// import TodoDetail from "../pages/Todolist";
// import NotFound from "../pages/Notfound";
// import { ErrorBoundary } from "../components/Errorboundary";

function App() {
  return (
    // <ErrorBoundary>
      <Routes>
        <Route path="/" element={<TodoList />} />
        {/* <Route path="/todos/:id" element={<TodoDetail />} />
        <Route path="/error" element={<Broken />} />
        <Route path="*" element={<NotFound />} /> */}
      </Routes>
    // </ErrorBoundary>
  );
}

// function Broken() {
//   throw new Error("This is a test error!");
// }

export default App;
