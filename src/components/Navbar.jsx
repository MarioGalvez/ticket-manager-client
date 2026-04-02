import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav style={styles.nav}>
      <span style={styles.brand}>Ticket Manager</span>
      <div style={styles.links}>
        <Link to="/" style={styles.link}>Tickets</Link>
        <Link to="/suppliers" style={styles.link}>Suppliers</Link>
        <Link to="/products" style={styles.link}>Products</Link>
        <Link to="/weekly-report" style={styles.link}>Weekly Report</Link>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '12px 24px',
    backgroundColor: '#1e1e2e',
    color: 'white',
  
  },
  brand: {
    fontWeight: 'bold',
    fontSize: '18px',
  },
  links: {
    display: 'flex',
    gap: '24px',
  },
  link: {
    color: 'white',
    textDecoration: 'none',
    fontSize: '14px',
  },
};

export default Navbar;