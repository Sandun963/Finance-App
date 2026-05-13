const colors = {
  Food:'#f59e0b', Transport:'#3b82f6', Rent:'#ef4444',
  Entertainment:'#8b5cf6', Salary:'#10b981', Freelance:'#06b6d4',
  Investments:'#f97316', Other:'#6b7280',
};

function CategoryBadge({ name }) {
  const color = colors[name] || '#6b7280';
  return (
    <span style={{
      background: color + '20', color, fontWeight:'600',
      fontSize:'11px', padding:'3px 10px', borderRadius:'20px',
    }}>
      {name}
    </span>
  );
} // CategoryBadge component to display category name with a colored badge based on predefined colors

export default CategoryBadge;