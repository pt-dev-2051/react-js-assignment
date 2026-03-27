
 import { render, screen, fireEvent } from '@testing-library/react';
 import PostCard from './PostCard';
 
 const mockPost = {
   id: 1,
   userId: 1,
   title: 'test post title',
   body: 'This is a short body',
 };
 
 const mockAuthor = {
   id: 1,
   name: 'Leanne Graham',
   username: 'Bret',
   email: 'Sincere@april.biz',
   phone: '1-770-736-0988',
   website: 'hildegard.org',
   address: { street: 'Kulas Light', suite: 'Apt. 556', city: 'Gwenborough', zipcode: '92998-3874', geo: { lat: '-37.3159', lng: '81.1496' } },
   company: { name: 'Romaguera-Crona', catchPhrase: 'Multi-layered', bs: 'harness' },
 };
 
 describe('PostCard', () => {
   it('renders post title', () => {
     render(<PostCard post={mockPost} author={mockAuthor} onClick={() => {}} />);
     expect(screen.getByText('test post title')).toBeInTheDocument();
   });
 
   it('renders post body', () => {
     render(<PostCard post={mockPost} author={mockAuthor} onClick={() => {}} />);
     expect(screen.getByText('This is a short body')).toBeInTheDocument();
   });
 
   it('renders author name', () => {
     render(<PostCard post={mockPost} author={mockAuthor} onClick={() => {}} />);
     expect(screen.getByText('By: Leanne Graham')).toBeInTheDocument();
   });
 
   it('calls onClick when card is clicked', () => {
     const handleClick = jest.fn();
     render(<PostCard post={mockPost} author={mockAuthor} onClick={handleClick} />);
     fireEvent.click(screen.getByText('test post title'));
     expect(handleClick).toHaveBeenCalled();
   });
 });