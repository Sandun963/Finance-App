function BudgetCard({ budget, onEdit, onDelete }) {
  const { category_name, amount, spent = 0 } = budget;
  const percent = Math.min((spent / amount) * 100, 100).toFixed(0);
  const isOver  = spent > amount;

  return (
    <div style={styles.card}>
      <div style={styles.top}>
        <span style={styles.cat}>{category_name}</span>
        <div style={styles.actions}>
          <button onClick={() => onEdit(budget)} style={styles.editBtn}>Edit</button>
          <button onClick={() => onDelete(budget.id)} style={styles.delBtn}>Delete</button>
        </div>
      </div>
      <div style={styles.amounts}>
        <span style={{ color: isOver ? '#ef4444' : '#10b981', fontWeight:'700' }}>
          ${Number(spent).toFixed(2)} spent
        </span>
        <span style={styles.limit}>of ${Number(amount).toFixed(2)}</span>
      </div>
      <div style={styles.barBg}>
        <div style={{
          ...styles.barFill,
          width: `${percent}%`,
          background: isOver ? '#ef4444' : percent > 80 ? '#f59e0b' : '#10b981',
        }}/>
      </div>
      {isOver && <div style={styles.alert}>⚠️ Over budget!</div>}
    </div>
  );
}// BudgetCard component to display individual budget details with edit and delete options

const styles = {
  card:    { background:'#fff', padding:'16px', borderRadius:'10px',
             marginBottom:'12px', boxShadow:'0 1px 4px rgba(0,0,0,0.06)' },
  top:     { display:'flex', justifyContent:'space-between', marginBottom:'8px' },
  cat:     { fontWeight:'600', fontSize:'15px' },
  actions: { display:'flex', gap:'6px' },
  editBtn: { background:'#ede9fe', color:'#6c63ff', padding:'4px 10px', fontSize:'12px' },
  delBtn:  { background:'#fee2e2', color:'#ef4444', padding:'4px 10px', fontSize:'12px' },
  amounts: { display:'flex', gap:'8px', alignItems:'baseline', marginBottom:'8px' },
  limit:   { fontSize:'13px', color:'#888' },
  barBg:   { height:'8px', background:'#f0f0f0', borderRadius:'4px', overflow:'hidden' },
  barFill: { height:'100%', borderRadius:'4px', transition:'width 0.4s' },
  alert:   { fontSize:'12px', color:'#ef4444', marginTop:'6px', fontWeight:'500' },
};

export default BudgetCard;