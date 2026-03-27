import { configureStore } from '@reduxjs/toolkit';
 import postsReducer, { fetchPosts } from '../features/posts/postsSlice';
 
 const makeStore = () => configureStore({ reducer: { posts: postsReducer } });
 
 describe('postsSlice', () => {
   it('has idle status initially', () => {
     const store = makeStore();
     expect(store.getState().posts.status).toBe('idle');
     expect(store.getState().posts.items).toEqual([]);
   });
 
   it('sets loading status when fetchPosts is pending', () => {
     const store = makeStore();
     store.dispatch(fetchPosts.pending('', undefined));
     expect(store.getState().posts.status).toBe('loading');
   });
 
   it('sets succeeded status and stores items when fetchPosts fulfills', () => {
     const store = makeStore();
     const mockPosts = [{ id: 1, userId: 1, title: 'Test', body: 'Body' }];
     store.dispatch(fetchPosts.fulfilled(mockPosts, '', undefined));
     expect(store.getState().posts.status).toBe('succeeded');
     expect(store.getState().posts.items).toEqual(mockPosts);
   });
 
   it('sets failed status on fetchPosts rejection', () => {
     const store = makeStore();
     store.dispatch(fetchPosts.rejected(new Error('Network error'), '', undefined));
     expect(store.getState().posts.status).toBe('failed');
     expect(store.getState().posts.error).toBe('Network error');
   });
 });