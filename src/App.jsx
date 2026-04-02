import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Tickets from './pages/Tickets';
import Suppliers from './pages/Suppliers';
import Products from './pages/Products';
import WeeklyReport from './pages/WeeklyReport';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div style={{ padding: '24px' }}>
        <Routes>
          <Route path="/" element={<Tickets />} />
          <Route path="/suppliers" element={<Suppliers />} />
          <Route path="/products" element={<Products />} />
          <Route path="/weekly-report" element={<WeeklyReport />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
