import { Outlet } from 'react-router-dom';
import Navbar from './Navbar'; 
import Footer from './Footer';

function DefaultLayout() {
  return (
    <div className="site-root" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <main style={{ flex: 1 }}>
        <Outlet /> 
      </main>
      <Footer />
    </div>
  );
}

export default DefaultLayout;