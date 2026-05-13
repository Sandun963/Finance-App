import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';

function Register() {
  const [form, setForm]   = useState({ name:'', email:'', password:'' });
  const [error, setError] = useState('');
  const navigate          = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await api.post('/auth/register', form);
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>💰 Create Account</h2>
        <p style={styles.sub}>Start tracking your finances</p>
        {error && <div style={styles.error}>{error}</div>}
        {['name','email','password'].map(field => (
          <div key={field} style={styles.field}>
            <label style={styles.label}>{field.charAt(0).toUpperCase()+field.slice(1)}</label>
            <input
              type={field === 'password' ? 'password' : field === 'email' ? 'email' : 'text'}
              placeholder={field === 'name' ? 'name' : field === 'email' ? 'you@email.com' : '••••••••'}
              value={form[field]}
              onChange={e => setForm({...form, [field]: e.target.value})}
            />
          </div>
        ))}
        <button onClick={handleSubmit} style={styles.btn}>Create Account</button>
        <p style={styles.footer}>
          Have an account? <Link to="/login" style={styles.link}>Sign in</Link>
        </p>
      </div>
    </div>
  );
} // Registration page component with form handling, error display, and navigation to login page on success

const styles = {
  page:  { minHeight:'100vh', display:'flex', alignItems:'center',
           justifyContent:'center', background:'#f0f2f5' },
  card:  { background:'#fff', padding:'40px', borderRadius:'16px',
           width:'100%', maxWidth:'400px', boxShadow:'0 4px 20px rgba(0,0,0,0.08)' },
  title: { fontSize:'24px', fontWeight:'700', color:'#6c63ff', marginBottom:'4px' },
  sub:   { fontSize:'14px', color:'#888', marginBottom:'24px' },
  error: { background:'#fee2e2', color:'#ef4444', padding:'10px',
           borderRadius:'8px', fontSize:'13px', marginBottom:'16px' },
  field: { marginBottom:'16px' },
  label: { display:'block', fontSize:'13px', fontWeight:'500',
           marginBottom:'6px', color:'#444' },
  btn:   { width:'100%', background:'#6c63ff', color:'#fff',
           padding:'12px', fontSize:'15px', borderRadius:'8px', marginTop:'8px' },
  footer:{ textAlign:'center', marginTop:'20px', fontSize:'13px', color:'#888' },
  link:  { color:'#6c63ff', fontWeight:'600' },
};

export default Register;