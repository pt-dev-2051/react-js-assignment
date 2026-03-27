import { useEffect, useMemo } from 'react';
 import { useDispatch, useSelector } from 'react-redux';
 import { fetchPosts } from '../features/posts/postsSlice';
 import { getUsers } from '../services/userService';
 import type { AppDispatch, RootState } from '../store';
 import { useState } from 'react';
 import type { User } from '../types';
 
 const usePosts = (searchQuery: string) => {
   const dispatch = useDispatch<AppDispatch>();
   const { items: posts, status, error } = useSelector((state: RootState) => state.posts);
   const [users, setUsers] = useState<User[]>([]);
 
   useEffect(() => {
     dispatch(fetchPosts());
     getUsers().then(setUsers);
   }, [dispatch]);
 
   const filteredPosts = useMemo(() =>
     posts.filter(post =>
       post.title.toLowerCase().includes(searchQuery.toLowerCase())
     ), [posts, searchQuery]);
 
   const getUserById = (userId: number) =>
     users.find(u => u.id === userId);
 
   return { filteredPosts, status, error, getUserById };
 };
 
 export default usePosts;