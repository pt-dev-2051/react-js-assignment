 import { render, screen } from '@testing-library/react';
import UserCard from './UserCard';
 
 const mockUser = {
   id: 1,
   name: 'Leanne Graham',
   username: 'Bret',
   email: 'Sincere@april.biz',
   phone: '1-770-736-0988',
   website: 'hildegard.org',
   address: {
     street: 'Kulas Light',
     suite: 'Apt. 556',
     city: 'Gwenborough',
     zipcode: '92998-3874',
     geo: { lat: '-37.3159', lng: '81.1496' },
   },
   company: {
     name: 'Romaguera-Crona',
     catchPhrase: 'Multi-layered client-server neural-net',
     bs: 'harness real-time e-markets',
   },
 };
 
 describe('UserCard', () => {
   it('renders user name', () => {
     render(<UserCard user={mockUser} onClick={() => {}} />);
     expect(screen.getByText('Leanne Graham')).toBeInTheDocument();
   });
 
   it('renders username', () => {
     render(<UserCard user={mockUser} onClick={() => {}} />);
     expect(screen.getByText('@Bret')).toBeInTheDocument();
   });
 
   it('renders email', () => {
     render(<UserCard user={mockUser} onClick={() => {}} />);
     expect(screen.getByText('Sincere@april.biz')).toBeInTheDocument();
   });
 
   it('renders phone', () => {
     render(<UserCard user={mockUser} onClick={() => {}} />);
     expect(screen.getByText('1-770-736-0988')).toBeInTheDocument();
   });
 
   it('renders company name', () => {
     render(<UserCard user={mockUser} onClick={() => {}} />);
     expect(screen.getByText('Romaguera-Crona')).toBeInTheDocument();
   });
 });