import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav style={styles.nav}>
      <span style={styles.logo}>💰 FinanceApp</span>
      <div style={styles.right}>
        <span style={styles.user}>👤 {user?.name}</span>
        <button onClick={handleLogout} style={styles.btn}>Logout</button>
      </div>
    </nav>
  );
} // Navbar component to display the application logo, user information, and a logout button

const styles = {
  nav:  { display:'flex', justifyContent:'space-between', alignItems:'center',
          padding:'14px 28px', background:'#6c63ff', color:'#fff' },
  logo: { fontSize:'18px', fontWeight:'700' },
  right:{ display:'flex', alignItems:'center', gap:'16px' },
  user: { fontSize:'14px' },
  btn:  { background:'rgba(255,255,255,0.2)', color:'#fff',
          padding:'6px 14px', borderRadius:'6px', fontSize:'13px' },
};

export default Navbar;