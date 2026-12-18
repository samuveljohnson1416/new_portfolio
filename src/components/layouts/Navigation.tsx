'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePathname, useRouter } from 'next/navigation';
import { Home, User, Folder, FileText, Mail, Menu, X, Minus, Maximize2, Minimize2, Code, Terminal } from 'lucide-react';
import { usePersona, PERSONAS } from '../../context/PersonaContext';
import { duration, stagger } from '../motion/motionConfig';
import Shell from '../terminal/Shell';


const Navigation = () => {
  const pathname = usePathname() ?? '/';
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [currentTime, setCurrentTime] = useState<Date | null>(null);
  const { persona, setPersona } = usePersona();

  const [section, setSection] = useState('/');
  const activePath = pathname === '/' ? section : pathname;
  useEffect(() => {
    if (pathname !== '/') return;
    const chapters = Array.from(document.querySelectorAll<HTMLElement>('main > div > section[id]'));
    const update = () => {
      let current = '/';
      for (const chapter of chapters) {
        if (chapter.getBoundingClientRect().top > window.innerHeight * 0.35) break;
        if (chapter.id !== 'home') current = chapter.id === 'services' ? '/projects' : '/' + chapter.id;
      }
      setSection(current);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [pathname]);

  const navItems = [
    { path: '/', icon: Home, label: 'Home', color: 'text-neon-green' },
    { path: '/about', icon: User, label: 'About', color: 'text-neon-blue' },
    { path: '/projects', icon: Folder, label: 'Projects', color: 'text-neon-pink' },
    { path: '/resume', icon: FileText, label: 'Resume', color: 'text-neon-green' },
    { path: '/contact', icon: Mail, label: 'Contact', color: 'text-neon-blue' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    // Clock starts after mount so the prerendered HTML never holds a stale build-time value.
    let timer: number;
    const tick = () => {
      window.clearTimeout(timer);
      if (document.hidden) return;
      setCurrentTime(new Date());
      timer = window.setTimeout(tick, 60000 - Date.now() % 60000);
    };
    tick();
    document.addEventListener('visibilitychange', tick);

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', tick);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  // Command terminal: native <dialog> gives focus trapping, Escape-to-close and a backdrop for free.
  const terminalRef = useRef<HTMLDialogElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const closeTerminal = () => {
    setExpanded(false);
    terminalRef.current?.close();
  };
  const controls = [
    { label: 'Close terminal', color: 'bg-[#ff5f57]', Icon: X, action: closeTerminal },
    {
      label: 'Minimize terminal', color: 'bg-[#febc2e]', Icon: Minus,
      action: () => {
        terminalRef.current?.close();
        setMinimized(true);
      },
    },
    {
      label: expanded ? 'Restore terminal size' : 'Expand terminal',
      color: 'bg-[#28c840]', Icon: expanded ? Minimize2 : Maximize2,
      action: () => setExpanded(value => !value),
    },
  ];
  const openTerminal = () => {
    setMinimized(false);
    setIsOpen(false);
    terminalRef.current?.showModal();
    terminalRef.current?.querySelector('input')?.focus();
  };

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== 'k' || !(event.ctrlKey || event.metaKey)) return;
      event.preventDefault();
      if (terminalRef.current?.open) closeTerminal();
      else openTerminal();
    };
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, []);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleNavigation = (path: string) => {
    const target = path === '/' ? 'home' : path.slice(1);
    if (pathname === '/' && document.getElementById(target)) {
      if (window.location.hash === '#' + target) document.getElementById(target)?.scrollIntoView();
      else window.location.hash = target;
    } else {
      router.push(path);
    }
    setIsOpen(false);
  };

  // Command-style route label: "/" -> "~/", "/projects" -> "~/projects"
  const routeLabel = '~' + activePath;
  const clock = currentTime?.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <>
      {/* Desktop Navigation */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: duration.enter }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${scrolled
          ? 'bg-dark-card/95 backdrop-blur-md border-b border-neon-green/20 shadow-lg'
          : 'bg-transparent'
          }`}
      >
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo with Animation */}
            <motion.button
              type="button"
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-3 rounded-lg text-left"
              onClick={() => handleNavigation('/')}
              aria-label="Samuvel Johnson, home"
            >
              <motion.span
                className="w-10 h-10 bg-gradient-to-br from-neon-green to-neon-blue rounded-lg flex items-center justify-center"
                whileHover={{ rotate: 360 }}
                transition={{ duration: duration.enter }}
              >
                <Code className="text-dark-bg" size={20} />
              </motion.span>
              <span className="hidden sm:block">
                <span className="font-display font-bold text-lg">
                  <span className="text-neon-green">{'<'}</span>
                  SJ
                  <span className="text-neon-green">{'/>'}</span>
                </span>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={activePath}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: duration.fast / 2 }}
                    className="block text-xs font-mono text-gray-400"
                  >
                    {routeLabel}
                  </motion.span>
                </AnimatePresence>
              </span>
            </motion.button>

            {/* Center - Current Time & Status */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: duration.fast, delay: 0.05 }}
              className="hidden lg:flex items-center gap-4 bg-dark-card/50 px-4 py-2 rounded-lg border border-neon-green/20"
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-neon-green rounded-full animate-pulse"></div>
                <span className="text-xs font-mono text-gray-300">Available for work</span>
              </div>
              <div className="w-px h-4 bg-gray-600"></div>
              <span className="text-xs font-mono text-neon-green">
                {clock}
              </span>
            </motion.div>

            {/* Persona Toggles (Desktop) */}
            {/* Persona Toggles (Desktop - Only on Projects Page) */}
            <AnimatePresence>
              {pathname === '/projects' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="hidden xl:flex items-center gap-2 bg-dark-card/50 p-1.5 rounded-lg border border-neon-green/20 ml-4"
                >
                  <div className="mr-2 text-[10px] font-mono text-gray-400 uppercase tracking-wider">Mode:</div>
                  {PERSONAS.map((mode) => {
                    const Icon = mode.icon;
                    return (
                      <button
                        key={mode.id}
                        onClick={() => setPersona(mode.id)}
                        className={`p-2 rounded-md transition-all duration-200 relative group ${persona === mode.id
                          ? 'bg-neon-green text-dark-bg shadow-[0_0_10px_rgba(0,255,136,0.3)]'
                          : 'text-gray-400 hover:text-white hover:bg-white/5'
                          }`}
                        title={mode.label}
                        aria-label={`${mode.label} mode`}
                        aria-pressed={persona === mode.id}
                      >
                        <Icon size={16} />
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex items-center gap-2">
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-2">
              {navItems.map((item, index) => {
                const isActive = item.path === '/' ? activePath === '/' : activePath.startsWith(item.path);
                const Icon = item.icon;

                return (
                  <motion.button
                    key={item.path}
                    aria-label={item.label}
                    title={item.label}
                    aria-current={isActive ? "page" : undefined}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: duration.fast, delay: 0.02 * index }}
                    onClick={() => handleNavigation(item.path)}
                    whileHover={{ y: -2, scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`relative flex min-h-[44px] items-center gap-2 px-4 py-2 rounded-lg font-mono text-sm transition-colors duration-200 ${isActive
                      ? `${item.color} bg-gradient-to-r from-neon-green/10 to-neon-blue/10 border border-neon-green/30`
                      : 'text-gray-400 hover:text-neon-green hover:bg-neon-green/5'
                      }`}
                  >
                    <Icon size={16} />
                    <span className="hidden lg:block">{item.label}</span>
                    {isActive && (
                      <motion.div
                        layoutId="activeIndicator"
                        className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-neon-green rounded-full"
                        initial={false}
                        transition={{ type: "spring", stiffness: 500, damping: 30 }}
                      />
                    )}
                  </motion.button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={openTerminal}
              aria-label="Open terminal"
              aria-keyshortcuts="Control+K"
              title="Terminal (Ctrl+K)"
              className="p-3 rounded-lg text-gray-400 hover:text-neon-green hover:bg-neon-green/5 transition-colors"
            >
              <Terminal size={18} />
            </button>

            {/* Mobile Menu Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={toggleMenu}
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
              className="md:hidden p-2.5 text-gray-400 hover:text-neon-green transition-colors relative"
            >
              <AnimatePresence mode="wait">
                {isOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X size={24} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu size={24} />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 md:hidden"
          >
            <motion.div
              className="absolute inset-0 bg-dark-bg/95 backdrop-blur-md"
              onClick={() => setIsOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: duration.base }}
              className="absolute right-0 top-0 h-full overflow-y-auto overscroll-contain w-80 max-w-[85vw] bg-dark-card border-l border-neon-green/20 p-6"
            >
              <div className="flex items-center justify-between mb-8 mt-16">
                <h2 className="text-xl font-display font-bold text-neon-green">Navigation</h2>
                <div className="text-xs font-mono text-gray-400">
                  {clock}
                </div>
              </div>

              <div className="space-y-2">
                {navItems.map((item, index) => {
                  const isActive = item.path === '/' ? activePath === '/' : activePath.startsWith(item.path);
                  const Icon = item.icon;

                  return (
                    <motion.button
                      key={item.path}
                    aria-label={item.label}
                    title={item.label}
                    aria-current={isActive ? "page" : undefined}
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: duration.fast, delay: index * stagger / 2 }}
                      onClick={() => handleNavigation(item.path)}
                      whileHover={{ x: 5, scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`w-full flex items-center gap-4 p-4 rounded-lg font-mono transition-colors duration-200 ${isActive
                        ? `${item.color} bg-gradient-to-r from-neon-green/10 to-neon-blue/10 border border-neon-green/20`
                        : 'text-gray-400 hover:text-neon-green hover:bg-neon-green/5'
                        }`}
                    >
                      <Icon size={20} />
                      <span>{item.label}</span>
                      {isActive && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="ml-auto w-2 h-2 bg-neon-green rounded-full"
                        />
                      )}
                    </motion.button>
                  );
                })}
              </div>

              {/* Mobile Status */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navItems.length * stagger }}
                className="mt-8 p-4 bg-dark-bg rounded-lg border border-neon-green/20"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 bg-neon-green rounded-full animate-pulse"></div>
                  <span className="text-sm font-mono text-neon-green">Available for work</span>
                </div>
                <p className="text-xs font-mono text-gray-400">
                  Open to new opportunities and collaborations
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {minimized && (
        <button
          type="button"
          onClick={openTerminal}
          aria-label="Restore terminal"
          className="fixed bottom-4 right-4 z-50 flex items-center gap-2 rounded-lg border border-neon-green/40 bg-dark-card px-4 py-3 font-mono text-sm text-neon-green shadow-lg hover:border-neon-green"
        >
          <Terminal size={16} /> Terminal
        </button>
      )}
      <dialog
        ref={terminalRef}
        aria-label="Terminal"
        onClick={(event) => event.target === event.currentTarget && closeTerminal()}
        onCancel={() => setExpanded(false)}
        className={`m-auto max-w-none max-h-[96dvh] p-0 rounded-lg bg-dark-card text-white border border-neon-green/30 shadow-2xl backdrop:bg-black/70 backdrop:backdrop-blur-sm motion-safe:transition-[width] motion-safe:duration-200 ${
          expanded ? 'w-[96vw]' : 'w-[min(42rem,calc(100vw-2rem))]'
        }`}
      >
        <div className="flex items-center h-12 px-2 border-b border-neon-green/20">
          <div role="group" aria-label="Window controls" className="group flex">
            {controls.map(({ label, color, Icon, action }) => (
              <button
                key={color}
                type="button"
                onClick={action}
                aria-label={label}
                title={label}
                className="grid place-items-center h-10 w-10 sm:h-7 sm:w-7 rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
              >
                <span className={`grid place-items-center w-4 h-4 sm:w-3.5 sm:h-3.5 rounded-full text-black/75 shadow-inner motion-safe:transition-transform active:scale-90 ${color}`}>
                  <Icon aria-hidden="true" size={10} strokeWidth={3} className="motion-safe:transition-opacity duration-150 sm:opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 [@media(pointer:coarse)]:opacity-100" />
                </span>
              </button>
            ))}
          </div>
          <span className="ml-auto mr-2 text-xs font-mono text-gray-400">Esc to close</span>
        </div>
        <Shell
          className={`p-4 motion-safe:transition-[height] motion-safe:duration-200 ${
            expanded ? 'h-[calc(96dvh-3rem-2px)]' : 'h-[min(24rem,60dvh)]'
          }`}
          intro={<p className="text-gray-400">Type <span className="text-neon-green">help</span> to see what I can do.</p>}
          onNavigate={closeTerminal}
          onExit={closeTerminal}
        />
      </dialog>

      {/* Spacer for fixed navigation */}
      <div className="h-16" />
    </>
  );
};

export default Navigation;
