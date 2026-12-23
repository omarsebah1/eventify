import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

export default function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F3F0E8] text-[#272B29]">
      <Navbar />
      <main className="mx-auto w-full max-w-[1280px] flex-1 px-5 md:px-12">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}