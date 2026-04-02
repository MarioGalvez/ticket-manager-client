import { useState, useEffect } from 'react';
import api from '../api/axios';
import Table from '../components/Table';

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ code: '', name: '' });
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState('');

  const fetchProducts = async () => {
    try {
      const res = await api.get('/products');
      setProducts(res.data.data);
    } catch (err) {
      setError('Error loading products');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchProducts(); }, []);

  const handleSubmit = async () => {
    if (!form.code || !form.name) return setError('All fields are required');
    try {
      if (editing) {
        await api.put(`/products/${editing}`, form);
      } else {
        await api.post('/products', form);
      }
      setForm({ code: '', name: '' });
      setEditing(null);
      setError('');
      fetchProducts();
    } catch (err) {
      setError(err.response?.data?.message || 'Error saving');
    }
  };

  const handleEdit = (product) => {
    setEditing(product.id);
    setForm({ code: product.code, name: product.name });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    try {
      await api.delete(`/products/${id}`);
      fetchProducts();
    } catch (err) {
      setError('Error deleting');
    }
  };

  const columns = [
    { key: 'code', label: 'Code' },
    { key: 'name', label: 'Name' },
    {
      key: 'actions', label: 'Actions',
      render: (row) => (
        <div style={{ display: 'flex', gap: '8px' }}>
          <button onClick={() => handleEdit(row)} style={styles.btnEdit}>Edit</button>
          <button onClick={() => handleDelete(row.id)} style={styles.btnDelete}>Delete</button>
        </div>
      )
    },
  ];

  return (
    <div>
      <h2>Products</h2>

      <div style={styles.form}>
        <input
          placeholder="Code"
          value={form.code}
          onChange={(e) => setForm({ ...form, code: e.target.value })}
          style={styles.input}
        />
        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          style={styles.input}
        />
        <button onClick={handleSubmit} style={styles.btnPrimary}>
          {editing ? 'Update' : 'Add'}
        </button>
        {editing && (
          <button onClick={() => { setEditing(null); setForm({ code: '', name: '' }); }} style={styles.btnSecondary}>
            Cancel
          </button>
        )}
      </div>

      {error && <p style={{ color: 'red' }}>{error}</p>}
      {loading ? <p>Loading...</p> : <Table columns={columns} data={products} />}
    </div>
  );
}

const styles = {
  form: {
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
  btnEdit: {
    padding: '4px 10px',
    backgroundColor: '#f0a500',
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

export default Products;