import { useState } from 'react';
import Navbar  from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import { useCategories } from '../hooks/useCategories';

const EMPTY = { name:'', type:'expense' };

function Categories() {
  const { categories, addCategory, updateCategory, deleteCategory } = useCategories();
  const [form,    setForm]    = useState(EMPTY);
  const [editing, setEditing] = useState(null);
  const [show,    setShow]    = useState(false);

  const handleSubmit = async () => {
    if (!form.name) return;
    if (editing) { await updateCategory(editing, form); setEditing(null); }
    else          { await addCategory(form); }
    setForm(EMPTY); setShow(false);
  };

  const handleEdit = (c) => {
    setForm({ name:c.name, type:c.type });
    setEditing(c.id); setShow(true);
  };

  const income  = categories.filter(c=>c.type==='income');
  const expense = categories.filter(c=>c.type==='expense');

  return (
    <div style={styles.layout}>
      <Sidebar />
      <div style={styles.main}>
        <Navbar />
        <div style={styles.content}>
          <div style={styles.topBar}>
            <h2 style={styles.heading}>Categories</h2>
            <button onClick={()=>{setShow(true);setEditing(null);setForm(EMPTY);}}
                    style={styles.addBtn}>+ Add Category</button>
          </div>

          {[{label:'💵 Income Categories', list:income, color:'#10b981'},
            {label:'💸 Expense Categories', list:expense, color:'#ef4444'}
          ].map(group=>(
            <div key={group.label} style={styles.group}>
              <h3 style={{...styles.groupTitle, color:group.color}}>{group.label}</h3>
              {group.list.length===0 && <p style={styles.empty}>None yet.</p>}
              {group.list.map(c=>(
                <div key={c.id} style={styles.row}>
                  <span style={styles.catName}>{c.name}</span>
                  <div style={styles.actions}>
                    <button onClick={()=>handleEdit(c)} style={styles.editBtn}>Edit</button>
                    <button onClick={()=>deleteCategory(c.id)} style={styles.delBtn}>Delete</button>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {show && (
        <div style={styles.overlay}>
          <div style={styles.modal}>
            <h3 style={styles.modalTitle}>{editing?'Edit':'Add'} Category</h3>
            <div style={styles.field}>
              <label style={styles.label}>Name</label>
              <input type="text" value={form.name}
                onChange={e=>setForm({...form,name:e.target.value})} />
            </div>
            <div style={styles.field}>
              <label style={styles.label}>Type</label>
              <select value={form.type} onChange={e=>setForm({...form,type:e.target.value})}>
                <option value="expense">Expense</option>
                <option value="income">Income</option>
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
}

const styles = {
  layout:     { display:'flex', minHeight:'100vh' },
  main:       { flex:1, display:'flex', flexDirection:'column' },
  content:    { padding:'24px', flex:1 },
  topBar:     { display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'20px' },
  heading:    { fontSize:'22px', fontWeight:'700' },
  addBtn:     { background:'#6c63ff', color:'#fff', padding:'10px 20px', borderRadius:'8px' },
  group:      { background:'#fff', borderRadius:'12px', padding:'20px',
                marginBottom:'16px', boxShadow:'0 2px 8px rgba(0,0,0,0.06)' },
  groupTitle: { fontSize:'15px', fontWeight:'600', marginBottom:'12px' },
  row:        { display:'flex', justifyContent:'space-between', alignItems:'center',
                padding:'10px 0', borderBottom:'1px solid #f5f5f5' },
  catName:    { fontSize:'14px', fontWeight:'500' },
  actions:    { display:'flex', gap:'8px' },
  editBtn:    { background:'#ede9fe', color:'#6c63ff', padding:'4px 12px', fontSize:'12px' },
  delBtn:     { background:'#fee2e2', color:'#ef4444', padding:'4px 12px', fontSize:'12px' },
  empty:      { color:'#aaa', fontSize:'13px', padding:'8px 0' },
  overlay:    { position:'fixed', inset:0, background:'rgba(0,0,0,0.4)',
                display:'flex', alignItems:'center', justifyContent:'center', zIndex:100 },
  modal:      { background:'#fff', padding:'28px', borderRadius:'14px', width:'100%', maxWidth:'380px' },
  modalTitle: { fontSize:'18px', fontWeight:'700', marginBottom:'20px' },
  field:      { marginBottom:'14px' },
  label:      { display:'block', fontSize:'13px', fontWeight:'500', marginBottom:'5px', color:'#444' },
  modalBtns:  { display:'flex', gap:'10px', marginTop:'20px' },
  cancelBtn:  { flex:1, background:'#f0f0f0', color:'#444', padding:'10px' },
  saveBtn:    { flex:1, background:'#6c63ff', color:'#fff', padding:'10px' },
};

export default Categories;