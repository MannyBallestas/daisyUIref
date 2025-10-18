import React, { useState } from 'react'
import ReactDOM from 'react-dom/client'
import QuickReference from './components/QuickReference'
import DaisyUIReference from './components/DaisyUIReference'
import './style.css'

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<'quick' | 'complete'>('quick');

  return (
    <div>
      {/* Navigation */}
      <div className="navbar bg-base-300 shadow-lg">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
              </svg>
            </div>
            <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52">
              <li><button onClick={() => setCurrentView('quick')} className={currentView === 'quick' ? 'active' : ''}>Quick Reference</button></li>
              <li><button onClick={() => setCurrentView('complete')} className={currentView === 'complete' ? 'active' : ''}>Complete Reference</button></li>
            </ul>
          </div>
          <a className="btn btn-ghost text-xl">daisyUI Reference</a>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            <li><button onClick={() => setCurrentView('quick')} className={`btn btn-ghost ${currentView === 'quick' ? 'btn-active' : ''}`}>Quick Reference</button></li>
            <li><button onClick={() => setCurrentView('complete')} className={`btn btn-ghost ${currentView === 'complete' ? 'btn-active' : ''}`}>Complete Reference</button></li>
          </ul>
        </div>
        <div className="navbar-end">
          <a href="https://daisyui.com/" target="_blank" className="btn btn-ghost">Official Docs</a>
        </div>
      </div>

      {/* Content */}
      {currentView === 'quick' ? <QuickReference /> : <DaisyUIReference />}
    </div>
  );
};

ReactDOM.createRoot(document.getElementById('app')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
