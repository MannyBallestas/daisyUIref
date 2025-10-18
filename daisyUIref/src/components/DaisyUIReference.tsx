import React, { useState } from 'react';

/**
 * Complete daisyUI 5 Component Reference
 * This file contains examples of every daisyUI component for reference and testing
 */

const DaisyUIReference: React.FC = () => {
  const [count, setCount] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-base-200 p-4">
      <div className="container mx-auto max-w-7xl space-y-12">
        
        {/* Header */}
        <div className="text-center">
          <h1 className="text-5xl font-bold text-primary mb-4">daisyUI 5 Component Reference</h1>
          <p className="text-lg text-base-content/70">Complete showcase of all daisyUI components</p>
        </div>

        {/* Navigation */}
        <div className="navbar bg-base-100 rounded-lg shadow-lg">
          <div className="navbar-start">
            <div className="dropdown">
              <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16"></path>
                </svg>
              </div>
              <ul className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow">
                <li><a>Item 1</a></li>
                <li><a>Item 2</a></li>
                <li><a>Item 3</a></li>
              </ul>
            </div>
            <a className="btn btn-ghost text-xl">daisyUI</a>
          </div>
          <div className="navbar-center hidden lg:flex">
            <ul className="menu menu-horizontal px-1">
              <li><a>Components</a></li>
              <li><a>Themes</a></li>
              <li><a>Docs</a></li>
            </ul>
          </div>
          <div className="navbar-end">
            <a className="btn btn-primary">Get Started</a>
          </div>
        </div>

        {/* Buttons Section */}
        <section className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <h2 className="card-title text-2xl mb-6">Buttons</h2>
            
            {/* Basic Buttons */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3">Basic Buttons</h3>
              <div className="flex flex-wrap gap-2">
                <button className="btn">Default</button>
                <button className="btn btn-neutral">Neutral</button>
                <button className="btn btn-primary">Primary</button>
                <button className="btn btn-secondary">Secondary</button>
                <button className="btn btn-accent">Accent</button>
                <button className="btn btn-ghost">Ghost</button>
                <button className="btn btn-link">Link</button>
              </div>
            </div>

            {/* Button Styles */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3">Button Styles</h3>
              <div className="flex flex-wrap gap-2">
                <button className="btn btn-outline">Outline</button>
                <button className="btn btn-outline btn-primary">Outline Primary</button>
                <button className="btn btn-soft btn-secondary">Soft Secondary</button>
                <button className="btn btn-active">Active</button>
                <button className="btn btn-disabled">Disabled</button>
              </div>
            </div>

            {/* Button Sizes */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3">Button Sizes</h3>
              <div className="flex flex-wrap items-center gap-2">
                <button className="btn btn-xs">XS</button>
                <button className="btn btn-sm">Small</button>
                <button className="btn btn-md">Medium</button>
                <button className="btn btn-lg">Large</button>
                <button className="btn btn-xl">XL</button>
              </div>
            </div>

            {/* Button Shapes */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3">Button Shapes</h3>
              <div className="flex flex-wrap gap-2">
                <button className="btn btn-wide">Wide</button>
                <button className="btn btn-block">Block</button>
                <button className="btn btn-circle">●</button>
                <button className="btn btn-square">□</button>
              </div>
            </div>
          </div>
        </section>

        {/* Form Elements */}
        <section className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <h2 className="card-title text-2xl mb-6">Form Elements</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Inputs */}
              <div>
                <h3 className="text-lg font-semibold mb-3">Inputs</h3>
                <div className="space-y-3">
                  <input type="text" placeholder="Default input" className="input input-bordered w-full" />
                  <input type="text" placeholder="Primary" className="input input-bordered input-primary w-full" />
                  <input type="text" placeholder="Secondary" className="input input-bordered input-secondary w-full" />
                  <input type="text" placeholder="Success" className="input input-bordered input-success w-full" />
                  <input type="text" placeholder="Warning" className="input input-bordered input-warning w-full" />
                  <input type="text" placeholder="Error" className="input input-bordered input-error w-full" />
                  <input type="text" placeholder="Ghost input" className="input input-ghost w-full" />
                </div>
              </div>

              {/* Selects */}
              <div>
                <h3 className="text-lg font-semibold mb-3">Select</h3>
                <div className="space-y-3">
                  <select className="select select-bordered w-full">
                    <option disabled selected>Pick your favorite Simpson</option>
                    <option>Homer</option>
                    <option>Marge</option>
                    <option>Bart</option>
                    <option>Lisa</option>
                    <option>Maggie</option>
                  </select>
                  <select className="select select-primary w-full">
                    <option disabled selected>Primary select</option>
                    <option>Option 1</option>
                    <option>Option 2</option>
                  </select>
                  <select className="select select-ghost w-full">
                    <option disabled selected>Ghost select</option>
                    <option>Option 1</option>
                    <option>Option 2</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Textarea */}
            <div className="mt-6">
              <h3 className="text-lg font-semibold mb-3">Textarea</h3>
              <div className="space-y-3">
                <textarea className="textarea textarea-bordered w-full" placeholder="Bio"></textarea>
                <textarea className="textarea textarea-primary w-full" placeholder="Primary textarea"></textarea>
                <textarea className="textarea textarea-ghost w-full" placeholder="Ghost textarea"></textarea>
              </div>
            </div>

            {/* Checkboxes and Radios */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              <div>
                <h3 className="text-lg font-semibold mb-3">Checkboxes</h3>
                <div className="space-y-2">
                  <div className="form-control">
                    <label className="label cursor-pointer justify-start gap-2">
                      <input type="checkbox" defaultChecked className="checkbox" />
                      <span className="label-text">Default</span>
                    </label>
                  </div>
                  <div className="form-control">
                    <label className="label cursor-pointer justify-start gap-2">
                      <input type="checkbox" defaultChecked className="checkbox checkbox-primary" />
                      <span className="label-text">Primary</span>
                    </label>
                  </div>
                  <div className="form-control">
                    <label className="label cursor-pointer justify-start gap-2">
                      <input type="checkbox" defaultChecked className="checkbox checkbox-secondary" />
                      <span className="label-text">Secondary</span>
                    </label>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-3">Radio Buttons</h3>
                <div className="space-y-2">
                  <div className="form-control">
                    <label className="label cursor-pointer justify-start gap-2">
                      <input type="radio" name="radio-example" className="radio" defaultChecked />
                      <span className="label-text">Default</span>
                    </label>
                  </div>
                  <div className="form-control">
                    <label className="label cursor-pointer justify-start gap-2">
                      <input type="radio" name="radio-example" className="radio radio-primary" />
                      <span className="label-text">Primary</span>
                    </label>
                  </div>
                  <div className="form-control">
                    <label className="label cursor-pointer justify-start gap-2">
                      <input type="radio" name="radio-example" className="radio radio-secondary" />
                      <span className="label-text">Secondary</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* Toggles and Range */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              <div>
                <h3 className="text-lg font-semibold mb-3">Toggle Switches</h3>
                <div className="space-y-2">
                  <div className="form-control">
                    <label className="label cursor-pointer justify-start gap-2">
                      <input type="checkbox" className="toggle" defaultChecked />
                      <span className="label-text">Default toggle</span>
                    </label>
                  </div>
                  <div className="form-control">
                    <label className="label cursor-pointer justify-start gap-2">
                      <input type="checkbox" className="toggle toggle-primary" defaultChecked />
                      <span className="label-text">Primary toggle</span>
                    </label>
                  </div>
                  <div className="form-control">
                    <label className="label cursor-pointer justify-start gap-2">
                      <input type="checkbox" className="toggle toggle-secondary" defaultChecked />
                      <span className="label-text">Secondary toggle</span>
                    </label>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-3">Range Slider</h3>
                <div className="space-y-4">
                  <input type="range" min={0} max="100" defaultValue="40" className="range" />
                  <input type="range" min={0} max="100" defaultValue="50" className="range range-primary" />
                  <input type="range" min={0} max="100" defaultValue="60" className="range range-secondary" />
                </div>
              </div>
            </div>

            {/* File Input */}
            <div className="mt-6">
              <h3 className="text-lg font-semibold mb-3">File Input</h3>
              <div className="space-y-3">
                <input type="file" className="file-input file-input-bordered w-full" />
                <input type="file" className="file-input file-input-bordered file-input-primary w-full" />
                <input type="file" className="file-input file-input-ghost w-full" />
              </div>
            </div>
          </div>
        </section>

        {/* Data Display */}
        <section className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <h2 className="card-title text-2xl mb-6">Data Display</h2>
            
            {/* Badges */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3">Badges</h3>
              <div className="flex flex-wrap gap-2">
                <span className="badge">Default</span>
                <span className="badge badge-neutral">Neutral</span>
                <span className="badge badge-primary">Primary</span>
                <span className="badge badge-secondary">Secondary</span>
                <span className="badge badge-accent">Accent</span>
                <span className="badge badge-info">Info</span>
                <span className="badge badge-success">Success</span>
                <span className="badge badge-warning">Warning</span>
                <span className="badge badge-error">Error</span>
                <span className="badge badge-outline">Outline</span>
                <span className="badge badge-lg">Large</span>
                <span className="badge badge-sm">Small</span>
                <span className="badge badge-xs">XS</span>
              </div>
            </div>

            {/* Progress */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3">Progress Bars</h3>
              <div className="space-y-3">
                <progress className="progress w-full" value="32" max="100"></progress>
                <progress className="progress progress-primary w-full" value="70" max="100"></progress>
                <progress className="progress progress-secondary w-full" value="90" max="100"></progress>
                <progress className="progress progress-accent w-full" value="45" max="100"></progress>
                <progress className="progress progress-info w-full" value="60" max="100"></progress>
                <progress className="progress progress-success w-full" value="80" max="100"></progress>
                <progress className="progress progress-warning w-full" value="30" max="100"></progress>
                <progress className="progress progress-error w-full" value="15" max="100"></progress>
              </div>
            </div>

            {/* Radial Progress */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3">Radial Progress</h3>
              <div className="flex flex-wrap gap-4">
                <div className="radial-progress" style={{"--value": 70} as React.CSSProperties} role="progressbar">70%</div>
                <div className="radial-progress text-primary" style={{"--value": 80} as React.CSSProperties} role="progressbar">80%</div>
                <div className="radial-progress text-secondary" style={{"--value": 90} as React.CSSProperties} role="progressbar">90%</div>
                <div className="radial-progress text-accent" style={{"--value": 60} as React.CSSProperties} role="progressbar">60%</div>
              </div>
            </div>

            {/* Loading */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3">Loading Indicators</h3>
              <div className="flex flex-wrap items-center gap-4">
                <span className="loading loading-spinner loading-xs"></span>
                <span className="loading loading-spinner loading-sm"></span>
                <span className="loading loading-spinner loading-md"></span>
                <span className="loading loading-spinner loading-lg"></span>
                <span className="loading loading-dots loading-lg"></span>
                <span className="loading loading-ring loading-lg"></span>
                <span className="loading loading-ball loading-lg"></span>
                <span className="loading loading-bars loading-lg"></span>
                <span className="loading loading-infinity loading-lg"></span>
              </div>
            </div>

            {/* Stats */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3">Stats</h3>
              <div className="stats shadow">
                <div className="stat">
                  <div className="stat-figure text-primary">
                    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z"></path>
                    </svg>
                  </div>
                  <div className="stat-title">Total Users</div>
                  <div className="stat-value">31K</div>
                  <div className="stat-desc">Jan 1st - Feb 1st</div>
                </div>
                <div className="stat">
                  <div className="stat-figure text-secondary">
                    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z"></path>
                    </svg>
                  </div>
                  <div className="stat-title">New Users</div>
                  <div className="stat-value">4,200</div>
                  <div className="stat-desc">↗︎ 400 (22%)</div>
                </div>
                <div className="stat">
                  <div className="stat-figure text-secondary">
                    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd"></path>
                    </svg>
                  </div>
                  <div className="stat-title">New Registers</div>
                  <div className="stat-value">1,200</div>
                  <div className="stat-desc">↘︎ 90 (14%)</div>
                </div>
              </div>
            </div>

            {/* Table */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3">Table</h3>
              <div className="overflow-x-auto">
                <table className="table table-zebra">
                  <thead>
                    <tr>
                      <th></th>
                      <th>Name</th>
                      <th>Job</th>
                      <th>Favorite Color</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th>1</th>
                      <td>Cy Ganderton</td>
                      <td>Quality Control Specialist</td>
                      <td>Blue</td>
                    </tr>
                    <tr>
                      <th>2</th>
                      <td>Hart Hagerty</td>
                      <td>Desktop Support Technician</td>
                      <td>Purple</td>
                    </tr>
                    <tr>
                      <th>3</th>
                      <td>Brice Swyre</td>
                      <td>Tax Accountant</td>
                      <td>Red</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Kbd */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3">Keyboard Keys</h3>
              <div className="flex flex-wrap gap-2">
                <kbd className="kbd">ctrl</kbd>
                +
                <kbd className="kbd">shift</kbd>
                +
                <kbd className="kbd">del</kbd>
              </div>
            </div>
          </div>
        </section>

        {/* Feedback */}
        <section className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <h2 className="card-title text-2xl mb-6">Feedback</h2>
            
            {/* Alerts */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3">Alerts</h3>
              <div className="space-y-3">
                <div className="alert">
                  <svg className="w-6 h-6 shrink-0 stroke-current" fill="none" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                  <span>New software update available.</span>
                </div>
                <div className="alert alert-info">
                  <svg className="w-6 h-6 shrink-0 stroke-current" fill="none" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                  <span>12 unread messages. Tap to see.</span>
                </div>
                <div className="alert alert-success">
                  <svg className="w-6 h-6 shrink-0 stroke-current" fill="none" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                  <span>Your purchase has been confirmed!</span>
                </div>
                <div className="alert alert-warning">
                  <svg className="w-6 h-6 shrink-0 stroke-current" fill="none" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.728-.833-2.498 0L3.316 16.5c-.77.833.192 2.5 1.732 2.5z"></path>
                  </svg>
                  <span>Warning: Invalid email address!</span>
                </div>
                <div className="alert alert-error">
                  <svg className="w-6 h-6 shrink-0 stroke-current" fill="none" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                  <span>Error! Task failed successfully.</span>
                </div>
              </div>
            </div>

            {/* Toast */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3">Toast (Demo)</h3>
              <div className="toast toast-top toast-end">
                <div className="alert alert-info">
                  <span>New message arrived.</span>
                </div>
              </div>
              <div className="toast toast-bottom toast-start">
                <div className="alert alert-success">
                  <span>Message sent successfully.</span>
                </div>
              </div>
            </div>

            {/* Rating */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3">Rating</h3>
              <div className="rating">
                <input type="radio" name="rating-1" className="mask mask-star" />
                <input type="radio" name="rating-1" className="mask mask-star" defaultChecked />
                <input type="radio" name="rating-1" className="mask mask-star" />
                <input type="radio" name="rating-1" className="mask mask-star" />
                <input type="radio" name="rating-1" className="mask mask-star" />
              </div>
            </div>

            {/* Modal */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3">Modal</h3>
              <button 
                className="btn btn-primary" 
                onClick={() => setModalOpen(true)}
              >
                Open Modal
              </button>
              {modalOpen && (
                <div className="modal modal-open">
                  <div className="modal-box">
                    <h3 className="font-bold text-lg">Hello!</h3>
                    <p className="py-4">Press ESC key or click the button below to close</p>
                    <div className="modal-action">
                      <button className="btn" onClick={() => setModalOpen(false)}>Close</button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Layout */}
        <section className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <h2 className="card-title text-2xl mb-6">Layout</h2>
            
            {/* Hero */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3">Hero</h3>
              <div className="hero bg-base-200 rounded-lg">
                <div className="hero-content text-center">
                  <div className="max-w-md">
                    <h1 className="text-3xl font-bold">Hello there</h1>
                    <p className="py-6">Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem quasi.</p>
                    <button className="btn btn-primary">Get Started</button>
                  </div>
                </div>
              </div>
            </div>

            {/* Cards */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3">Cards</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="card bg-base-100 shadow-xl">
                  <figure>
                    <img src="https://picsum.photos/400/200" alt="Placeholder" />
                  </figure>
                  <div className="card-body">
                    <h2 className="card-title">Card Title!</h2>
                    <p>If a dog chews shoes whose shoes does he choose?</p>
                    <div className="card-actions justify-end">
                      <button className="btn btn-primary">Buy Now</button>
                    </div>
                  </div>
                </div>

                <div className="card bg-base-100 shadow-xl">
                  <div className="card-body">
                    <h2 className="card-title">Card Title</h2>
                    <p>If a dog chews shoes whose shoes does he choose?</p>
                    <div className="card-actions justify-end">
                      <button className="btn btn-primary">Buy Now</button>
                    </div>
                  </div>
                </div>

                <div className="card bg-primary text-primary-content">
                  <div className="card-body">
                    <h2 className="card-title">Card Title</h2>
                    <p>If a dog chews shoes whose shoes does he choose?</p>
                    <div className="card-actions justify-end">
                      <button className="btn">Buy Now</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3">Divider</h3>
              <div className="divider">OR</div>
              <div className="divider divider-horizontal">OR</div>
            </div>

            {/* Breadcrumbs */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3">Breadcrumbs</h3>
              <div className="breadcrumbs text-sm">
                <ul>
                  <li><a>Home</a></li>
                  <li><a>Documents</a></li>
                  <li>Add Document</li>
                </ul>
              </div>
            </div>

            {/* Steps */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3">Steps</h3>
              <ul className="steps">
                <li className="step step-primary">Register</li>
                <li className="step step-primary">Choose plan</li>
                <li className="step">Purchase</li>
                <li className="step">Receive Product</li>
              </ul>
            </div>

            {/* Join */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3">Join</h3>
              <div className="join">
                <input className="input input-bordered join-item" placeholder="Email" />
                <select className="select select-bordered join-item">
                  <option disabled selected>Filter</option>
                  <option>Sci-fi</option>
                  <option>Drama</option>
                  <option>Action</option>
                </select>
                <div className="indicator">
                  <span className="indicator-item badge badge-secondary">new</span>
                  <button className="btn join-item">Search</button>
                </div>
              </div>
            </div>

            {/* Indicator */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3">Indicator</h3>
              <div className="flex gap-4">
                <div className="indicator">
                  <span className="indicator-item badge badge-secondary">99+</span>
                  <button className="btn">inbox</button>
                </div>
                <div className="indicator">
                  <span className="indicator-item badge">new</span>
                  <button className="btn">Messages</button>
                </div>
                <div className="indicator">
                  <span className="indicator-item indicator-top indicator-start badge badge-secondary">6</span>
                  <button className="btn">Notifications</button>
                </div>
              </div>
            </div>

            {/* Stack */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3">Stack</h3>
              <div className="stack">
                <div className="card shadow-md bg-primary text-primary-content">
                  <div className="card-body">
                    <h2 className="card-title">Notification 1</h2>
                    <p>You have 3 unread messages tap here to see.</p>
                  </div>
                </div>
                <div className="card shadow bg-primary text-primary-content">
                  <div className="card-body">
                    <h2 className="card-title">Notification 2</h2>
                    <p>You have 3 unread messages tap here to see.</p>
                  </div>
                </div>
                <div className="card shadow-sm bg-primary text-primary-content">
                  <div className="card-body">
                    <h2 className="card-title">Notification 3</h2>
                    <p>You have 3 unread messages tap here to see.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Navigation */}
        <section className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <h2 className="card-title text-2xl mb-6">Navigation</h2>
            
            {/* Menu */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3">Menu</h3>
              <ul className="menu bg-base-200 w-56 rounded-box">
                <li><a>Item 1</a></li>
                <li><a>Item 2</a></li>
                <li>
                  <details open>
                    <summary>Parent</summary>
                    <ul>
                      <li><a>Submenu 1</a></li>
                      <li><a>Submenu 2</a></li>
                    </ul>
                  </details>
                </li>
                <li><a>Item 3</a></li>
              </ul>
            </div>

            {/* Tabs */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3">Tabs</h3>
              <div className="tabs">
                <a className="tab">Tab 1</a>
                <a className="tab tab-active">Tab 2</a>
                <a className="tab">Tab 3</a>
              </div>
              <div className="tabs tabs-boxed">
                <a className="tab">Tab 1</a>
                <a className="tab tab-active">Tab 2</a>
                <a className="tab">Tab 3</a>
              </div>
            </div>

            {/* Pagination */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3">Pagination</h3>
              <div className="join">
                <button className="join-item btn">«</button>
                <button className="join-item btn">Page 22</button>
                <button className="join-item btn">»</button>
              </div>
            </div>

            {/* Dropdown */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3">Dropdown</h3>
              <div className="dropdown">
                <div tabIndex={0} role="button" className="btn m-1">Click</div>
                <ul tabIndex={0} className="dropdown-content menu bg-base-100 rounded-box z-[1] w-52 p-2 shadow">
                  <li><a>Item 1</a></li>
                  <li><a>Item 2</a></li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Mockups */}
        <section className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <h2 className="card-title text-2xl mb-6">Mockups</h2>
            
            {/* Browser Mockup */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3">Browser Mockup</h3>
              <div className="mockup-browser bg-base-300 border">
                <div className="mockup-browser-toolbar">
                  <div className="input">https://daisyui.com</div>
                </div>
                <div className="bg-base-200 flex justify-center px-4 py-16">Hello!</div>
              </div>
            </div>

            {/* Phone Mockup */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3">Phone Mockup</h3>
              <div className="mockup-phone">
                <div className="camera"></div>
                <div className="display">
                  <div className="artboard artboard-demo phone-1">Hi.</div>
                </div>
              </div>
            </div>

            {/* Code Mockup */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3">Code Mockup</h3>
              <div className="mockup-code">
                <pre data-prefix="$"><code>npm i daisyui</code></pre>
                <pre data-prefix=">" className="text-warning"><code>installing...</code></pre>
                <pre data-prefix=">" className="text-success"><code>Done!</code></pre>
              </div>
            </div>

            {/* Window Mockup */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3">Window Mockup</h3>
              <div className="mockup-window bg-base-300 border">
                <div className="bg-base-200 flex justify-center px-4 py-16">Hello!</div>
              </div>
            </div>
          </div>
        </section>

        {/* Utility Components */}
        <section className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <h2 className="card-title text-2xl mb-6">Utility Components</h2>
            
            {/* Avatar */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3">Avatar</h3>
              <div className="flex gap-4">
                <div className="avatar">
                  <div className="w-24 rounded-full">
                    <img src="https://picsum.photos/100/100" />
                  </div>
                </div>
                <div className="avatar online">
                  <div className="w-24 rounded-full">
                    <img src="https://picsum.photos/100/100" />
                  </div>
                </div>
                <div className="avatar offline">
                  <div className="w-24 rounded-full">
                    <img src="https://picsum.photos/100/100" />
                  </div>
                </div>
                <div className="avatar placeholder">
                  <div className="bg-neutral text-neutral-content w-24 rounded-full">
                    <span className="text-3xl">K</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Mask */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3">Mask</h3>
              <div className="flex gap-4">
                <img src="https://picsum.photos/100/100" className="mask mask-squircle" />
                <img src="https://picsum.photos/100/100" className="mask mask-heart" />
                <img src="https://picsum.photos/100/100" className="mask mask-hexagon" />
                <img src="https://picsum.photos/100/100" className="mask mask-triangle" />
                <img src="https://picsum.photos/100/100" className="mask mask-circle" />
                <img src="https://picsum.photos/100/100" className="mask mask-star" />
              </div>
            </div>

            {/* Skeleton */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3">Skeleton</h3>
              <div className="flex w-52 flex-col gap-4">
                <div className="flex items-center gap-4">
                  <div className="skeleton h-16 w-16 shrink-0 rounded-full"></div>
                  <div className="flex flex-col gap-4">
                    <div className="skeleton h-4 w-20"></div>
                    <div className="skeleton h-4 w-28"></div>
                  </div>
                </div>
                <div className="skeleton h-32 w-full"></div>
              </div>
            </div>

            {/* Swap */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3">Swap</h3>
              <label className="swap">
                <input type="checkbox" />
                <div className="swap-on fill-current">😈</div>
                <div className="swap-off fill-current">😇</div>
              </label>
            </div>

            {/* Theme Controller */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3">Theme Controller</h3>
              <input type="checkbox" value="synthwave" className="toggle theme-controller" />
            </div>

            {/* Countdown */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3">Countdown</h3>
              <span className="countdown font-mono text-6xl">
                <span style={{"--value": 15} as React.CSSProperties}></span>:
                <span style={{"--value": 10} as React.CSSProperties}></span>:
                <span style={{"--value": 24} as React.CSSProperties}></span>
              </span>
            </div>

            {/* Diff */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3">Diff</h3>
              <figure className="diff aspect-[16/9]">
                <div className="diff-item-1">
                  <img alt="daisy" src="https://picsum.photos/400/300" />
                </div>
                <div className="diff-item-2">
                  <img alt="daisy" src="https://picsum.photos/400/300?grayscale" />
                </div>
                <div className="diff-resizer"></div>
              </figure>
            </div>
          </div>        </section>

        {/* Accordions/Collapse */}
        <section className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <h2 className="card-title text-2xl mb-6">Accordions (Collapse)</h2>
            
            {/* Basic Accordion */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3">Basic Accordion</h3>
              <div className="space-y-2">
                <div className="collapse collapse-arrow bg-base-200">
                  <input type="radio" name="my-accordion-1" defaultChecked />
                  <div className="collapse-title text-xl font-medium">Click to open this one and close others</div>
                  <div className="collapse-content">
                    <p>This is the content of the first accordion item. Only one can be open at a time when using radio inputs.</p>
                  </div>
                </div>
                <div className="collapse collapse-arrow bg-base-200">
                  <input type="radio" name="my-accordion-1" />
                  <div className="collapse-title text-xl font-medium">Click to open this one</div>
                  <div className="collapse-content">
                    <p>This is the content of the second accordion item.</p>
                  </div>
                </div>
                <div className="collapse collapse-arrow bg-base-200">
                  <input type="radio" name="my-accordion-1" />
                  <div className="collapse-title text-xl font-medium">Click to open this one</div>
                  <div className="collapse-content">
                    <p>This is the content of the third accordion item.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Accordion Styles */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3">Accordion Styles</h3>
              <div className="space-y-2">
                <div className="collapse collapse-arrow bg-base-200">
                  <input type="radio" name="style-accordion" defaultChecked />
                  <div className="collapse-title text-xl font-medium">Arrow Style (default)</div>
                  <div className="collapse-content">
                    <p>This accordion uses the arrow style indicator.</p>
                  </div>
                </div>
                <div className="collapse collapse-plus bg-base-200">
                  <input type="radio" name="style-accordion" />
                  <div className="collapse-title text-xl font-medium">Plus Style</div>
                  <div className="collapse-content">
                    <p>This accordion uses the plus/minus style indicator.</p>
                  </div>
                </div>
                <div className="collapse bg-base-200">
                  <input type="radio" name="style-accordion" />
                  <div className="collapse-title text-xl font-medium">No Icon</div>
                  <div className="collapse-content">
                    <p>This accordion has no visual indicator.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Checkbox Accordion (Multiple Open) */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3">Multiple Open (Checkbox)</h3>
              <div className="space-y-2">
                <div className="collapse collapse-arrow bg-base-200">
                  <input type="checkbox" defaultChecked />
                  <div className="collapse-title text-xl font-medium">This can be open</div>
                  <div className="collapse-content">
                    <p>When using checkboxes, multiple accordions can be open at the same time.</p>
                  </div>
                </div>
                <div className="collapse collapse-arrow bg-base-200">
                  <input type="checkbox" />
                  <div className="collapse-title text-xl font-medium">This can also be open</div>
                  <div className="collapse-content">
                    <p>Both of these can be open simultaneously.</p>
                  </div>
                </div>
                <div className="collapse collapse-arrow bg-base-200">
                  <input type="checkbox" />
                  <div className="collapse-title text-xl font-medium">And this one too</div>
                  <div className="collapse-content">
                    <p>All three can be open at once with checkbox inputs.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Always Open/Closed */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3">Force Open/Closed</h3>
              <div className="space-y-2">
                <div className="collapse collapse-open collapse-arrow bg-base-200">
                  <div className="collapse-title text-xl font-medium">Always Open</div>
                  <div className="collapse-content">
                    <p>This accordion is forced to stay open using collapse-open class.</p>
                  </div>
                </div>
                <div className="collapse collapse-close collapse-arrow bg-base-200">
                  <div className="collapse-title text-xl font-medium">Always Closed</div>
                  <div className="collapse-content">
                    <p>This accordion is forced to stay closed using collapse-close class.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Details/Summary Accordion */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3">Details/Summary (Native HTML)</h3>
              <div className="space-y-2">
                <details className="collapse collapse-arrow bg-base-200">
                  <summary className="collapse-title text-xl font-medium">
                    Native HTML Details Element
                  </summary>
                  <div className="collapse-content">
                    <p>This uses the native HTML details/summary elements for accessibility.</p>
                  </div>
                </details>
                <details className="collapse collapse-plus bg-base-200" open>
                  <summary className="collapse-title text-xl font-medium">
                    Open by Default
                  </summary>
                  <div className="collapse-content">
                    <p>This details element is open by default using the 'open' attribute.</p>
                  </div>
                </details>
              </div>
            </div>

            {/* Custom Content */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3">Rich Content</h3>
              <div className="collapse collapse-arrow bg-base-200">
                <input type="checkbox" />
                <div className="collapse-title text-xl font-medium">Accordion with Rich Content</div>
                <div className="collapse-content">
                  <div className="space-y-4">
                    <p>Accordions can contain any type of content:</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="card bg-base-100 shadow">
                        <div className="card-body p-4">
                          <h4 className="card-title text-sm">Card inside accordion</h4>
                          <p className="text-xs">Cards work great inside accordions</p>
                        </div>
                      </div>
                      <div className="stats bg-base-100 shadow">
                        <div className="stat p-4">
                          <div className="stat-title text-xs">Stats</div>
                          <div className="stat-value text-lg">89%</div>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button className="btn btn-primary btn-sm">Action</button>
                      <button className="btn btn-outline btn-sm">Cancel</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Counter Example */}
        <section className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <h2 className="card-title text-2xl mb-6">Interactive Example</h2>
            <div className="text-center">
              <div className="stat">
                <div className="stat-title">Counter Value</div>
                <div className="stat-value text-primary">{count}</div>
              </div>
              <div className="flex gap-2 justify-center mt-4">
                <button 
                  className="btn btn-outline btn-error" 
                  onClick={() => setCount(count - 1)}
                >
                  Decrease
                </button>
                <button 
                  className="btn btn-outline btn-warning" 
                  onClick={() => setCount(0)}
                >
                  Reset
                </button>
                <button 
                  className="btn btn-outline btn-success" 
                  onClick={() => setCount(count + 1)}
                >
                  Increase
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="footer footer-center p-10 bg-base-200 text-base-content rounded">
          <nav className="grid grid-flow-col gap-4">
            <a className="link link-hover">About us</a>
            <a className="link link-hover">Contact</a>
            <a className="link link-hover">Jobs</a>
            <a className="link link-hover">Press kit</a>
          </nav>
          <nav>
            <div className="grid grid-flow-col gap-4">
              <a><svg className="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"></path></svg></a>
              <a><svg className="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"></path></svg></a>
              <a><svg className="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"></path></svg></a>
            </div>
          </nav>
          <aside>
            <p>Copyright © 2025 - daisyUI Component Reference by Your Name</p>
          </aside>
        </footer>

      </div>
    </div>
  );
};

export default DaisyUIReference;
