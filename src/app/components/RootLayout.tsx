import { Outlet } from 'react-router';
import Navigation from './Navigation';
import Footer from './Footer';

export default function RootLayout() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
