import React from 'react';
import Navbar from '../components/Navbar';

export default function MainLayout({ children }) {
  return (
    <div id="top" className="flex min-h-screen flex-col bg-slate-950 text-slate-100">
      <Navbar />
      <main className="flex-1">{children}</main>
      <footer className="border-t border-slate-800/80 bg-slate-950 py-8 text-center text-sm text-slate-400">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p>TeamSync AI &mdash; TBI-GEU Winter Internship 2026</p>
        </div>
      </footer>
    </div>
  );
}
