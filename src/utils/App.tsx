// src/App.jsx
import { Routes, Route } from "react-router-dom";
import TodoList from "../pages/Todolist";
import Login from "../pages/Login";
import Signup from "../pages/Signup";
import PrivateRoute from "../PrivateRoute";
import ChatGPT from "../pages/chatGPT";

// import Broken from "../pages/Broken";
// import TodoDetail from "../pages/Todolist";
// import NotFound from "../pages/Notfound";
// import { ErrorBoundary } from "../components/Errorboundary";

function App() {
  return (
    // <ErrorBoundary>
   
      <Routes>
        <Route path="/" element={
          <PrivateRoute><TodoList /></PrivateRoute>}
       />
       <Route path="/chatgpt" element={<PrivateRoute><ChatGPT /></PrivateRoute>} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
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
