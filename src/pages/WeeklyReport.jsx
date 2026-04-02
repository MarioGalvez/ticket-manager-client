import { useState } from 'react';
import api from '../api/axios';

function WeeklyReport() {
  const [week, setWeek] = useState('');
  const [year, setYear] = useState('2023');
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchReport = async () => {
    if (!week || !year) return setError('Enter week and year');
    setLoading(true);
    setError('');
    try {
      const res = await api.get(`/reports/weekly?week=${week}&year=${year}`);
      setReport(res.data.data);
    } catch (err) {
      setError('Error loading report');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Weekly Payment Report</h2>

      <div style={styles.filters}>
        <input
          type="number"
          placeholder="Week (1-52)"
          value={week}
          min={1}
          max={52}
          onChange={(e) => setWeek(e.target.value)}
          style={styles.input}
        />
        <input
          type="number"
          placeholder="Year"
          value={year}
          onChange={(e) => setYear(e.target.value)}
          style={styles.input}
        />
        <button onClick={fetchReport} style={styles.btnPrimary}>Generate report</button>
      </div>

      {error && <p style={{ color: 'red' }}>{error}</p>}
      {loading && <p>Cargando...</p>}

      {report && (
        <div>
          <p style={styles.meta}>
            Week {report.week} — {report.startDate?.slice(0, 10)} to {report.endDate?.slice(0, 10)}
          </p>

          {report.suppliers.length === 0 && <p>No tickets for this week.</p>}

          {report.suppliers.map((entry) => (
            <div key={entry.supplier.id} style={styles.card}>
              <div style={styles.cardHeader}>
                <span>{entry.supplier.name}</span>
                <span style={styles.totalBadge}>Total: ${Number(entry.totalAmount).toFixed(2)}</span>
              </div>

              {entry.tickets.map((ticket, i) => (
                <div key={i} style={styles.ticket}>
                  <p style={styles.ticketHeader}>
                    Ticket {ticket.code} — {ticket.date} — {ticket.land}
                  </p>
                  <table style={styles.table}>
                    <thead>
                      <tr>
                        <th style={styles.th}>Product</th>
                        <th style={styles.th}>Quantity</th>
                        <th style={styles.th}>Price</th>
                        <th style={styles.th}>Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {ticket.items.map((item, j) => (
                        <tr key={j}>
                          <td style={styles.td}>{item.product}</td>
                          <td style={styles.td}>{item.total_qty}</td>
                          <td style={styles.td}>${item.price}</td>
                          <td style={styles.td}>${Number(item.total).toFixed(2)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <p style={styles.ticketTotal}>Ticket subtotal: ${ticket.ticketTotal.toFixed(2)}</p>
                </div>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  filters: {
    display: 'flex',
    gap: '10px',
    marginBottom: '20px'
  },
  input: {
    padding: '8px 12px',
    borderRadius: '4px',
    border: '1px solid #ccc',
    fontSize: '14px',
    width: '160px'
  },
  btnPrimary: {
    padding: '8px 16px',
    backgroundColor: '#f0a500',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer'
  },
  meta: {
    color: '#f8f8f8',
    marginBottom: '16px'
  },
  card: {
    border: '1px solid #ddd',
    borderRadius: '8px',
    marginBottom: '24px',
    overflow: 'hidden'
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#1e1e2e',
    color: 'white',
    padding: '12px 16px',
    fontWeight: 'bold'
  },
  totalBadge: {
    backgroundColor: '#f0a500',
    color: 'white',
    padding: '4px 10px',
    borderRadius: '12px',
    fontSize: '13px'
  },
  ticket: {
    padding: '12px 16px',
    borderTop: '1px solid #eee'
  },
  ticketHeader: {
    fontWeight: 'bold',
    marginBottom: '8px',
    color: '#ffffff'
  },
  ticketTotal: {
    textAlign: 'right',
    fontWeight: 'bold',
    marginTop: '8px',
    color: '#ffffff'
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    fontSize: '13px'
  },
  th: {
    backgroundColor: '#f5f5f5',
    padding: '8px 12px',
    textAlign: 'left',
    borderBottom: '1px solid #ddd',
    color: '#000000'
  },
  td: {
    padding: '8px 12px',
    borderBottom: '1px solid #f0f0f0'
  },
};

export default WeeklyReport;