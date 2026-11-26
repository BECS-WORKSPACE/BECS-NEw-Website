import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import ProjectDetails from './pages/ProjectDetails';
import Ecommerce from './pages/Ecommerce';
import Admin from './pages/Admin';
import Login from './pages/Login';
import Contact from './pages/Contact';
import { Toaster } from 'react-hot-toast';
import { ThemeProvider } from './context/ThemeContext';
import './index.css';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3500,
            style: {
              borderRadius: '12px',
              background: '#ffffff',
              color: '#334155',
              border: '1px solid #e2e8f0',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.08)',
              fontFamily: "'Manrope', system-ui, sans-serif",
              fontSize: '14px',
              padding: '12px 16px',
            },
            success: {
              style: { border: '1px solid #bbf7d0' },
              iconTheme: { primary: '#16a34a', secondary: '#f0fdf4' },
            },
            error: {
              style: { border: '1px solid #fecdd3' },
              iconTheme: { primary: '#e6223b', secondary: '#fff5f5' },
            },
          }}
        />
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/project/:id" element={<ProjectDetails />} />
          <Route path="/ecommerce" element={<Ecommerce />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/login" element={<Login />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
