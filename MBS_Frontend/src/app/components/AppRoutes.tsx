import { Routes, Route } from "react-router-dom";
import ProtectedRoutes from "../components/ProtectedRoutes";
import { LoginPage } from "../components/LoginPage";
import { AdminDashboard } from "../components/AdminDashboard";
import StudentDashboard from "../components/StudentDashboard";
import MentorDashboard from "../components/MentorDashboard";
import { MentorContext } from "../context/MentorContext";
const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />

      <Route
        path="/admin"
        element={
          <ProtectedRoutes role="admin">
            <AdminDashboard />
          </ProtectedRoutes>
        }
      />

        <Route
          path="/student"
          element={
            <ProtectedRoutes role="student">
              <StudentDashboard />
            </ProtectedRoutes>
          }
        />

      <Route
        path="/mentor"
        element={
          <ProtectedRoutes role="mentor">
            <MentorDashboard />
          </ProtectedRoutes>
        }
      />
    </Routes>
  );
};

export default AppRoutes;
