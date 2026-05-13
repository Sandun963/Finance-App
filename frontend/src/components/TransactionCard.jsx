import CategoryBadge from './CategoryBadge';

function TransactionCard({ transaction, onEdit, onDelete }) {
  const { title, amount, type, date, category_name, note } = transaction;
  const isIncome = type === 'income';

  return (
    <div style={styles.card}>
      <div style={styles.left}>
        <span style={styles.title}>{title}</span>
        <div style={styles.meta}>
          <CategoryBadge name={category_name || 'Other'} />
          <span style={styles.date}>{new Date(date).toLocaleDateString()}</span>
          {note && <span style={styles.note}>{note}</span>}
        </div>
      </div>
      <div style={styles.right}>
        <span style={{ ...styles.amount, color: isIncome ? '#10b981' : '#ef4444' }}>
          {isIncome ? '+' : '-'} ${Number(amount).toFixed(2)}
        </span>
        <div style={styles.actions}>
          <button onClick={() => onEdit(transaction)} style={styles.editBtn}>Edit</button>
          <button onClick={() => onDelete(transaction.id)} style={styles.delBtn}>Delete</button>
        </div>
      </div>
    </div>
  );
} // TransactionCard component to display individual transaction details with edit and delete options

const styles = {
  card:    { display:'flex', justifyContent:'space-between', alignItems:'center',
             background:'#fff', padding:'14px 18px', borderRadius:'10px',
             marginBottom:'10px', boxShadow:'0 1px 4px rgba(0,0,0,0.06)' },
  left:    { display:'flex', flexDirection:'column', gap:'6px' },
  title:   { fontWeight:'600', fontSize:'14px' },
  meta:    { display:'flex', gap:'8px', alignItems:'center', flexWrap:'wrap' },
  date:    { fontSize:'12px', color:'#888' },
  note:    { fontSize:'12px', color:'#aaa', fontStyle:'italic' },
  right:   { display:'flex', flexDirection:'column', alignItems:'flex-end', gap:'8px' },
  amount:  { fontWeight:'700', fontSize:'16px' },
  actions: { display:'flex', gap:'6px' },
  editBtn: { background:'#ede9fe', color:'#6c63ff', padding:'4px 10px', fontSize:'12px' },
  delBtn:  { background:'#fee2e2', color:'#ef4444', padding:'4px 10px', fontSize:'12px' },
};

export default TransactionCard;