import { useEffect } from 'react';
 import { useDispatch, useSelector } from 'react-redux';
 import { fetchUsers } from '../features/users/usersSlice';
 import type { AppDispatch, RootState } from '../store';
 
 const useUsers = () => {
   const dispatch = useDispatch<AppDispatch>();
   const { items: users, status, error } = useSelector((state: RootState) => state.users);
 
   useEffect(() => {
     if (status === 'idle') {
       dispatch(fetchUsers());
     }
   }, [dispatch, status]);
 
   return { users, status, error };
 };
 
 export default useUsers;