function Table({ columns, data }) {
  if (!data || data.length === 0) {
    return <p>No data available.</p>;
  }

  return (
    <table style={styles.table}>
      <thead>
        <tr>
          {columns.map((col) => (
            <th key={col.key} style={styles.th}>{col.label}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, i) => (
          <tr key={i} style={i % 2 === 0 ? styles.rowEven : styles.rowOdd}>
            {columns.map((col) => (
              <td key={col.key} style={styles.td}>
                {col.render ? col.render(row) : row[col.key]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const styles = {
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    fontSize: '14px',
  },
  th: {
    backgroundColor: '#1e1e2e',
    color: 'white',
    padding: '10px 14px',
    textAlign: 'left',
  },
  td: {
    padding: '10px 14px',
    borderBottom: '1px solid #e0e0e0',
    color: '#000000',
  },
  rowEven: { backgroundColor: '#ffffff' },
  rowOdd: { backgroundColor: '#f9f9f9' },
};

export default Table;