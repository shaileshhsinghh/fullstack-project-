import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "../pages/loginform";
import Register from "../pages/registerform";
import Dashboard from "../pages/dashboard";

const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path='/dashboard' element={<Dashboard/>} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;