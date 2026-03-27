import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
 import type { User } from '../../types';
 import { getUsers } from '../../services/userService';
 
 interface UsersState {
   items: User[];
   status: 'idle' | 'loading' | 'succeeded' | 'failed';
   error: string | null;
 }
 
 const initialState: UsersState = {
   items: [],
   status: 'idle',
   error: null,
 };
 
 export const fetchUsers = createAsyncThunk('users/fetchAll', async () => {
   const users = await getUsers();
   return users;
 });
 
 const usersSlice = createSlice({
   name: 'users',
   initialState,
   reducers: {},
   extraReducers: (builder) => {
     builder
       .addCase(fetchUsers.pending, (state) => {
         state.status = 'loading';
         state.error = null;
       })
       .addCase(fetchUsers.fulfilled, (state, action) => {
         state.status = 'succeeded';
         state.items = action.payload;
       })
       .addCase(fetchUsers.rejected, (state, action) => {
         state.status = 'failed';
         state.error = action.error.message || 'Failed to fetch users';
       });
   },
 });
 
 export default usersSlice.reducer;
