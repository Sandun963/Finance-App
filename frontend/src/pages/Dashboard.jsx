import { useEffect, useState } from 'react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis,
         Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Navbar  from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import api     from '../api/axios';

const COLORS = ['#6c63ff','#10b981','#f59e0b','#ef4444','#3b82f6','#8b5cf6'];

function Dashboard() {
  const [summary,      setSummary]      = useState({ income:0, expenses:0, balance:0 });
  const [pieData,      setPieData]      = useState([]);
  const [barData,      setBarData]      = useState([]);
  const [recentTx,     setRecentTx]     = useState([]);

  useEffect(() => {
  const load = async () => {
    try {
      const txRes = await api.get('/transactions');
      const txs = txRes.data;
      console.log('Transactions loaded:', txs); // ← check console

      const income   = txs.filter(t => t.type === 'income').reduce((s,t) => s + Number(t.amount), 0);
      const expenses = txs.filter(t => t.type === 'expense').reduce((s,t) => s + Number(t.amount), 0);
      setSummary({ income, expenses, balance: income - expenses });

      // Pie chart data
      const catMap = {};
      txs.filter(t => t.type === 'expense').forEach(t => {
        const cat = t.category_name || 'Other';
        catMap[cat] = (catMap[cat] || 0) + Number(t.amount);
      });
      setPieData(Object.entries(catMap).map(([name, value]) => ({ name, value })));

      // Bar chart data
      const monthMap = {};
      txs.forEach(t => {
        const month = new Date(t.date).toLocaleString('default', { month: 'short' });
        if (!monthMap[month]) monthMap[month] = { month, income: 0, expenses: 0 };
        if (t.type === 'income')  monthMap[month].income   += Number(t.amount);
        if (t.type === 'expense') monthMap[month].expenses += Number(t.amount);
      });
      setBarData(Object.values(monthMap));

      setRecentTx(txs.slice(0, 5));

    } catch(err) {
      console.error('Dashboard error:', err); // ← check console
    }
  };
  load();
}, []);

  const cards = [
    { label:'Total Income',   value: summary.income,   color:'#10b981', icon:'💵' },
    { label:'Total Expenses', value: summary.expenses,  color:'#ef4444', icon:'💸' },
    { label:'Balance',        value: summary.balance,   color:'#6c63ff', icon:'💰' },
  ];

  return (
    <div style={styles.layout}>
      <Sidebar />
      <div style={styles.main}>
        <Navbar />
        <div style={styles.content}>
          <h2 style={styles.heading}>Dashboard</h2>

          {/* Summary Cards */}
          <div style={styles.cards}>
            {cards.map(c => (
              <div key={c.label} style={styles.card}>
                <span style={styles.icon}>{c.icon}</span>
                <div>
                  <div style={styles.cardLabel}>{c.label}</div>
                  <div style={{...styles.cardValue, color:c.color}}>
                    ${Number(c.value).toFixed(2)}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Charts */}
          <div style={styles.charts}>
            <div style={styles.chartBox}>
              <h3 style={styles.chartTitle}>Expenses by Category</h3>
              <ResponsiveContainer width="100%" height={240}>
                <PieChart>
                  <Pie data={pieData} dataKey="value" nameKey="name"
                       cx="50%" cy="50%" outerRadius={90} label>
                    {pieData.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={v=>`$${v.toFixed(2)}`} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div style={styles.chartBox}>
              <h3 style={styles.chartTitle}>Monthly Income vs Expenses</h3>
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={barData}>
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip formatter={v=>`$${v.toFixed(2)}`} />
                  <Legend />
                  <Bar dataKey="income"   fill="#10b981" radius={[4,4,0,0]} />
                  <Bar dataKey="expenses" fill="#ef4444" radius={[4,4,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Recent Transactions */}
          <div style={styles.recentBox}>
            <h3 style={styles.chartTitle}>Recent Transactions</h3>
            {recentTx.length === 0 && <p style={styles.empty}>No transactions yet.</p>}
            {recentTx.map(t => (
              <div key={t.id} style={styles.row}>
                <div>
                  <div style={styles.txTitle}>{t.title}</div>
                  <div style={styles.txDate}>{new Date(t.date).toLocaleDateString()}</div>
                </div>
                <span style={{fontWeight:'700', color: t.type==='income'?'#10b981':'#ef4444'}}>
                  {t.type==='income'?'+':'-'}${Number(t.amount).toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  layout:     { display:'flex', minHeight:'100vh' },
  main:       { flex:1, display:'flex', flexDirection:'column' },
  content:    { padding:'24px', flex:1 },
  heading:    { fontSize:'22px', fontWeight:'700', marginBottom:'20px' },
  cards:      { display:'flex', gap:'16px', marginBottom:'24px', flexWrap:'wrap' },
  card:       { flex:'1', minWidth:'180px', background:'#fff', padding:'20px',
                borderRadius:'12px', display:'flex', gap:'16px', alignItems:'center',
                boxShadow:'0 2px 8px rgba(0,0,0,0.06)' },
  icon:       { fontSize:'28px' },
  cardLabel:  { fontSize:'12px', color:'#888', marginBottom:'4px' },
  cardValue:  { fontSize:'22px', fontWeight:'700' },
  charts:     { display:'flex', gap:'16px', marginBottom:'24px', flexWrap:'wrap' },
  chartBox:   { flex:'1', minWidth:'280px', background:'#fff', padding:'20px',
                borderRadius:'12px', boxShadow:'0 2px 8px rgba(0,0,0,0.06)' },
  chartTitle: { fontSize:'15px', fontWeight:'600', marginBottom:'16px' },
  recentBox:  { background:'#fff', padding:'20px', borderRadius:'12px',
                boxShadow:'0 2px 8px rgba(0,0,0,0.06)' },
  row:        { display:'flex', justifyContent:'space-between', alignItems:'center',
                padding:'10px 0', borderBottom:'1px solid #f0f0f0' },
  txTitle:    { fontWeight:'500', fontSize:'14px' },
  txDate:     { fontSize:'12px', color:'#aaa', marginTop:'2px' },
  empty:      { color:'#aaa', fontSize:'14px', textAlign:'center', padding:'20px' },
};

export default Dashboard;