import { useState } from 'react';
import Navbar       from '../components/Navbar';
import Sidebar      from '../components/Sidebar';
import BudgetCard   from '../components/BudgetCard';
import { useBudgets }    from '../hooks/useBudgets';
import { useCategories } from '../hooks/useCategories';

const EMPTY = { category_id:'', amount:'' };

function Budgets() {
  const { budgets, addBudget, updateBudget, deleteBudget } = useBudgets();
  const { categories } = useCategories();
  const [form,    setForm]    = useState(EMPTY);
  const [editing, setEditing] = useState(null);
  const [show,    setShow]    = useState(false);

  const handleSubmit = async () => {
    if (!form.category_id || !form.amount) return;
    if (editing) { await updateBudget(editing, form); setEditing(null); }
    else          { await addBudget(form); }
    setForm(EMPTY); setShow(false);
  };

  const handleEdit = (b) => {
    setForm({ category_id: b.category_id, amount: b.amount });
    setEditing(b.id); setShow(true);
  };

  return (
    <div style={styles.layout}>
      <Sidebar />
      <div style={styles.main}>
        <Navbar />
        <div style={styles.content}>
          <div style={styles.topBar}>
            <h2 style={styles.heading}>Budgets</h2>
            <button onClick={()=>{setShow(true);setEditing(null);setForm(EMPTY);}}
                    style={styles.addBtn}>+ Add Budget</button>
          </div>
          {budgets.length===0 && <p style={styles.empty}>No budgets yet.</p>}
          {budgets.map(b=>(
            <BudgetCard key={b.id} budget={b}
              onEdit={handleEdit} onDelete={deleteBudget} />
          ))}
        </div>
      </div>

      {show && (
        <div style={styles.overlay}>
          <div style={styles.modal}>
            <h3 style={styles.modalTitle}>{editing?'Edit':'Add'} Budget</h3>
            <div style={styles.field}>
              <label style={styles.label}>Category</label>
              <select value={form.category_id} onChange={e=>setForm({...form,category_id:e.target.value})}>
                <option value="">Select category</option>
                {categories.filter(c=>c.type==='expense').map(c=>(
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
            <div style={styles.field}>
              <label style={styles.label}>Budget Amount ($)</label>
              <input type="number" value={form.amount}
                onChange={e=>setForm({...form,amount:e.target.value})} />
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
}

const styles = {
  layout:     { display:'flex', minHeight:'100vh' },
  main:       { flex:1, display:'flex', flexDirection:'column' },
  content:    { padding:'24px', flex:1 },
  topBar:     { display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'20px' },
  heading:    { fontSize:'22px', fontWeight:'700' },
  addBtn:     { background:'#6c63ff', color:'#fff', padding:'10px 20px', borderRadius:'8px' },
  empty:      { color:'#aaa', textAlign:'center', padding:'40px', fontSize:'14px' },
  overlay:    { position:'fixed', inset:0, background:'rgba(0,0,0,0.4)',
                display:'flex', alignItems:'center', justifyContent:'center', zIndex:100 },
  modal:      { background:'#fff', padding:'28px', borderRadius:'14px', width:'100%', maxWidth:'400px' },
  modalTitle: { fontSize:'18px', fontWeight:'700', marginBottom:'20px' },
  field:      { marginBottom:'14px' },
  label:      { display:'block', fontSize:'13px', fontWeight:'500', marginBottom:'5px', color:'#444' },
  modalBtns:  { display:'flex', gap:'10px', marginTop:'20px' },
  cancelBtn:  { flex:1, background:'#f0f0f0', color:'#444', padding:'10px' },
  saveBtn:    { flex:1, background:'#6c63ff', color:'#fff', padding:'10px' },
};

export default Budgets;