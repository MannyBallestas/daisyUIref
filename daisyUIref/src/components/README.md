# daisyUI Component Reference Files

This directory contains comprehensive reference files showcasing every daisyUI component with examples and code snippets.

## 📁 Files Overview

### 🎯 `QuickReference.tsx`
A condensed, easy-to-navigate reference showing the most commonly used daisyUI components:
- Essential components with live examples
- Code snippets for each component
- Color system reference
- Responsive design patterns
- Common usage patterns

**Best for**: Quick lookups, learning basics, code copying

### 📚 `DaisyUIReference.tsx`
A comprehensive showcase of every single daisyUI component:
- Complete component library
- All variants and modifiers
- Interactive examples
- Real-world usage scenarios
- Full documentation

**Best for**: Complete reference, testing components, comprehensive examples

## 🚀 Usage

### In Your App
```tsx
import { QuickReference, DaisyUIReference } from './components';

// Use in your component
<QuickReference />
// or
<DaisyUIReference />
```

### Navigation
The main App.tsx includes a navigation system to switch between:
- **Demo**: Original Vite + React + daisyUI showcase
- **Quick Reference**: Condensed component reference
- **Full Reference**: Complete component library

## 🎨 Component Categories

### Form Elements
- **Buttons**: All styles, sizes, colors, and modifiers
- **Inputs**: Text, email, password, with all variants
- **Select**: Dropdown selects with styling options
- **Textarea**: Multi-line text input
- **Checkbox**: Binary selection with colors
- **Radio**: Single selection from groups
- **Toggle**: Switch-style checkboxes
- **Range**: Slider inputs
- **File Input**: File upload styling

### Data Display
- **Badges**: Status indicators and labels
- **Progress**: Linear progress bars
- **Radial Progress**: Circular progress indicators
- **Loading**: Various loading animations
- **Stats**: Data visualization blocks
- **Table**: Styled data tables
- **Kbd**: Keyboard key styling

### Feedback
- **Alerts**: Informational messages
- **Toast**: Floating notifications
- **Rating**: Star rating systems
- **Modal**: Dialog boxes and overlays

### Layout
- **Hero**: Landing page headers
- **Cards**: Content containers
- **Divider**: Section separators
- **Breadcrumbs**: Navigation trails
- **Steps**: Process indicators
- **Join**: Grouped elements
- **Indicator**: Corner badges
- **Stack**: Layered elements
- **Accordion/Collapse**: Expandable content sections

### Navigation
- **Navbar**: Top navigation bars
- **Menu**: Vertical/horizontal menus
- **Tabs**: Tabbed interfaces
- **Pagination**: Page navigation
- **Dropdown**: Collapsible menus

### Mockups
- **Browser**: Browser window mockup
- **Phone**: Mobile device mockup
- **Code**: Code editor mockup
- **Window**: OS window mockup

### Utility
- **Avatar**: Profile pictures
- **Mask**: Shape cropping
- **Skeleton**: Loading placeholders
- **Swap**: Toggle between states
- **Theme Controller**: Theme switching
- **Countdown**: Time displays
- **Diff**: Before/after comparisons

## 🎨 Color System

daisyUI uses semantic color names that adapt to themes:

### Brand Colors
- `primary` - Main brand color
- `secondary` - Secondary brand color  
- `accent` - Accent color for highlights

### Semantic Colors
- `info` - Informational messages
- `success` - Success states
- `warning` - Warning states
- `error` - Error states

### Base Colors
- `base-100` - Page background
- `base-200` - Card/elevated background
- `base-300` - Borders and subtle elements
- `base-content` - Text on base colors

### Usage Example
```tsx
<button className="btn btn-primary">Primary Button</button>
<div className="bg-base-200 text-base-content">Content</div>
<span className="badge badge-success">Success</span>
```

## 📱 Responsive Design

Use Tailwind CSS responsive prefixes with daisyUI:

```tsx
// Responsive button groups
<div className="btn-group btn-group-vertical lg:btn-group-horizontal">

// Responsive navigation
<ul className="menu menu-vertical lg:menu-horizontal">

// Responsive cards
<div className="card card-compact md:card-normal">
```

## 💡 Best Practices

### 1. Use Semantic Colors
```tsx
// ✅ Good - adapts to themes
<button className="btn btn-primary">Button</button>

// ❌ Avoid - doesn't adapt to themes
<button className="btn bg-blue-500">Button</button>
```

### 2. Combine with Tailwind Utilities
```tsx
// ✅ Combine daisyUI with Tailwind
<button className="btn btn-primary px-8 rounded-full">
  Custom Button
</button>
```

### 3. Use Responsive Classes
```tsx
// ✅ Mobile-first responsive design
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
  <div className="card">...</div>
</div>
```

### 4. Leverage Component Parts
```tsx
// ✅ Use semantic parts
<div className="card">
  <div className="card-body">
    <h2 className="card-title">Title</h2>
    <p>Content</p>
    <div className="card-actions">
      <button className="btn">Action</button>
    </div>
  </div>
</div>
```

## 🔗 External Resources

- [daisyUI Documentation](https://daisyui.com/)
- [Component Examples](https://daisyui.com/components/)
- [Theme Generator](https://daisyui.com/theme-generator/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)

## 📝 Notes

- All components are fully accessible with proper ARIA attributes
- Components support keyboard navigation where applicable
- Colors automatically adapt to theme changes
- All examples are copy-paste ready
- Components are designed mobile-first and responsive

---

**Happy coding with daisyUI! 🌼**
