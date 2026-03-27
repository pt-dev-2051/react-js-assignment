import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useDispatch, useSelector } from "react-redux"; 
import { useNavigate } from "react-router-dom";
import { loginAsync } from "./authSlice";
import type { AppDispatch, RootState } from "../../store";
import styles from "./LoginForm.module.css";
import shared from '../../styles/components.module.css';

const schema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type FormData = z.infer<typeof schema>;

const LoginForm = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const {status, error} = useSelector((state: RootState) => state.auth);
 
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });
  
  const onSubmit = async (data: FormData) => {
    try {
      const result = await dispatch(loginAsync(data));
      if (loginAsync.fulfilled.match(result)) {
        navigate("/dashboard");
      }
    } catch (err) {
      console.error("Failed to login:", err);
    }
};

    return (
        <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
          <h2>Login</h2>
          <div className={styles.formGroup}>
            <label htmlFor="email">Email:</label>
            <input id="email" className={shared.input} type="email" {...register("email")} />
            {errors.email && <p className={shared.errorText}>{errors.email.message}</p>}
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="password">Password:</label>
            <input id="password" className={shared.input} type="password" {...register("password")} />
            {errors.password && <p className={shared.errorText}>{errors.password.message}</p>}
          </div>
          {error && <p className={shared.errorText}>{error}</p>}
          <button type="submit" className={shared.btnPrimary} disabled={status === "loading"}>
            {status === "loading" ? "Logging in..." : "Login"}
          </button>
        </form> 
    );
};

export default LoginForm;