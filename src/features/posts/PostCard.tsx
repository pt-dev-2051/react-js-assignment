import { useState, memo } from 'react';
 import type { Post, User } from '../../types';
 import styles from './PostCard.module.css';
 import shared from '../../styles/components.module.css';

 
 interface Props {
   post: Post;
   author: User | undefined;
   onClick: () => void;  // opens PostDetailModal
 }
 
 const PostCard = memo(({ post, author, onClick }: Props) => {
   const [expanded, setExpanded] = useState(false);
 
   const bodyPreview = post.body.length > 100
     ? post.body.slice(0, 100) + '...'
     : post.body;
 
   return (
     <div className={shared.card} onClick={onClick}>
       <h3>{post.title}</h3>
       <p>{expanded ? post.body : bodyPreview}</p>
       {post.body.length > 100 && (
         <button className={shared.btnOutline} onClick={(e) => { e.stopPropagation(); setExpanded(!expanded); }}>
           {expanded ? 'Read less' : 'Read more'}
         </button>
       )}
       <p className={styles.author}>By: {author?.name ?? 'Unknown'}</p>
     </div>
   );
 });
 
 export default PostCard;