import { useEffect, useState } from 'react';
 import type { Post, User, Comment } from '../../types';
 import { getPostComments } from '../../services/postService';
 import styles from './PostDetailModal.module.css';
 import shared from '../../styles/components.module.css';
 
 interface Props {
   post: Post;
   author: User | undefined;
   onClose: () => void;
 }
 
 const PostDetailModal = ({ post, author, onClose }: Props) => {
   const [comments, setComments] = useState<Comment[]>([]);
   const [loading, setLoading] = useState(true);
 
   useEffect(() => {
     getPostComments(post.id)
       .then(setComments)
       .finally(() => setLoading(false));
   }, [post.id]);
 
   return (
     <div  className={styles.overlay} onClick={onClose}>
       <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
         <button className={shared.btnDanger} onClick={onClose}>✕ Close</button>
         <h2>{post.title}</h2>
         <p>{post.body}</p>
         <h4>Author: {author?.name}</h4>
         <p>Email: {author?.email}</p>
         <p>Company: {author?.company.name}</p>
         <hr />
         <h3>Comments</h3>
         {loading ? <p>Loading comments...</p> : comments.map(c => (
           <div key={c.id} className={styles.comment}>
             <strong>{c.name}</strong>
             <p>{c.email}</p>
             <p>{c.body}</p>
           </div>
         ))}
       </div>
     </div>
   );
 };
 
 export default PostDetailModal;