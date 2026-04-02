import { useState, useEffect } from 'react';
import api from '../api/axios';
import Table from '../components/Table';

function Tickets() {
  const [tickets, setTickets] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [lands, setLands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState({ supplierId: '', landId: '' });

  const fetchAll = async () => {
    try {
      const [ticketsRes, suppliersRes, landsRes] = await Promise.all([
        api.get('/tickets'),
        api.get('/suppliers'),
        api.get('/lands'),
      ]);
      setTickets(ticketsRes.data.data);
      setSuppliers(suppliersRes.data.data);
      setLands(landsRes.data.data);
    } catch (err) {
      setError('Error loading data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAll(); }, []);

  const handleFilter = async () => {
    try {
      const params = new URLSearchParams();
      if (filter.supplierId) params.append('supplierId', filter.supplierId);
      if (filter.landId) params.append('landId', filter.landId);
      const res = await api.get(`/tickets?${params.toString()}`);
      setTickets(res.data.data);
    } catch (err) {
      setError('Error filtering data');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this ticket?')) return;
    try {
      await api.delete(`/tickets/${id}`);
      fetchAll();
    } catch (err) {
      setError('Error deleting ticket');
    }
  };

  const columns = [
    { key: 'code', label: 'Code' },
    { key: 'date', label: 'Date' },
    { key: 'supplier', label: 'Supplier', render: (row) => row.supplier?.name },
    { key: 'land', label: 'Land', render: (row) => row.land?.name },
    {
      key: 'items', label: 'Items',
      render: (row) => row.items?.length ?? 0
    },
    {
      key: 'total', label: 'Total',
      render: (row) => {
        const total = row.items?.reduce((sum, i) => sum + parseFloat(i.total), 0) ?? 0;
        return `$${total.toFixed(2)}`;
      }
    },
    {
      key: 'actions', label: 'Actions',
      render: (row) => (
        <button onClick={() => handleDelete(row.id)} style={styles.btnDelete}>Delete</button>
      )
    },
  ];

  return (
    <div>
      <h2>Tickets</h2>

      <div style={styles.filters}>
        <select
          value={filter.supplierId}
          onChange={(e) => setFilter({ ...filter, supplierId: e.target.value })}
          style={styles.input}
        >
          <option value="">All suppliers</option>
          {suppliers.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>

        <select
          value={filter.landId}
          onChange={(e) => setFilter({ ...filter, landId: e.target.value })}
          style={styles.input}
        >
          <option value="">All lands</option>
          {lands.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}
        </select>

        <button onClick={handleFilter} style={styles.btnPrimary}>Filter</button>
        <button onClick={fetchAll} style={styles.btnSecondary}>Clear</button>
      </div>

      {error && <p style={{ color: 'red' }}>{error}</p>}
      {loading ? <p>Loading...</p> : <Table columns={columns} data={tickets} />}
    </div>
  );
}

const styles = {
  filters: {
    display: 'flex',
    gap: '10px',
    marginBottom: '20px',
    flexWrap: 'wrap'
  },
  input: {
    padding: '8px 12px',
    borderRadius: '4px',
    border: '1px solid #ccc',
    fontSize: '14px'
  },
  btnPrimary: {
    padding: '8px 16px',
    backgroundColor: '#1e1e2e',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer'
  },
  btnSecondary: {
    padding: '8px 16px',
    backgroundColor: '#888',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer'
  },
  btnDelete: {
    padding: '4px 10px',
    backgroundColor: '#e53935',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer'
  },
};

export default Tickets;