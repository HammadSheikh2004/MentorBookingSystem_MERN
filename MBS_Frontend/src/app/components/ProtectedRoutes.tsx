import React, { JSX } from "react";
import { decodeToken } from "../utils/jwt";
import { Navigate } from "react-router-dom";


interface Props {
  children: JSX.Element;
  role?: "admin" | "mentor" | "student";
}
const ProtectedRoutes = ({ children, role }: Props) => {
  const payload = decodeToken();

  if (!payload) {
    return <Navigate to="/" replace />;
  }

  if (role && payload.role !== role) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoutes;
