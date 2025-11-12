
import React from 'react';
import Dashboard from './components/Dashboard';

function App() {
  return (
    <div className="min-h-screen bg-gray-extralight dark:bg-gray-dark text-gray-800 dark:text-gray-200 font-sans">
      <header className="bg-white dark:bg-gray-800 shadow-md">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 flex items-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-brand-primary" viewBox="0 0 20 20" fill="currentColor">
            <path d="M8.433 7.418c.158-.103.346-.196.567-.267v1.698a2.5 2.5 0 00-1.134 0v-1.43z" />
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.5 4.5 0 00-1.876.763.5.5 0 00.254.942 3.5 3.5 0 011.622-.592v2.654a2.5 2.5 0 00-1.134 0V9.5a.5.5 0 00-1 0v1.43a2.5 2.5 0 001.134 0v1.43a.5.5 0 001 0V10.93a3.5 3.5 0 011.876-.763.5.5 0 00.254-.942A4.5 4.5 0 0011 8.168V5z" clipRule="evenodd" />
          </svg>
          <h1 className="text-3xl font-bold ml-3">Quewin Loans Tracker</h1>
        </div>
      </header>
      <main>
        <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <Dashboard />
        </div>
      </main>
    </div>
  );
}

export default App;
