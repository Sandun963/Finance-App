import { useState } from 'react';
import Navbar           from '../components/Navbar';
import Sidebar          from '../components/Sidebar';
import TransactionCard  from '../components/TransactionCard';
import { useTransactions } from '../hooks/useTransactions';
import { useCategories }   from '../hooks/useCategories';

const EMPTY = { title:'', amount:'', category_id:'', type:'expense', date:'', note:'' };

function Transactions() {
  const { transactions, addTransaction, updateTransaction, deleteTransaction } = useTransactions();
  const { categories } = useCategories();
  const [form,    setForm]    = useState(EMPTY);
  const [editing, setEditing] = useState(null);
  const [show,    setShow]    = useState(false);
  const [filters, setFilters] = useState({ type:'', category_id:'', from:'', to:'' });

  const handleSubmit = async () => {
    if (!form.title || !form.amount || !form.date) return;
    if (editing) { await updateTransaction(editing, form); setEditing(null); }
    else          { await addTransaction(form); }
    setForm(EMPTY); setShow(false);
  };

  const handleEdit = (tx) => {
    setForm({ title:tx.title, amount:tx.amount, category_id:tx.category_id,
              type:tx.type, date:tx.date?.split('T')[0], note:tx.note||'' });
    setEditing(tx.id); setShow(true);
  };

  const filtered = transactions.filter(t => {
    if (filters.type && t.type !== filters.type) return false;
    if (filters.category_id && t.category_id !== Number(filters.category_id)) return false;
    if (filters.from && new Date(t.date) < new Date(filters.from)) return false;
    if (filters.to   && new Date(t.date) > new Date(filters.to))   return false;
    return true;
  });

  return (
    <div style={styles.layout}>
      <Sidebar />
      <div style={styles.main}>
        <Navbar />
        <div style={styles.content}>
          <div style={styles.topBar}>
            <h2 style={styles.heading}>Transactions</h2>
            <button onClick={()=>{setShow(true);setEditing(null);setForm(EMPTY);}}
                    style={styles.addBtn}>+ Add Transaction</button>
          </div>

          {/* Filters */}
          <div style={styles.filters}>
            <select value={filters.type} onChange={e=>setFilters({...filters,type:e.target.value})} style={styles.filter}>
              <option value="">All Types</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
            <select value={filters.category_id} onChange={e=>setFilters({...filters,category_id:e.target.value})} style={styles.filter}>
              <option value="">All Categories</option>
              {categories.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            <input type="date" value={filters.from} onChange={e=>setFilters({...filters,from:e.target.value})} style={styles.filter}/>
            <input type="date" value={filters.to}   onChange={e=>setFilters({...filters,to:e.target.value})}   style={styles.filter}/>
          </div>

          {/* List */}
          {filtered.length===0 && <p style={styles.empty}>No transactions found.</p>}
          {filtered.map(t => (
            <TransactionCard key={t.id} transaction={t}
              onEdit={handleEdit} onDelete={deleteTransaction} />
          ))}
        </div>
      </div>

      {/* Modal */}
      {show && (
        <div style={styles.overlay}>
          <div style={styles.modal}>
            <h3 style={styles.modalTitle}>{editing ? 'Edit' : 'Add'} Transaction</h3>
            {[
              {key:'title',   label:'Title',  type:'text'},
              {key:'amount',  label:'Amount', type:'number'},
              {key:'date',    label:'Date',   type:'date'},
              {key:'note',    label:'Note',   type:'text'},
            ].map(f=>(
              <div key={f.key} style={styles.field}>
                <label style={styles.label}>{f.label}</label>
                <input type={f.type} value={form[f.key]}
                  onChange={e=>setForm({...form,[f.key]:e.target.value})} />
              </div>
            ))}
            <div style={styles.field}>
              <label style={styles.label}>Type</label>
              <select value={form.type} onChange={e=>setForm({...form,type:e.target.value})}>
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
            </div>
            <div style={styles.field}>
              <label style={styles.label}>Category</label>
              <select value={form.category_id} onChange={e=>setForm({...form,category_id:e.target.value})}>
                <option value="">Select category</option>
                {categories.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div style={styles.modalBtns}>
              <button onClick={()=>setShow(false)} style={styles.cancelBtn}>Cancel</button>
              <button onClick={handleSubmit}        style={styles.saveBtn}>Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
} // Main Transactions page component with transaction listing, filtering, and a modal for adding/editing transactions

const styles = {
  layout:     { display:'flex', minHeight:'100vh' },
  main:       { flex:1, display:'flex', flexDirection:'column' },
  content:    { padding:'24px', flex:1 },
  topBar:     { display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'20px' },
  heading:    { fontSize:'22px', fontWeight:'700' },
  addBtn:     { background:'#6c63ff', color:'#fff', padding:'10px 20px', borderRadius:'8px' },
  filters:    { display:'flex', gap:'10px', marginBottom:'20px', flexWrap:'wrap' },
  filter:     { flex:'1', minWidth:'140px', padding:'8px 12px', borderRadius:'8px',
                border:'1px solid #ddd', fontSize:'13px' },
  empty:      { color:'#aaa', textAlign:'center', padding:'40px', fontSize:'14px' },
  overlay:    { position:'fixed', inset:0, background:'rgba(0,0,0,0.4)',
                display:'flex', alignItems:'center', justifyContent:'center', zIndex:100 },
  modal:      { background:'#fff', padding:'28px', borderRadius:'14px',
                width:'100%', maxWidth:'440px', maxHeight:'90vh', overflowY:'auto' },
  modalTitle: { fontSize:'18px', fontWeight:'700', marginBottom:'20px' },
  field:      { marginBottom:'14px' },
  label:      { display:'block', fontSize:'13px', fontWeight:'500',
                marginBottom:'5px', color:'#444' },
  modalBtns:  { display:'flex', gap:'10px', marginTop:'20px' },
  cancelBtn:  { flex:1, background:'#f0f0f0', color:'#444', padding:'10px' },
  saveBtn:    { flex:1, background:'#6c63ff', color:'#fff',  padding:'10px' },
};

export default Transactions;