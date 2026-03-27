import { useEffect, useState } from 'react';
 import type { User, Post } from '../../types';
 import { getPostByUser } from '../../services/postService';
 import styles from './UserDetailPanel.module.css';
 import shared from '../../styles/components.module.css';
 
 interface Props {
   user: User;
   onClose: () => void;
 }
 
 const UserDetailPanel = ({ user, onClose }: Props) => {
   const [posts, setPosts] = useState<Post[]>([]);
   const [loading, setLoading] = useState(true);
 
   useEffect(() => {
     getPostByUser(user.id)
       .then(setPosts)
       .finally(() => setLoading(false));
   }, [user.id]);
 
   return (
     <div className={styles.overlay} onClick={onClose}>
       <div className={styles.panel} onClick={(e) => e.stopPropagation()}>
         <button className={shared.btnDanger} onClick={onClose}>✕ Close</button>
         <h2>{user.name}</h2>
         <p>@{user.username} | {user.email}</p>
         <p>📞 {user.phone} | 🌐 {user.website}</p>
         <p>📍 {user.address.street}, {user.address.city}</p>
         <p>🏢 {user.company.name} — {user.company.catchPhrase}</p>
         <hr />
         <h3>Posts by {user.name}</h3>
         {loading ? <p>Loading posts...</p> : posts.map(p => (
           <div key={p.id} className={styles.userPost}>
             <strong>{p.title}</strong>
             <p>{p.body}</p>
           </div>
         ))}
       </div>
     </div>
   );
 };
 
 export default UserDetailPanel;