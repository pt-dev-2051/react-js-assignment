
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { User } from "../../types";
import { getUsers } from "../../services/userService";

interface AuthState {
  user: User | null;
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}
const storedUSer = localStorage.getItem("user");
const initialState: AuthState = {
  user: storedUSer ? JSON.parse(storedUSer) : null,
  status: "idle",
  error: null,
};

export const loginAsync = createAsyncThunk("auth/login", async ({ email }: { email: string; password: string }) => {
  const users = await getUsers();
  const match = users.find((user) => user.email.toLowerCase() === email.toLowerCase());
  if (match) {
    return match;
  } else {
    throw new Error("Invalid email or password");
  }
});

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        logout(state) {
            state.user = null;
            state.status = "idle";
            state.error = null;
            localStorage.removeItem('user');
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(loginAsync.pending, (state) => {
                state.status = "loading";
                state.error = null;
            })
            .addCase(loginAsync.fulfilled, (state, action) => {
                state.status = "succeeded";
                state.user = action.payload;
                localStorage.setItem('user', JSON.stringify(action.payload));
            })
            .addCase(loginAsync.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.error.message || "Login failed";
            });
    },
});

export const { logout } = authSlice.actions;

export default authSlice.reducer;