import { render, screen } from '@testing-library/react';
 import { MemoryRouter, Route, Routes } from 'react-router-dom';
 import { Provider } from 'react-redux';
 import { configureStore } from '@reduxjs/toolkit';
 import authReducer from '../features/auth/authSlice';
 import ProtectedRoutes from './ProtectedRoutes';
 
 const makeStore = (user: object | null) =>
   configureStore({ reducer: { auth: authReducer },
     preloadedState: {
       auth: { user: user as any, status: 'idle' as const, error: null }
     }
   });
 
 describe('ProtectedRoutes', () => {
   it('redirects to /login when not authenticated', () => {
     const store = makeStore(null);
     render(
       <Provider store={store}>
         <MemoryRouter initialEntries={['/dashboard']}>
           <Routes>
             <Route path="/login" element={<div>Login Page</div>} />
             <Route path="/dashboard" element={
               <ProtectedRoutes><div>Dashboard</div></ProtectedRoutes>
             } />
           </Routes>
         </MemoryRouter>
       </Provider>
     );
     expect(screen.getByText('Login Page')).toBeInTheDocument();
   });
 
   it('renders children when authenticated', () => {
     const store = makeStore({ id: 1, name: 'Test User' });
     render(
       <Provider store={store}>
         <MemoryRouter initialEntries={['/dashboard']}>
           <Routes>
             <Route path="/login" element={<div>Login Page</div>} />
             <Route path="/dashboard" element={
               <ProtectedRoutes><div>Dashboard</div></ProtectedRoutes>
             } />
           </Routes>
         </MemoryRouter>
       </Provider>
     );
     expect(screen.getByText('Dashboard')).toBeInTheDocument();
   });
 });