import { render, screen, fireEvent, waitFor } from '@testing-library/react';
 import { Provider } from 'react-redux';
 import { configureStore } from '@reduxjs/toolkit';
 import { MemoryRouter } from 'react-router-dom';
 import authReducer from './authSlice';
 import LoginForm from './LoginForm';
 
 const makeStore = () =>
   configureStore({
     reducer: { auth: authReducer },
     preloadedState: { auth: { user: null, status: 'idle' as const, error: null } },
   });
 
 const renderForm = () =>
   render(
     <Provider store={makeStore()}>
       <MemoryRouter>
         <LoginForm />
       </MemoryRouter>
     </Provider>
   );
 
 describe('LoginForm', () => {
  it('renders email and password fields', () => {
   renderForm();
   expect(screen.getByRole('textbox', { name: /email/i })).toBeInTheDocument();
   expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
 });
 
   it('shows validation error for empty email', async () => {
     renderForm();
     fireEvent.click(screen.getByRole('button', { name: /login/i }));
     await waitFor(() => {
       expect(screen.getByText(/invalid email/i)).toBeInTheDocument();
     });
   });
 
   it('shows validation error for short password', async () => {
     renderForm();
     fireEvent.change(screen.getAllByRole('textbox')[0], { target: { value: 'test@test.com' } });
     fireEvent.click(screen.getByRole('button', { name: /login/i }));
     await waitFor(() => {
       expect(screen.getByText(/at least 6 characters/i)).toBeInTheDocument();
     });
   });
 });