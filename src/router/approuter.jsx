import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MainLayout from "../layouts/layout";
import Home from "../pages/homepage";
import Login from "../pages/login";

import Dashboard from "../pages/dashboard";
import Users from "../pages/user";
import User from "../components/user";

function AppRouter() {
  return (
    <Router>
      <MainLayout>
        <Routes>
          <Route index element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/users" element={<Users />} />
          <Route path="/users/:id" element={<User />} />
        </Routes>
      </MainLayout>
    </Router>
  );
}

export default AppRouter;