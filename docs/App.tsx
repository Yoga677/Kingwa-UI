export { default } from './app/App'

// import {
//   ArrowRight,
//   BookOpen,
//   Check,
//   ChevronDown,
//   ChevronRight,
//   Command,
//   Component,
//   Copy,
//   Layers,
//   Menu,
//   Palette,
//   Search,
//   Sparkles,
//   Sun,
//   X,
// } from 'lucide-react';
// import { useEffect, useMemo, useState } from 'react';
// import { NavLink, Route, Routes, useNavigate, useParams } from 'react-router-dom';

// import { Button } from '@workspace/ui';

// type Appearance = 'light' | 'dark' | 'system';
// type Theme = 'default' | 'ocean' | 'violet' | 'emerald' | 'rose';

// const componentLinks = [
//   { title: 'Button', path: '/components/button', description: 'Actions and interactions' },
//   { title: 'Input', path: '/components/input', description: 'Text input fields' },
//   { title: 'Textarea', path: '/components/textarea', description: 'Multi-line text input' },
// ];

// const navigation = [
//   {
//     title: 'Getting started',
//     icon: BookOpen,
//     items: [
//       { title: 'Introduction', path: '/docs/introduction' },
//       { title: 'Installation', path: '/docs/installation' },
//       { title: 'Theming', path: '/docs/theming' },
//     ],
//   },
//   {
//     title: 'Components',
//     icon: Component,
//     items: componentLinks.map(({ title, path }) => ({ title, path })),
//   },
// ];

// const appearanceOptions: { value: Appearance; label: string }[] = [
//   { value: 'light', label: 'Light' },
//   { value: 'dark', label: 'Dark' },
//   { value: 'system', label: 'System' },
// ];

// const themeOptions: { value: Theme; label: string }[] = [
//   { value: 'default', label: 'Default' },
//   { value: 'ocean', label: 'Ocean' },
//   { value: 'violet', label: 'Violet' },
//   { value: 'emerald', label: 'Emerald' },
//   { value: 'rose', label: 'Rose' },
// ];

// function getStoredValue<T extends string>(key: string, allowed: readonly T[], fallback: T): T {
//   const stored = localStorage.getItem(key);
//   return allowed.includes(stored as T) ? (stored as T) : fallback;
// }

// function App() {
//   const [appearance, setAppearance] = useState<Appearance>(() =>
//     getStoredValue('docs-appearance', ['light', 'dark', 'system'], 'light'),
//   );
//   const [theme, setTheme] = useState<Theme>(() =>
//     getStoredValue('docs-theme', ['default', 'ocean', 'violet', 'emerald', 'rose'], 'default'),
//   );
//   const [sidebarOpen, setSidebarOpen] = useState(false);
//   const [searchOpen, setSearchOpen] = useState(false);
//   const [searchQuery, setSearchQuery] = useState('');
//   const [expandedGroups, setExpandedGroups] = useState<string[]>(['Getting started', 'Components']);

//   const navigate = useNavigate();

//   useEffect(() => {
//     const root = document.documentElement;

//     root.dataset['kgMode'] = appearance;
//     root.dataset['kgTheme'] = theme;

//     localStorage.setItem('docs-appearance', appearance);
//     localStorage.setItem('docs-theme', theme);
//   }, [appearance, theme]);

//   useEffect(() => {
//     function handleKeyDown(event: KeyboardEvent) {
//       if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
//         event.preventDefault();
//         setSearchOpen(true);
//       }

//       if (event.key === 'Escape') {
//         setSearchOpen(false);
//       }
//     }

//     window.addEventListener('keydown', handleKeyDown);
//     return () => window.removeEventListener('keydown', handleKeyDown);
//   }, []);

//   const searchItems = useMemo(
//     () => [
//       { title: 'Introduction', path: '/docs/introduction', group: 'Getting started' },
//       { title: 'Installation', path: '/docs/installation', group: 'Getting started' },
//       { title: 'Theming', path: '/docs/theming', group: 'Getting started' },
//       ...componentLinks.map(({ title, path }) => ({
//         title,
//         path,
//         group: 'Components',
//       })),
//     ],
//     [],
//   );

//   const filteredItems = searchItems.filter((item) =>
//     `${item.title} ${item.group}`.toLowerCase().includes(searchQuery.toLowerCase()),
//   );

//   function openPage(path: string) {
//     navigate(path);
//     setSearchOpen(false);
//     setSearchQuery('');
//   }

//   function toggleGroup(title: string) {
//     setExpandedGroups((current) =>
//       current.includes(title) ? current.filter((item) => item !== title) : [...current, title],
//     );
//   }

//   return (
//     <div className="docs-app">
//       <header className="topbar">
//         <div className="topbar-left">
//           <button
//             className="icon-button mobile-menu"
//             aria-label="Toggle navigation"
//             onClick={() => setSidebarOpen((open) => !open)}
//           >
//             {sidebarOpen ? <X size={19} /> : <Menu size={19} />}
//           </button>

//           <NavLink to="/" className="brand">
//             <span className="brand-mark">
//               <Layers size={19} />
//             </span>
//             <span>Workspace UI</span>
//             <span className="brand-version">Docs</span>
//           </NavLink>
//         </div>

//         <div className="topbar-actions">
//           <button className="search-trigger" onClick={() => setSearchOpen(true)}>
//             <Search size={16} />
//             <span>Search documentation...</span>
//             <kbd>
//               <Command size={11} /> K
//             </kbd>
//           </button>

//           <label className="select-control" aria-label="Appearance mode">
//             <Sun size={15} />
//             <select
//               value={appearance}
//               onChange={(event) => setAppearance(event.target.value as Appearance)}
//             >
//               {appearanceOptions.map((option) => (
//                 <option key={option.value} value={option.value}>
//                   {option.label}
//                 </option>
//               ))}
//             </select>
//           </label>

//           <label className="select-control theme-select" aria-label="Color theme">
//             <Palette size={15} />
//             <select value={theme} onChange={(event) => setTheme(event.target.value as Theme)}>
//               {themeOptions.map((option) => (
//                 <option key={option.value} value={option.value}>
//                   {option.label}
//                 </option>
//               ))}
//             </select>
//           </label>
//         </div>
//       </header>

//       {sidebarOpen && (
//         <button
//           className="sidebar-backdrop"
//           aria-label="Close navigation"
//           onClick={() => setSidebarOpen(false)}
//         />
//       )}

//       <div className="docs-layout">
//         <aside className={`sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}>
//           <div className="sidebar-heading">Documentation</div>

//           {navigation.map((group) => {
//             const GroupIcon = group.icon;
//             const expanded = expandedGroups.includes(group.title);

//             return (
//               <section className="nav-group" key={group.title}>
//                 <button
//                   className="nav-group-trigger"
//                   onClick={() => toggleGroup(group.title)}
//                   aria-expanded={expanded}
//                 >
//                   <span>
//                     <GroupIcon size={16} />
//                     {group.title}
//                   </span>
//                   {expanded ? <ChevronDown size={15} /> : <ChevronRight size={15} />}
//                 </button>

//                 {expanded && (
//                   <div className="nav-group-items">
//                     {group.items.map((item) => (
//                       <NavLink
//                         key={item.path}
//                         to={item.path}
//                         onClick={() => setSidebarOpen(false)}
//                         className={({ isActive }) =>
//                           `nav-link ${isActive ? 'nav-link-active' : ''}`
//                         }
//                       >
//                         {item.title}
//                       </NavLink>
//                     ))}
//                   </div>
//                 )}
//               </section>
//             );
//           })}

//           <div className="sidebar-footer">
//             <span className="status-dot" />
//             Design system in development
//           </div>
//         </aside>

//         <main className="main-content">
//           <Routes>
//             <Route path="/" element={<HomePage onNavigate={openPage} />} />
//             <Route path="/docs/:slug" element={<GuidePage />} />
//             <Route path="/components" element={<ComponentsPage onNavigate={openPage} />} />
//             <Route path="/components/:slug" element={<ComponentPage />} />
//             <Route path="*" element={<HomePage onNavigate={openPage} />} />
//           </Routes>
//         </main>
//       </div>

//       {searchOpen && (
//         <div
//           className="search-overlay"
//           onMouseDown={(event) => {
//             if (event.target === event.currentTarget) setSearchOpen(false);
//           }}
//         >
//           <section
//             className="search-dialog"
//             role="dialog"
//             aria-modal="true"
//             aria-label="Search documentation"
//           >
//             <div className="search-input-wrap">
//               <Search size={19} />
//               <input
//                 autoFocus
//                 placeholder="Search components and guides..."
//                 value={searchQuery}
//                 onChange={(event) => setSearchQuery(event.target.value)}
//               />
//               <button className="icon-button" onClick={() => setSearchOpen(false)}>
//                 <X size={17} />
//               </button>
//             </div>

//             <div className="search-results">
//               <p className="search-caption">
//                 {filteredItems.length ? 'SUGGESTIONS' : 'NO RESULTS FOUND'}
//               </p>
//               {filteredItems.map((item) => (
//                 <button
//                   key={item.path}
//                   className="search-result"
//                   onClick={() => openPage(item.path)}
//                 >
//                   <span>
//                     <strong>{item.title}</strong>
//                     <small>{item.group}</small>
//                   </span>
//                   <ArrowRight size={16} />
//                 </button>
//               ))}
//             </div>

//             <div className="search-footer">
//               <span>
//                 <kbd>ESC</kbd> to close
//               </span>
//               <span>
//                 <kbd>↵</kbd> Select a result
//               </span>
//             </div>
//           </section>
//         </div>
//       )}
//     </div>
//   );
// }

// function HomePage({ onNavigate }: { onNavigate: (path: string) => void }) {
//   const [copied, setCopied] = useState(false);

//   async function copyInstallCommand() {
//     try {
//       await navigator.clipboard.writeText('pnpm add @workspace/ui @workspace/tokens');
//       setCopied(true);
//       window.setTimeout(() => setCopied(false), 1800);
//     } catch {
//       setCopied(false);
//     }
//   }

//   return (
//     <div className="page home-page">
//       <div className="hero">
//         <div className="eyebrow">
//           <Sparkles size={14} />A thoughtful React component system
//         </div>

//         <h1>
//           Build better interfaces.
//           <span> One component at a time.</span>
//         </h1>

//         <p className="hero-description">
//           A reusable React UI library built around consistent design tokens, accessible components
//           and flexible themes.
//         </p>

//         <div className="hero-actions">
//           <Button size="lg" onClick={() => onNavigate('/docs/installation')}>
//             Get started <ArrowRight size={16} />
//           </Button>
//           <Button size="lg" variant="secondary" onClick={() => onNavigate('/components')}>
//             Explore components
//           </Button>
//         </div>

//         <div className="install-command">
//           <code>pnpm add @workspace/ui @workspace/tokens</code>
//           <button
//             className="icon-button copy-button"
//             onClick={copyInstallCommand}
//             aria-label="Copy installation command"
//           >
//             {copied ? <Check size={16} /> : <Copy size={16} />}
//           </button>
//           {copied && <span className="copy-feedback">Copied!</span>}
//         </div>
//       </div>

//       <section className="feature-section">
//         <div className="section-heading">
//           <span className="eyebrow">DESIGNED FOR BUILDERS</span>
//           <h2>Everything works together.</h2>
//           <p>One consistent foundation for your entire interface.</p>
//         </div>

//         <div className="feature-grid">
//           <FeatureCard
//             icon={<Component size={20} />}
//             title="Reusable components"
//             description="Build interfaces using composable React components with clear, consistent APIs."
//           />
//           <FeatureCard
//             icon={<Palette size={20} />}
//             title="Flexible theming"
//             description="Switch appearance modes and color presets using shared design tokens."
//           />
//           <FeatureCard
//             icon={<BookOpen size={20} />}
//             title="Developer friendly"
//             description="Explore examples, component APIs and practical implementation guides."
//           />
//         </div>
//       </section>

//       <section className="component-section">
//         <div className="section-heading section-heading-row">
//           <div>
//             <span className="eyebrow">COMPONENT LIBRARY</span>
//             <h2>Start with the essentials.</h2>
//           </div>
//           <button className="text-link" onClick={() => onNavigate('/components')}>
//             View all <ArrowRight size={15} />
//           </button>
//         </div>

//         <div className="component-grid">
//           {componentLinks.map((item) => (
//             <button
//               className="component-card"
//               key={item.path}
//               onClick={() => onNavigate(item.path)}
//             >
//               <span className="component-card-icon">
//                 <Component size={19} />
//               </span>
//               <strong>{item.title}</strong>
//               <span>{item.description}</span>
//               <ArrowRight className="component-card-arrow" size={16} />
//             </button>
//           ))}
//         </div>
//       </section>
//     </div>
//   );
// }

// function FeatureCard({
//   icon,
//   title,
//   description,
// }: {
//   icon: React.ReactNode;
//   title: string;
//   description: string;
// }) {
//   return (
//     <article className="feature-card">
//       <span className="feature-icon">{icon}</span>
//       <h3>{title}</h3>
//       <p>{description}</p>
//     </article>
//   );
// }

// function GuidePage() {
//   const { slug } = useParams();

//   const titles: Record<string, string> = {
//     introduction: 'Introduction',
//     installation: 'Installation',
//     theming: 'Theming',
//   };

//   const title = slug ? titles[slug] : undefined;

//   return (
//     <div className="page content-page">
//       <div className="breadcrumbs">Documentation / Getting started</div>
//       <span className="eyebrow">GETTING STARTED</span>
//       <h1>{title ?? 'Guide not found'}</h1>
//       <p className="page-description">
//         {title
//           ? `${title} guide content will be added in the documentation phase.`
//           : 'The requested guide does not exist.'}
//       </p>
//       <div className="info-panel">
//         <BookOpen size={20} />
//         <div>
//           <strong>Documentation foundation</strong>
//           <p>
//             This route is ready. We will add detailed guides, code examples and practical
//             instructions in the next milestone.
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }

// function ComponentsPage({ onNavigate }: { onNavigate: (path: string) => void }) {
//   return (
//     <div className="page content-page">
//       <div className="breadcrumbs">Documentation / Components</div>
//       <span className="eyebrow">COMPONENT LIBRARY</span>
//       <h1>Components</h1>
//       <p className="page-description">Explore reusable components and their usage.</p>

//       <div className="component-grid component-list">
//         {componentLinks.map((item) => (
//           <button className="component-card" key={item.path} onClick={() => onNavigate(item.path)}>
//             <span className="component-card-icon">
//               <Component size={19} />
//             </span>
//             <strong>{item.title}</strong>
//             <span>{item.description}</span>
//             <ArrowRight className="component-card-arrow" size={16} />
//           </button>
//         ))}
//       </div>
//     </div>
//   );
// }

// function ComponentPage() {
//   const { slug } = useParams();
//   const component = componentLinks.find((item) => item.path.endsWith(`/${slug}`));

//   return (
//     <div className="page content-page">
//       <div className="breadcrumbs">Documentation / Components / {component?.title}</div>
//       <span className="eyebrow">COMPONENT</span>
//       <h1>{component?.title ?? 'Component not found'}</h1>
//       <p className="page-description">
//         {component?.description ?? 'The requested component does not exist.'}
//       </p>

//       <div className="info-panel">
//         <Sparkles size={20} />
//         <div>
//           <strong>Live preview and API documentation are coming next.</strong>
//           <p>
//             This page will include interactive examples, code snippets, props tables, accessibility
//             notes and usage guidelines.
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default App;
