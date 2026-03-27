import { useState } from 'react';
 import useUsers from '../../hooks/useUsers';
 import UserCard from './UserCard';
 import UserDetailPanel from './UserDetailPanel';
 import type { User } from '../../types';
 import styles from './UserDirectory.module.css';
 
 const UserDirectory = () => {
   const { users, status, error } = useUsers();
   const [selectedUser, setSelectedUser] = useState<User | null>(null);
 
   if (status === 'loading') return <p>Loading users...</p>;
   if (status === 'failed') return <p>{error}</p>;
 
   return (
     <div>
       <div className={styles.grid}>
         {users.map(user => (
           <UserCard
             key={user.id}
             user={user}
             onClick={() => setSelectedUser(user)}
           />
         ))}
       </div>
       {selectedUser && (
         <UserDetailPanel
           user={selectedUser}
           onClose={() => setSelectedUser(null)}
         />
       )}
     </div>
   );
 };
 
 export default UserDirectory;