 import type { User } from '../../types';
 import { memo } from 'react';
  import shared from '../../styles/components.module.css';
 
 interface Props {
   user: User;
   onClick: () => void;
 }
 
 const UserCard = memo(({ user, onClick }: Props) => {
   return (
     <div className={shared.card} onClick={onClick}>
       <h3>{user.name}</h3>
       <p>@{user.username}</p>
       <p>{user.email}</p>
       <p>{user.phone}</p>
       <p>{user.company.name}</p>
     </div>
   );
 });
 
 export default UserCard;