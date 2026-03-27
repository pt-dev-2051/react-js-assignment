import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LoginForm from "../features/auth/LoginForm";
import ProtectedRoutes from "./ProtectedRoutes";
import DashboardPage from "../features/auth/DashboardPage";

const AppRouter = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/login" element={<LoginForm />} />
                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoutes>
                            <DashboardPage />
                        </ProtectedRoutes>
                    }
                />
                <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
        </BrowserRouter>
    );
};

export default AppRouter;