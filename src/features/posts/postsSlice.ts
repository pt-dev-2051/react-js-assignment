 import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
 import type { Post } from '../../types';
 import { getPosts } from '../../services/postService';

  interface PostsState {
   items: Post[];
   status: 'idle' | 'loading' | 'succeeded' | 'failed';
   error: string | null;
 }

  const initialState: PostsState = {
   items: [],
   status: 'idle',
   error: null,
 };

  export const fetchPosts = createAsyncThunk('posts/fetchAll', async () => {
   const posts = await getPosts();
   return posts;
 });

  const postsSlice = createSlice({
   name: 'posts',
   initialState,
   reducers: {},
   extraReducers: (builder) => {
     builder
       .addCase(fetchPosts.pending, (state) => {
         state.status = 'loading';
         state.error = null;
       })
       .addCase(fetchPosts.fulfilled, (state, action) => {
         state.status = 'succeeded';
         state.items = action.payload;
       })
       .addCase(fetchPosts.rejected, (state, action) => {
         state.status = 'failed';
         state.error = action.error.message || 'Failed to fetch posts';
       });
   },
 });
 
 export default postsSlice.reducer;