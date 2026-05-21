import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

export default function AppLayout() {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <div className="min-h-screen flex flex-col bg-white text-ink">
      {!isHome && <Header />}
      <main className="flex-grow flex flex-col">
        <Outlet />
      </main>
      {!isHome && <Footer />}
    </div>
  );
}
