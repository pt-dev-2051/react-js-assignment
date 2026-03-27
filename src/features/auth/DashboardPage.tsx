 import Navbar from '../../components/Navbar';
import PostsFeed from '../posts/PostsFeed';
import UserDirectory from '../users/UserDirectory';
 import styles from './DashboardPage.module.css';
 
 const DashboardPage = () => {
   return (
     <div className={styles.page}>
       <Navbar />
       <div className={styles.content}>
         <section className={styles.section}>
           <h2>Posts</h2>
           <PostsFeed />
         </section>
         <section className={styles.section}>
           <h2>Users</h2>
           <UserDirectory />
         </section>
       </div>
     </div>
   );
 };
 
 export default DashboardPage;