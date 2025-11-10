import { Outlet } from 'react-router-dom';

export const AppLayout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-gray-800 text-white p-4">
        <h1 className="text-xl">Cake Catalog</h1>
      </header>
      <main className="flex-grow p-4">
        <Outlet />
      </main>
      <footer className="bg-gray-200 p-4 text-center">
        <p>&copy; 2024 Cake Catalog. All rights reserved.</p>
      </footer>
    </div>
  );
};
