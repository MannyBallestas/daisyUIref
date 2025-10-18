import React from 'react';

/**
 * Quick daisyUI Component Reference
 * A condensed reference showing the most commonly used components
 */

const QuickReference: React.FC = () => {
  return (
    <div className="min-h-screen bg-base-100 p-6">
      <div className="container mx-auto max-w-6xl">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-primary mb-2">daisyUI Quick Reference</h1>
          <p className="text-base-content/70">Essential components and their syntax</p>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Buttons */}
          <div className="card bg-base-200 shadow-lg">
            <div className="card-body">
              <h2 className="card-title text-xl">🔘 Buttons</h2>
              <div className="space-y-3">
                <div className="flex flex-wrap gap-2">
                  <button className="btn btn-sm">Default</button>
                  <button className="btn btn-primary btn-sm">Primary</button>
                  <button className="btn btn-secondary btn-sm">Secondary</button>
                  <button className="btn btn-accent btn-sm">Accent</button>
                </div>
                <div className="mockup-code text-xs">
                  <pre><code>{`<button className="btn btn-primary">Primary</button>`}</code></pre>
                </div>
              </div>
            </div>
          </div>

          {/* Form Inputs */}
          <div className="card bg-base-200 shadow-lg">
            <div className="card-body">
              <h2 className="card-title text-xl">📝 Form Inputs</h2>
              <div className="space-y-3">
                <input type="text" placeholder="Input field" className="input input-bordered input-sm w-full" />
                <select className="select select-bordered select-sm w-full">
                  <option>Select option</option>
                </select>
                <div className="mockup-code text-xs">
                  <pre><code>{`<input className="input input-bordered" />`}</code></pre>
                </div>
              </div>
            </div>
          </div>

          {/* Alerts */}
          <div className="card bg-base-200 shadow-lg">
            <div className="card-body">
              <h2 className="card-title text-xl">⚠️ Alerts</h2>
              <div className="space-y-2">
                <div className="alert alert-info py-2">
                  <span className="text-sm">Info alert</span>
                </div>
                <div className="alert alert-success py-2">
                  <span className="text-sm">Success alert</span>
                </div>
                <div className="mockup-code text-xs">
                  <pre><code>{`<div className="alert alert-success">Success!</div>`}</code></pre>
                </div>
              </div>
            </div>
          </div>

          {/* Cards */}
          <div className="card bg-base-200 shadow-lg">
            <div className="card-body">
              <h2 className="card-title text-xl">🎴 Cards</h2>
              <div className="space-y-3">
                <div className="card bg-base-100 shadow-sm">
                  <div className="card-body p-4">
                    <h3 className="card-title text-sm">Card Title</h3>
                    <p className="text-xs">Card content here</p>
                  </div>
                </div>
                <div className="mockup-code text-xs">
                  <pre><code>{`<div className="card bg-base-100 shadow-xl">
  <div className="card-body">
    <h2 className="card-title">Title</h2>
  </div>
</div>`}</code></pre>
                </div>
              </div>
            </div>
          </div>

          {/* Badges */}
          <div className="card bg-base-200 shadow-lg">
            <div className="card-body">
              <h2 className="card-title text-xl">🏷️ Badges</h2>
              <div className="space-y-3">
                <div className="flex flex-wrap gap-1">
                  <span className="badge badge-neutral badge-sm">Neutral</span>
                  <span className="badge badge-primary badge-sm">Primary</span>
                  <span className="badge badge-secondary badge-sm">Secondary</span>
                  <span className="badge badge-outline badge-sm">Outline</span>
                </div>
                <div className="mockup-code text-xs">
                  <pre><code>{`<span className="badge badge-primary">Badge</span>`}</code></pre>
                </div>
              </div>
            </div>
          </div>

          {/* Progress */}
          <div className="card bg-base-200 shadow-lg">
            <div className="card-body">
              <h2 className="card-title text-xl">📊 Progress</h2>
              <div className="space-y-3">
                <progress className="progress progress-primary w-full" value="70" max="100"></progress>
                <div className="radial-progress text-primary" style={{"--value": 70} as React.CSSProperties}>70%</div>
                <div className="mockup-code text-xs">
                  <pre><code>{`<progress className="progress progress-primary" value="70" max="100" />`}</code></pre>
                </div>
              </div>
            </div>
          </div>

          {/* Loading */}
          <div className="card bg-base-200 shadow-lg">
            <div className="card-body">
              <h2 className="card-title text-xl">⏳ Loading</h2>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="loading loading-spinner loading-sm"></span>
                  <span className="loading loading-dots loading-sm"></span>
                  <span className="loading loading-ring loading-sm"></span>
                  <span className="loading loading-bars loading-sm"></span>
                </div>
                <div className="mockup-code text-xs">
                  <pre><code>{`<span className="loading loading-spinner"></span>`}</code></pre>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="card bg-base-200 shadow-lg">
            <div className="card-body">
              <h2 className="card-title text-xl">🧭 Navigation</h2>
              <div className="space-y-3">
                <div className="tabs">
                  <a className="tab tab-active tab-sm">Tab 1</a>
                  <a className="tab tab-sm">Tab 2</a>
                  <a className="tab tab-sm">Tab 3</a>
                </div>
                <ul className="menu menu-horizontal bg-base-100 rounded-box p-2">
                  <li><a className="text-xs">Item 1</a></li>
                  <li><a className="text-xs">Item 2</a></li>
                </ul>
                <div className="mockup-code text-xs">
                  <pre><code>{`<div className="tabs">
  <a className="tab tab-active">Tab 1</a>
</div>`}</code></pre>
                </div>
              </div>
            </div>
          </div>

          {/* Accordions/Collapse */}
          <div className="card bg-base-200 shadow-lg">
            <div className="card-body">
              <h2 className="card-title text-xl">📂 Accordions</h2>
              <div className="space-y-2">
                <div className="collapse collapse-arrow bg-base-100">
                  <input type="radio" name="my-accordion-2" defaultChecked />
                  <div className="collapse-title text-sm font-medium">Click to open this one</div>
                  <div className="collapse-content">
                    <p className="text-xs">Content goes here</p>
                  </div>
                </div>
                <div className="collapse collapse-plus bg-base-100">
                  <input type="radio" name="my-accordion-2" />
                  <div className="collapse-title text-sm font-medium">Plus style accordion</div>
                  <div className="collapse-content">
                    <p className="text-xs">More content here</p>
                  </div>
                </div>
                <div className="mockup-code text-xs">
                  <pre><code>{`<div className="collapse collapse-arrow">
  <input type="radio" name="accordion" />
  <div className="collapse-title">Title</div>
  <div className="collapse-content">Content</div>
</div>`}</code></pre>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Color System Reference */}
        <div className="card bg-base-200 shadow-lg mt-8">
          <div className="card-body">
            <h2 className="card-title text-2xl mb-4">🎨 Color System</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
              {[
                'primary', 'secondary', 'accent', 'neutral',
                'base-100', 'base-200', 'base-300', 'base-content',
                'info', 'success', 'warning', 'error'
              ].map(color => (
                <div key={color} className="text-center">
                  <div className={`w-full h-12 rounded bg-${color} mb-2`}></div>
                  <code className="text-xs">{color}</code>
                </div>
              ))}
            </div>
            <div className="mockup-code text-xs mt-4">
              <pre><code>{`// Use semantic colors for theming
bg-primary text-primary-content
bg-success text-success-content
bg-base-100 text-base-content`}</code></pre>
            </div>
          </div>
        </div>

        {/* Responsive Classes */}
        <div className="card bg-base-200 shadow-lg mt-8">
          <div className="card-body">
            <h2 className="card-title text-2xl mb-4">📱 Responsive Design</h2>
            <div className="mockup-code">
              <pre><code>{`// Responsive button groups
<div className="btn-group btn-group-vertical lg:btn-group-horizontal">

// Responsive grids  
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">

// Responsive navbar
<div className="navbar-start lg:navbar-center">

// Responsive cards
<div className="card card-compact md:card-normal">

// Responsive menus
<ul className="menu menu-vertical lg:menu-horizontal">`}</code></pre>
            </div>
          </div>
        </div>

        {/* Common Patterns */}
        <div className="card bg-base-200 shadow-lg mt-8">
          <div className="card-body">
            <h2 className="card-title text-2xl mb-4">🔧 Common Patterns</h2>
            <div className="mockup-code">
              <pre><code>{`// Hero Section
<div className="hero bg-base-200">
  <div className="hero-content text-center">
    <div className="max-w-md">
      <h1 className="text-5xl font-bold">Hello there</h1>
      <p className="py-6">Description text</p>
      <button className="btn btn-primary">Get Started</button>
    </div>
  </div>
</div>

// Modal
<button onClick={() => setModalOpen(true)} className="btn">Open Modal</button>
{modalOpen && (
  <div className="modal modal-open">
    <div className="modal-box">
      <h3 className="font-bold text-lg">Title</h3>
      <p className="py-4">Content</p>
      <div className="modal-action">
        <button className="btn" onClick={() => setModalOpen(false)}>Close</button>
      </div>
    </div>
  </div>
)}

// Join (Input Group)
<div className="join">
  <input className="input input-bordered join-item" placeholder="Email" />
  <button className="btn btn-primary join-item">Subscribe</button>
</div>

// Stats
<div className="stats shadow">
  <div className="stat">
    <div className="stat-title">Total Users</div>
    <div className="stat-value">31K</div>
    <div className="stat-desc">Jan 1st - Feb 1st</div>
  </div>
</div>`}</code></pre>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 text-base-content/60">
          <p>For complete documentation, visit <a href="https://daisyui.com/" className="link link-primary">daisyui.com</a></p>
        </div>

      </div>
    </div>
  );
};

export default QuickReference;
