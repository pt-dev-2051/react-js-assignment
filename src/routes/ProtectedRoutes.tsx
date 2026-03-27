import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import type { RootState } from "../store";

const ProtectedRoutes = ({ children }: { children: React.ReactNode }) => {
    const {user} = useSelector((state: RootState) => state.auth);

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    return <>{children}</>; 
};

export default ProtectedRoutes;