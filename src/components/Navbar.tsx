import { useDispatch, useSelector } from "react-redux"; 
import { useNavigate } from "react-router-dom";
import { logout } from "../features/auth/authSlice";
import type { AppDispatch, RootState } from "../store";
import styles from "./Navbar.module.css";
import shared from '../styles/components.module.css';

const Navbar = () => {
    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate();
    const { user } = useSelector((state: RootState) => state.auth);

    const handleLogout = () => {
        dispatch(logout());
        navigate("/login");
    };
    
    return (
        <nav className={styles.navbar}>
            <div className={styles.userInfo}>
                <span>{user?.name}</span>
                <span>{user?.email}</span>
            </div>
            <button className={shared.btnWhite} onClick={handleLogout}>Logout</button>
        </nav>
    );
};

export default Navbar;