import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';

function Login() {
  const [form, setForm]   = useState({ email:'', password:'' });
  const [error, setError] = useState('');
  const { login }         = useAuth();
  const navigate          = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await api.post('/auth/login', form);
      login(res.data.user, res.data.token);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>💰 Welcome Back</h2>
        <p style={styles.sub}>Sign in to your account</p>
        {error && <div style={styles.error}>{error}</div>}
        <div style={styles.field}>
          <label style={styles.label}>Email</label>
          <input type="email" placeholder="you@email.com" value={form.email}
            onChange={e => setForm({...form, email: e.target.value})} />
        </div>
        <div style={styles.field}>
          <label style={styles.label}>Password</label>
          <input type="password" placeholder="••••••••" value={form.password}
            onChange={e => setForm({...form, password: e.target.value})} />
        </div>
        <button onClick={handleSubmit} style={styles.btn}>Sign In</button>
        <p style={styles.footer}>
          No account? <Link to="/register" style={styles.link}>Register</Link>
        </p>
      </div>
    </div>
  );
}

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

export default Login;