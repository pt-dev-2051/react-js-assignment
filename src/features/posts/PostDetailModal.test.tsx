import { render, screen, waitFor } from '@testing-library/react';
 import PostDetailModal from './PostDetailModal';
 import * as postService from '../../services/postService';
 
 const mockPost = {
   id: 1, userId: 1,
   title: 'Test Post',
   body: 'Test body content',
 };
 
 const mockAuthor = {
   id: 1, name: 'Leanne Graham', username: 'Bret',
   email: 'Sincere@april.biz', phone: '123', website: 'test.com',
   address: { street: 'St', suite: 'A', city: 'City', zipcode: '123', geo: { lat: '0', lng: '0' } },
   company: { name: 'Test Co', catchPhrase: 'phrase', bs: 'bs' },
 };
 
 const mockComments = [
   { id: 1, postId: 1, name: 'Commenter', email: 'c@test.com', body: 'Great post!' },
 ];
 
 describe('PostDetailModal', () => {
   it('renders post title and body', () => {
     jest.spyOn(postService, 'getPostComments').mockResolvedValue(mockComments);
     render(<PostDetailModal post={mockPost} author={mockAuthor} onClose={() => {}} />);
     expect(screen.getByText('Test Post')).toBeInTheDocument();
     expect(screen.getByText('Test body content')).toBeInTheDocument();
   });
 
   it('renders author details', () => {
     jest.spyOn(postService, 'getPostComments').mockResolvedValue(mockComments);
     render(<PostDetailModal post={mockPost} author={mockAuthor} onClose={() => {}} />);
     expect(screen.getByText(/Leanne Graham/)).toBeInTheDocument();
   });
 
   it('fetches and displays comments', async () => {
     jest.spyOn(postService, 'getPostComments').mockResolvedValue(mockComments);
     render(<PostDetailModal post={mockPost} author={mockAuthor} onClose={() => {}} />);
     await waitFor(() => {
       expect(screen.getByText('Great post!')).toBeInTheDocument();
     });
   });
 });