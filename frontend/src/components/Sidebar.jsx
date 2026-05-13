import { NavLink } from 'react-router-dom';

const links = [
  { to: '/',             label: '📊 Dashboard'    },
  { to: '/transactions', label: '💳 Transactions' },
  { to: '/budgets',      label: '🎯 Budgets'      },
  { to: '/categories',   label: '🏷️ Categories'   },
];

function Sidebar() {
  return (
    <aside style={styles.sidebar}>
      {links.map(link => (
        <NavLink
          key={link.to}
          to={link.to}
          end
          style={({ isActive }) => ({
            ...styles.link,
            background: isActive ? '#ede9fe' : 'transparent',
            color:      isActive ? '#6c63ff' : '#444',
            fontWeight: isActive ? '600' : '400',
          })}
        >
          {link.label}
        </NavLink>
      ))}
    </aside>
  );
} // Sidebar component to display navigation links with active state styling

const styles = {
  sidebar: { width:'220px', minHeight:'100vh', background:'#fff',
             padding:'20px 12px', borderRight:'1px solid #eee',
             display:'flex', flexDirection:'column', gap:'4px' },
  link:    { padding:'10px 16px', borderRadius:'8px', fontSize:'14px',
             transition:'all 0.2s' },
};

export default Sidebar;