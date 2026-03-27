import { useState } from 'react';
 import usePosts from '../../hooks/usePosts';
 import PostCard from './PostCard';
 import PostDetailModal from './PostDetailModal';
 import type { Post } from '../../types';
 import styles from './PostsFeed.module.css';
 import shared from '../../styles/components.module.css';
 
 const POSTS_PER_PAGE = 10;
 
 const PostsFeed = () => {
   const [searchQuery, setSearchQuery] = useState('');
   const [currentPage, setCurrentPage] = useState(1);
   const [selectedPost, setSelectedPost] = useState<Post | null>(null);
 
   const { filteredPosts, status, error, getUserById } = usePosts(searchQuery);
 
   const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE);
   const paginatedPosts = filteredPosts.slice(
     (currentPage - 1) * POSTS_PER_PAGE,
     currentPage * POSTS_PER_PAGE
   );
 
   if (status === 'loading') return <p>Loading posts...</p>;
   if (status === 'failed') return <p>{error}</p>;
 
   return (
     <div className={styles.container}>
       <input
         className={shared.input}
         type="text"
         placeholder="Search posts..."
         value={searchQuery}
         onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
       />
       <div className={styles.grid}>
         {paginatedPosts.map(post => (
           <PostCard
             key={post.id}
             post={post}
             author={getUserById(post.userId)}
             onClick={() => setSelectedPost(post)}
           />
         ))}
       </div>
       <div className={styles.pagination}>
         <button className={shared.btnPrimary} disabled={currentPage === 1} onClick={() => setCurrentPage(p => p - 1)}>Prev</button>
         <span>{currentPage} / {totalPages}</span>
         <button className={shared.btnPrimary} disabled={currentPage === totalPages} onClick={() => setCurrentPage(p => p + 1)}>Next</button>
       </div>
       {selectedPost && (
         <PostDetailModal
           post={selectedPost}
           author={getUserById(selectedPost.userId)}
           onClose={() => setSelectedPost(null)}
         />
       )}
     </div>
   );
 };
 
 export default PostsFeed;